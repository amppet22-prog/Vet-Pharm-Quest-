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
  atlas:()=>window.VPQ_CLINPATH_VISUAL_ATLAS?.menu?.(),
  smear:()=>window.VPQ_BLOOD_SMEAR_LAB?.menu?.(),
  cells:()=>window.VPQ_BLOOD_SMEAR_LAB?.reference?.(),
  advanced:()=>window.VPQ_ADVANCED_LAB?.home?.(),
  rounds:()=>window.VPQ_CLINPATH_DIAGNOSTIC_ROUNDS?.home?.(),
  learn:()=>window.VPQ_CLINPATH_GUIDED?.home?.(),
  cases:()=>api?.openCases?.('Clinical Pathology'),
  referral:()=>window.VPQ_CLINPATH_REFERRAL_LIBRARY?.home?.(),
  interactive:()=>window.VPQ_CLINPATH_INTERACTIVE_CASES?.menu?.(),
  multistage:()=>window.VPQ_CLINPATH_MULTISTAGE?.home?.(),
  referral:()=>window.VPQ_CLINPATH_REFERRAL_LIBRARY?.home?.(),
  interactive:()=>window.VPQ_CLINPATH_INTERACTIVE_CASES?.menu?.(),
  workups:()=>window.VPQ_CLINPATH_MULTISTAGE?.home?.(),
  editor:()=>window.VPQ_ATLAS_EDITOR?.editor?.('plateletclump','visual'),
  newcell:()=>window.VPQ_CONTENT_STUDIO?.addNew?.()
};
function open(){
 if(!api)return;
 const tile=(key,icon,title,description)=>'<button type="button" data-cph-nav="'+key+'" style="display:block;min-height:105px;text-align:left;border:1px solid #b9cce8;border-radius:14px;background:#f8faff;padding:13px;white-space:normal"><span style="display:block;font-weight:800;font-size:15px">'+icon+' '+title+'</span><span style="display:block;margin-top:6px;font-size:12px;line-height:1.5">'+description+'</span></button>';
 api.showModal('🧭 Clinical Pathology · Reference Map','<p><b>Where should I go?</b> These are different views of the same subject. You do not need to memorize where each resource lives.</p>'+
 '<div style="margin:12px 0 16px;padding:14px 16px;border:2px solid #9dbfe0;border-radius:14px;background:#eef5ff"><b style="display:block;font-size:17px;color:#234672;margin-bottom:7px">🧠 Master Study · Questions & Flashcards</b><p style="font-size:13px;margin:0 0 10px;color:#355778">Review 25 new Lectures 46–47 questions, interpretation flashcards and the existing lab bank. Redo · Almost Got It · Got It · Star · Edit · Photo.</p><button type="button" data-cph-nav="master" style="background:#547fd4;color:white;border-color:#547fd4;font-weight:900;font-size:15px">🎲 Open Master Study</button></div>'+ 
 '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">'+
 tile('master','🧠','Master Study · Flashcards & Shuffle','General learning: flashcards or multiple choice, Redo / Almost Got It / Got It, stars, editing and optional photos')+
 tile('idlab','🎯','Identify-It Lab (start here for photos)','Look at a microscope photo, name it, then say what it means: RBCs, WBCs, platelets, parasites, urine casts, crystals, cells')+
 tile('learn','📚','Learn This First','Lecture-based instruction, objectives, physiology and explanations for Exams 1–4')+
 tile('atlas','🔬','Microscope Atlas','58 visual findings: RBCs, WBCs, platelets, urine, casts and crystals; identification and lookalikes')+
 tile('cells','🩸','Cell Recognition Reference','Full written descriptions, blood-cell significance and photographed examples where available')+
 tile('cytology','🔬','Exam 5 · Cytology (Lectures 41–45)','Dr. Andersson: cell basics, inflammation, neoplasia, fluids & artifacts, and her 21 case presentations')+
 tile('smear','📸','Blood Smear Lab','Image-identification quizzes, artifacts and smear-based patient decisions')+
 tile('advanced','🧪','Advanced Diagnostics','Coagulation, blood gas, urine sediment and complex diagnostic questions')+
 '</div><h3 style="margin:18px 0 8px;color:#234672">🐾 Patient Cases & Clinical Reasoning</h3><p style="font-size:13px">Choose the type of case practice you want.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">'+
 tile('referral','🩺','Referral Case Files · Differential Diagnosis',((window.VPQ_CLINPATH_REFERRAL_LIBRARY?.cases?.length||0)||'Multiple')+' library cases plus the referral pilot; interpret panels, rank differentials and choose further tests')+
 tile('interactive','📋','Interactive Lecture Cases','Progressive clinical reasoning using lecture-based patients')+
 tile('workups','🧪','Multistage CBC & Chemistry','Classify laboratory abnormalities, prioritize mechanisms and choose confirmatory tests')+
 tile('rounds','🏥','Full Diagnostic Rounds','Simulated laboratory workflow: specimen, instrument, artifact, interpretation and next action')+
 tile('cases','🐾','General Patient Cases','Apply multiple tests to patients and explain why values change')+
 tile('referral','🩺','Referral Cases · Differential Diagnosis','Interpret lab panels, rank differentials and choose additional tests; filter by exam and lecture')+
 tile('interactive','🐾','Interactive Patient Cases','Progressive lecture-based clinical reasoning')+
 tile('multistage','🧪','Multistage CBC & Chemistry','Classify abnormalities and choose confirmatory tests')+
 '</div><p style="font-size:12px;margin-top:12px"><b>Content editing:</b> <button type="button" data-cph-nav="editor">✏️ Edit Microscope Atlas</button> <button type="button" data-cph-nav="cells">🩸 Edit Cell Recognition</button> <button type="button" data-cph-nav="newcell">➕ Add New Cell</button>. Drafts save privately; owner publishing needs approved GitHub repository write access.</p>');
}
function init(context){if(api)return;api=context;context.body.addEventListener('click',event=>{
 const control=event.target.closest('[data-cph-nav]');
 if(!control)return;
 const go=route[control.dataset.cphNav];if(go){event.preventDefault();go()}
});}
return Object.freeze({init,open});
})();
