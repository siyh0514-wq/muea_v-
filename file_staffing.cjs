'use strict';
// Deterministic HR intake and file ownership. No agent spawn or external side effects.
const fail=(ok,msg)=>{if(!ok)throw Error(msg);};
const REVIEWERS=new Set(['regression-testing','release-verification','visual-quality','security-quality','documentation-quality']);
function validateCatalog(roster,catalog,tracked) {
  fail(catalog&&catalog.version===1&&Array.isArray(catalog.files),'Invalid file catalog');
  const roles=new Set(roster.roles.map(x=>x.id)), map=new Map(),folded=new Set();
  for(const x of catalog.files) {
    fail(x&&typeof x.path==='string'&&x.path.length<=300&&!/[\x00-\x1f\\:*?"<>|]/.test(x.path)&&x.path.split('/').every(p=>p&&p!=='.'&&p!=='..'&&p===p.trim()),'Invalid catalog path');
    fail(!folded.has(x.path.toLowerCase()),'Duplicate or case-colliding file: '+x.path);
    fail(roles.has(x.owner)&&roles.has(x.reviewer)&&x.owner!==x.reviewer&&['maintain','preserve'].includes(x.mode)&&typeof x.duty==='string'&&x.duty.trim(),'Invalid owner or review contract: '+x.path);
    fail(REVIEWERS.has(x.reviewer)&&!REVIEWERS.has(x.owner),'Invalid independent reviewer or file owner');
    folded.add(x.path.toLowerCase());map.set(x.path,x);
  }
  if(tracked!==undefined) {
    fail(Array.isArray(tracked),'Tracked paths must be an array');
    const actual=new Set(tracked);
    fail(actual.size===tracked.length,'Duplicate tracked path');
    for(const p of actual)fail(map.has(p),'Unassigned tracked file: '+p);
    for(const p of map.keys())fail(actual.has(p),'Stale ownership entry: '+p);
  }
  return map;
}
function route(roster,catalog,snapshot) {
  const map=validateCatalog(roster,catalog);
  fail(snapshot&&Array.isArray(snapshot.tasks),'Missing tasks');
  const tasks=snapshot.tasks.map(t=>{
    fail(t&&typeof t==='object'&&!Array.isArray(t),'Invalid task');
    const targets=t.targets??[], writes=t.writes??[],reads=t.reads??[];
    fail([targets,writes,reads].every(a=>Array.isArray(a)&&a.every(p=>typeof p==='string'&&map.has(p))),'File scope must contain registered exact paths');
    const owners=new Set([...targets,...writes].map(p=>map.get(p).owner));
    const role=t.role==='auto'||t.role===undefined?(owners.size===1?[...owners][0]:null):t.role;
    fail(role,'HR must split tasks across different owners or assign a review role explicitly');
    fail(!REVIEWERS.has(role)||!writes.length,'Independent reviewers are read-only');
    if(!REVIEWERS.has(role))for(const p of targets)fail(map.get(p).owner===role,'Target belongs to a different specialist: '+p);
    for(const p of writes) {
      const file=map.get(p);
      fail(file.mode==='maintain'&&file.owner===role,'Write outside assigned ownership or preserved file: '+p);
    }
    // Explicit read-only reviewers can inspect any registered file.
    const actualReads=[...new Set([...reads,...targets])];
    return {...t,role,reads:actualReads,writes:[...new Set(writes)]};
  });
  return {...snapshot,tasks};
}
function auditQueue(roster,catalog) {
  validateCatalog(roster,catalog);
  const tasks=catalog.files.map((x,i)=>({id:'file-'+String(i+1).padStart(3,'0'),title:'Inspect '+x.path,role:x.owner,effort:x.mode==='preserve'?1:4,priority:x.mode==='preserve'?30:60,status:'pending',depends_on:[],targets:[x.path],reads:[x.path],writes:[],acceptance:x.duty+'; report exact revision, evidence and proposed repair or blocker. No modification during inventory.'}));
  // Parallel independent QA batches; final audit receives the whole dependency graph.
  const groups=new Map();
  for(let i=0;i<tasks.length;i++){const role=catalog.files[i].reviewer;const group=groups.get(role)||[];group.push(tasks[i].id);groups.set(role,group);}
  const qa=[];
  const byId=new Map(tasks.map(t=>[t.id,t]));
  for(const [role,ids] of groups)for(let i=0;i<ids.length;i+=6){
    const batch=ids.slice(i,i+6),id='qa-'+(qa.length+1);
    const reads=batch.flatMap(key=>byId.get(key).reads);
    qa.push({id,title:'Review evidence batch '+id,role,effort:4,priority:80,status:'pending',depends_on:batch,reviews:batch,reads,writes:[],acceptance:'Independent evidence review for '+role+'; report failures and scope.'});
  }
  tasks.push(...qa,{id:'final-audit',title:'Independent final file audit',role:'release-verification',effort:8,priority:100,status:'pending',depends_on:qa.map(x=>x.id),reviews:qa.map(x=>x.id),acceptance:'Audit all files and QA evidence; record unresolved issues and exact revision; no release until real verification.'});
  return {max_active_workers:8,tasks};
}
module.exports={validateCatalog,route,auditQueue};
if(require.main===module){
  const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
  const root=__dirname,read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
  try{
    const roster=read('config/employee_roster.json'),catalog=read('config/file_ownership.json');
    const tracked=cp.execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8',maxBuffer:16*1024*1024}).split('\0').filter(Boolean);
    validateCatalog(roster,catalog,tracked);
    const args=process.argv.slice(2);
    if(args.length!==1)throw Error('Usage: node file_staffing.cjs --check | --audit | tasks.json');
    if(args[0]==='--check'){console.log(JSON.stringify({status:'passed',tracked_files:tracked.length,scope:'ownership completeness only'}));}
    else {
      const snapshot=args[0]==='--audit'?auditQueue(roster,catalog):JSON.parse(fs.readFileSync(args[0],'utf8'));
      const plan=require('./people_operations.cjs').plan(roster,route(roster,catalog,snapshot));
      console.log(JSON.stringify({...plan,task_ledger:snapshot.tasks},null,2));
    }
  }catch(e){console.error('HR intake failed: '+e.message);process.exitCode=1;}
}
