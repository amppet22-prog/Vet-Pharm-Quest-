/* Vet Pharm Quest — Phase 3 reward planner, DRY RUN ONLY.
 * Not imported by index.html. No state, wallet, cloud or DOM mutation.
 * Candidate milestones are proposals until manifest and owner release gates pass.
 * Cloud conflicts are NOT solved by a local one-time ledger.
 */
(function(root){
"use strict";
const RULES=Object.freeze({standard:100,advanced:200,bronze:50,silver:75,gold:100,platinum:125,levelTenth:100});
const TIER_ORDER=["bronze","silver","gold","platinum"];
const own=(x,k)=>Object.prototype.hasOwnProperty.call(x,k);
const idOk=x=>typeof x==="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{1,119}$/.test(x);
const amountOk=x=>Number.isSafeInteger(x)&&x>=0;
const copy=x=>JSON.parse(JSON.stringify(x));
function candidates(input){
 const sets=Array.isArray(input?.sets)?input.sets:[];
 const rooms=Array.isArray(input?.rooms)?input.rooms:[];
 const ledger=input?.ledger&&typeof input.ledger==="object"&&!Array.isArray(input.ledger)?input.ledger:{};
 const found=new Set(),out=[],rejected=[];
 function put(key,coins,source){
  if(!idOk(key)||!amountOk(coins)||found.has(key)){rejected.push({key,reason:"invalid-or-duplicate"});return;}
  found.add(key);
  if(own(ledger,key)){out.push({key,coins,source,claimed:true});return;}
  out.push({key,coins,source,claimed:false});
 }
 // NEVER derive payment eligibility from a mastered pilot by itself. Signed-off manifest required.
 for(const s of sets){
  if(!s||s.rewardApproved!==true||s.mastered!==true||!idOk(s.id)||!idOk(s.version)||!["standard","advanced"].includes(s.difficulty)){continue;}
  put("quest:set:"+s.version+":"+s.id,RULES[s.difficulty],"set");
 }
 for(const r of rooms){
  if(!r||r.rewardApproved!==true||r.configured!==true||!idOk(r.id)||!idOk(r.version)||!Number.isFinite(r.percent))continue;
  // Tier claims are independent: reaching 100% yields 50+75+100+125 once, never 350 extra.
  for(const t of TIER_ORDER){
   const threshold={bronze:25,silver:50,gold:75,platinum:100}[t];
   if(r.percent>=threshold)put("quest:room:"+r.version+":"+r.id+":"+t,RULES[t],"room");
  }
 }
 // No retroactive level payouts unless separately signed off. baselineLevel frozen at activation.
 const lev=input?.levels;
 if(lev?.rewardApproved===true&&Number.isSafeInteger(lev.baselineLevel)&&lev.baselineLevel>=1&&
    Number.isSafeInteger(lev.previousLevel)&&Number.isSafeInteger(lev.currentLevel)&&
    lev.previousLevel>=lev.baselineLevel&&lev.currentLevel>=lev.previousLevel&&
    idOk(lev.version)){
   for(let n=Math.max(10,Math.ceil((lev.previousLevel+1)/10)*10);n<=lev.currentLevel&&n<=100000;n+=10){
    put("quest:level:"+lev.version+":"+n,RULES.levelTenth,"level");
   }
 }
 return {candidates:out,rejected,coinsPending:out.filter(x=>!x.claimed).reduce((sum,x)=>sum+x.coins,0)};
}
function simulate(snapshot,plan){
 // Pure local rehearsal: does not persist, refresh HUD, or touch real wallet.
 if(!snapshot||!amountOk(snapshot.coins)||!Array.isArray(plan?.candidates))return {ok:false,reason:"invalid-input"};
 const next=copy(snapshot);
 if(!next.questProgress||typeof next.questProgress!=="object"||Array.isArray(next.questProgress))next.questProgress={version:1,activities:{},milestones:{}};
 if(!next.questProgress.milestones||typeof next.questProgress.milestones!=="object"||Array.isArray(next.questProgress.milestones))next.questProgress.milestones={};
 const ledger=next.questProgress.milestones;
 const seen=new Set(),awarded=[];
 for(const c of plan.candidates){
  if(!c||!idOk(c.key)||!Object.values(RULES).includes(c.coins)||seen.has(c.key))return {ok:false,reason:"invalid-or-duplicate-candidate"};
  seen.add(c.key);
  if(!["set","room","level"].includes(c.source)||!c.key.startsWith("quest:"+c.source+":"))return {ok:false,reason:"invalid-source"};
  if(own(ledger,c.key))continue;
  if(!Number.isSafeInteger(next.coins+c.coins))return {ok:false,reason:"wallet-overflow"};
  next.coins+=c.coins;
  ledger[c.key]={coins:c.coins,kind:c.source,version:1};
  awarded.push({key:c.key,coins:c.coins});
 }
 return {ok:true,coinsGranted:awarded.reduce((a,x)=>a+x.coins,0),awarded,nextState:next,simulationOnly:true};
}
root.VPQ_QUEST_REWARD_DRYRUN=Object.freeze({rules:RULES,candidates,simulate,enabled:false,version:"phase3-dryrun-v1"});
})(typeof window!=="undefined"?window:globalThis);
