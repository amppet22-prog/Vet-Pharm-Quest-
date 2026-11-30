/* Vet Pharm Quest — Phase 6 Master Gamer certificate readiness.
 * No certificate is issuable until a frozen owner-approved core curriculum exists.
 * Existing shop decoration ID "certificate" is unrelated and not modified.
 */
(function(){
"use strict";
if(window.VPQ_MASTER_GAMER)return;
const VERSION="certificate-draft-v1";
const escapeHtml=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function eligible(manifest,roomData,receipts){
 if(!manifest||manifest.approved!==true||manifest.enabled!==true||
    typeof manifest.version!=="string"||!/^curriculum-[a-z0-9_.-]{2,90}$/.test(manifest.version)||
    !Array.isArray(manifest.requiredRooms)||manifest.requiredRooms.length===0||
    new Set(manifest.requiredRooms).size!==manifest.requiredRooms.length||
    manifest.requiredRooms.some(x=>typeof x!=="string"||!x))return {eligible:false,reason:"curriculum-not-approved"};
 const rooms=Array.isArray(roomData)?roomData:[];
 const byId=new Map(rooms.map(r=>[r.id,r]));
 const missing=manifest.requiredRooms.filter(id=>{
  const r=byId.get(id);
  return !r||r.configured!==true||r.tier!=="platinum"||r.percent!==100;
 });
 const issued=Array.isArray(receipts)&&receipts.includes("master-gamer:"+manifest.version);
 return {eligible:missing.length===0,reason:missing.length?"required-room-platinum-incomplete":"eligible",
   version:manifest.version,required:manifest.requiredRooms.length,missing,alreadyIssued:issued,
   receiptId:"master-gamer:"+manifest.version};
}
const FROZEN_RELEASE=null; // Explicitly unset. Pilot progress is NOT a certification curriculum.
function status(){
 const rooms=window.VPQ_QUESTS?.snapshot?.().rooms||[];
 return eligible(FROZEN_RELEASE,rooms,[]);
}
function render(){
 const base=document.getElementById("vpqQuestPhase4")||document.getElementById("vpqQuestDashboard");
 if(!base)return;
 let el=document.getElementById("vpqMasterGamer");
 if(!el){
  el=document.createElement("section");el.id="vpqMasterGamer";el.className="card";
  el.setAttribute("aria-label","Master Gamer certificate readiness");
  base.insertAdjacentElement("afterend",el);
 }
 const result=status();
 el.innerHTML='<details><summary style="cursor:pointer;font-size:13px;font-weight:800">🏆 Master Gamer · Future Achievement</summary>'+
  '<p style="font-size:12px;line-height:1.6;color:#56647a">This future in-game achievement will recognize mastery of a frozen core curriculum across required clinic rooms. It is a game accomplishment, not a veterinary degree, NAVLE pass, or professional certification.</p>'+
  '<p style="font-size:12px"><b>Current status:</b> '+escapeHtml(result.eligible?"Eligible for reviewed issuance":"Curriculum requirements not yet finalized")+'</p>'+
  '<p style="font-size:11px;color:#6b7487">No claims or certificate downloads are active. Your existing Hall of Mastery decorative item in the Shop is separate and unchanged.</p></details>';
}
window.VPQ_MASTER_GAMER=Object.freeze({version:VERSION,enabled:false,eligible,status,render,frozenCurriculum:FROZEN_RELEASE});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",render,{once:true});else render();
})();
