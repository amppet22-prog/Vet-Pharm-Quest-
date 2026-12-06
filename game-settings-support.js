/* Student-built Vet Pharm Quest: settings, attribution and feedback. */
(function(){
"use strict";
if(document.getElementById("vpqSupportOpen"))return;
var hud=document.querySelector(".hud");
if(!hud)return;
var st=document.createElement("style");
st.textContent=".vpq-support-dialog{width:min(94vw,720px);max-height:86vh;overflow:auto;border:2px solid #b8abd5;border-radius:17px;background:#fffdfd;color:#364a68;padding:0;box-shadow:0 18px 60px #1e275b70}.vpq-support-dialog::backdrop{background:#20305591}.vpq-support-head{position:sticky;top:0;background:linear-gradient(100deg,#f2e4fc,#e8f5fa);display:flex;align-items:center;justify-content:space-between;padding:10px 15px;z-index:2}.vpq-support-head h2{font-size:17px;margin:0}.vpq-support-tabs{display:flex;flex-wrap:wrap;gap:5px;padding:10px 14px 0}.vpq-support-tabs button{font-size:12px;padding:7px 9px}.vpq-support-tabs button[aria-pressed=true]{background:#6254aa;color:white}.vpq-support-body{padding:10px 16px 16px}.vpq-support-body p,.vpq-support-body li{font-size:13px;line-height:1.5}.vpq-support-body h3{font-size:16px}.vpq-support-panel[hidden]{display:none!important}.vpq-support-panel label{display:block;font-size:12px;font-weight:800;margin-top:10px;margin-bottom:4px}.vpq-support-panel textarea,.vpq-support-panel input,.vpq-support-panel select{width:100%;max-width:100%;padding:9px;border:1px solid #bdc9dd;border-radius:9px;background:#fff;color:#2f4261}.vpq-support-panel textarea{min-height:100px;resize:vertical}.vpq-support-actions{display:flex;gap:7px;flex-wrap:wrap;margin:12px 0}.vpq-support-actions button,.vpq-support-actions a{font-size:12px;padding:8px 10px;border-radius:9px;text-decoration:none;background:#f2ecfa;color:#574a9c;border:1px solid #c7b5e1}.vpq-support-note{background:#f8f6fd;border:1px solid #e1d9f1;padding:10px;border-radius:10px}.vpq-support-status{font-size:12px;color:#55719a;min-height:20px}";
st.textContent+=".vpq-support-dialog{font-size:15px;line-height:1.6}.vpq-support-head h2{font-size:19px;font-weight:850;color:#264674}.vpq-support-body p,.vpq-support-body li{font-size:15px;line-height:1.6;color:#293f5e}.vpq-support-body h3{font-size:18px;font-weight:850;color:#31547d}.vpq-support-panel label{font-size:14px;color:#304e73}.vpq-support-panel input,.vpq-support-panel textarea,.vpq-support-panel select{font-size:15px;line-height:1.5}.vpq-support-tabs button{font-size:13px;font-weight:800}.vpq-support-note{border-left:4px solid #9a87c5}.vpq-support-actions button,.vpq-support-actions a{font-size:13px;font-weight:800}";
st.textContent+=".vpq-resource-group{margin:12px 0;border:1px solid #e1d9f1;border-radius:10px;padding:10px 12px;background:#fff}.vpq-resource-group summary{font-weight:800;color:#31547d;cursor:pointer}.vpq-resource-group ul{padding-left:20px;margin:8px 0}.vpq-resource-group li{margin:6px 0}.vpq-resource-group a{color:#51449b;text-decoration:underline;font-weight:700;overflow-wrap:anywhere}";
document.head.appendChild(st);
var btn=document.createElement("button");
btn.type="button";btn.id="vpqSupportOpen";btn.className="mini";btn.textContent="⚙️ Settings & Support";
var help=document.getElementById("helpBtn");
if(help)help.insertAdjacentElement("afterend",btn);else hud.appendChild(btn);
var resourceBtn=document.createElement("button");
resourceBtn.type="button";resourceBtn.id="vpqResourcesOpen";resourceBtn.className="mini";resourceBtn.textContent="📚 Learning Resources";resourceBtn.title="Additional veterinary learning resources";
btn.insertAdjacentElement("beforebegin",resourceBtn);
var d=document.createElement("dialog");d.className="vpq-support-dialog";d.id="vpqSupportDialog";
d.setAttribute("aria-label","Vet Pharm Quest Settings & Support");
d.innerHTML=[
"<div class='vpq-support-head'><h2>⚙️ Settings & Support</h2><button type='button' data-vpq-close aria-label='Close Settings'>✕</button></div>",
"<div class='vpq-support-tabs'><button type='button' data-vpq-tab='resources' aria-pressed='false'>📚 Additional Learning Resources</button><button type='button' data-vpq-tab='about' aria-pressed='true'>About & Credits</button><button type='button' data-vpq-tab='requests' aria-pressed='false'>Request Center</button><button type='button' data-vpq-tab='account' aria-pressed='false'>Account & Saves</button><button type='button' data-vpq-tab='inbox' id='vpq-support-inbox-tab' aria-pressed='false' hidden>🔐 Owner Administration</button></div>",
"<div class='vpq-support-body'>",
"<section class='vpq-support-panel' data-vpq-panel='resources' hidden><h3>📚 Additional Learning Resources</h3><p>Explore these independent resources alongside your course materials and Vet Pharm Quest. This directory includes useful study resources, not a blanket citation for every game question. External access and terms may change. Vet Pharm Quest remains free; external services may charge.</p><details open class='vpq-resource-group'><summary>Clinical pathology & cytology</summary><ul><li><a href='https://eclinpath.com/' target='_blank' rel='noopener noreferrer'>eClinPath — Cornell</a> — Hematology, chemistry, urinalysis, cytology and diagnostic challenges.</li><li><a href='https://veterinarycytology.org/atlas/' target='_blank' rel='noopener noreferrer'>Veterinary Cytology</a> — Cytology and hematology image atlas, including skin lesions.</li><li><a href='https://www.asvcp.org/page/EducationalResourcesList' target='_blank' rel='noopener noreferrer'>ASVCP educational resources</a> — Professional society directory of clinical pathology resources.</li><li><a href='https://www.vetalingo.com/' target='_blank' rel='noopener noreferrer'>Vetalingo</a> — Veterinary study lessons and case workups; check access requirements.</li></ul></details><details open class='vpq-resource-group'><summary>Pathology & reproduction</summary><ul><li><a href='https://acvp.org/' target='_blank' rel='noopener noreferrer'>American College of Veterinary Pathologists (ACVP)</a> — Anatomic and clinical veterinary pathology, professional education, specialty training and career development.</li><li><a href='https://www.askjpc.org/vspo/' target='_blank' rel='noopener noreferrer'>Joint Pathology Center — VSPO</a> — Systemic veterinary pathology cases and workups.</li><li><a href='https://slides.davisthompsonfoundation.org/' target='_blank' rel='noopener noreferrer'>Noah’s Slidebox</a> — Digital whole-slide veterinary pathology cases.</li><li><a href='https://davisthompsonfoundation.org/noahs-arkive/' target='_blank' rel='noopener noreferrer'>Noah’s Arkive</a> — Gross and microscopic veterinary pathology images.</li><li><a href='https://ecampusontario.pressbooks.pub/gossip/' target='_blank' rel='noopener noreferrer'>GOSSIP atlas</a> — Normal gross organ comparison; check species context.</li><li><a href='https://open.lib.umn.edu/animaldermatology2/chapter/bullous-pemphigoid-dogs-and-cats/' target='_blank' rel='noopener noreferrer'>University of Minnesota — Animal Dermatology</a> — Open textbook chapter on bullous pemphigoid in dogs and cats.</li><li><a href='https://clinicaltheriogenology.net/index.php/CT' target='_blank' rel='noopener noreferrer'>Clinical Theriogenology</a> — Veterinary reproductive medicine journal.</li><li><a href='https://www.arkanalabs.com/education/quizzes/' target='_blank' rel='noopener noreferrer'>Arkana Laboratories</a> — Comparative renal pathology practice — primarily human medicine, not veterinary diagnostic criteria.</li><li><a href='https://www.vetmed.wisc.edu/lab/coplow/' target='_blank' rel='noopener noreferrer'>Wisconsin COPLOW</a> — Veterinary ocular pathology resources.</li></ul></details><details open class='vpq-resource-group'><summary>Veterinary Forensics &amp; Animal Welfare</summary><p>Veterinary forensic medicine is an important and often underrecognized discipline. Veterinary professionals can play a critical role in identifying nonaccidental injuries, recognizing neglect and abuse, documenting medical evidence, supporting investigations, and protecting both animal and human welfare.</p><ul><li><a href='https://www.ivfsa.org/' target='_blank' rel='noopener noreferrer'>International Veterinary Forensic Sciences Association (IVFSA)</a> — Veterinary forensic science, animal cruelty investigations, forensic examinations, evidence documentation and interdisciplinary education.</li><li><a href='https://nationallinkcoalition.org/what-is-the-link/veterinary-medicine-and-the-link' target='_blank' rel='noopener noreferrer'>National Link Coalition — Veterinary Medicine and The Link</a> — The relationship between animal abuse and interpersonal violence, and the role of veterinary professionals in recognition and response.</li></ul></details><details open class='vpq-resource-group'><summary>Histology</summary><ul><li><a href='https://ohiostate.pressbooks.pub/vethisto/' target='_blank' rel='noopener noreferrer'>Ohio State — Veterinary Histology</a> — Open veterinary histology textbook.</li><li><a href='https://histology.vet.osu.edu/' target='_blank' rel='noopener noreferrer'>Ohio State — Virtual microscopy</a> — Comparative tissue structure and virtual slides.</li><li><a href='https://webpath.med.utah.edu/' target='_blank' rel='noopener noreferrer'>WebPath</a> — Human histology and pathology for comparative study.</li><li><a href='https://digitalhistology.org/' target='_blank' rel='noopener noreferrer'>Digital Histology</a> — General histology; primarily human tissues.</li><li><a href='https://histologyguide.com/' target='_blank' rel='noopener noreferrer'>Histology Guide</a> — Virtual microscopy of normal tissues; check species context.</li></ul></details><details open class='vpq-resource-group'><summary>Diagnostic imaging & anatomy</summary><ul><li><a href='https://vetmed.illinois.edu/imaging_anatomy/' target='_blank' rel='noopener noreferrer'>University of Illinois — Imaging Anatomy</a> — Normal domestic animal imaging anatomy.</li><li><a href='https://apps.cvm.iastate.edu/limbanatomy/index.html' target='_blank' rel='noopener noreferrer'>Iowa State — Limb Anatomy</a> — Large animal limb anatomy.</li><li><a href='https://www.ivraimaging.org/' target='_blank' rel='noopener noreferrer'>International Veterinary Radiology Association</a> — Professional imaging association and resources.</li><li><a href='https://www.imaios.com/en/vet-anatomy' target='_blank' rel='noopener noreferrer'>IMAIOS vet-Anatomy</a> — Interactive veterinary anatomy and imaging; some modules require payment.</li><li><a href='https://www.cliniciansbrief.com/' target='_blank' rel='noopener noreferrer'>Clinician’s Brief</a> — Clinical articles and imaging quizzes; some content may require an account.</li><li><a href='https://todaysveterinarypractice.com/' target='_blank' rel='noopener noreferrer'>Today’s Veterinary Practice</a> — Clinical review articles, including diagnostic imaging.</li></ul></details><details open class='vpq-resource-group'><summary>General concepts & clinical reference</summary><ul><li><a href='https://www.merckvetmanual.com/' target='_blank' rel='noopener noreferrer'>Merck Veterinary Manual</a> — Veterinary disease and clinical reference.</li><li><a href='https://kingofthecurve.org/' target='_blank' rel='noopener noreferrer'>King of the Curve</a> — General science and human health study support; not a veterinary reference; check access.</li><li><a href='https://www.iris-kidney.com/' target='_blank' rel='noopener noreferrer'>IRIS</a> — Veterinary kidney disease staging and guidance.</li><li><a href='https://capcvet.org/' target='_blank' rel='noopener noreferrer'>CAPC</a> — Companion animal parasite guidance.</li><li><a href='https://www.woah.org/' target='_blank' rel='noopener noreferrer'>WOAH</a> — Animal health and transboundary disease information.</li></ul></details><p class='vpq-support-note'>Use course-specific guidance and current veterinary references for species-specific interpretation. Third-party resources are not affiliated with or endorsed by Vet Pharm Quest; links do not grant permission to reproduce their material.</p></section>",
"<section class='vpq-support-panel' data-vpq-panel='about'><h3>🐾 Student-made and always growing</h3>",
"<p><b>Vet Pharm Quest</b> is an independently developed, student-led educational game and evolving work in progress. New rooms, quizzes, atlases, images, learning activities and improvements are added as they are reviewed.</p>",
"<p class='vpq-support-note'><b>Ownership & attribution:</b> The student creator contributes the concept, project vision, organization and other original contributions. Veterinary facts, course and reference materials, third-party images and other creators' works remain attributable to their respective sources and rights holders; the creator does not claim ownership of those materials. Citations and image credits are included in related lessons and source sections where available. Missing or inaccurate credits should be reported through the Request Center for correction. Some artwork and content have been made with AI assistance.</p>",
"<p><b>Educational disclaimer:</b> This is a learning game, not a licensed medical reference, diagnosis, prescription or treatment plan. Verify clinical details, drug labels, species reference intervals and reporting rules with current authoritative sources before using them for patient care.</p>",
"<p><b>Privacy:</b> Never include client/patient identifiers, passwords, confidential school files or personal health data in reports.</p><p>Usage analytics: this game records a daily visit using your account ID or a random browser identifier stored locally. The owner can review aggregate usage in Supabase. No individual answers or precise location are collected by this tracker. Browser Do Not Track and Global Privacy Control settings are respected.</p>",
"</section>",
"<section class='vpq-support-panel' data-vpq-panel='requests' hidden><h3>📝 Request Center</h3>",
"<p>Report a bug, missing lecture, wrong answer, image/source credit, accessibility problem or feature idea. Send your report privately to the project owner without using GitHub. No account is required to submit; you will receive an explicit confirmation only after the server accepts it.</p>",
"<label for='vpq-support-type'>Type</label><select id='vpq-support-type'><option>Bug / broken button</option><option>Incorrect clinical or study content</option><option>Missing lecture / flashcard / atlas</option><option>Source or image credit</option><option>Accessibility / layout</option><option>Feature suggestion</option><option>Other</option></select>",
"<label for='vpq-support-title'>Brief title</label><input id='vpq-support-title' maxlength='120' placeholder='e.g. Necropsy flashcard lecture filter'>",
"<label for='vpq-support-location'>Room / course / exam / lecture</label><input id='vpq-support-location' maxlength='140' placeholder='e.g. Clinical Pathology • Exam 3'>",
"<label for='vpq-support-detail'>Details and suggested correction</label><textarea id='vpq-support-detail' maxlength='5000' placeholder='What happened? What did you expect? Add source link if relevant.'></textarea>",
"<div class='vpq-support-actions'><button type='button' id='vpq-support-send'>📨 Send to owner</button><button type='button' id='vpq-support-copy'>Copy report</button><button type='button' id='vpq-support-download'>Download report</button></div>",
"<p class='vpq-support-status' id='vpq-support-status' role='status'></p>",
"<p class='vpq-support-note'>If delivery is temporarily unavailable, copy or download your report instead. No report is considered sent unless you see a successful confirmation. Do not include confidential information.</p></section>",
"<section class='vpq-support-panel' data-vpq-panel='account' hidden><h3>🔐 Account & Save Options</h3>",
"<p>Manage sign-in or select <b>Forgot Password?</b> on the existing account page. Password recovery happens through the account provider; this game panel never asks for your password.</p>",
"<div class='vpq-support-actions'><a href='account-test.html'>Account Center / Password recovery</a></div>",
"<p>Check the cloud save indicator before switching devices. Guest progress and some locally edited learning cards may be saved only on this browser until exported or confirmed synced.</p></section><section class='vpq-support-panel' data-vpq-panel='inbox' hidden><h3>Owner Administration</h3><button type='button' id='vpq-photo-bank-open'>Master Photo Reference Bank</button><h3>Private Owner Request Box</h3><p>Only an authorized owner account may read or manage requests. Players cannot see this inbox.</p><button type='button' id='vpq-support-refresh'>Refresh requests</button><div id='vpq-support-owner-list' role='status'></div></section></div>"
].join("");
document.body.appendChild(d);
function selectTab(name){
 d.querySelectorAll("[data-vpq-tab]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.vpqTab===name))});
 d.querySelectorAll("[data-vpq-panel]").forEach(function(p){p.hidden=p.dataset.vpqPanel!==name});
}
btn.addEventListener("click",function(){selectTab("about");d.showModal()});
resourceBtn.addEventListener("click",function(){selectTab("resources");d.showModal()});
d.addEventListener("click",function(e){var t=e.target.closest("[data-vpq-tab]");if(t){selectTab(t.dataset.vpqTab);if(t.dataset.vpqTab==="inbox")refreshInbox()}if(e.target.closest("[data-vpq-close]"))d.close()});
function getReport(){
 var type=document.getElementById("vpq-support-type").value;
 var title=document.getElementById("vpq-support-title").value.trim();
 var where=document.getElementById("vpq-support-location").value.trim();
 var detail=document.getElementById("vpq-support-detail").value.trim();
 if(!title||!detail){document.getElementById("vpq-support-status").textContent="Please add a title and description.";return null}
 return {title:"["+type+"] "+title,body:"Type: "+type+"\nRoom, course, exam or lecture: "+(where||"Not specified")+"\n\nDetails:\n"+detail+"\n\nPlease omit private or patient information."};
}
// The private database enforces owner-only reads and updates with Row Level Security.
// Never trust client-side hiding as the authorization boundary.
function backend(){return window.VPQ_PLAYER_ACCOUNT?.getClient?.()||null}
var ownerConfirmed=false,ownerCheck=0;
async function checkOwner(){
 var client=backend(),tab=document.getElementById("vpq-support-inbox-tab");
 var check=++ownerCheck;
 ownerConfirmed=false;tab.hidden=true;
 if(!d.querySelector('[data-vpq-panel="inbox"]').hidden)selectTab("about");
 if(!client)return;
 try{
  var user=(await client.auth.getUser()).data?.user;
  if(!user)return;
  var found=await client.from("vpq_request_owners").select("user_id").eq("user_id",user.id).maybeSingle();
  if(check===ownerCheck&&!found.error&&found.data?.user_id===user.id){ownerConfirmed=true;tab.hidden=false}
 }catch(e){}
}
async function refreshInbox(){
 var list=document.getElementById("vpq-support-owner-list"),client=backend();
 if(!ownerConfirmed||!client){list.textContent="Please sign into the authorized owner account.";return}
 list.textContent="Loading requests…";
 var result=await client.from("vpq_requests").select("id,created_at,category,title,location,details,status").order("created_at",{ascending:false}).limit(100);
 if(result.error){list.textContent="Could not open owner inbox: "+result.error.message;return}
 list.replaceChildren();
 if(!result.data?.length){list.textContent="No requests received yet.";return}
 for(var item of result.data){
  var card=document.createElement("section");
  card.className="vpq-support-note";card.style.margin="10px 0";
  var h=document.createElement("h4");h.textContent=item.title;h.style.margin="3px 0";
  var meta=document.createElement("p");meta.textContent=item.category+" · "+(item.location||"Unspecified location")+" · "+new Date(item.created_at).toLocaleString();
  var detail=document.createElement("p");detail.textContent=item.details;
  var sel=document.createElement("select");sel.setAttribute("aria-label","Request status");
  for(var st of ["new","reviewing","resolved"]){var o=document.createElement("option");o.value=st;o.textContent=st[0].toUpperCase()+st.slice(1);o.selected=st===item.status;sel.appendChild(o)}
  sel.addEventListener("change",async function(id,el){
   var update=await backend().from("vpq_requests").update({status:el.value}).eq("id",id);
   if(update.error)alert("Could not update request: "+update.error.message);
  }.bind(null,item.id,sel));
  card.append(h,meta,detail,sel);list.appendChild(card);
 }
}
document.getElementById("vpq-support-refresh").addEventListener("click",refreshInbox);
document.getElementById("vpq-support-send").addEventListener("click",async function(){
 var report=getReport();if(!report)return;
 var status=document.getElementById("vpq-support-status"),client=backend();
 if(!client){status.textContent="Request NOT sent: the secure submission service is unavailable. Please retry or use Copy/Download.";return}
 var button=this;button.disabled=true;status.textContent="Submitting securely…";
 try{
  var category=document.getElementById("vpq-support-type").value;
  var title=document.getElementById("vpq-support-title").value.trim();
  var location=document.getElementById("vpq-support-location").value.trim();
  var details=document.getElementById("vpq-support-detail").value.trim();
  var response=await client.functions.invoke("vpq-submit-feedback",{
   body:{category:category,title:title,location:location,details:details}
  });
  if(response.error)throw response.error;
  if(!response.data?.ok)throw new Error(response.data?.error||"Request service could not confirm delivery");
  status.textContent="✓ Request received by the private owner inbox. Thank you!";
  document.getElementById("vpq-support-title").value="";
  document.getElementById("vpq-support-detail").value="";
 }catch(error){status.textContent="Request NOT sent: "+(error?.message||"Delivery unavailable")+". Copy or download your report instead."}
 finally{button.disabled=false}
});
document.getElementById("vpq-photo-bank-open").addEventListener("click",async function(){
 try { const bank=await import("./media-library/owner-bank.js?v=1");await bank.openBank(); }
 catch(error){document.getElementById("vpq-support-owner-list").textContent=error.message}
});
setTimeout(checkOwner,700);
window.addEventListener("vpq-player-auth-change",checkOwner);
document.getElementById("vpq-support-copy").addEventListener("click",async function(){
 var r=getReport();if(!r)return;
 try{await navigator.clipboard.writeText(r.title+"\n\n"+r.body);document.getElementById("vpq-support-status").textContent="Copied. No report has been submitted."}
 catch(e){document.getElementById("vpq-support-status").textContent="Clipboard blocked. Please select and copy your entered text manually."}
});
document.getElementById("vpq-support-download").addEventListener("click",function(){
 var r=getReport();if(!r)return;
 var blob=new Blob([r.title+"\n\n"+r.body],{type:"text/plain;charset=utf-8"});
 var url=URL.createObjectURL(blob);
 var a=document.createElement("a");a.href=url;a.download="vet-pharm-quest-feedback.txt";document.body.appendChild(a);a.click();a.remove();
 setTimeout(function(){URL.revokeObjectURL(url)},1000);
 document.getElementById("vpq-support-status").textContent="Report downloaded to your device. It has not been sent.";
});
})();
