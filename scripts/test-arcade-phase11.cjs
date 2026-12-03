/* Persistent Phase 11 structural and gameplay regression suite. Run with Node. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const base=path.resolve(__dirname,'..'),ctx=vm.createContext({console});
const files=['arcade/core/battle-engine.js','arcade/content/boss-registry.js','arcade/content/pilot-encounters.js','arcade/content/mechanism-battles.js','arcade/ui/mechanism-effects.js','arcade/content/drug-match.js','arcade/content/cabinet-questions.js','arcade/core/owner-content.js','arcade/ui/mechanism-mode.js','arcade/ui/drug-match-mode.js','arcade/ui/cabinet-mode.js','arcade/ui/owner-studio.js','arcade/royal-hub-room.js','arcade/ui/practice-shell.js'];
for(const p of files){const source=fs.readFileSync(path.join(base,p),'utf8');new vm.Script(source,{filename:p});if(!p.includes('royal-hub-room'))vm.runInContext(source,ctx,{filename:p});}
const engine=ctx.VPQArcadeEngine,bosses=ctx.VPQArcadeBosses,entries=Object.values(ctx.VPQArcadePilots),ids=new Set(),bossIds=new Set();
assert.equal(bosses.families.length,47);assert.equal(entries.length,47);
for(const c of entries){
 assert(engine.validate(c));assert(bosses.get(c.bossId));assert(!bossIds.has(c.bossId));bossIds.add(c.bossId);
 assert(fs.existsSync(path.join(base,bosses.get(c.bossId).artPath)),'Missing boss artwork '+c.bossId);
 let state=engine.start(c,{sessionId:'test-'+c.id,rng:()=>.41});
 for(let i=0;i<c.questions.length;i++){
 const q=c.questions.find(q=>q.id===state.order[state.cursor]);assert(!ids.has(q.id),'Duplicate question '+q.id);ids.add(q.id);assert.equal(q.choices.length,4);
 const view=engine.view(state,c);assert(view.choices.every(x=>!('grade'in x)&&!('rationale'in x)),'Answer leakage '+q.id);
 const best=q.choices.find(x=>x.grade==='best');
 const event={type:'answer',questionId:q.id,choiceId:best.id};
 const next=engine.transition(state,event,c);assert.equal(next.phase,'feedback');assert.equal(engine.transition(next,event,c),next,'Duplicate answer accepted');
 assert.equal(next.attempts.at(-1).assisted,false);
 state=engine.transition(next,{type:'next',questionId:q.id},c);
 }
 assert.equal(state.phase,'results');assert(state.outcome.mastered);assert.equal(state.hp,0);
}
const mech=ctx.VPQMechanismBattles;
for(const s of mech.scenarios){assert(bosses.get(s.boss));assert(s.allowed.length);for(const id of s.allowed){const d=mech.drugs.find(x=>x.id===id);assert(d);assert(mech.resolve(s,id,d.target).damage>0);assert(ctx.VPQArcadeEffects.get(d.effect));const wrong=mech.targets.find(t=>t!==d.target);assert.equal(mech.resolve(s,id,wrong).damage,0);}if(s.stages)assert.equal(new Set(s.stages.map(t=>t.drug)).size,s.allowed.length);}
const owner=ctx.VPQArcadeOwnerContent;for(const d of ctx.VPQDrugMatchContent.drugs)assert(owner.validate('drug',d));for(const rows of Object.values(ctx.VPQCabinetContent))for(const q of rows)assert(owner.validate('cabinet',q));
const key=Object.keys(ctx.VPQArcadePilots)[0],cfg=ctx.VPQArcadePilots[key],original=cfg.questions[0];
const revised=JSON.parse(JSON.stringify(original));revised.prompt+=' [test override]';assert(owner.validate('boss',revised));owner.accept({version:1,records:{test:{type:'boss',parent:key,record:revised}}});assert.equal(cfg.questions[0].prompt,revised.prompt);assert.equal(cfg.questions[0].id,original.id);
const invalid=JSON.parse(JSON.stringify(revised));invalid.choices[1].text=invalid.choices[0].text;assert.throws(()=>owner.validate('boss',invalid));
console.log('PASS arcade: '+entries.length+' bosses, '+ids.size+' questions, '+mech.scenarios.length+' mechanism scenarios; owner validation and stable IDs.');
