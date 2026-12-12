'use strict';
const {validateCatalog,route,auditQueue}=require('../file_staffing.cjs');
const {plan}=require('../people_operations.cjs');
const roster=require('../config/employee_roster.json');
const role='web-engineering',other='video-engineering',reviewer='regression-testing';
const entry=(path,owner,mode='maintain')=>({path,owner,reviewer,mode,duty:'Inspect and test'});
const catalog={version:1,files:[entry('a.js',role),entry('b.js',role),entry('c.py',other),entry('preserve.jpg','artifact-custody','preserve')]};
const task=(id,targets,writes=[],extra={})=>({id,title:id,role:'auto',targets,writes,effort:8,priority:50,status:'pending',depends_on:[],...extra});
const check=(v,m)=>{if(!v)throw Error(m);};
const rejects=fn=>{let failed=false;try{fn()}catch(e){failed=true;}check(failed,'Expected rejection');};
const cases=[
['exact inventory coverage',()=>{check(validateCatalog(roster,catalog,['a.js','b.js','c.py','preserve.jpg']).size===4,'coverage');rejects(()=>validateCatalog(roster,catalog,['a.js']));rejects(()=>validateCatalog(roster,catalog,['a.js','b.js','c.py','preserve.jpg','new.py']));}],
['duplicate, case collision and invalid reviewer',()=>{rejects(()=>validateCatalog(roster,{...catalog,files:[...catalog.files,entry('A.js',role)]}));rejects(()=>validateCatalog(roster,{...catalog,files:[{...catalog.files[0],reviewer:role}]}));}],
['automatic correct specialist',()=>{const r=route(roster,catalog,{tasks:[task('x',['a.js'],['a.js'])]});check(r.tasks[0].role===role,'wrong owner');}],
['cross-owner split and unauthorized writes',()=>{rejects(()=>route(roster,catalog,{tasks:[task('x',['a.js','c.py'],['a.js','c.py'])]}));rejects(()=>route(roster,catalog,{tasks:[task('x',['a.js'],['a.js'],{role:other})]}));}],
['unregistered, traversal and preserved writes rejected',()=>{for(const p of ['../x','A.js','unknown'])rejects(()=>route(roster,catalog,{tasks:[task('x',[p],[p])]}));rejects(()=>route(roster,catalog,{tasks:[task('x',['preserve.jpg'],['preserve.jpg'])]}));}],
['qualified extra employee for distinct files',()=>{const r=plan(roster,route(roster,catalog,{tasks:[task('x',['a.js'],['a.js']),task('y',['b.js'],['b.js'])]}));check(r.assignments.length===2&&r.temporary_hires.length===1&&r.temporary_hires[0].role===role,'qualified hire');}],
['same file cannot be assigned twice',()=>{const r=plan(roster,route(roster,catalog,{tasks:[task('x',['a.js'],['a.js']),task('y',['a.js'],['a.js'])]}));check(r.assignments.length===1&&r.waiting[0].reason==='file_scope_conflict'&&r.temporary_hires.length===0,'file lock');}],
['full inventory queue is not completed work',()=>{const q=auditQueue(roster,catalog);check(q.tasks.filter(x=>x.id.startsWith('file-')).length===4,'missing audit task');const r=plan(roster,route(roster,catalog,q));check(!r.ledger_ready&&r.summary.reported_done===0,'fake completion');check(r.waiting.some(x=>x.task_id==='final-audit'),'audit dependency');}],
['read-only independent review allowed',()=>{const r=route(roster,catalog,{tasks:[task('x',['a.js'],[],{role:reviewer,depends_on:['up']})]});check(r.tasks[0].role===reviewer&&!r.tasks[0].writes.length,'reviewer');}],
['input immutable',()=>{const q={tasks:[task('x',['a.js'],['a.js'])]},before=JSON.stringify(q);route(roster,catalog,q);check(JSON.stringify(q)===before,'mutation');}]
];
cases.push(
['specialist review queue uses exact reviewer and file paths',()=>{const c={version:1,files:[{...entry('a.js',role),reviewer:'security-quality'},{...entry('b.js',role),reviewer:'documentation-quality'},{...entry('c.py',other)}]};const q=auditQueue(roster,c);for(const f of c.files){check(q.tasks.some(t=>t.role===f.reviewer&&t.reads?.includes(f.path)&&t.id.startsWith('qa-')),'wrong reviewer');}check(!plan(roster,route(roster,c,q)).ledger_ready,'not executed');}],
['reject unrelated target employee and QA owner',()=>{rejects(()=>route(roster,catalog,{tasks:[task('x',['a.js'],[],{role:other})]}));rejects(()=>validateCatalog(roster,{version:1,files:[entry('a.js','security-quality')]}));}],
['independent QA cannot write through generic planner',()=>{rejects(()=>plan(roster,{tasks:[task('a',[],[],{role}),task('q',[],['a.js'],{role:'security-quality',depends_on:['a']})]}));}]
);
function selfTest(){return cases.map(([name,fn])=>{fn();return name;});}
module.exports={selfTest};
if(require.main===module)console.log(selfTest().length+' file staffing tests passed');
