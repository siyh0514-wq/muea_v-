'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
function validate(roster,read,list){
 const ids=[roster.manager,...roster.roles.map(r=>r.id)].sort();
 assert.equal(new Set(ids).size,ids.length,'duplicate role');
 assert.deepEqual(list('.claude/skills').sort(),ids,'skill directories');
 assert.deepEqual(list('.claude/agents').sort(),ids.map(x=>x+'.md').sort(),'agent files');
 assert.ok(read('CLAUDE.md').includes('@AGENTS.md'),'root import');
 for(const id of ids){
  const source='.agents/skills/'+id+'/SKILL.md',skill=read('.claude/skills/'+id+'/SKILL.md'),agent=read('.claude/agents/'+id+'.md');
  assert.ok(read(source).startsWith('---\nname: '+id+'\n'),'canonical '+id);
  assert.ok(skill.startsWith('---\nname: '+id+'\n')&&skill.includes('../../../'+source),'skill '+id);
  assert.ok(agent.startsWith('---\nname: '+id+'\n')&&agent.includes('skills:\n  - '+id+'\n')&&agent.includes(source),'agent '+id);
  assert.ok(!/^tools:.*\bAgent\b/m.test(agent),'recursive delegation '+id);
 }
 return ids.length;
}
module.exports={validate};
if(require.main===module){
 const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
 console.log('Claude structure: '+validate(JSON.parse(read('config/employee_roster.json')),read,p=>fs.readdirSync(path.join(root,p)))+' roles passed; runtime not verified');
}
