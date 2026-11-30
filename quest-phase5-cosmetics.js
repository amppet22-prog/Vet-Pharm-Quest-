/* Vet Pharm Quest — Phase 5 cosmetic mastery preview.
 * Additive/read-only; existing items and purchase/slot behavior are authoritative.
 * NO reward claims, grants, inventory writes, gates, or enabled payouts.
 */
(function(){
"use strict";
if(window.VPQ_QUEST_COSMETICS)return;
const VERSION="phase5-proposal-v1";
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const TIER_PLAN=Object.freeze([
 {room:"clinpath",tier:"bronze",itemId:"exclusive-0-0"},
 {room:"clinpath",tier:"silver",itemId:"exclusive-1-0"},
 {room:"necropsy",tier:"gold",itemId:"exclusive-2-0"},
 {room:"necropsy",tier:"platinum",itemId:"exclusive-3-0"}
]);
const ROOM_LABELS=Object.freeze({reception:"Reception",treatment:"Treatment Ward",catcorner:"Cat Corner",yardview:"Dog Kennel"});
const isItem=x=>!!x&&typeof x.id==="string"&&typeof x.label==="string"&&typeof x.levelRoom==="string"&&
 Number.isSafeInteger(x.price)&&x.price>=0&&Number.isSafeInteger(x.levelRequired)&&x.levelRequired>=1&&
 typeof x.furnitureKind==="string"&&x.furnitureKind!=="flag";
function audit(items){
 const data=Array.isArray(items)?items:[];
 const byId=new Map(),duplicated=new Set();
 for(const i of data){if(!i||typeof i.id!=="string")continue;if(byId.has(i.id))duplicated.add(i.id);else byId.set(i.id,i)}
 const proposed=[],excluded=[];
 for(const row of TIER_PLAN){
  const item=byId.get(row.itemId);
  if(!isItem(item)||duplicated.has(row.itemId)||!Object.prototype.hasOwnProperty.call(ROOM_LABELS,item.levelRoom)){
   excluded.push({itemId:row.itemId,reason:duplicated.has(row.itemId)?"duplicate":"missing-or-invalid-existing-item"});continue;
  }
  proposed.push({room:row.room,tier:row.tier,itemId:row.itemId,label:item.label,
   levelRequired:item.levelRequired,price:item.price,levelRoom:item.levelRoom,
   furnitureKind:item.furnitureKind,themeGroup:String(item.themeGroup||"")});
 }
 return {version:VERSION,proposed,excluded,catalogCount:data.length};
}
function status(snapshot,items,owned){
 const result=audit(items);
 const roomMap=new Map((Array.isArray(snapshot?.rooms)?snapshot.rooms:[]).map(r=>[r.id,r]));
 const ownedIds=new Set(Array.isArray(owned)?owned:[]);
 const order=["bronze","silver","gold","platinum"];
 return {...result,proposed:result.proposed.map(item=>{
  const r=roomMap.get(item.room);
  // Explicitly never compute an entitlement: full owner-approved mappings are not released.
  const trial=r?.configured===true&&order.indexOf(r.tier)>=order.indexOf(item.tier)&&order.includes(r.tier);
  return {...item,owned:ownedIds.has(item.itemId),illustrativeTierReached:trial,masteryRewardEnabled:false,
   note:"Proposed association only · existing level and coin purchase rules unchanged"};
 })};
}
function render(){
 const base=document.getElementById("vpqQuestPhase4")||document.getElementById("vpqQuestDashboard");
 if(!base)return;
 let el=document.getElementById("vpqQuestCosmetics");
 if(!el){
  el=document.createElement("section");el.id="vpqQuestCosmetics";el.className="card vpqQuestCosmetics";el.setAttribute("aria-label","Optional cosmetic mastery previews");
  base.insertAdjacentElement("afterend",el);
  if(!document.getElementById("vpqQuestCosmeticStyle")){
   const css=document.createElement("style");css.id="vpqQuestCosmeticStyle";
   css.textContent='.vpqQuestCosmetics{border:1px solid #e2d7ef}.vpqQuestCosmetics h3{font-size:15px;margin:0 0 7px;color:#57447b}.vpqQuestCosmetics p{font-size:11px;color:#5e6e82;line-height:1.5}.vpqQuestCosmetics details summary{font-weight:750;cursor:pointer;font-size:12px}.vpqQuestCosmeticItem{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid #eae5f1}.vpqQuestCosmeticItem strong{font-size:12px}.vpqQuestCosmeticItem small{display:block;color:#65738a;font-size:11px}.vpqQuestCosmeticItem em{font-size:11px;color:#6f5a8a;font-style:normal;text-align:right}';
   document.head.appendChild(css);
  }
 }
 const api=window.VPQ_QUESTS;
 const data=status(api?.snapshot?.(),window.VPQ_EXPANDED_ROOM_FURNITURE,api?.cosmeticOwnedIds?.());
 // Read existing owned item IDs from the public UI adapter only; no source-of-truth mutations.
 el.innerHTML='<h3>🎀 Optional Clinic Cosmetics · Future Mastery Ideas</h3>'+
  '<p>Preview of existing catalog items that could be highlighted by future room milestones. These are NOT earned, reserved, free, or newly unlocked. All current level, coin, ownership and placement rules stay exactly as they are.</p>'+
  '<details><summary>View '+data.proposed.length+' existing cosmetic examples</summary>'+
  data.proposed.map(i=>'<div class="vpqQuestCosmeticItem"><span><strong>'+esc(i.label)+'</strong>'+
   '<small>'+esc(i.themeGroup)+' · '+esc(ROOM_LABELS[i.levelRoom])+' · existing level '+i.levelRequired+' requirement · '+i.price+' coins</small></span>'+
   '<em>'+esc(i.room==="clinpath"?"Clinical Pathology":"Pathology")+' · '+esc(i.tier)+'<small>Concept only</small></em></div>').join('')+
  (data.excluded.length?'<p>'+data.excluded.length+' source item(s) could not be verified and were omitted.</p>':'')+
  '</details><p>No avatar rewards, no new furniture, no extra level locks, no redemption controls, and no changes to purchased items. Full room tiers and payouts are still awaiting owner approval.</p>';
}
window.VPQ_QUEST_COSMETICS=Object.freeze({version:VERSION,enabled:false,tierPlan:TIER_PLAN,audit,status,render});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",render,{once:true});else render();
})();
