/* Pure native arcade state engine. No DOM, storage, account or reward side effects. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.VPQArcadeEngine=api;})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const VERSION=1;
const MODES=['bug-battles','pathology-pursuit','pharma-fighters'];
const GRADES=['best','partial','incorrect','harmful'];
const TIERS=Object.freeze({Basic:Object.freeze({hp:10,xp:5}),Applied:Object.freeze({hp:20,xp:10}),Advanced:Object.freeze({hp:35,xp:20})});
const tier=q=>TIERS[q.difficulty||'Applied'];
const damageFor=(q,grade)=>grade==='best'?tier(q).hp:grade==='partial'?Math.floor(tier(q).hp*.4):0;
const fail=m=>{throw new Error(m)};
const str=x=>typeof x==='string'&&x.trim().length>0;
const clone=x=>JSON.parse(JSON.stringify(x));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function validate(config){
 if(!config||!str(config.id)||!str(config.revision)||!str(config.bossId)||!MODES.includes(config.mode))fail('Invalid encounter identity');
 if(!Number.isInteger(config.hp)||config.hp<1||config.hp>10000)fail('Invalid boss HP');
 if(!Array.isArray(config.questions)||!config.questions.length)fail('Empty question pool');
 if(config.questions.some(q=>!q||(q.difficulty!==undefined&&!Object.hasOwn(TIERS,q.difficulty))))fail('Invalid difficulty');
 if(config.hp>config.questions.reduce((sum,q)=>sum+tier(q).hp,0))fail('Boss HP exceeds attainable damage');
 const ids=new Set();
 for(const q of config.questions){
  if(!q||!str(q.id)||ids.has(q.id)||!str(q.prompt)||!Array.isArray(q.choices)||q.choices.length<2)fail('Invalid or duplicate question');
  ids.add(q.id);const choices=new Set();
  for(const c of q.choices){if(!c||!str(c.id)||choices.has(c.id)||!str(c.text)||!GRADES.includes(c.grade)||!str(c.rationale))fail('Invalid or duplicate choice');choices.add(c.id)}
  if(!q.choices.some(c=>c.grade==='best'))fail('Question needs a best answer');
  if(q.choices.every(c=>c.grade==='best'))fail('Question needs a non-best alternative');
 }
 return true;
}
function shuffle(items,rng){const a=items.slice();for(let i=a.length-1;i>0;i--){const v=rng();if(!Number.isFinite(v)||v<0||v>=1)fail('Invalid RNG');const j=Math.floor(v*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function start(config,{rng=Math.random,practice=true,sessionId}={}){
 validate(config);if(!str(sessionId)||typeof practice!=='boolean')fail('Session identity and practice flag required');
 return {version:VERSION,sessionId,encounterId:config.id,revision:config.revision,mode:config.mode,bossId:config.bossId,practice,phase:'question',hp:config.hp,maxHp:config.hp,cursor:0,order:shuffle(config.questions.map(q=>q.id),rng),optionOrder:Object.fromEntries(config.questions.map(q=>[q.id,shuffle(q.choices.map(c=>c.id),rng)])),attempts:[],hinted:false,feedback:null,outcome:null};
}
function question(state,config){return config.questions.find(q=>q.id===state.order[state.cursor])}
function result(state,config){const independent=new Set(state.attempts.filter(a=>a.grade==='best'&&!a.assisted).map(a=>a.questionId));return {defeated:state.hp===0,mastered:state.hp===0&&config.questions.every(q=>independent.has(q.id)),independentCorrect:independent.size,total:config.questions.length}}
function transition(state,event,config){
 if(!state||!event||state.encounterId!==config.id||state.revision!==config.revision)return state;
 if(event.type==='pause'&&['question','feedback'].includes(state.phase))return {...state,phase:'paused',resumePhase:state.phase};
 if(event.type==='resume'&&state.phase==='paused'){const {resumePhase,...rest}=state;return {...rest,phase:resumePhase}}
 if(state.phase==='question'&&event.type==='hint')return {...state,hinted:true};
 if(state.phase==='question'&&event.type==='answer'){
  const q=question(state,config);if(!q||event.questionId!==q.id)return state;
  const c=q.choices.find(x=>x.id===event.choiceId);if(!c)return state;
  const damage=Math.min(state.hp,damageFor(q,c.grade));const attempt={questionId:q.id,choiceId:c.id,grade:c.grade,assisted:state.hinted,damage};
  return {...state,hp:state.hp-damage,phase:'feedback',attempts:[...state.attempts,attempt],feedback:{...attempt,rationale:c.rationale}};
 }
 if(state.phase==='feedback'&&event.type==='next'){
  if(event.questionId!==state.order[state.cursor])return state;
  if(state.cursor+1>=state.order.length){const next={...state,phase:'results',feedback:null};return {...next,outcome:result(next,config)}}
  return {...state,phase:'question',cursor:state.cursor+1,feedback:null,hinted:false};
 }
 return state;
}
function view(state,config){
 if(state.phase==='results')return {phase:state.phase,outcome:clone(state.outcome)};
 const q=question(state,config);if(!q)return {phase:state.phase};
 return {phase:state.phase,questionId:q.id,prompt:q.prompt,difficulty:q.difficulty||'Applied',potentialDamage:tier(q).hp,potentialXP:tier(q).xp,choices:state.optionOrder[q.id].map(id=>{const c=q.choices.find(x=>x.id===id);return {id:c.id,text:c.text}}),feedback:state.feedback?{...clone(state.feedback),alternatives:state.optionOrder[q.id].map(id=>{const c=q.choices.find(x=>x.id===id);return {id:c.id,text:c.text,grade:c.grade,rationale:c.rationale}})}:null,hp:state.hp,maxHp:state.maxHp,cursor:state.cursor,total:state.order.length};
}
function restore(snapshot,config){
 validate(config);const s=clone(snapshot);
 if(!s||s.version!==VERSION||s.encounterId!==config.id||s.revision!==config.revision||s.mode!==config.mode||s.bossId!==config.bossId||!str(s.sessionId)||typeof s.practice!=='boolean')fail('Incompatible snapshot');
 const qids=config.questions.map(q=>q.id);const permutation=(a,b)=>Array.isArray(a)&&a.length===b.length&&new Set(a).size===b.length&&a.every(x=>b.includes(x));
 if(!permutation(s.order,qids)||!s.optionOrder||!config.questions.every(q=>permutation(s.optionOrder[q.id],q.choices.map(c=>c.id))))fail('Invalid saved order');
 if(!Number.isInteger(s.cursor)||s.cursor<0||s.cursor>=s.order.length||!Array.isArray(s.attempts)||typeof s.hinted!=='boolean')fail('Invalid saved cursor');
 const phase=s.phase==='paused'?s.resumePhase:s.phase;
 if(!['question','feedback','results'].includes(phase)||(s.phase==='paused'&&phase==='results'))fail('Invalid saved phase');
 const count=s.cursor+(phase==='question'?0:1);
 if(s.attempts.length!==count||(phase==='results'&&count!==s.order.length))fail('Invalid saved attempt count');
 let hp=config.hp;let last=null;
 for(let i=0;i<count;i++){const a=s.attempts[i],q=config.questions.find(q=>q.id===s.order[i]),c=q.choices.find(c=>c.id===a?.choiceId);if(!c||a.questionId!==q.id||a.grade!==c.grade||typeof a.assisted!=='boolean')fail('Invalid saved attempt');const damage=Math.min(hp,damageFor(q,c.grade));if(a.damage!==damage)fail('Invalid saved damage');hp-=damage;last={...a,rationale:c.rationale}}
 if(s.hp!==hp||s.maxHp!==config.hp)fail('Invalid saved HP');
 if(phase==='feedback'&&(!same(s.feedback,last)||s.hinted!==last.assisted))fail('Invalid saved feedback');
 if(phase!=='feedback'&&s.feedback!==null)fail('Unexpected feedback');
 if(phase==='results'?!same(s.outcome,result(s,config)):s.outcome!==null)fail('Invalid saved outcome');
 return s;
}
return Object.freeze({VERSION,TIERS,validate,start,transition,view,restore});
});
