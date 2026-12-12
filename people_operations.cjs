'use strict';
// Offline staffing planner. No API calls, processes, agents or publishing.
const ID = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/;
const integer = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
function insist(ok, message) { if (!ok) throw new Error(message); }
const REVIEWERS=new Set(['regression-testing','visual-quality','release-verification','security-quality','documentation-quality']);
function pathList(value) {
  insist(Array.isArray(value) && value.length<=100,'Invalid file scope');
  for(const p of value) {
    insist(typeof p==='string' && p.length<=300 && !/[\x00-\x1f\\:*?"<>|]/.test(p) && p.split('/').every(x=>x && x!=='.' && x!=='..' && x===x.trim()),'Use canonical relative paths');
  }
  return [...new Set(value)];
}
function overlap(a,b) {
  return a.some(x=>b.some(y=>{x=x.toLowerCase();y=y.toLowerCase();return x===y||x.startsWith(y+'/')||y.startsWith(x+'/');}));
}
function conflict(a,b) {return overlap(a.writes,[...b.writes,...b.reads])||overlap(b.writes,a.reads);}
function plan(roster, snapshot) {
  insist(roster && Array.isArray(roster.roles) && roster.roles.length > 0 && roster.roles.length <= 50, 'Invalid roster');
  insist(roster.manager==='people-operations','HR coordinator must be separate');
  const policy = roster.policy || {};
  insist(integer(policy.max_extra_staff,0,20) && integer(policy.max_extra_per_role,0,5) && integer(policy.max_attempts,1,10), 'Invalid staffing policy');
  const roles = new Map();
  for (const r of roster.roles) {
    insist(r && typeof r.id === 'string' && ID.test(r.id) && !roles.has(r.id) && integer(r.capacity,1,100), 'Invalid or duplicate role');
    insist(r.id!==roster.manager,'HR cannot enter the specialist queue');
    insist(['department','duty','output'].every(k=>typeof r[k]==='string' && r[k].trim() && r[k].length<=500),'Missing employee responsibility: '+r.id);
    roles.set(r.id,r);
  }
  insist(snapshot && Array.isArray(snapshot.tasks) && snapshot.tasks.length <= 500, 'Tasks must be an array of at most 500');
  const maxActive=snapshot.max_active_workers??policy.max_active_workers??8;
  insist(integer(maxActive,1,20),'Invalid active worker limit');
  const tasks = new Map(), staff = new Map(), extra = new Map();
  for (const r of roles.values()) staff.set(r.id+'-1',{id:r.id+'-1',role:r.id,capacity:r.capacity,load:0,temporary:false,task_ids:[]});
  const states = ['pending','running','done','blocked','failed'];
  for (const t of snapshot.tasks) {
    insist(t && typeof t.id === 'string' && ID.test(t.id) && !tasks.has(t.id), 'Invalid or duplicate task ID');
    insist(typeof t.role === 'string' && roles.has(t.role), 'Unknown role: '+t.role);
    insist(integer(t.effort,1,1000) && integer(t.priority,0,100) && integer(t.attempts??0,0,100), 'Invalid effort, priority or attempts: '+t.id);
    insist(states.includes(t.status) && Array.isArray(t.depends_on) && t.depends_on.every(d=>typeof d==='string' && ID.test(d)) && new Set(t.depends_on).size===t.depends_on.length, 'Invalid status or dependencies: '+t.id);
    insist(typeof t.title==='string' && t.title.trim() && t.title.length<=250, 'Invalid task title');
    if (t.status==='done') insist(typeof t.evidence==='string' && t.evidence.trim() && t.evidence.length<=2000, 'Done task needs supplied evidence: '+t.id);
    if (REVIEWERS.has(t.role)) insist(t.depends_on.length>0, 'Independent QA requires upstream work: '+t.id);
    if(t.status==='failed') insist((t.attempts??0)>0 && typeof t.evidence==='string' && t.evidence.trim(),'Failed task needs attempt and evidence: '+t.id);
    const reads=pathList(t.reads??[]),writes=pathList(t.writes??[]),reviews=t.reviews??[];
    insist(Array.isArray(reviews)&&reviews.every(d=>typeof d==='string'&&t.depends_on.includes(d))&&new Set(reviews).size===reviews.length,'Reviews must be direct dependencies');
    insist(!reviews.length||REVIEWERS.has(t.role),'Only independent QA can review');
    insist(!REVIEWERS.has(t.role)||!writes.length,'QA cannot modify production files');
    const acceptance=t.acceptance??roles.get(t.role).output;
    insist(typeof acceptance==='string'&&acceptance.trim()&&acceptance.length<=2000,'Missing acceptance criteria');
    tasks.set(t.id,{...t,reads,writes,reviews,acceptance,attempts:t.attempts??0});
  }
  for (const t of tasks.values()) {
    for (const d of t.depends_on) insist(tasks.has(d) && d!==t.id, 'Unknown or self dependency: '+t.id);
    if (REVIEWERS.has(t.role)) insist(t.depends_on.some(d=>tasks.get(d).role!==t.role), 'QA cannot review only itself: '+t.id);
    t.reads=[...new Set([...t.reads,...t.reviews.flatMap(d=>tasks.get(d).writes)])];
    if (t.status==='done' || t.status==='running') insist(t.depends_on.every(d=>tasks.get(d).status==='done'), 'Active or done task has unfinished dependency: '+t.id);
  }
  const visiting=new Set(),visited=new Set();
  function visit(id) {
    insist(!visiting.has(id), 'Dependency cycle: '+id);
    if (visited.has(id)) return;
    visiting.add(id); for (const d of tasks.get(id).depends_on) visit(d);
    visiting.delete(id);visited.add(id);
  }
  for (const id of tasks.keys()) visit(id);
  let totalExtra=0;
  function addTemp(role, index) {
    insist(integer(index,2,policy.max_extra_per_role+1), 'Invalid temporary slot');
    const id=role+'-'+index;
    if (staff.has(id)) return staff.get(id);
    insist(totalExtra<policy.max_extra_staff && (extra.get(role)||0)<policy.max_extra_per_role,'Temporary staff limit exceeded');
    const s={id,role,capacity:roles.get(role).capacity,load:0,temporary:true,task_ids:[]};
    staff.set(id,s);extra.set(role,(extra.get(role)||0)+1);totalExtra++;return s;
  }
  function reserve(s,t) {
    insist(s.load+t.effort<=s.capacity,'Existing load exceeds capacity: '+s.id);
    s.load+=t.effort;s.task_ids.push(t.id);
  }
  const activeTasks=[], runningWorkers=new Set();
  const activeCount=()=>[...staff.values()].filter(s=>s.load>0).length;
  // Existing work consumes capacity; do not move it or assign it twice.
  for (const t of tasks.values()) if(t.status==='running') {
    insist(typeof t.worker==='string','Running task needs a worker');
    let s=staff.get(t.worker);
    if(!s) {
      const prefix=t.role+'-';
      insist(t.worker.startsWith(prefix) && /^\d+$/.test(t.worker.slice(prefix.length)), 'Invalid running worker');
      const index=Number(t.worker.slice(prefix.length));
      insist(t.worker===prefix+index,'Noncanonical worker ID');
      s=addTemp(t.role,index);
    }
    insist(s.role===t.role,'Running worker role mismatch');
    insist(!runningWorkers.has(s.id),'One running task per worker');
    insist(!activeTasks.some(a=>conflict(a,t)),'Conflicting running file scopes');
    runningWorkers.add(s.id);activeTasks.push(t);reserve(s,t);
  }
  insist(activeCount()<=maxActive,'Running workers exceed active limit');
  const assigned=[],waiting=[],hires=[];
  const pending=[...tasks.values()].filter(t=>t.status==='pending'||t.status==='failed');
  const roleLoad=role=>[...staff.values()].filter(s=>s.role===role).reduce((n,s)=>n+s.load,0);
  while(pending.length) {
    pending.sort((a,b)=>b.priority-a.priority || roleLoad(a.role)-roleLoad(b.role) || a.id.localeCompare(b.id,'en'));
    const t=pending.shift();
    const blockers=t.depends_on.filter(d=>tasks.get(d).status!=='done');
    if(blockers.length){waiting.push({task_id:t.id,reason:'dependency_pending',blockers});continue;}
    if(t.attempts>=policy.max_attempts){waiting.push({task_id:t.id,reason:'escalate_no_progress'});continue;}
    if(t.effort>roles.get(t.role).capacity){waiting.push({task_id:t.id,reason:'split_required'});continue;}
    if(activeTasks.some(a=>conflict(a,t))){waiting.push({task_id:t.id,reason:'file_scope_conflict'});continue;}
    let candidates=[...staff.values()].filter(s=>s.role===t.role && s.load+t.effort<=s.capacity && (s.load>0||activeCount()<maxActive)).sort((a,b)=>a.load/a.capacity-b.load/b.capacity || a.id.localeCompare(b.id,'en'));
    let worker=candidates[0];
    if(!worker && activeCount()<maxActive && totalExtra<policy.max_extra_staff && (extra.get(t.role)||0)<policy.max_extra_per_role){
      let index=2;while(staff.has(t.role+'-'+index))index++;
      worker=addTemp(t.role,index);
      hires.push({worker_id:worker.id,role:t.role,reason:'qualified_staff_capacity_exhausted',type:'temporary_planning_slot'});
    }
    if(!worker){waiting.push({task_id:t.id,reason:activeCount()>=maxActive && [...staff.values()].some(s=>s.role===t.role&&s.load===0)?'active_worker_limit':'capacity_limit'});continue;}
    reserve(worker,t);activeTasks.push(t);
    assigned.push({task_id:t.id,worker_id:worker.id,role:t.role,effort:t.effort,title:t.title,expected_output:roles.get(t.role).output,acceptance:t.acceptance,attempt:t.attempts+1,sequence:worker.task_ids.length,reads:t.reads,writes:t.writes,skill_path:'.agents/skills/'+t.role+'/SKILL.md'});
  }
  for(const t of tasks.values()) if(t.status==='blocked') waiting.push({task_id:t.id,reason:'externally_blocked'});
  const employees=[...staff.values()].map(s=>({...s,utilization:s.load/s.capacity}));
  const audited=new Set([...tasks.values()].filter(t=>t.role==='release-verification'&&t.status==='done').flatMap(t=>t.reviews));
  const missing_release_reviews=[...tasks.values()].filter(t=>t.writes.length&&!audited.has(t.id)).map(t=>t.id);
  const finalReviews=[...tasks.values()].filter(t=>t.role==='release-verification'&&t.status==='done');
  const covered=new Set();
  function cover(id){if(covered.has(id))return;covered.add(id);for(const d of tasks.get(id).depends_on)cover(d);}
  for(const t of finalReviews)cover(t.id);
  const missing_final_coverage=[...tasks.keys()].filter(id=>!covered.has(id));
  const ledger_ready=finalReviews.length>0&&[...tasks.values()].every(t=>t.status==='done')&&!missing_release_reviews.length&&!missing_final_coverage.length;
  const workload=[...roles.values()].map(r=>{const group=employees.filter(s=>s.role===r.id);const demand=waiting.filter(w=>['capacity_limit','active_worker_limit'].includes(w.reason)&&tasks.get(w.task_id).role===r.id);const capacity=group.reduce((n,s)=>n+s.capacity,0),load=group.reduce((n,s)=>n+s.load,0);return {role:r.id,capacity,load,utilization:load/capacity,capacity_waiting:demand.length,unassigned_effort:demand.reduce((n,w)=>n+tasks.get(w.task_id).effort,0)};});
  return {status:'plan_only',manager:roster.manager,assignments:assigned,waiting,temporary_hires:hires,employees,workload,missing_release_reviews,missing_final_coverage,ledger_ready,external_verification_required:true,
    summary:{tasks:tasks.size,assigned:assigned.length,running:[...tasks.values()].filter(t=>t.status==='running').length,reported_done:[...tasks.values()].filter(t=>t.status==='done').length,waiting:waiting.length,extra_staff:totalExtra},
    limitations:'Assignments and temporary slots are plans, not agent execution. Done evidence is supplied by caller, not verified here. No cost, provider or publishing permission is granted.'};
}
module.exports={plan};
if(require.main===module){
  const fs=require('node:fs'),path=require('node:path');
  try{
    const args=process.argv.slice(2);
    if(args.length<1 || args.length>2)throw Error('Usage: node people_operations.cjs tasks.json [new-plan.json]');
    const roster=JSON.parse(fs.readFileSync(path.join(__dirname,'config/employee_roster.json'),'utf8'));
    const snapshot=JSON.parse(fs.readFileSync(args[0],'utf8'));
    const out=JSON.stringify(plan(roster,snapshot),null,2)+'\n';
    if(args[1])fs.writeFileSync(args[1],out,{flag:'wx'});else process.stdout.write(out);
  }catch(err){console.error('Planning failed: '+err.message);process.exitCode=1;}
}
