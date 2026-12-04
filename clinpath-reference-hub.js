/* One clear route through the Clinical Pathology learning references.
   A single delegated handler connects existing modules without copying content or state. */
window.VPQ_CLINPATH_REFERENCE_HUB=(function(){
'use strict';
let api=null;
const route={
  hub:()=>open(),
  apply:()=>open('apply'),
  bench:()=>window.VPQ_CLINPATH_BENCH?.open?.(),
  master:()=>window.VPQ_CLINPATH_MASTER?.home?.(),
  idlab:()=>window.VPQ_ID_LAB?.open?.({backLabel:'Clinical Pathology map',onBack:()=>open()}),
  cytology:()=>window.VPQ_CYTOLOGY_UNIT?.open?.({backLabel:'Clinical Pathology map',onBack:()=>open()}),
  exam1:()=>window.VPQ_CLINPATH_EXAM1_UNIT?.open?.({backLabel:'Clinical Pathology map',onBack:()=>open()}),
  exam2:()=>window.VPQ_CLINPATH_EXAM2_UNIT?.open?.({backLabel:'Clinical Pathology map',onBack:()=>open()}),
  exam2cases:()=>window.VPQ_CLINPATH_EXAM2_UNIT?.open?.({backLabel:'Case Center',onBack:()=>open('apply')}),
  exam3:()=>window.VPQ_CLINPATH_EXAM3_UNIT?.open?.({backLabel:'Clinical Pathology map',onBack:()=>open()}),
  exam3cases:()=>window.VPQ_CLINPATH_EXAM3_UNIT?.open?.({backLabel:'Case Center',onBack:()=>open('apply')}),
  exam4:()=>window.VPQ_CLINPATH_EXAM4_UNIT?.open?.({backLabel:'Clinical Pathology map',onBack:()=>open()}),
  exam4cases:()=>window.VPQ_CLINPATH_EXAM4_UNIT?.open?.({backLabel:'Case Center',onBack:()=>open('apply')}),
  exam1cases:()=>window.VPQ_CLINPATH_EXAM1_UNIT?.open?.({backLabel:'Case Center',onBack:()=>open('apply')}),
  final:()=>window.VPQ_CLINPATH_FINAL_UNIT?.open?.({backLabel:'Clinical Pathology map',onBack:()=>open()}),
  atlas:()=>window.VPQ_CLINPATH_VISUAL_ATLAS?.menu?.(),
  smear:()=>window.VPQ_BLOOD_SMEAR_LAB?.menu?.(),
  cells:()=>window.VPQ_BLOOD_SMEAR_LAB?.reference?.(),
  advanced:()=>window.VPQ_ADVANCED_LAB?.home?.(),
  rounds:()=>window.VPQ_CLINPATH_DIAGNOSTIC_ROUNDS?.home?.(),
  learn:()=>window.VPQ_CLINPATH_GUIDED?.home?.(),
  cases:()=>api?.openCases?.('Clinical Pathology'),
  referral:()=>window.VPQ_CLINPATH_REFERRAL_LIBRARY?.home?.(),
  interactive:()=>window.VPQ_CLINPATH_INTERACTIVE_CASES?.menu?.(),
  workups:()=>window.VPQ_CLINPATH_MULTISTAGE?.home?.(),
  editor:()=>window.VPQ_ATLAS_EDITOR?.editor?.('plateletclump','visual'),
  newcell:()=>window.VPQ_CONTENT_STUDIO?.addNew?.(),
  report:()=>window.VPQ_CLINPATH_REPORT_ACADEMY?.open?.('start'),
  dxmaster:()=>window.VPQ_DIAGNOSTIC_MASTER?.home?.(),
  species:()=>window.VPQ_CLINPATH_SPECIES_GUIDE?.open?.('cbc','dog'),
  stationbank:()=>window.VPQ_STATION_BANK?.open?.({backLabel:'Start Here map',onBack:()=>open()}),
  ward:()=>window.VPQ_CLINPATH_WARD_ROUNDS?.home?.(),
  cytocases:()=>window.VPQ_CYTOLOGY_UNIT?.open?.({backLabel:'Case Center',onBack:()=>open('apply')}),
  finalcases:()=>window.VPQ_CLINPATH_FINAL_UNIT?.open?.({backLabel:'Case Center',onBack:()=>open('apply')}),
  urineatlas:()=>{const a=window.VPQ_CLINPATH_VISUAL_ATLAS;if(!a)return;a.menu();try{api.body.querySelector('[data-cpv-group="Urine cells"]')?.click()}catch(e){}}
};
function open(only){
 if(!api)return;
 /* Owner request (Dec 2026): one clear Start Here. Five destinations — Learn · Recognize · Perform · Apply · Review —
    each tile says when to use it, so similar-looking resources are not presented as equal choices. */
 const tile=(key,icon,title,when)=>'<button type="button" data-cph-nav="'+key+'" style="display:block;min-height:84px;text-align:left;border:1px solid #c9d8ec;border-radius:12px;background:#fff;padding:10px 12px;white-space:normal;width:100%"><span style="display:block;font-weight:800;font-size:14px;color:#24395c">'+icon+' '+title+'</span><span style="display:block;margin-top:4px;font-size:12px;line-height:1.45;color:#4f6280">'+when+'</span></button>';
 const section=(num,icon,title,verb,bg,bd,tiles)=>'<section style="margin:0 0 12px;padding:11px 12px;border:1px solid '+bd+';border-radius:14px;background:'+bg+'"><h3 style="margin:0 0 2px;font-size:16px;color:#234672">'+num+' · '+icon+' '+title+'</h3><p style="margin:0 0 8px;font-size:12.5px;color:#4f6280">'+verb+'</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:8px">'+tiles.join('')+'</div></section>';
 const soon=(t,d)=>'<div style="min-height:84px;border:1px dashed #c9d3e0;border-radius:12px;padding:10px 12px;color:#7a8799;font-size:12px"><b style="display:block;font-size:14px">'+t+'</b>'+d+'</div>';
 const apply=section(1,'🩺','Guided → independent','Start at the top if you\'re new to a topic; the bottom is closest to the exam.','#fffaf3','#f0dcc0',[
  tile('interactive','📋','1 · Guided lecture cases','Short step-by-step cases tied to one lecture (Exams 1–4). Easiest.'),
  tile('workups','🧪','2 · Guided interpretation','Six CBC + chemistry patients: why abnormalities occur together.'),
  tile('ward','🛏️','3 · Treatment Ward rechecks','Is the patient improving? What to monitor next.'),
  tile('cases','🐾','4 · Integrated hospital patients','Mixed cases pulled from across the hospital.'),
  tile('referral','🩺','5 · Independent referral cases','Full panels on your own; rank three differentials. Hardest — exam practice.')])+
 section(2,'🎓','Each exam\'s own cases','The professors\' lecture cases, worked step by step inside each exam unit.','#f8fbff','#d6e3f2',[
  tile('exam1cases','🩸','Exam 1 · Dr. Harvey\'s anemia cases','6 cases.'),
  tile('exam2cases','⚪','Exam 2 · Dr. Harvey\'s leukocyte & hemostasis cases','15 cases.'),
  tile('exam3cases','🫘','Exam 3 · Dr. Parsley\'s & Dr. Swan\'s cases','13 cases: liver, muscle, pancreas, kidney.'),
  tile('exam4cases','🧪','Exam 4 · acid–base, electrolyte & endocrine cases','18 cases: Parsley, Swan, Helmer.'),
  tile('cytocases','🔬','Exam 5 · Dr. Andersson\'s cytology cases','21 aspirate and fluid cases.'),
  tile('finalcases','🧾','Final · Dr. Helmer\'s comprehensive cases','6 whole-panel cases.')]);
 if(only==='apply')return api.showModal('🩺 Clinical Case Center','<div class="buttonrow" style="margin-bottom:8px"><button type="button" data-cph-nav="hub">← Start Here</button><button type="button" data-cph-nav="bench">🔬 Cases by machine</button></div><p style="margin:0 0 8px">Every patient case in one place. Want cases about one machine (coag, blood gas, urine…)? Use <b>Cases by machine</b>.</p>'+apply);
 const hero=(key,icon,title,sub,bg,bd,fg)=>'<button type="button" data-cph-nav="'+key+'" style="display:block;text-align:left;width:100%;min-height:112px;padding:14px 16px;border:2px solid '+bd+';border-radius:16px;background:'+bg+';white-space:normal"><span style="display:block;font-size:19px;font-weight:900;color:'+fg+'">'+icon+' '+title+'</span><span style="display:block;margin-top:5px;font-size:13px;line-height:1.45;color:#3e4d63">'+sub+'</span></button>';
 const grid=(min,h)=>'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,'+min+'px),1fr));gap:8px">'+h+'</div>';
 const door=(icon,title,sub,bg,bd,h)=>'<section style="margin:0 0 12px;padding:11px 12px;border:1px solid '+bd+';border-radius:14px;background:'+bg+'"><h3 style="margin:0 0 2px;font-size:16px;color:#234672">'+icon+' '+title+'</h3><p style="margin:0 0 8px;font-size:12.5px;color:#4f6280">'+sub+'</p>'+h+'</section>';
 api.showModal('🧭 Clinical Pathology · Start Here',
 '<p style="margin:0 0 10px">Learn by exam or by machine, then <b>test yourself</b> with cases and Master Study.</p>'+
 grid(260,hero('apply','🩺','Case Center','Test what you can do: every patient case, from guided to independent, all in one list.','linear-gradient(120deg,#fff4e6,#ffe9ef)','#f0b97a','#8a3d12')+
  hero('master','🧠','Master Study','Any and all questions: by exam, Final Mastery, flashcards or multiple choice, starred and missed.','linear-gradient(120deg,#eaf2ff,#f1eaff)','#9db7e6','#23407a'))+'<div style="height:12px"></div>'+
 door('🎓','Study by exam','Each unit: lessons with quick checks → practice by skill → mini-games → that lecture\'s cases.','linear-gradient(120deg,#eef5ff,#f4eaff)','#9dbfe0',grid(210,
  tile('exam1','🩸','Exam 1 · Blood, marrow, RBCs, anemia','Lectures 1–11 · Dr. Helmer & Dr. Harvey.')+
  tile('exam2','⚪','Exam 2 · White cells & hemostasis','CP12–CP19 · Dr. Harvey: leukograms, leukemia, platelets, coagulation + 15 cases.')+
  tile('exam3','🫘','Exam 3 · Liver, pancreas, kidney & urine','L21–L29 · Dr. Parsley & Dr. Swan: liver, muscle, pancreas/GI, renal, urinalysis + 13 cases.')+
  tile('exam4','🧪','Exam 4 · Electrolytes, acid–base & endocrine','L30–L32 + Dr. Swan\'s endocrine lectures: Na/K/Cl, blood gases, Ca/P, adrenal, thyroid, diabetes + 18 cases. Links back to Exam 3 for the overlap.')+
  tile('learn','📚','Older lecture pages','The original lecture-by-lecture pages (Exams 1–4).')+
  tile('cytology','🔬','Exam 5 · Cytology','Lectures 41–45 · Dr. Andersson + her 21 cases.')+
  tile('final','🧾','Final · Comprehensive','Lectures 46–47 · Dr. Helmer: read any panel + his 6 cases.')))+
 door('🔬','Lab bench by machine','The machines in this room. Each one has the same four parts: learn it · practice · games · cases.','#f7fbf9','#cfe6d9',grid(220,window.VPQ_CLINPATH_BENCH?.tiles?.()||tile('advanced','🧪','Lab stations','Coagulation, blood gas, urinalysis and specialty assays.')))+
 door('📖','Look it up & extra games','Reference pages and the all-in-one versions of the games (the machine pages link straight into these).','#fbf8ff','#e1d6f0',grid(200,
  tile('atlas','🔬','Photo Atlas','Every photo: blood cells (with descriptions & species differences), urine sediment, artifacts.')+
  tile('report','📄','How to read a lab report','CBC, chemistry, UA from the start.')+
  tile('dxmaster','🧬','Diagnostic test reference','ACTH stim, LDDST, thyroid, bile acids…')+
  tile('species','🐾','Species differences','Dog vs cat vs horse vs ruminant values.')+
  tile('stationbank','📋','Station question bank (all)','Your 76 class questions across every station.')+
  tile('idlab','🎯','Identify-It Lab (all)','Every photo quiz in one place.')+
  tile('smear','📸','Blood Smear Lab','Smear quizzes, artifacts, decisions.')+
  tile('rounds','🏥','Laboratory simulations','Specimen → instrument → artifact → next step.')))+
 '<details style="font-size:12px;margin-top:6px;color:#5d6d84"><summary>Owner editing</summary><p><button type="button" data-cph-nav="editor">✏️ Edit Microscope Atlas</button> <button type="button" data-cph-nav="cells">🩸 Edit Blood Cell Reference</button> <button type="button" data-cph-nav="newcell">➕ Add New Cell</button> Drafts save privately; publishing needs owner access.</p></details>');
}
function openSection(key){return open(key)}
/* Second microscope: cytology + urine sediment (the first microscope is hematology / blood smears). */
function openScope(){if(!api)return;api.showModal('🔬 Microscope · Cytology & urine sediment','<p>This microscope is for aspirates, fluids, infectious agents and urine sediment. Blood smears are on the hematology microscope.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:8px">'+
 ['cytology|🔬|Exam 5 · Cytology unit|Lessons, practice by skill and Dr. Andersson\'s cases.','urineatlas|🧪|Urine sediment atlas|Urine cells, casts and crystals — reference with photos.','idlab|🎯|Identify-It Lab|Photo quiz: blood cells and urine sediment.'].map(x=>{const [k,i,t,d]=x.split('|');return '<button type="button" data-cph-nav="'+k+'" style="display:block;text-align:left;border:1px solid #c9d8ec;border-radius:12px;background:#fff;padding:10px 12px;white-space:normal;width:100%"><b style="display:block">'+i+' '+t+'</b><small>'+d+'</small></button>'}).join('')+'</div><p style="margin-top:10px"><button type="button" data-cph-nav="hub">🧭 Start Here map</button></p>')}
/* ---- One navigation bar on every Clinical Pathology screen ----
   Single owner: this hub. Each module keeps its own Back button; this bar adds the same
   jump-anywhere row everywhere so the areas connect (reference map ⇄ units ⇄ machines ⇄ cases ⇄ Master Study).
   It is recognized by the click attributes each Clin Path module already uses, and it reuses the hub's routes. */
const CP_SCREEN=/data-(vpqe\d|vpqcy|vpqdiag|cdr-|vpqfin|cpg-|vpqid|cic-|cpm-|vpqms|cph-nav|cpv-|clp-|ref-|vpq-report|vpqspecies|vpqsb|cwr-|smear-|vpqadvanced|vpqbench|atlas-|cell-)/;
const NAV=[['hub','🧭','Start Here'],['apply','🩺','Case Center'],['master','🧠','Master Study'],['bench','🔬','Lab bench'],['atlas','🖼️','Photo Atlas']];
const EXAMS=[['exam1','1','Exam 1 · red cells'],['exam2','2','Exam 2 · white cells & hemostasis'],['exam3','3','Exam 3 · liver, kidney, urine'],['exam4','4','Exam 4 · electrolytes, acid–base, endocrine'],['cytology','5','Exam 5 · cytology'],['final','F','Final · comprehensive']];
function here(title){const t=String(title||'');
 const m=[[/Exam 1\b/,'exam1'],[/Exam 2\b/,'exam2'],[/Exam 3\b/,'exam3'],[/Exam 4\b/,'exam4'],[/Exam 5|Cytology ·/,'cytology'],[/Comprehensive Final|Final unit|Lecture 47 · Comprehensive|Lectures 46–47/,'final'],[/Case Center/,'apply'],[/Master Study/,'master'],[/Photo Atlas|Microscope Atlas/,'atlas'],[/Lab bench|analyzer|Microscope · /,'bench'],[/^\W*Clinical Pathology · Start Here/,'hub']];
 for(const [re,k] of m)if(re.test(t))return k;return ''}
const NAVCSS='<style>[data-cp-navbar]{display:flex;flex-wrap:nowrap;gap:4px;align-items:center;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:thin;margin:0 0 10px;padding:5px 6px;border:1px solid #dbe5f2;border-radius:12px;background:#f5f8fd}[data-cp-navbar] button{flex:0 0 auto;font-size:11.5px!important;line-height:1.2!important;min-height:0!important;padding:4px 9px!important;margin:0!important;border-radius:999px!important;border:1px solid #c9d8ec!important;background:#fff!important;color:#2f4a70!important;font-weight:700!important;white-space:nowrap;box-shadow:none!important}[data-cp-navbar] button[aria-current]{background:#2f4a70!important;color:#fff!important;border-color:#2f4a70!important}[data-cp-navbar] span{flex:0 0 auto;font-size:11px;color:#6b7a90;margin:0 2px 0 6px}</style>';
let lastArea='',lastWasCP=false;
function navBar(title){const found=here(title);if(found)lastArea=found;const cur=found||lastArea,ac=k=>cur===k?' aria-current="page"':'';
 return NAVCSS+'<nav data-cp-navbar="1" aria-label="Clinical Pathology navigation">'+
  NAV.map(([k,i,t])=>'<button type="button" data-cph-nav="'+k+'" title="'+t+'"'+ac(k)+'>'+i+' '+t+'</button>').join('')+
  '<span>Exams</span>'+
  EXAMS.map(([k,n,t])=>'<button type="button" data-cph-nav="'+k+'" title="'+t+'" aria-label="'+t+'"'+ac(k)+'>'+n+'</button>').join('')+'</nav>'}
function addNavBar(){try{const body=api.body;if(!body||body.querySelector('[data-cp-navbar]'))return;
 const title=(typeof document!=='undefined'&&document.getElementById('modalTitle')?.textContent)||'';
 /* Clin Path screens, plus the hospital Patient Rounds viewer when it was opened from Clin Path (Case Center → Integrated hospital patients). */
 const isCP=CP_SCREEN.test(body.innerHTML.slice(0,200000))||(lastWasCP&&/Patient Rounds/.test(title));
 lastWasCP=isCP;if(!isCP){lastArea='';return}
 body.insertAdjacentHTML('afterbegin',navBar(title));
 const bar=body.querySelector('[data-cp-navbar]'),cur=bar?.querySelector('[aria-current]');
 if(bar&&cur&&bar.scrollWidth>bar.clientWidth)bar.scrollLeft=Math.max(0,cur.offsetLeft-bar.clientWidth/2)}catch(e){}}
function init(context){if(api)return;api=context;context.body.addEventListener('click',event=>{
 const control=event.target.closest('[data-cph-nav]');
 if(!control)return;
 const go=route[control.dataset.cphNav];if(go){event.preventDefault();go()}
});
 try{if(typeof MutationObserver!=='undefined')new MutationObserver(()=>addNavBar()).observe(context.body,{childList:true})}catch(e){}}
return Object.freeze({init,open:()=>open(),openSection,openScope});
})();
