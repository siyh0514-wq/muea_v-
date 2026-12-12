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
cases.push(
['file conflict blocks overlapping work',()=>{const r=run([task('a','evidence-debugging',4,99,{writes:['Src']}),task('b','secure-review',4,50,{reads:['src/a.py']})]);check(r.assignments.length===1&&r.waiting[0].reason==='file_scope_conflict'&&!r.temporary_hires.length,'scope lock');}],
['same priority balances roles under active limit',()=>{const r=plan(roster,{max_active_workers:2,tasks:[task('a','evidence-debugging',8),task('b','evidence-debugging',8),task('c','secure-review',8)]});check(new Set(r.assignments.map(a=>a.role)).size===2&&!r.temporary_hires.length,'balance');}],
['review locks reviewed paths and preserves case',()=>{const r=run([task('a','evidence-debugging',4,50,{status:'done',evidence:'log',writes:['Src/A.py']}),task('review','release-verification',4,99,{depends_on:['a'],reviews:['a']}),task('b','secure-review',4,50,{writes:['src/a.py']})]);check(r.assignments.length===1&&r.assignments[0].reads[0]==='Src/A.py','review lock');}],
['release gate requires explicit independent review',()=>{const a=task('a','evidence-debugging',4,50,{status:'done',evidence:'log',writes:['a.py']});check(!run([a]).ledger_ready,'missing QA');const qa=task('qa','release-verification',4,50,{status:'done',evidence:'review',depends_on:['a'],reviews:['a']});check(run([a,qa]).ledger_ready&&run([a,qa]).external_verification_required,'ledger only');}],
['reject invalid scopes and reviewer writes',()=>{rejects(()=>run([task('a','evidence-debugging',4,50,{writes:['../secret']})]));rejects(()=>run([task('a'),task('qa','release-verification',4,50,{depends_on:['a'],writes:['a.py']})]));}],
['failed tasks require evidence and retry bounded',()=>{rejects(()=>run([task('a','evidence-debugging',4,50,{status:'failed',attempts:1})]));const r=run([task('a','evidence-debugging',4,50,{status:'failed',attempts:1,evidence:'failure'})]);check(r.assignments[0].attempt===2,'retry');check(!run([task('a','evidence-debugging',4,50,{status:'failed',attempts:3,evidence:'failure'})]).assignments.length,'cap');}],
['running scope conflict and duplicate worker rejected',()=>{rejects(()=>run([task('a','evidence-debugging',4,50,{status:'running',worker:'evidence-debugging-1'}),task('b','evidence-debugging',4,50,{status:'running',worker:'evidence-debugging-1'})]));rejects(()=>run([task('a','evidence-debugging',4,50,{status:'running',worker:'evidence-debugging-1',writes:['a.py']}),task('b','secure-review',4,50,{status:'running',worker:'secure-review-1',reads:['a.py']})]));}]
);
function selfTest(){return cases.map(([name,fn])=>{fn();return name;});}
module.exports={selfTest};
if(require.main===module){const passed=selfTest();console.log(passed.length+' staffing tests passed');}
