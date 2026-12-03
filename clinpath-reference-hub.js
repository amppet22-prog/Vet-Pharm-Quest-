/* One clear route through the Clinical Pathology learning references.
   A single delegated handler connects existing modules without copying content or state. */
window.VPQ_CLINPATH_REFERENCE_HUB=(function(){
'use strict';
let api=null;
const route={
  hub:()=>open(),
  master:()=>window.VPQ_CLINPATH_MASTER?.home?.(),
  idlab:()=>window.VPQ_ID_LAB?.open?.({backLabel:'Clinical Pathology map',onBack:()=>open()}),
  cytology:()=>window.VPQ_CYTOLOGY_UNIT?.open?.({backLabel:'Clinical Pathology map',onBack:()=>open()}),
  exam1:()=>window.VPQ_CLINPATH_EXAM1_UNIT?.open?.({backLabel:'Clinical Pathology map',onBack:()=>open()}),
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
 const apply=section(4,'🩺','Apply','Work a patient — from guided to independent.','#fffaf3','#f0dcc0',[
  tile('interactive','📋','Guided lecture cases','Step-by-step reasoning tied to one lecture. Easiest — start here.'),
  tile('workups','🧪','Guided interpretation (CBC + chemistry)','Six patients: why abnormalities occur together, which test confirms.'),
  tile('referral','🩺','Independent referral cases','Full panels on your own; rank three differentials. Hardest — exam practice.'),
  tile('cases','🐾','Integrated hospital patients','Mixed cases pulled from across the hospital.'),
  tile('ward','🛏️','Treatment Ward rechecks','Is the patient improving? What to monitor next.'),
  tile('exam1cases','🩸','Anemia cases (Exam 1)','Dr. Harvey\'s 6 anemia cases, step by step.'),
  tile('cytocases','🔬','Cytology cases (Exam 5)','Dr. Andersson\'s 21 aspirate and fluid cases.'),
  tile('finalcases','🧾','Comprehensive cases (Final)','Dr. Helmer\'s 6 whole-panel cases.')]);
 if(only==='apply')return api.showModal('🩺 Clinical Case Center','<p style="margin:0 0 8px">Every patient-case type in one place, from guided to independent.</p>'+apply+'<button type="button" data-cph-nav="hub">🧭 Full Start Here map</button>');
 api.showModal('🧭 Clinical Pathology · Start Here',
 '<p style="margin:0 0 10px"><b>Start here.</b> Learn it → recognize it → do the test → apply it to a patient → review. Pick the step you need; everything is open.</p>'+
 '<section style="margin:0 0 12px;padding:11px 12px;border:2px solid #9dbfe0;border-radius:14px;background:linear-gradient(120deg,#eef5ff,#f4eaff)"><h3 style="margin:0 0 2px;font-size:16px;color:#234672">🎓 Study by exam</h3><p style="margin:0 0 8px;font-size:12.5px;color:#4f6280">Each exam unit is self-contained: short lessons with quick checks → practice by skill → the lecture\'s cases step by step.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:8px">'+
  tile('exam1','🩸','Exam 1 · Blood, marrow, RBCs, anemia (L1–11)','Dr. Helmer & Dr. Harvey: analyzers, proteins, marrow, RBCs, anemia + Harvey\'s 6 anemia cases.')+
  soon('Exams 2–4','Being rebuilt in this format. Until then use <b>Learn This First</b> below.')+
  tile('cytology','🔬','Exam 5 · Cytology (L41–45)','Dr. Andersson: cell basics, inflammation, neoplasia, fluids, artifacts + her 21 cases.')+
  tile('final','🧾','Comprehensive Final (L46–47)','Dr. Helmer: how to read any CBC + chemistry + UA, plus his 6 cases.')+'</div></section>'+
 section(1,'📚','Learn','Read it first — lectures, mechanisms, how tests work.','#f8fbff','#d6e3f2',[
  tile('learn','📚','Learn This First (Exams 1–4)','Lecture-by-lecture teaching and physiology. Use when a topic is new.'),
  tile('report','📄','How to read a lab report','CBC, chemistry and UA report reading from the start. Use before your first case.'),
  tile('dxmaster','🧬','Diagnostic test reference','ACTH stim, LDDST/HDDST, thyroid, bile acids, ionized Ca, ketones… Use when a case names a test.'),
  tile('species','🐾','Species differences','How dog, cat, horse and ruminant values differ. Use when the patient isn\'t a dog.')])+
 section(2,'🔍','Recognize','Look at it — photos and morphology.','#fbf8ff','#e1d6f0',[
  tile('atlas','🔬','Microscope Atlas','Reference for RBCs, WBCs, platelets, urine cells, casts, crystals and artifacts. Look things up here.'),
  tile('cells','🩸','Blood Cell Recognition Reference','Written descriptions + photos of blood cells, with species differences.'),
  tile('idlab','🎯','Identify-It Lab','Photo quiz: name it, then say what it means. Use to test yourself.'),
  tile('smear','📸','Blood Smear Lab','Smear-reading quizzes, artifacts and smear-based decisions.')])+
 section(3,'🧪','Perform','Do the test — station by station.','#f6fbf8','#cfe6d9',[
  tile('advanced','🧪','Lab stations','Coagulation, blood gas, urinalysis and specialty assays — the analyzers in this room.'),
  tile('stationbank','📋','Station question bank','Your 76 class questions by station (coag, gas, UA, microscopy, thyroid, artifacts).'),
  tile('rounds','🏥','Laboratory simulations','Specimen → instrument → artifact → interpretation → next step (Mera, Oliver, Jinx).')])+
 apply+
 section(5,'🧠','Review','Lock it in — flashcards, MCQs, exam and final pools.','#f3f7ff','#c9d8ec',[
  tile('master','🧠','Master Study','Flashcards or multiple choice by exam, Final Mastery, starred and missed questions.')])+
 '<p style="font-size:12px;margin-top:6px;color:#5d6d84"><b>Owner editing:</b> <button type="button" data-cph-nav="editor">✏️ Edit Microscope Atlas</button> <button type="button" data-cph-nav="cells">🩸 Edit Blood Cell Reference</button> <button type="button" data-cph-nav="newcell">➕ Add New Cell</button> Drafts save privately; publishing needs owner access.</p>');
}
function openSection(key){return open(key)}
/* Second microscope: cytology + urine sediment (the first microscope is hematology / blood smears). */
function openScope(){if(!api)return;api.showModal('🔬 Microscope · Cytology & urine sediment','<p>This microscope is for aspirates, fluids, infectious agents and urine sediment. Blood smears are on the hematology microscope.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:8px">'+
 ['cytology|🔬|Exam 5 · Cytology unit|Lessons, practice by skill and Dr. Andersson\'s cases.','urineatlas|🧪|Urine sediment atlas|Urine cells, casts and crystals — reference with photos.','idlab|🎯|Identify-It Lab|Photo quiz: blood cells and urine sediment.'].map(x=>{const [k,i,t,d]=x.split('|');return '<button type="button" data-cph-nav="'+k+'" style="display:block;text-align:left;border:1px solid #c9d8ec;border-radius:12px;background:#fff;padding:10px 12px;white-space:normal;width:100%"><b style="display:block">'+i+' '+t+'</b><small>'+d+'</small></button>'}).join('')+'</div><p style="margin-top:10px"><button type="button" data-cph-nav="hub">🧭 Start Here map</button></p>')}
function init(context){if(api)return;api=context;context.body.addEventListener('click',event=>{
 const control=event.target.closest('[data-cph-nav]');
 if(!control)return;
 const go=route[control.dataset.cphNav];if(go){event.preventDefault();go()}
});}
return Object.freeze({init,open:()=>open(),openSection,openScope});
})();
