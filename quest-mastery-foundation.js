/* Vet Pharm Quest quest/mastery foundation. DRAFT: bonuses disabled until audited. */
(function(){
"use strict";
if(window.VPQ_QUESTS)return;
if(typeof state==="undefined"||typeof persist!=="function"||typeof updateHUD!=="function")return;
const VERSION="2026-11-29-foundation";
const TIERS=Object.freeze([{id:"bronze",at:25,coins:50},{id:"silver",at:50,coins:75},{id:"gold",at:75,coins:100},{id:"platinum",at:100,coins:125}]);
const POLICY=Object.freeze({standardSetCoins:100,advancedSetCoins:200,roomTotalTierCoins:350,tenLevelCoins:100,passPercent:80,payoutsEnabled:false,educationIsFree:true,reviewBonusEnabled:false});
const ROOMS=Object.freeze([{id:"pharmacy",name:"Pharmacology"},{id:"clinpath",name:"Clinical Pathology"},{id:"imaging",name:"Diagnostic Imaging"},{id:"necropsy",name:"Pathology & Necropsy"},{id:"isolation",name:"One Health"},{id:"surgery",name:"Surgery Suite"},{id:"farm",name:"Barn & Field"},{id:"study",name:"NAVLE Study Center"}]);
const registry=new Map(),ids=new Set(ROOMS.map(r=>r.id));
const valid=s=>typeof s==="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{1,119}$/.test(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function store(){
 if(!state.questProgress||typeof state.questProgress!=="object"||Array.isArray(state.questProgress))state.questProgress={version:1,activities:{},milestones:{}};
 const p=state.questProgress;
 if(!p.activities||typeof p.activities!=="object"||Array.isArray(p.activities))p.activities={};
 if(!p.milestones||typeof p.milestones!=="object"||Array.isArray(p.milestones))p.milestones={};
 return p;
}
/* Dashboards are read-only: do not create questProgress while inspecting a legacy account. */
function readStore(){
 const p=state.questProgress;
 if(!p||typeof p!=="object"||Array.isArray(p))return {activities:{},milestones:{}};
 return {activities:p.activities&&typeof p.activities==="object"&&!Array.isArray(p.activities)?p.activities:{},
  milestones:p.milestones&&typeof p.milestones==="object"&&!Array.isArray(p.milestones)?p.milestones:{}};
}
function registerSet(spec){
 if(!spec||!valid(spec.id)||!ids.has(spec.room)||!["standard","advanced"].includes(spec.difficulty)||!Array.isArray(spec.activityIds)||!spec.activityIds.length||spec.activityIds.some(id=>!valid(id))||new Set(spec.activityIds).size!==spec.activityIds.length)return {ok:false,reason:"invalid-manifest"};
 if(registry.has(spec.id))return {ok:false,reason:"duplicate-id"};
 registry.set(spec.id,Object.freeze({id:spec.id,room:spec.room,title:String(spec.title||spec.id).slice(0,120),course:String(spec.course||""),difficulty:spec.difficulty,version:String(spec.version||"1"),activityIds:Object.freeze([...spec.activityIds]),required:spec.required!==false,passPercent:Math.max(80,Math.min(100,Number(spec.passPercent)||80))}));
 render();return {ok:true,id:spec.id};
}
function status(id){
 const spec=registry.get(id);if(!spec)return null;
 const p=readStore();const complete=spec.activityIds.filter(k=>p.activities[spec.id+":"+k]?.mastered).length;
 return {id:spec.id,room:spec.room,title:spec.title,complete,total:spec.activityIds.length,percent:Math.round(100*complete/spec.activityIds.length),mastered:complete===spec.activityIds.length,coins:spec.difficulty==="advanced"?200:100};
}
function recordActivity(input){
 if(!input||!valid(input.setId)||!valid(input.activityId))return {ok:false,reason:"invalid-id"};
 const spec=registry.get(input.setId);
 if(!spec||!spec.activityIds.includes(input.activityId))return {ok:false,reason:"not-registered"};
 if(!Number.isInteger(input.correct)||!Number.isInteger(input.total)||input.total<1||input.correct<0||input.correct>input.total)return {ok:false,reason:"invalid-score"};
 const p=store(),k=spec.id+":"+input.activityId,prior=p.activities[k]||{best:0,mastered:false,attempts:0};
 const score=100*input.correct/input.total,first=score>=spec.passPercent&&!prior.mastered;
 p.activities[k]={best:Math.max(prior.best,score),mastered:prior.mastered||score>=spec.passPercent,attempts:prior.attempts+1};
 persist();render();
 return {ok:true,firstMastery:first,setStatus:status(spec.id),coinsGranted:0,xpGranted:0,reason:"payouts-disabled"};
}
/* Phase 2 pilot: source-verified modules only, registered AFTER the underlying data files load.
 * These track graded decisions, not complete diagnostic proficiency or clinical certification.
 * No bonus rewards are enabled. New sets cannot reinterpret existing earned XP. */
function registerPhase2Pilots(){
 const pathology=["n68-brainstem","n68-feedlot","n69-white-matter"];
 const p=window.VPQ_NECROPSY_DIFFERENTIAL_CASES?.cases;
 if(Array.isArray(p)&&pathology.every(id=>p.some(c=>c.id===id&&Array.isArray(c.options)&&c.options.some(o=>o.role==="best")))){
  registerSet({id:"pathology.exam7.leading-diagnosis-pilot.v1",room:"necropsy",title:"Exam 7 · Leading diagnosis decisions (pilot)",course:"Pathology Exam 7",difficulty:"standard",activityIds:pathology,passPercent:80,required:false,version:"pilot-2026-11-v1"});
 }
 const clinpath=["creamsicle","reginald","scout"];
 const cases=window.VPQ_CLINPATH_CASES?.cases||window.VPQ_CLINPATH_INTERACTIVE_CASES?.cases;
 if(Array.isArray(cases)&&clinpath.every(id=>cases.some(c=>c.id===id&&Array.isArray(c.steps)&&c.steps.length>=3&&c.steps.every(q=>Number.isInteger(q.answer)&&Array.isArray(q.options)&&q.answer<q.options.length)))){
  registerSet({id:"clinpath.exam3.case-decisions-pilot.v1",room:"clinpath",title:"Exam 3 · Case decision rounds (pilot)",course:"Clinical Pathology Exam 3",difficulty:"standard",activityIds:clinpath,passPercent:80,required:false,version:"pilot-2026-11-v1"});
 }
}
function roomStatus(id){
 if(!ids.has(id))return null;
 const required=[...registry.values()].filter(s=>s.room===id&&s.required);
 if(!required.length)return {configured:false,percent:null,complete:0,total:0,tier:null};
 const done=required.filter(s=>status(s.id).mastered).length,pct=Math.round(100*done/required.length);
 return {configured:true,percent:pct,complete:done,total:required.length,tier:[...TIERS].reverse().find(t=>pct>=t.at)?.id||null};
}
/* Read-only Phase 4 scope: only registered, verified activity IDs.
 * Missing curricula are absent, never inferred from legacy XP. */
function details(){
 const p=readStore();
 return [...registry.values()].map(s=>({
  id:s.id,room:s.room,title:s.title,course:s.course,version:s.version,
  difficulty:s.difficulty,required:s.required,passPercent:s.passPercent,
  ...status(s.id),
  activities:s.activityIds.map(id=>{
   const v=p.activities[s.id+":"+id];
   return {id,attempted:!!v&&Number(v.attempts)>0,mastered:!!v?.mastered,
     attempts:Number.isSafeInteger(v?.attempts)&&v.attempts>=0?v.attempts:0,
     best:Number.isFinite(v?.best)?Math.min(100,Math.max(0,v.best)):null};
  })
 }));
}
function snapshot(){
 const xp=Number(state.xp)||0;
 return {version:VERSION,xp,coins:Number(state.coins)||0,level:Math.floor(xp/(typeof LEVEL_THRESH==="number"?LEVEL_THRESH:130))+1,
 historicalFirstCorrect:Object.keys(state.rewardLedger||{}).filter(k=>k.startsWith("study:")).length,
 historicalCases:Array.isArray(state.completed)?state.completed.length:0,
 sets:[...registry.keys()].map(status),
 rooms:ROOMS.map(r=>({...r,...roomStatus(r.id)})),payoutsEnabled:false};
}
function render(){
 const el=document.getElementById("vpqQuestDashboard");if(!el)return;
 const x=snapshot();
 window.VPQ_QUEST_PHASE4?.render?.();
 const pilotRows=x.sets.map(s=>'<div class="vpqQuestRow"><span><strong>'+esc(s.title)+'</strong><small>'+s.complete+'/'+s.total+' graded decisions mastered · '+s.percent+'% · pilot, no bonuses</small></span><em>'+(s.mastered?'Mastered':'In progress')+'</em></div>').join("");
 const rows=x.rooms.map(r=>'<div class="vpqQuestRow"><span><strong>'+esc(r.name)+'</strong><small>'+(r.configured?r.complete+"/"+r.total+" sets · "+r.percent+"%":"Awaiting verified case-set mapping")+'</small></span><em>'+(r.tier?esc(r.tier):"Not yet graded")+'</em></div>').join("");
 el.innerHTML='<div class="vpqQuestTotals"><span><b>'+x.xp+'</b><small>Shared XP</small></span><span><b>'+x.coins+'</b><small>Shared coins</small></span><span><b>'+x.level+'</b><small>Player level</small></span></div><p class="vpqQuestNote">Existing records: '+x.historicalFirstCorrect+' first-mastered study questions and '+x.historicalCases+' completed cases. Previous activity is not assigned to room tiers without evidence.</p><details><summary>🏅 Room mastery and challenges</summary>'+rows+(pilotRows?'<h4 style="margin:12px 0 4px;font-size:13px">Graded pilot challenges</h4>'+pilotRows:'')+'<p class="vpqQuestNote">Bronze 25% · Silver 50% · Gold 75% · Platinum 100%. Milestone bonuses will activate after a tested mapping and owner approval.</p></details>';
}
function mount(){
 const next=document.getElementById("vpqShiftCard");if(!next||document.getElementById("vpqQuestDashboard"))return;
 const el=document.createElement("section");el.id="vpqQuestDashboard";el.className="card vpqQuestCard";el.setAttribute("aria-label","Hospital mastery and quest progress");next.parentNode.insertBefore(el,next);
 const css=document.createElement("style");css.id="vpqQuestFoundationStyle";css.textContent='.vpqQuestCard{border:2px solid #d7c7e9}.vpqQuestCard:before{content:"🏅 Quest Progress & Room Mastery";display:block;font-weight:850;font-size:16px;margin-bottom:10px;color:#654e8d}.vpqQuestTotals{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.vpqQuestTotals span{background:#fbf6ff;border:1px solid #e6d9ef;border-radius:11px;padding:8px 5px;text-align:center}.vpqQuestTotals b{display:block;font-size:18px;color:#57417e}.vpqQuestTotals small{font-size:10px;color:#66718d}.vpqQuestNote{font-size:11px;color:#53627a;line-height:1.5;margin-top:9px}.vpqQuestRow{display:flex;justify-content:space-between;gap:9px;padding:8px 0;border-bottom:1px solid #ebe5f2}.vpqQuestRow strong{font-size:12px}.vpqQuestRow small{display:block;color:#738098;font-size:10px}.vpqQuestRow em{font-size:10px;font-style:normal;text-transform:capitalize;color:#74618e;white-space:nowrap}';document.head.appendChild(css);render();
}
window.VPQ_QUESTS=Object.freeze({version:VERSION,tiers:TIERS,policy:POLICY,rooms:ROOMS,registerSet,recordActivity,status,roomStatus,snapshot,details,render,trackMasteredQuestion:render});
registerPhase2Pilots();
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();