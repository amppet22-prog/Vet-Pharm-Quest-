'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('../core/battle-engine.js');
require('../content/pilot-encounters.js');
const pilots=globalThis.VPQArcadePilots;
const ids=new Set();
for(const [key,cfg] of Object.entries(pilots)){
 test(key+' content identity and complete independent victory',()=>{
  assert.equal(E.validate(cfg),true);
  for(const q of cfg.questions){assert.ok(!ids.has(q.id));ids.add(q.id);assert.equal(q.choices.length,4);assert.ok(q.hint);}
  let s=E.start(cfg,{sessionId:key,rng:()=>0.41});
  while(s.phase==='question'){
   const q=cfg.questions.find(q=>q.id===s.order[s.cursor]);
   const ev={type:'answer',questionId:q.id,choiceId:q.choices.find(c=>c.grade==='best').id};
   s=E.transition(s,ev,cfg);assert.equal(E.transition(s,ev,cfg),s);
   assert.deepEqual(E.restore(s,cfg),s);
   s=E.transition(s,{type:'next',questionId:q.id},cfg);
  }
  assert.deepEqual(s.outcome,{defeated:true,mastered:true,independentCorrect:cfg.questions.length,total:cfg.questions.length});
  assert.deepEqual(E.restore(s,cfg),s);
 });
 test(key+' assisted victory never grants independent mastery',()=>{
  let s=E.start(cfg,{sessionId:key+'-hint',rng:()=>0.41});
  while(s.phase==='question'){
   const q=cfg.questions.find(q=>q.id===s.order[s.cursor]);
   s=E.transition(s,{type:'hint'},cfg);
   s=E.transition(s,{type:'answer',questionId:q.id,choiceId:q.choices.find(c=>c.grade==='best').id},cfg);
   s=E.transition(s,{type:'next',questionId:q.id},cfg);
  }
  assert.equal(s.outcome.defeated,true);assert.equal(s.outcome.mastered,false);
 });
}
