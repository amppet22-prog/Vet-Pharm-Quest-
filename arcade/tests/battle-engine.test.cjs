'use strict';
const assert=require('node:assert/strict');
const test=require('node:test');
const E=require('../core/battle-engine.js');
const q=(id)=>({id,prompt:'Fixture '+id,choices:[{id:'a',text:'A',grade:'best',rationale:'Best'},{id:'b',text:'B',grade:'partial',rationale:'Partial'},{id:'c',text:'C',grade:'incorrect',rationale:'Incorrect'},{id:'d',text:'D',grade:'best',rationale:'Equivalent'}]});
const cfg={id:'fixture',revision:'1',bossId:'BB01',mode:'bug-battles',hp:40,questions:[q('q1'),q('q2')]};
const start=()=>E.start(cfg,{sessionId:'test',rng:()=>0});
const answer=(s,choiceId)=>E.transition(s,{type:'answer',questionId:s.order[s.cursor],choiceId},cfg);
const next=s=>E.transition(s,{type:'next',questionId:s.order[s.cursor]},cfg);
test('shuffled choices retain identity and conceal grades before answering',()=>{const s=start();assert.notDeepEqual(s.optionOrder.q1,['a','b','c','d']);assert.ok(E.view(s,cfg).choices.every(c=>!('grade' in c)));assert.equal(answer(s,'d').hp,20)});
test('double submission and stale next are ignored',()=>{const s=answer(start(),'a');assert.equal(answer(s,'a'),s);const n=next(s);assert.equal(next(n),n);assert.equal(n.attempts.length,1)});
test('independent equivalent correct answers master encounter',()=>{const s=next(answer(next(answer(start(),'d')),'a'));assert.deepEqual(s.outcome,{defeated:true,mastered:true,independentCorrect:2,total:2})});
test('hinted correct answer can defeat but cannot master',()=>{let s=E.transition(start(),{type:'hint'},cfg);s=next(answer(next(answer(s,'a')),'a'));assert.equal(s.outcome.defeated,true);assert.equal(s.outcome.mastered,false)});
test('partial and incorrect answers cannot confer mastery',()=>{const s=next(answer(next(answer(start(),'b')),'c'));assert.equal(s.hp,32);assert.equal(s.outcome.mastered,false)});
test('pause and restore preserve feedback and order',()=>{const s=answer(start(),'a');const p=E.transition(s,{type:'pause'},cfg);assert.deepEqual(E.restore(JSON.parse(JSON.stringify(p)),cfg),p);assert.deepEqual(E.transition(p,{type:'resume'},cfg),s)});
test('corrupt snapshots and changed revisions rejected',()=>{const s=answer(start(),'a');assert.throws(()=>E.restore({...s,hp:100},cfg));assert.throws(()=>E.restore(s,{...cfg,revision:'2'}));assert.throws(()=>E.restore({...s,order:['q1','q1']},cfg))});
test('invalid content and empty pools rejected',()=>{assert.throws(()=>E.validate({...cfg,questions:[]}));assert.throws(()=>E.validate({...cfg,questions:[q('q1'),q('q1')]}));assert.throws(()=>E.validate({...cfg,questions:[{...q('q1'),choices:q('q1').choices.filter(c=>c.grade!=='best')}]}))});
test('all three pilot mode identities supported',()=>{for(const mode of ['bug-battles','pathology-pursuit','pharma-fighters'])assert.equal(E.start({...cfg,mode},{sessionId:'test'}).mode,mode)});
test('results snapshot restores and cannot accept another answer',()=>{const s=next(answer(next(answer(start(),'a')),'a'));assert.deepEqual(E.restore(s,cfg),s);assert.equal(answer(s,'a'),s)});

test('unwinnable HP and all-best alternatives rejected',()=>{assert.throws(()=>E.validate({...cfg,hp:41}));assert.throws(()=>E.validate({...cfg,questions:[{...q('q1'),choices:q('q1').choices.filter(c=>c.grade==='best')},q('q2')]}))});
test('all-choice explanations only available after answer',()=>{const s=start();assert.equal(E.view(s,cfg).feedback,null);const f=E.view(answer(s,'b'),cfg).feedback;assert.equal(f.alternatives.length,4);assert.ok(f.alternatives.every(c=>c.rationale&&c.grade));assert.equal(f.damage,8)});

test('difficulty controls damage and attainable HP',()=>{const c={...cfg,hp:45,questions:[{...q('q1'),difficulty:'Basic'},{...q('q2'),difficulty:'Advanced'}]};let s=E.start(c,{sessionId:'weighted',rng:()=>0.99});assert.equal(E.view(s,c).potentialXP,5);s=E.transition(s,{type:'answer',questionId:'q1',choiceId:'a'},c);assert.equal(s.hp,35);assert.deepEqual(E.restore(s,c),s);s=E.transition(s,{type:'next',questionId:'q1'},c);assert.equal(E.view(s,c).potentialXP,20);s=E.transition(s,{type:'answer',questionId:'q2',choiceId:'a'},c);assert.equal(s.hp,0);assert.deepEqual(E.restore(s,c),s);assert.throws(()=>E.validate({...c,hp:46}));});
