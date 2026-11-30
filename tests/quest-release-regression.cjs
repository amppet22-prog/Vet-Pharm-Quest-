/* Vet Pharm Quest — offline phase-7 regression runner.
 * Run: node tests/quest-release-regression.cjs
 * Reads checked-out source only; no network, no browser, no wallet writes.
 */
"use strict";
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),path=require("node:path");
const root=path.resolve(__dirname,"..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const names=["level-themed-furniture.js","necropsy-differential-cases.js","clinpath-interactive-cases.js",
 "quest-mastery-foundation.js","quest-phase4-views.js","quest-phase6-certificate.js","quest-rewards-phase3-dryrun.js"];
for(const p of names)new vm.Script(read(p),{filename:p});
const html=read("index.html");
assert(html.includes('src="quest-mastery-foundation.js?'));
assert(html.includes('src="quest-phase4-views.js?'));
assert(html.includes('src="quest-phase6-certificate.js?'));
assert(!html.includes('src="quest-phase5-cosmetics.js?'),"avoid duplicate cosmetics UI");
assert(!html.includes('src="quest-rewards-phase3-dryrun.js?'),"do not load unsafe payout simulation");
const pos=names.slice(3,6).map(p=>html.indexOf('src="'+p+'?'));
assert(pos.every(x=>x>=0)&&pos[0]<pos[1]&&pos[1]<pos[2],"script order");
const elements={};
const listeners={};
const document={
 readyState:"loading",head:{appendChild(x){elements[x.id]=x}},
 addEventListener(name,fn){(listeners[name]??=[]).push(fn)},
 getElementById(id){return elements[id]||null},
 createElement(tag){return {tag,id:"",innerHTML:"",setAttribute(){},
  parentNode:{insertBefore(x){elements[x.id]=x}},
  insertAdjacentElement(_,x){elements[x.id]=x}}},
 querySelector(){return {focus(){}}}
};
elements.vpqShiftCard={parentNode:{insertBefore(x){elements[x.id]=x}}};
const state={xp:450,coins:160,completed:["historical-case"],upgrades:["exclusive-0-0"],
 rewardLedger:{"study:older-correct":true}};
const originally=JSON.stringify(state);
let writes=0;
const window={};
const context=vm.createContext({window,document,state,persist(){writes++},updateHUD(){},
 LEVEL_THRESH:130,localStorage:{getItem(){return null},setItem(){}},
 console,globalThis:window,Map,Set,Math,JSON});
for(const p of names.slice(0,6))vm.runInContext(read(p),context,{filename:p});
for(const fn of listeners.DOMContentLoaded||[])fn();
assert.equal(window.VPQ_QUESTS.policy.payoutsEnabled,false);
assert.equal(window.VPQ_MASTER_GAMER.enabled,false);
assert.equal(window.VPQ_MASTER_GAMER.status().eligible,false);
assert.equal(window.VPQ_QUEST_PHASE4.verified().length,2);
assert.equal(window.VPQ_QUESTS.roomStatus("clinpath").configured,false);
assert.equal(window.VPQ_QUEST_COSMETICS,undefined);
assert(elements.vpqQuestDashboard&&elements.vpqQuestPhase4&&elements.vpqMasterGamer,"all view cards mount");
assert.equal(JSON.stringify(state),originally,"read-only mounts must not mutate save");
const api=window.VPQ_QUESTS;
const setId="clinpath.exam3.case-decisions-pilot.v1";
const incorrect=api.recordActivity({setId,activityId:"scout",correct:2,total:3});
assert.equal(incorrect.firstMastery,false);
const correct=api.recordActivity({setId,activityId:"scout",correct:3,total:3});
assert.equal(correct.firstMastery,true);
assert.equal(api.recordActivity({setId,activityId:"scout",correct:3,total:3}).firstMastery,false);
assert.equal(api.roomStatus("clinpath").configured,false);
assert.equal(api.details().find(s=>s.id===setId).activities.find(a=>a.id==="scout").mastered,true);
assert.equal(writes,3,"only source graded attempts persist");
assert.equal(state.xp,450);assert.equal(state.coins,160);
assert.deepEqual(state.upgrades,["exclusive-0-0"]);
assert.equal(state.rewardLedger["study:older-correct"],true);
assert.equal(api.recordActivity({setId,activityId:"not-a-case",correct:1,total:1}).ok,false);
const dry={};
vm.runInNewContext(read("quest-rewards-phase3-dryrun.js"),{window:dry,globalThis:dry,console});
const plan=dry.VPQ_QUEST_REWARD_DRYRUN.candidates({
 sets:[{id:"exam.v1",version:"curriculum.v1",mastered:true,difficulty:"standard",rewardApproved:true}],
 rooms:[{id:"clinpath",version:"curriculum.v1",configured:true,percent:100,rewardApproved:true}],
 levels:{rewardApproved:false}});
assert.equal(plan.coinsPending,450);
const wallet={xp:10,coins:25,upgrades:["exclusive-0-0"]};
const first=dry.VPQ_QUEST_REWARD_DRYRUN.simulate(wallet,plan);
assert.equal(first.coinsGranted,450);
assert.equal(dry.VPQ_QUEST_REWARD_DRYRUN.simulate(first.nextState,plan).coinsGranted,0);
assert.equal(wallet.coins,25);
const cert=window.VPQ_MASTER_GAMER.eligible;
const rooms=[{id:"clinpath",configured:true,tier:"platinum",percent:100},
 {id:"necropsy",configured:true,tier:"platinum",percent:100}];
const approved={enabled:true,approved:true,version:"curriculum-v1",requiredRooms:["clinpath","necropsy"]};
assert.equal(cert(null,rooms).eligible,false);
assert.equal(cert(approved,rooms).eligible,true);
assert.equal(cert(approved,rooms.slice(0,1)).eligible,false);
console.log("PASS: static script order; no payout import; read-only UI; pilot mastery/retry; stable wallet/inventory; no false room tier; idempotent dry run; frozen certificate gate.");
console.log("NOT TESTED: browser UI, actual cloud concurrency, multi-device restore, real-world save persistence, production payout.");
