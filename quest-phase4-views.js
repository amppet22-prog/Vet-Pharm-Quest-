/* Vet Pharm Quest Phase 4 — additive read-only course/exam/lecture and room boards.
 * DRAFT: only known Phase 2 pilot activities; never awards coins or XP. */
(function(){
"use strict";
if(window.VPQ_QUEST_PHASE4)return;
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const SOURCE={
 "pathology.exam7.leading-diagnosis-pilot.v1":{
  course:"Pathology",exam:"Exam 7",room:"necropsy",action:"necroCases",
  activities:{"n68-brainstem":{lecture:"68",title:"Brainstem lesion"},
              "n68-feedlot":{lecture:"68",title:"Feedlot calf neurologic case"},
              "n69-white-matter":{lecture:"69",title:"Equine white matter lesion"}}
 },
 "clinpath.exam3.case-decisions-pilot.v1":{
  course:"Clinical Pathology",exam:"Exam 3",room:"clinpath",action:"vpqClinpathGuided",
  activities:{"creamsicle":{lecture:"24",title:"Creamsicle"},
              "reginald":{lecture:"24",title:"Reginald"},
              "scout":{lecture:"24",title:"Scout"}}
 }
};
const TABS=["overview","courses","rooms"];
let tab="overview";
function entryStatus(a){return a.mastered?"Mastered":a.attempted?"Attempted · not yet mastered":"Not yet attempted"}
function row(title,detail,value){
 return '<div class="vpqPhase4Row"><span><strong>'+esc(title)+'</strong><small>'+esc(detail)+'</small></span><em>'+esc(value)+'</em></div>';
}
function verified(){
 const api=window.VPQ_QUESTS;
 if(!api?.details||!api?.snapshot)return [];
 return api.details().flatMap(s=>{
  const scope=SOURCE[s.id];
  if(!scope||s.room!==scope.room||s.activities.length!==Object.keys(scope.activities).length||
     !s.activities.every(a=>Object.prototype.hasOwnProperty.call(scope.activities,a.id)))return [];
  return [{...s,scope}];
 });
}
function courseView(sets){
 if(!sets.length)return '<p>No verified graded curriculum mapping is available yet.</p>';
 const grouped=new Map();
 for(const s of sets){
  const k=s.scope.course+"|"+s.scope.exam;
  if(!grouped.has(k))grouped.set(k,{course:s.scope.course,exam:s.scope.exam,sets:[]});
  grouped.get(k).sets.push(s);
 }
 return [...grouped.values()].map(g=>{
  const lectures=new Map();
  for(const s of g.sets)for(const a of s.activities){
   const d=s.scope.activities[a.id],k=d.lecture;
   if(!lectures.has(k))lectures.set(k,[]);
   lectures.get(k).push({a,title:d.title});
  }
  return '<section class="vpqPhase4Group"><h4>'+esc(g.course)+' · '+esc(g.exam)+'</h4><p class="vpqPhase4Note">Graded pilot evidence only — not overall exam completion.</p>'+
   [...lectures].sort((a,b)=>Number(a[0])-Number(b[0])).map(([lecture,items])=>
    '<details class="vpqPhase4Details"><summary>Lecture '+esc(lecture)+' · '+items.filter(x=>x.a.mastered).length+'/'+items.length+' decisions mastered</summary>'+
    items.map(({a,title})=>row(title,(a.attempts? a.attempts+' recorded attempt(s) · ':'')+
      'Best score: '+(a.best===null?'—':Math.round(a.best)+'%'),entryStatus(a))).join('')+'</details>').join('')+
   '<div class="vpqPhase4Actions"><button type="button" data-modalaction="'+esc(g.sets[0].scope.action)+'">'+
   (g.course==="Clinical Pathology"?"Open Clinical Pathology guided course":"Open Pathology patient cases")+'</button></div>'+
   '</section>';
 }).join('');
}
function roomView(sets){
 const api=window.VPQ_QUESTS;
 const rooms=api?.snapshot?.().rooms||[];
 return rooms.map(r=>{
  const rr=sets.filter(s=>s.room===r.id);
  return '<section class="vpqPhase4Group"><h4>'+esc(r.name)+'</h4>'+
   (r.configured?'<p class="vpqPhase4Note">'+r.complete+'/'+r.total+' required quest sets · '+r.percent+'% · '+esc(r.tier||'No tier')+'</p>':
    '<p class="vpqPhase4Note">Full room mastery mapping pending; no tier or room bonus yet.</p>')+
   (rr.length?rr.map(s=>row(s.title,s.complete+'/'+s.total+' decisions mastered · '+s.percent+'% · pilot',s.mastered?'Pilot mastered':'In progress')).join(''):'<p class="vpqPhase4Note">No verified graded challenges registered yet.</p>')+
   (rr.length?'<p class="vpqPhase4Note">Pilot progress does not qualify for full-room Bronze, Silver, Gold, or Platinum.</p>':'')+
   '</section>';
 }).join('');
}
function overview(sets){
 const total=sets.reduce((n,s)=>n+s.activities.length,0),done=sets.reduce((n,s)=>n+s.activities.filter(a=>a.mastered).length,0);
 return '<p class="vpqPhase4Note">'+done+'/'+total+' verified pilot decisions mastered across '+sets.length+' registered pilot challenge sets. This is NOT overall course completion.</p>'+
  sets.map(s=>row(s.scope.course+' · '+s.scope.exam,s.title,s.complete+'/'+s.total+' mastered')).join('')+
  '<p class="vpqPhase4Note">Every course remains accessible. No new XP or coin bonuses are active.</p>';
}
function render(){
 const base=document.getElementById("vpqQuestDashboard");
 if(!base)return;
 let el=document.getElementById("vpqQuestPhase4");
 if(!el){
  el=document.createElement("section");el.id="vpqQuestPhase4";el.className="card vpqPhase4Card";el.setAttribute("aria-label","Course and room challenge progress");
  base.insertAdjacentElement("afterend",el);
  if(!document.getElementById("vpqPhase4Style")){
   const style=document.createElement("style");style.id="vpqPhase4Style";
   style.textContent='.vpqPhase4Card{border:1px solid #d9d3e8}.vpqPhase4Card h3{font-size:15px;margin:0 0 8px;color:#544478}.vpqPhase4Tabs{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 11px}.vpqPhase4Tabs button{border:1px solid #d6c9e8;border-radius:9px;background:#fff;color:#51456d;padding:8px 12px;font-size:12px;font-weight:750}.vpqPhase4Tabs button[aria-selected=true]{background:#eee6fa;border-color:#8869ad}.vpqPhase4Group{padding:10px;border:1px solid #e2dbec;border-radius:10px;margin:9px 0;background:#fff}.vpqPhase4Group h4{font-size:13px;margin:0 0 5px;color:#4a4275}.vpqPhase4Note{font-size:11px;color:#606c7e;line-height:1.55;margin:6px 0 9px}.vpqPhase4Details{margin:8px 0;border:1px solid #e4dfef;border-radius:9px;padding:9px}.vpqPhase4Details summary{cursor:pointer;font-size:12px;font-weight:750}.vpqPhase4Row{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid #eeeaf3}.vpqPhase4Row strong{font-size:12px}.vpqPhase4Row small{display:block;color:#6d788b;font-size:11px}.vpqPhase4Row em{font-style:normal;font-size:11px;color:#64517c;text-align:right;max-width:48%}';
   style.textContent+='.vpqPhase4Actions{margin-top:9px}.vpqPhase4Actions button{font-size:12px;border-radius:9px;padding:8px 11px;border:1px solid #b8a5d3;background:#f5f0ff;color:#514078;font-weight:700}';
   document.head.appendChild(style);
  }
 }
 const sets=verified();
 const selected=tab==="courses"?courseView(sets):tab==="rooms"?roomView(sets):overview(sets);
 el.innerHTML='<h3>📚 Course Progress & Room Challenges</h3>'+
 '<div class="vpqPhase4Tabs" role="tablist" aria-label="Progress view">'+
 TABS.map(k=>'<button type="button" role="tab" aria-controls="vpqPhase4Panel" aria-selected="'+(tab===k)+'" tabindex="'+(tab===k?'0':'-1')+'" data-vpq-phase4-tab="'+k+'">'+({overview:"Overview",courses:"Courses & exams",rooms:"Room boards"}[k])+'</button>').join('')+'</div>'+
 '<div id="vpqPhase4Panel" role="tabpanel">'+selected+'</div>';
 window.VPQ_QUEST_COSMETICS?.render?.();
}
document.addEventListener("click",e=>{
 const b=e.target.closest?.("[data-vpq-phase4-tab]");
 if(!b||!document.getElementById("vpqQuestPhase4")?.contains(b))return;
 const next=b.getAttribute("data-vpq-phase4-tab");
 if(!TABS.includes(next))return;
 tab=next;render();
 document.querySelector("#vpqQuestPhase4 [data-vpq-phase4-tab='"+next+"']")?.focus();
});
document.addEventListener("keydown",e=>{
 const active=e.target?.closest?.("#vpqQuestPhase4 [data-vpq-phase4-tab]");
 if(!active||!["ArrowRight","ArrowLeft","Home","End"].includes(e.key))return;
 const current=TABS.indexOf(active.getAttribute("data-vpq-phase4-tab"));
 if(current<0)return;
 e.preventDefault();
 tab=e.key==="Home"?TABS[0]:e.key==="End"?TABS[TABS.length-1]:
  TABS[(current+(e.key==="ArrowRight"?1:-1)+TABS.length)%TABS.length];
 render();
 document.querySelector("#vpqQuestPhase4 [data-vpq-phase4-tab='"+tab+"']")?.focus();
});
window.VPQ_QUEST_PHASE4=Object.freeze({render,verified,version:"phase4-pilot-v1"});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",render,{once:true});else render();
})();
