'use strict';
const {plan}=require('../people_operations.cjs');
const roster=require('../config/employee_roster.json');
function check(condition,message){if(!condition)throw Error(message);}
function rejects(fn){let thrown=false;try{fn()}catch(e){thrown=true}check(thrown,'Expected rejection');}
const task=(id,role='evidence-debugging',effort=4,priority=50,extra={})=>({id,title:id,role,effort,priority,status:'pending',depends_on:[],...extra});
const run=tasks=>plan(roster,{tasks});
const cases=[
['priority and hiring',()=>{const r=run([task('low','evidence-debugging',8,1),task('high','evidence-debugging',8,99),task('third','evidence-debugging',8,0)]);check(r.assignments[0].task_id==='high','priority');check(r.assignments.length===2&&r.temporary_hires.length===1&&r.waiting[0].reason==='capacity_limit','bounded hire');}],
['no hiring for blocked dependencies',()=>{const r=run([task('a'),task('b','creative-copy',8,99,{depends_on:['a']})]);check(r.assignments.length===1&&r.temporary_hires.length===0&&r.waiting[0].reason==='dependency_pending','dependency gate');}],
['specialist separation',()=>{const r=run([task('a','trend-research'),task('b','creative-copy'),task('c','secure-review')]);check(r.assignments.every(a=>a.worker_id===a.role+'-1'),'role routing');}],
['capacity and no duplicate work',()=>{const r=run([task('a','evidence-debugging',4,99),task('b'),task('c'),task('d')]);check(r.employees.every(s=>s.load<=s.capacity),'capacity');check(new Set(r.assignments.map(a=>a.task_id)).size===r.assignments.length,'duplicate assignment');}],
['running reservation',()=>{const r=run([task('a','evidence-debugging',8,50,{status:'running',worker:'evidence-debugging-1'}),task('b')]);check(r.assignments[0].worker_id==='evidence-debugging-2'&&r.summary.running===1,'running capacity');}],
['running temporary reused',()=>{const r=run([task('a','evidence-debugging',4,50,{status:'running',worker:'evidence-debugging-2'}),task('b','evidence-debugging',8),task('c')]);check(r.temporary_hires.length===0&&r.assignments.find(x=>x.task_id==='c').worker_id==='evidence-debugging-2','reuse temporary');}],
['oversized and retry cap',()=>{const r=run([task('a','evidence-debugging',9),task('b','evidence-debugging',1,50,{attempts:3})]);check(r.assignments.length===0&&r.waiting.map(x=>x.reason).join(',')==='split_required,escalate_no_progress','no blind retry');}],
['global hiring cap',()=>{const ts=roster.roles.slice(0,5).flatMap((r,i)=>[task('a'+i,r.id,8,99),task('b'+i,r.id,8,1)]);const r=run(ts);check(r.temporary_hires.length===3&&r.waiting.length===2,'global cap');}],
['cycle, unknown and duplicates rejected',()=>{rejects(()=>run([task('a','evidence-debugging',4,50,{depends_on:['b']}),task('b','evidence-debugging',4,50,{depends_on:['a']})]));rejects(()=>run([task('a','unknown')]));rejects(()=>run([task('a'),task('a')]));}],
['invalid inputs rejected',()=>{rejects(()=>run([task('a','evidence-debugging',-1)]));rejects(()=>run([task('a','evidence-debugging',4,50,{status:'done'})]));rejects(()=>run([task('a','evidence-debugging',4,50,{status:'running',worker:'secure-review-1'})]));}],
['QA dependency and independent role',()=>{rejects(()=>run([task('qa','release-verification')]));const r=run([task('a','evidence-debugging',4,50,{status:'done',evidence:'supplied test report'}),task('qa','release-verification',4,50,{depends_on:['a']})]);check(r.assignments[0].role==='release-verification'&&r.summary.reported_done===1,'QA gate');}],
['blocked not assigned',()=>{const r=run([task('a','ci-repair',8,100,{status:'blocked'})]);check(!r.assignments.length&&!r.temporary_hires.length&&r.waiting[0].reason==='externally_blocked','blocked');}],
['deterministic and no mutation',()=>{const t=[task('b'),task('a')],before=JSON.stringify(t);check(JSON.stringify(run(t))===JSON.stringify(run(t))&&JSON.stringify(t)===before,'deterministic immutable');}]
];
function selfTest(){return cases.map(([name,fn])=>{fn();return name;});}
module.exports={selfTest};
if(require.main===module){const passed=selfTest();console.log(passed.length+' staffing tests passed');}
