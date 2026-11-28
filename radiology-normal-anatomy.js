/* "What am I looking at?" · Normal radiographic anatomy for Exams 2 (abdomen) and 3 (skeleton).
 *  1) 8 short lessons from Dr. Victoria Morris's normal-anatomy lectures (CVM 743), each with a 5-question check.
 *  2) Find-it drills on atlas films that start unlabeled; "show me where" reveals the labels. Plus a normal-or-lesion pitfalls drill.
 * Lecture slides: LMU CVM course material used with permission for non-commercial study.
 * Atlas figures (owner-approved): Thrall & Robertson, Atlas of Normal Radiographic Anatomy and Anatomic Variants in the Dog and Cat, 2nd ed.
 */
(function(){'use strict';
let api=null,view={page:'home'},back=null;
const NS='normal-anatomy',STORE='vpq-normal-anatomy-v1';
const BASE='https://raw.githubusercontent.com/amppet22-prog/Vet-Pharm-Quest-/main/radiology-course-photos/';
const U=p=>/^https?:/.test(p)?p:BASE+p;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function hash(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function store(){try{return JSON.parse(localStorage.getItem(STORE)||'{}')||{}}catch(e){return {}}}
function save(fn){try{const s=store();fn(s);localStorage.setItem(STORE,JSON.stringify(s))}catch(e){}}
function award(id,ok){try{const r=api.awardQuestion?.(NS,id,ok);return r&&r.xp?'+'+r.xp+' study XP':''}catch(e){return ''}}
function pub(id){return (window.VPQ_IMAGING_PUBLISH?.getCases?.()||[]).find(c=>c.id===id)}
const isKey=v=>/\bannotat(?:ed|ion)\b/i.test((v.view||'')+' '+(v.caption||''));

const fig=(u,c)=>'<figure style="margin:0"><a href="'+E(U(u))+'" target="_blank" rel="noopener"><img loading="lazy" src="'+E(U(u))+'" alt="'+E(c)+'" style="display:block;width:100%;border-radius:10px;background:#1f2838"></a><figcaption style="font-size:11px;color:#6b7a90;margin-top:3px">'+E(c)+'</figcaption></figure>';
const grid=(...f)=>'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:10px;margin:8px 0 12px">'+f.join('')+'</div>';
const box=(t,h,bg='#fff',bd='#e2dcef')=>'<div style="background:'+bg+';border:1px solid '+bd+';border-radius:14px;padding:11px 13px;margin:0 0 11px">'+(t?'<b style="display:block;margin-bottom:4px;color:#3b4b71">'+t+'</b>':'')+h+'</div>';
const SL='<span style="font-size:10px;font-weight:800;background:#e8f4ff;color:#2f5f9a;border-radius:5px;padding:1px 5px;margin-left:4px">SLIDE</span>';
const AID='<span style="font-size:10px;font-weight:800;background:#f4ecff;color:#7d4fb0;border-radius:5px;padding:1px 5px;margin-left:4px">STUDY AID</span>';
const ul=a=>'<ul style="margin:4px 0;padding-left:18px">'+a.map(x=>'<li style="margin:3px 0">'+x+'</li>').join('')+'</ul>';
const table=(head,rows)=>'<table style="width:100%;border-collapse:collapse;font-size:12.5px"><tr>'+head.map(h=>'<th style="text-align:left;font-size:11px;color:#7d6595;padding:4px 6px">'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map((c,i)=>'<td style="border-top:1px solid #ece7f4;padding:5px 6px;vertical-align:top'+(i===0?';font-weight:700':'')+'">'+c+'</td>').join('')+'</tr>').join('')+'</table>';
const q=(t,a,o,ex)=>({q:t,a,o,ex});


/* ------------------------------------------------------------------ lessons */
const TB='<span style="font-size:10px;font-weight:800;background:#fff1dc;color:#9a5a12;border-radius:5px;padding:1px 5px;margin-left:4px">TEXTBOOK</span>';
const AT='Thrall & Robertson, Atlas of Normal Radiographic Anatomy and Anatomic Variants in the Dog and Cat, 2nd ed.';
const slideOf=id=>{const v=(pub(id)?.images||[]).filter(x=>x.url&&!isKey(x));return v.length?v[0].url:''};
const SLD=(id,c)=>{const u=slideOf(id);return u?fig(u,'Dr. Morris\'s slide — '+c):''};
/* Labels on/off: start unlabeled, tap to reveal the atlas labels. */
const PAIR=(n,fg,c)=>{const a=U('anatomy/atlas-'+n+'-plain.jpg'),b=U('anatomy/atlas-'+n+'-labels.jpg');
 return '<figure style="margin:0"><img loading="lazy" src="'+E(a)+'" data-plain="'+E(a)+'" data-lab="'+E(b)+'" alt="'+E(c)+'" style="display:block;width:100%;border-radius:10px;background:#1f2838">'+
  '<button type="button" onclick="var i=this.previousElementSibling,on=i.getAttribute(\'src\')===i.dataset.lab;i.src=on?i.dataset.plain:i.dataset.lab;this.textContent=on?\'👁️ Show labels\':\'🙈 Hide labels\'" style="margin:5px 0 0;padding:4px 10px;border-radius:8px;font-weight:800;font-size:12px">👁️ Show labels</button>'+
  '<figcaption style="font-size:11px;color:#6b7a90;margin-top:3px">📘 Atlas p. '+(+n.match(/p(\d+)/)[1]-6)+' — '+E(c)+'. Try naming everything first, then show the labels.</figcaption></figure>'};
const HOW=box('How to use this','<p style="margin:0">Every 📘 film starts <b>without labels</b>. Point at each shadow and say what it is out loud, <i>then</i> tap <b>Show labels</b> to check yourself.</p>','#eef6ff','#cfe0f5');

const LESSONS=[
 {id:'abd-views',icon:'🧭',title:'Abdomen: views and the 7 organs you can see',min:4,
  body:()=>HOW+box('Standard views & positioning'+SL,ul(['Lateral + VD. <b>Do not pull the pelvic limbs caudally</b> — it makes skin folds (linear opacities) and crowds the caudal abdomen; femurs perpendicular to the spine, flexion is better.','Line up the vertebrae: straight with even disc spaces on the lateral; spinous processes lined up on the VD.','No concern about inspiration vs expiration. Every view must include the <b>diaphragm</b> and the <b>urinary bladder/prostate</b>.']),'linear-gradient(120deg,#f4eaff,#eaf9f5)')+grid(SLD('exam2-normal-p03','standard views'))+
   box('Why you can see organs at all'+SL+AID,ul(['You only see an organ\'s edge where it touches a <b>different opacity</b> — usually fat (or gas). Fat around organs = good serosal detail.','Retroperitoneal organs (kidneys) sit against the body wall, only partly covered by peritoneum; intraperitoneal means covered by visceral peritoneum.']))+
   box('The 7 major organs'+SL,'<p style="margin:0">Liver · Spleen · Kidneys · Urinary bladder · Stomach · Small intestine · Large intestine. On every abdomen, find all seven before you look for anything abnormal.</p>')
  ,check:[q('Which two structures must every abdominal view include?','Diaphragm and bladder/prostate',['Diaphragm and bladder/prostate','Diaphragm and both kidneys','Liver and pelvic inlet','Stomach and bladder'],'Slide 4.'),
   q('Why not pull the pelvic limbs caudally for an abdomen?','Skin folds and a crowded caudal abdomen',['Skin folds and a crowded caudal abdomen','It rotates the pelvis on the VD','It pushes the bladder into the pelvis','It hides the prostate behind the femurs'],'Slide 4.'),
   q('You see an organ\'s edge because…','It touches a different opacity (fat or gas)',['It touches a different opacity (fat or gas)','Organs are denser than surrounding fluid','Peritoneum outlines each organ','Soft tissue is more opaque than fat only in dogs'],'Border = change in opacity.'),
   q('How many major organs should you identify?','7',['7','3','12','2'],'Slide 10.'),
   q('Kidneys are…','Retroperitoneal',['Retroperitoneal','Intraperitoneal only','Inside the thorax','Not visible'],'Slide 8.')]},

 {id:'liver-spleen',icon:'🟤',title:'Liver and spleen (dog vs cat)',min:5,
  body:()=>box('Liver'+SL,ul(['Cranial abdomen, <b>between the stomach and the diaphragm</b>; homogeneous soft tissue.','Should be <b>contained within the rib cage</b> on the lateral (mild extension past the costal arch can still be normal — see the Schnauzer below).','On the VD, the liver\'s appearance depends on how full the stomach is; most of it lies right of midline.','Use the <b>gastric axis</b>: a big liver pushes the stomach caudally/dorsally.']),'linear-gradient(120deg,#f4eaff,#eaf9f5)')+grid(SLD('exam2-normal-p11','liver, lateral'),PAIR('p252-a1','7-7 A','left lateral, German Shepherd — liver and gastric axis'),PAIR('p252-b1','7-7 B','VD — liver, fundus, antrum, spleen'),PAIR('p253-a1','7-8','liver past the costal arch but normal'))+
   box('Spleen'+SL,ul(['<b>Dog</b>: mid-left abdomen; head near the gastric fundus (gastrosplenic ligament); the tail is mobile — often a <b>triangle in the ventral abdomen on the lateral</b>.','<b>Cat</b>: usually seen only on the VD (left cranial, lateral to the stomach); sometimes not at all. <b>Seen on the lateral AND VD in a cat = a problem!</b>']))+grid(PAIR('p257-a1','7-14','dog: triangular spleen ventrally, kidneys dorsally'),PAIR('p260-a1','7-16','spleen vs liver: a fat plane separates them'),PAIR('p261-c1','7-17 C','cat VD: spleen on the left'),SLD('exam2-normal-p16','feline spleen'))
  ,check:[q('Where is the normal liver on the lateral?','Diaphragm to stomach, within the rib cage',['Diaphragm to stomach, within the rib cage','Caudal to the stomach, past the costal arch','Dorsal, against the kidneys','Ventral midabdomen, beside the spleen'],'Slide 11.'),
   q('In a dog, the triangular soft tissue in the ventral mid-abdomen on the lateral is usually…','The tail of the spleen',['The tail of the spleen','The caudal liver lobe','The urinary bladder apex','A mesenteric lymph node'],'Atlas 7-14; slide 14.'),
   q('A cat\'s spleen is visible on BOTH the lateral and the VD. This suggests…','Splenomegaly',['Splenomegaly','Normal for a cat','Obesity (fat outlines it)','Sedation effect — normal'],'Slide 16.'),
   q('A big liver tends to push the stomach…','Caudally (axis rotates)',['Caudally (axis rotates)','Cranially (axis rotates)','Ventrally only','To the right'],'Gastric axis, Atlas 7-7.'),
   q('The canine spleen head lies near the…','Gastric fundus',['Gastric fundus','Pylorus','Left kidney','Duodenum'],'Slide 14.')]},

 {id:'kidney-bladder',icon:'🫘',title:'Kidneys and bladder',min:4,
  body:()=>box('Kidneys'+SL,ul(['Paired, <b>retroperitoneal</b>, homogeneous soft tissue (cats may have fat in the renal hilus).','Size: <b>dog 2.5–3.5 × L2 length; cat 2.4–3 × L2 length</b>.','The right kidney is more cranial (in the curve of the liver); on the lateral they may superimpose.']),'linear-gradient(120deg,#f4eaff,#eaf9f5)')+grid(SLD('exam2-normal-p21','kidneys'),PAIR('p262-b1','7-18 B','cat right lateral: right and left kidneys'),PAIR('p258-b1','7-14 B','dog right lateral: kidneys'))+
   box('Urinary bladder'+SL,ul(['Caudal abdomen, homogeneous soft tissue; size varies a lot.','Gas inside only after cystocentesis or a urinary catheter.','The urethra is commonly seen in cats, less in dogs.']))+grid(SLD('exam2-normal-p25','urinary bladder'))
  ,check:[q('Normal canine kidney length is…','2.5–3.5 × L2',['2.5–3.5 × L2','1 × L2','5 × L2','Same as the heart'],'Slide 20.'),
   q('Normal feline kidney length is…','2.4–3 × L2',['2.4–3 × L2','4–5 × L2','1 × L5','Not measurable'],'Slide 20.'),
   q('Gas in the bladder is expected after…','Cystocentesis or catheterisation',['Cystocentesis or catheterisation','Emphysematous cystitis','Urethral obstruction','A bladder tumour'],'Slide 25.'),
   q('Which kidney is normally more cranial?','Right',['Right','Left','They are always level','Neither — they are pelvic'],'Atlas Ch. 7.'),
   q('Where are the kidneys in relation to the peritoneum?','Retroperitoneal',['Retroperitoneal','Intraperitoneal','In the pelvis','In the thorax'],'Slide 20.')]},

 {id:'gi',icon:'🌭',title:'Stomach, small and large intestine',min:6,
  body:()=>box('Stomach'+SL,ul(['Just caudal to the liver. <b>Fundus: left, dorsal. Pylorus: right, ventral</b> (more midline in cats). Body spans midline.','Normally contains fluid and gas — and <b>gas rises</b>:','<b>Right lateral</b>: fluid in the pylorus (can look like a round "mass"!), gas in the fundus.','<b>Left lateral</b>: fluid in the fundus, <b>gas in the pylorus</b>.']),'linear-gradient(120deg,#f4eaff,#eaf9f5)')+grid(PAIR('p267-a1','7-27 A','LEFT lateral: gas in the pylorus (GP)'),PAIR('p267-b1','7-27 B','RIGHT lateral: gas in the fundus (GF)'),PAIR('p267-c1','7-27 C','VD: fundus left, pylorus right'),SLD('exam2-normal-p30','stomach by recumbency'))+
   box('Small intestine'+SL,ul(['Duodenum: from the pylorus cranially/laterally, then caudally along the <b>right</b> body wall. Jejunum: mid-abdomen, a mass of folded tubes. Ileum: right mid-abdomen (looks like jejunum).','Normal width: <b>dog ≤ 1.5 × height of L2</b> (Morris); <b>cat ≤ 12 mm</b> serosa to serosa.']))+grid(PAIR('p285-a1','7-50','barium: pylorus → duodenal bulb → descending duodenum → caudal flexure → ascending duodenum'))+
   box('Large intestine'+SL,ul(['Ileum joins the ascending colon at the ileocolic junction (mid-abdomen); colon runs cranially (ascending), across just caudal to the stomach (transverse), then down the <b>left</b> side (descending) to the rectum.','Cecum: gas-filled, right mid-abdomen (less developed in cats).','Contents: feces (soft tissue/mottled) and gas; rarely fluid. Cats: rarely empty. Feline colon diameter < 1.28 × L5 length.']))+grid(PAIR('p297-b1','7-65 B','colon on the VD: ascending, transverse, descending'),PAIR('p293-a1','7-60','pneumocolon, lateral'),PAIR('p269-a1','7-29','transverse colon (TC) behind the stomach'))
  ,check:[q('In LEFT lateral recumbency, gas rises into the…','Pylorus',['Pylorus','Fundus','Colon only','Bladder'],'Slide 30.'),
   q('In RIGHT lateral recumbency, the fluid-filled pylorus can mimic…','A round soft-tissue mass',['A round soft-tissue mass','Free gas','A gastric foreign body','An enlarged liver lobe'],'Slide 30.'),
   q('Maximum normal small intestinal width in a dog (Morris)?','1.5 × the height of L2',['1.5 × the height of L2','3 × L2','12 cm','The width of the colon'],'Slide 33.'),
   q('Maximum normal small intestinal width in a cat?','12 mm',['12 mm','25 mm','2 × L5','5 mm'],'Slide 33.'),
   q('The descending colon runs along the…','Left side to the pelvis',['Left side to the pelvis','Right body wall','Ventral midline only','Thorax'],'Slide 34; atlas colon figures.')]},

 {id:'bone-basics',icon:'🦴',title:'Bones: naming views and a normal bone',min:5,
  body:()=>HOW+box('Views'+SL,ul(['Limbs: lateral-medial (or medial-lateral), flexed at varying degrees.','<b>Proximal limb: craniocaudal. Distal to the elbow/hock: dorsopalmar/dorsoplantar.</b> Obliques as needed.','Axial skeleton: DV/VD, laterals, skull obliques.']),'linear-gradient(120deg,#f4eaff,#eaf9f5)')+
   box('A normal long bone and joint'+SL+AID,ul(['Smooth, even <b>cortices</b>; fine trabecular medulla; smooth margins everywhere.','A normal joint space is <b>free of bony prominences</b> with <b>consistent opacity</b> throughout; smooth margins on all bones involved.','<b>Young animals</b>: open physes are lucent lines near the bone ends — and separate centres of ossification look like "fragments". Know them before you call a fracture (Atlas pp. 9–19).']))+grid(SLD('exam3x-anat2-p40','attributes of a normal long bone'),PAIR('p166-a1','5-39','6-month-old: open distal femoral and proximal tibial physes — normal'))+
   box('Pitfalls that are NOT lesions'+SL,ul(['Separate centre of ossification at the caudal glenoid (shoulder).','Interosseous ligament attachment / nutrient foramen on the radius and ulna — "do not mistake for fracture".','Sesamoid in the abductor pollicis longus at the carpus — "not a fracture chip!"','Fabellae behind the stifle; vascular channels in the tibia.']))+grid(SLD('exam3x-anat2-p26','shoulder pitfall'),PAIR('p176-a1','5-55','tibia: the vascular channel is normal'))
  ,check:[q('Below the elbow and hock, the frontal view is called…','Dorsopalmar / dorsoplantar',['Dorsopalmar / dorsoplantar','Craniocaudal','Ventrodorsal','Anteroposterior'],'Slide 5.'),
   q('A normal joint space should be…','Smooth, even and uniformly opaque',['Smooth, even and uniformly opaque','Slightly mottled from cartilage','Wider medially than laterally','Lined by small rounded osteophytes'],'Slide 43.'),
   q('Lucent lines near the ends of a puppy\'s long bones are usually…','Open physes',['Open physes','Fractures','Bone tumours','Artifacts'],'Atlas 5-39.'),
   q('A small bone beside the radial carpal bone medially is…','A normal sesamoid (abductor pollicis longus)',['A normal sesamoid (abductor pollicis longus)','A chip fracture of the radial carpal bone','An OCD fragment','Dystrophic mineralisation'],'Slide 32 pitfall.'),
   q('A linear lucency across the tibial cortex that is smooth and expected is…','A vascular channel (nutrient foramen)',['A vascular channel (nutrient foramen)','A fracture','A stress (fissure) fracture','A Mach band'],'Atlas; slide 30 pitfall.')]},

 {id:'forelimb',icon:'💪',title:'Forelimb: shoulder, elbow, carpus',min:6,
  body:()=>box('Shoulder'+SL,ul(['Scapula: spine and acromion; on the lateral it overlaps the opposite limb.','Name: glenoid cavity, supraglenoid tubercle, greater and lesser tubercles, caudal aspect of the humeral head (OCD site).','Joint: smooth margins, smooth borders on all bones, consistent opacity.']),'linear-gradient(120deg,#f4eaff,#eaf9f5)')+grid(PAIR('p99-a1','4-3 A','shoulder lateral'),PAIR('p99-b1','4-3 B','shoulder caudocranial'),SLD('exam3x-anat2-p24','shoulder joint'))+
   box('Elbow (cubital joint)'+SL,ul(['Three bones: humerus, radius, ulna. Clear joint space, no mixed opacities.','Views: neutral ML, <b>flexed ML</b> (frees the anconeal process from the epicondyles), craniocaudal (normal for the radial head to jut past the distal humerus), obliques for the condyles.','Know the ulnar processes: <b>anconeal, medial coronoid</b>, olecranon — fractures/fragments of these are common.']))+grid(PAIR('p114-a1','4-27','flexed lateral elbow'),PAIR('p113-a1','4-26','lateral elbow'),SLD('exam3x-anat2-p28','elbow'))+
   box('Antebrachium, carpus, manus'+SL,ul(['The radius is lateral to the ulna at the elbow but <b>medial at the carpus</b>.','Carpus: radial carpal (medial), ulnar carpal, accessory carpal (palmar), C1–C4, MC1–MC5. Views: ML, DP, obliques.','Manus: P1–P3; proximal and distal interphalangeal joints; palmar sesamoids.']))+grid(PAIR('p128-a1','4-51','carpus DP'),PAIR('p129-d1','4-52','carpus/manus oblique'),SLD('exam3x-anat2-p32','carpus'))
  ,check:[q('Which view frees the anconeal process from the epicondyles?','Flexed mediolateral elbow',['Flexed mediolateral elbow','Neutral mediolateral elbow','Craniocaudal elbow','Craniomedial-caudolateral oblique'],'Atlas 4-27; slide 29.'),
   q('At the carpus, the radius is…','Medial to the ulna',['Medial to the ulna','Lateral to the ulna','Caudal to the ulna','Fused to the ulna'],'Slide 30.'),
   q('The supraglenoid tubercle is part of the…','Scapula',['Scapula','Humerus','Radius','Ulna'],'Atlas 4-3.'),
   q('On the craniocaudal elbow, the radial head jutting past the distal humerus is…','Normal',['Normal','A luxation','A fracture','OCD'],'Slide 29.'),
   q('Which carpal bone is on the palmar side?','Accessory carpal bone',['Accessory carpal bone','Radial carpal bone','Ulnar carpal bone','Fourth carpal bone'],'Slide 32.')]},

 {id:'hindlimb',icon:'🦵',title:'Pelvis, hip, stifle, tarsus',min:6,
  body:()=>box('Pelvis & hips'+SL,ul(['Ilium, ischium, pubis, acetabulum, obturator foramen, sacroiliac joint.','Lateral: the leg closest to the plate goes cranially, the far leg caudally.','VD: extended-hip or frog-leg. <b>At least 50% of the femoral head should be covered by the acetabulum.</b>']),'linear-gradient(120deg,#f4eaff,#eaf9f5)')+grid(PAIR('p146-a1','5-9','pelvis VD — name every part'),SLD('exam3x-anat2-p38','hip close-up'))+
   box('Stifle'+SL,ul(['<b>Must be aligned</b>: femoral condyles overlap on the lateral; equal medial and lateral joint space on the craniocaudal.','Patella, patellar ligament, <b>infrapatellar fat pad</b> (the triangle of fat — loss of it = effusion), fabellae (sesamoids in the gastrocnemius), popliteal sesamoid, tibial tuberosity, fibula.']))+grid(PAIR('p164-b1','5-35 B','stifle craniocaudal'),SLD('exam3x-anat2-p41','stifle'),SLD('exam3x-anat2-p42','stifle alignment'))+
   box('Tarsus'+SL,ul(['Calcaneus (with the calcaneal tuber), talus (medial and lateral trochlear ridges), central tarsal bone, T1–T4, MT2–MT5.','Views: lateral, dorsoplantar, obliques; dorsoplantar distal to the tarsus.']))+grid(PAIR('p183-a1','5-63 A','tarsus lateral'),PAIR('p184-c1','5-63 C','tarsus DLPMO'),PAIR('p184-b1','5-63 B','tarsus DP'))
  ,check:[q('How much of the femoral head should the acetabulum cover?','At least 50%',['At least 50%','10%','None','100% always'],'Slide 38.'),
   q('On a well-positioned lateral stifle, the femoral condyles…','Overlap',['Overlap','Are side by side','Are not visible','Point caudally'],'Slide 42.'),
   q('The fabellae are…','Normal gastrocnemius sesamoids',['Normal gastrocnemius sesamoids','Avulsed condylar fragments','Mineralised menisci','Popliteal sesamoid fragments'],'Atlas 5-35; slide 42.'),
   q('Losing the infrapatellar fat pad triangle suggests…','Joint effusion',['Joint effusion','Normal stifle','Patellar fracture','Fabellar luxation'],'Slide 43 + study aid.'),
   q('The calcaneal tuber belongs to the…','Calcaneus',['Calcaneus','Talus','Tibia','Central tarsal bone'],'Atlas 5-63.')]},

 {id:'spine-skull',icon:'🧠',title:'Spine and skull: alignment first',min:4,
  body:()=>box('Spine'+SL,ul(['Alignment is everything — hard without sedation, and <b>improper alignment can cause misdiagnosis (IVDD)</b>. Be diligent!','Cervical: pad the mid-neck so it is parallel to the table; pull the forelimbs caudally. Look for consistent spacing between vertebrae, aligned spinous processes, smooth margins.','Thoracic: spinous processes get smaller from T1 caudally. Lumbar: include T12–T13 to the sacrum. Sacrum: 3 fused segments, fused with the ilium.']),'linear-gradient(120deg,#f4eaff,#eaf9f5)')+grid(SLD('exam3x-anat2-p12','cervical spine'),PAIR('p65-a1','3-13','cervical lateral: articular processes over the intervertebral foramen'),SLD('exam3x-anat2-p18','lumbar spine'))+
   box('Skull'+SL,ul(['Line up the <b>tympanic bullae</b> (unless you want an oblique), frontal sinuses, dental arcades and TMJs.','Name: maxilla, mandible, zygomatic arch, dorsal/middle/ventral nasal meatus.','Radiographs are often not the best skull test — consider CT/MRI.']))+grid(SLD('exam3x-anat2-p06','skull alignment'))
  ,check:[q('Why does spinal alignment matter so much?','Rotation can mimic narrowed disc spaces',['Rotation can mimic narrowed disc spaces','It changes the vertebral opacity','It hides spondylosis','It magnifies the canal'],'Slide 11.'),
   q('How many fused segments form the canine sacrum?','3',['3','1','7','13'],'Slide 19.'),
   q('On a lateral skull, what should superimpose?','The tympanic bullae',['The tympanic bullae','The frontal sinuses','The canine teeth','The zygomatic arches'],'Slide 6.'),
   q('Spinous processes in the thoracic spine…','Get smaller from T1 caudally',['Get smaller from T1 caudally','Get bigger from T1 caudally','Are tallest at T10','Are all equal height'],'Slide 16.'),
   q('For a lateral cervical spine you should…','Pad the mid-neck parallel to the table',['Pad the mid-neck parallel to the table','Flex the neck to open the disc spaces','Pull the forelimbs cranially','Extend the head fully dorsally'],'Slide 12.')]}
];

/* ------------------------------------------------------------------ skill banks */
const T=(img,ans,ex,key,src,more)=>Object.assign({img:[].concat(img),a:ans,ex,key,src},more||{});
const P=n=>'anatomy/atlas-'+n+'-plain.jpg',PL=n=>'anatomy/atlas-'+n+'-labels.jpg';
const QA=(n,id,qq,a,o,ex)=>T([P(n)],a,ex,PL(n),'Atlas (Thrall & Robertson)',{q:qq,o,id:'anat:'+id});
const ORG=['Liver','Spleen','Stomach fundus','Stomach pylorus','Right kidney','Left kidney','Urinary bladder','Descending duodenum','Transverse colon','Descending colon'];
const BN=['Humeral head','Supraglenoid tubercle','Anconeal process','Medial coronoid process','Accessory carpal bone','Sesamoid in abductor pollicis longus','Obturator foramen','Fabella','Calcaneal tuber','Talus (trochlea)','Open physis','Vascular channel'];
function skills(){
 const abd=[QA('p252-a1','a1','Homogeneous soft tissue between the diaphragm and the gas-filled stomach:','Liver',ORG,'Liver: cranial abdomen between diaphragm and stomach.'),
  QA('p252-b1','a2','On this VD, the gas-filled structure LEFT of midline (right side of the image) is the…','Stomach fundus',ORG,'Fundus = left and dorsal.'),
  QA('p267-a1','a3','LEFT lateral recumbency. The gas bubble in the ventral cranial abdomen is in the…','Stomach pylorus',ORG,'Left lateral: gas rises into the pylorus.'),
  QA('p267-b1','a4','RIGHT lateral recumbency. The gas in the dorsal cranial abdomen is in the…','Stomach fundus',ORG,'Right lateral: gas in the fundus, fluid in the pylorus.'),
  QA('p257-a1','a5','Dog, lateral. The triangular soft tissue on the ventral floor of the mid-abdomen is the…','Spleen',ORG,'Tail (distal extremity) of the spleen.'),
  QA('p261-c1','a6','Cat VD. The soft tissue lateral to the stomach on the LEFT is the…','Spleen',ORG,'Cat spleen is usually seen only on the VD.'),
  QA('p262-b1','a7','Cat right lateral. The two bean shapes in the dorsal mid-abdomen — the cranial one is the…','Right kidney',ORG,'Right kidney is more cranial.'),
  QA('p285-a1','a8','Barium. The segment running caudally along the RIGHT body wall is the…','Descending duodenum',ORG,'Pylorus → duodenal bulb → descending duodenum (right) → caudal flexure → ascending duodenum.'),
  QA('p269-a1','a9','The gas-filled tube crossing just caudal to the stomach is the…','Transverse colon',ORG,'TC in the atlas labels.'),
  QA('p297-b1','a10','VD pneumocolon. The segment running down the LEFT side to the pelvis is the…','Descending colon',ORG,'Ascending (right) → transverse → descending (left).')];
 const msk=[QA('p99-a1','m1','Lateral shoulder. The bony bump cranial to the glenoid on the scapula is the…','Supraglenoid tubercle',BN,'Atlas 4-3.'),
  QA('p99-b1','m2','Caudocranial shoulder. The rounded proximal humerus in the joint is the…','Humeral head',BN,'Caudal humeral head = classic OCD site.'),
  QA('p114-a1','m3','Flexed lateral elbow. The process sitting in the olecranon fossa is the…','Anconeal process',BN,'Flexion frees it from the epicondyles.'),
  QA('p128-a1','m4','DP carpus. The tiny bone at the medial side of the radial carpal bone is…','Sesamoid in abductor pollicis longus',BN,'"Not a fracture chip!" (Morris slide 32).'),
  QA('p146-a1','m5','VD pelvis. The large oval holes in the pelvic floor are the…','Obturator foramen',BN,'Atlas pelvis chapter.'),
  QA('p164-b1','m6','Craniocaudal stifle. The small round bones beside the femoral condyles are the…','Fabella',BN,'Sesamoids in the gastrocnemius.'),
  QA('p166-a1','m7','6-month-old stifle. The lucent lines across the distal femur and proximal tibia are…','Open physis',BN,'Normal growth plates.'),
  QA('p176-a1','m8','Lateral tibia. The thin smooth lucent line through the cortex is a…','Vascular channel',BN,'Normal — not a fracture.'),
  QA('p183-a1','m9','Lateral tarsus. The large caudal projection is the…','Calcaneal tuber',BN,'Atlas 5-63.'),
  QA('p184-c1','m10','Tarsus oblique. The ridged bone articulating with the tibia is the…','Talus (trochlea)',BN,'Medial and lateral trochlear ridges.')];
 const pit=[T([slideOf('exam3x-anat2-p26')].filter(Boolean),'Separate centre of ossification',"Dr. Morris slide 26: separate centre of ossification at the caudal glenoid — a pitfall.",'','Dr. Morris',{q:'Young dog shoulder. The small separate opacity at the caudal glenoid is…',o:['Separate centre of ossification','OCD flap (mineralised)','Glenoid avulsion fracture','Joint mouse'],id:'anat:p1'}),
  T([slideOf('exam3x-anat2-p30')].filter(Boolean),'Interosseous ligament attachment','Slide 30: do not mistake for fracture.','','Dr. Morris',{q:'Radius/ulna. The irregular area mid-shaft at the interosseous space is…',o:['Interosseous ligament attachment','Incomplete (fissure) fracture','Panosteitis','Early periosteal reaction'],id:'anat:p2'}),
  T([slideOf('exam3x-anat2-p32')].filter(Boolean),'Abductor pollicis longus sesamoid','Slide 32: not a fracture chip!','','Dr. Morris',{q:'Carpus. The small round bone medially is…',o:['Abductor pollicis longus sesamoid','Radial carpal chip fracture','OCD fragment','Calcinosis circumscripta'],id:'anat:p3'}),
  QA('p166-a1','p4','6-month-old. Undulating lucent line at the distal femur:','Open physis',['Open physis','Fracture','Osteomyelitis','Panosteitis'],'Distal femoral physis is undulating — normal.'),
  QA('p164-b1','p5','Two small round opacities caudal to the femoral condyles:','Fabella',['Fabella','Joint mice','OCD fragments','Fracture fragments'],'Fabellae — normal sesamoids.'),
  QA('p253-a1','p6','Liver extending a little past the costal arch in a normal dog:','Can be normal',['Can be normal','Means hepatomegaly','Means a liver mass','Means right heart failure'],'Atlas 7-8: normal dog; extension alone is not proof of enlargement.'),
  QA('p267-b1','p7','Right lateral: a round soft-tissue "mass" in the cranioventral abdomen is most likely…','Fluid-filled pylorus',['Fluid-filled pylorus','Liver mass','Splenic mass','Gastric foreign body'],'Slide 30: fluid-filled pylorus can be rounded.')].filter(x=>x.img.length);
 return {abd:{title:'Find it · abdomen',icon:'🫃',items:abd},msk:{title:'Find it · skeleton',icon:'🦴',items:msk},pit:{title:'Normal or lesion? (pitfalls)',icon:'⚠️',items:pit}};
}

/* ------------------------------------------------------------------ step-by-step class cases */
const S=(q,a,o,ex)=>({q,a,o:o||[],ex});
const CASES=[];

/* ------------------------------------------------------------------ rendering helpers */
function shell(title,html){api.showModal(title,'<div style="font-size:13px;color:#354967;line-height:1.55">'+html+'</div>');try{api.body.scrollTop=0}catch(e){}}
function navBtns(extra){return '<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"><button type="button" data-vpqna="home">← Anatomy</button>'+(extra||'')+'</div>'}
function order(seed,arr){return arr.slice().sort((a,b)=>hash(seed+a)-hash(seed+b))}
function opts(it){
 if(it.o.length<=4)return it.o.slice();
 const others=order(it.id,it.o.filter(x=>x!==it.a)).slice(0,3);return order(it.id+'x',[it.a,...others]);
}
const optBtn=(i,x,state,attr)=>{let st='background:#fff;border:1px solid #d8dfea;color:#344f78';if(state==='g')st='background:#e3f6e8;border:2px solid #2e9a57;color:#1d5e36';else if(state==='o')st='background:#fff0e0;border:2px solid #e07b1a;color:#8a4a0c';else if(state==='dim')st='background:#fafafa;border:1px solid #e3e6ee;color:#8a95a8';
 return '<button type="button" '+attr+'="'+i+'" aria-disabled="'+(state!=='')+'" style="display:block;width:100%;text-align:left;margin:6px 0;padding:10px 12px;border-radius:10px;font-weight:700;opacity:1;'+st+'">'+'ABCDEF'[i]+'. '+E(x)+(state==='g'?' ✓':'')+'</button>'};
const imgsHtml=list=>list.length?'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:8px;margin:8px 0">'+list.map((u,i)=>'<figure style="margin:0;background:#202a3b;border-radius:10px;overflow:hidden"><a href="'+E(U(u))+'" target="_blank" rel="noopener"><img loading="lazy" src="'+E(U(u))+'" alt="View '+'ABCD'[i]+'" style="display:block;width:100%;max-height:400px;object-fit:contain"></a><figcaption style="background:#eef2f8;color:#344f78;font-size:11.5px;padding:5px 8px"><b>View '+'ABCD'[i]+'</b> · tap to enlarge</figcaption></figure>').join('')+'</div>':'';

/* ------------------------------------------------------------------ pages */
function home(){
 const st=store(),L=st.lessons||{},items=st.items||{},cs=st.cases||{};
 const sk=skills();
 const lessonRows=LESSONS.map((l,i)=>{const r=L[l.id];return '<button type="button" data-vpqna="lesson-'+i+'" style="display:flex;gap:10px;align-items:center;text-align:left;width:100%;padding:9px 11px;margin:0 0 6px;background:#fff;border:1px solid '+(r?.score>=4?'#2e9a57':r?'#9fd3b5':'#d8dfea')+';border-radius:12px"><span style="font-size:20px">'+l.icon+'</span><span style="flex:1"><b style="color:#344f78">'+(i+1)+'. '+E(l.title)+'</b><small style="display:block;color:#68788a">about '+l.min+' min · quick check: 5 questions'+(r?' · <b style="color:#1d5e36">best '+r.score+'/5</b>':'')+'</small></span><span style="color:#7d6595;font-weight:800">›</span></button>'}).join('');
 const nxt=LESSONS.findIndex(l=>!(L[l.id]?.score>=4));
 const skillCard=k=>{const s=sk[k],n=s.items.length,done=s.items.filter(it=>items[it.id]).length;
  return '<div style="background:#fff;border:1px solid #d8dfea;border-radius:12px;padding:9px 11px"><b style="color:#344f78">'+s.icon+' '+E(s.title)+'</b><small style="display:block;color:#68788a">'+n+' questions · '+done+' answered correctly</small>'+
  '<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">'+[5,10,0].filter(c=>c===0||c<n).map(c=>'<button type="button" data-vpqna="run-'+k+'-'+c+'" style="padding:4px 9px;border-radius:8px;font-weight:800;font-size:12px">'+(c?c+' shuffled':'All '+n)+'</button>').join('')+'</div>'+
  '<details style="margin-top:6px"><summary style="cursor:pointer;font-size:12px;color:#5d6d84;font-weight:700">Pick a film</summary><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">'+s.items.map((it,i)=>'<button type="button" data-vpqna="pick-'+k+'-'+i+'" style="padding:3px 8px;border-radius:8px;font-size:12px;'+(items[it.id]?'background:#e3f6e8;border:1px solid #2e9a57':'')+'">'+(it.img.length?'Film ':'Q ')+(i+1)+(items[it.id]?' ✓':'')+'</button>').join('')+'</div></details></div>'};
 const groups=[...new Set(CASES.map(c=>c.g))];
 const caseList=groups.map(g=>'<details style="margin:0 0 6px"><summary style="cursor:pointer;font-weight:800;color:#3b4b71">'+E(g)+' <small style="color:#68788a;font-weight:600">('+CASES.filter(c=>c.g===g).length+')</small></summary><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:6px;margin:6px 0">'+CASES.map((c,i)=>[c,i]).filter(([c])=>c.g===g).map(([c,i])=>{const p=pub(c.id);const name=String(p?.title||'').split(' · ').slice(2).join(' · ')||'Case';const r=cs[c.id];return '<button type="button" data-vpqna="case-'+i+'" style="text-align:left;padding:8px 10px;background:#fff;border:1px solid '+(r?.done?'#2e9a57':'#d8dfea')+';border-radius:10px"><b style="font-size:12.5px;color:#344f78">'+(r?.done?'⭐ ':'')+E(name)+'</b><small style="display:block;color:#68788a">'+E(p?.species||'')+' · '+c.steps.length+' steps'+(r?.done?' · '+r.score+'/'+c.steps.length:'')+'</small></button>'}).join('')+'</div></details>').join('');
 shell('🧭 What am I looking at? · Normal anatomy',
  '<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"><button type="button" data-vpqna="back">← '+E(back?.backLabel||'X-ray Table')+'</button></div>'+
  box('📖 1 · Start here — learn it','<p style="margin:0 0 8px;font-size:12.5px;color:#53647c">Suggested order — everything is open. Lessons 1–4 = abdomen (Exam 2), 5–8 = skeleton (Exam 3). 📘 films start unlabeled — name what you see, then show the labels.</p>'+(nxt>=0?'<button type="button" data-vpqna="lesson-'+nxt+'" style="margin:0 0 8px;background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800">▶ '+(nxt===0&&!Object.keys(L).length?'Start':'Continue')+': '+E(LESSONS[nxt].title)+'</button>':'')+lessonRows,'linear-gradient(120deg,#f4eaff,#eaf9f5)','#e0d6ed')+
  box('🎯 2 · Practice by skill','<p style="margin:0 0 8px;font-size:12.5px;color:#53647c">Answer first, then tap "Show me where" to see the atlas labels.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px">'+['abd','msk','pit'].map(skillCard).join('')+
   '<div style="background:#fff;border:1px solid #d8dfea;border-radius:12px;padding:9px 11px"><b style="color:#344f78">🔀 Mixed practice</b><small style="display:block;color:#68788a">Every skill, shuffled</small><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px"><button type="button" data-vpqna="run-mixed-10" style="padding:4px 9px;border-radius:8px;font-weight:800;font-size:12px">10 shuffled</button><button type="button" data-vpqna="run-mixed-20" style="padding:4px 9px;border-radius:8px;font-weight:800;font-size:12px">20 shuffled</button></div></div></div>','#fff')+
  (CASES.length?box('🩺 3 · Cases',''+caseList,'#fff'):'')+
  '<p style="font-size:11px;color:#6b7a90">Slides: Dr. Victoria Morris, Normal Radiographic Anatomy (Abdomen; Musculoskeletal), LMU CVM 743 — course material used with permission for non-commercial study. 📘 '+E(AT)+' — credited by page. "Study aid" = general knowledge added for the game.</p>');
}
let L={i:0,qi:-1,ans:{}};
function lesson(i){
 L={i,qi:-1,ans:{}};const l=LESSONS[i];
 shell(l.icon+' Lesson '+(i+1)+' · '+l.title,navBtns((i>0?'<button type="button" data-vpqna="lesson-'+(i-1)+'">‹ Lesson '+i+'</button>':'')+(i<LESSONS.length-1?'<button type="button" data-vpqna="lesson-'+(i+1)+'">Lesson '+(i+2)+' ›</button>':''))+l.body()+
  '<div style="text-align:center;margin:14px 0"><button type="button" data-vpqna="check" style="background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800;padding:10px 16px">✅ Quick check · 5 questions</button></div>');
}
function check(){
 const l=LESSONS[L.i],k=L.qi,it=l.check[k];
 if(k>=l.check.length){const score=Object.values(L.ans).filter(Boolean).length;save(s=>{s.lessons=s.lessons||{};const old=s.lessons[l.id]?.score||0;s.lessons[l.id]={score:Math.max(old,score)}});
  return shell('✅ Quick check · '+l.title,navBtns()+box('',(score>=4?'<b style="color:#1d5e36;font-size:16px">🎉 '+score+' / 5</b><p>Nice — you\'ve got this lesson.</p>':'<b style="color:#8a4a0c;font-size:16px">'+score+' / 5</b><p>Worth a second look before moving on.</p>')+'<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" data-vpqna="lesson-'+L.i+'">↺ Review the lesson</button>'+(L.i<LESSONS.length-1?'<button type="button" data-vpqna="lesson-'+(L.i+1)+'" style="background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800">Next: '+E(LESSONS[L.i+1].title)+' ›</button>':'<button type="button" data-vpqna="run-mixed-10" style="background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800">🔀 Try mixed practice</button>')+'</div>','#fff'));
 }
 const o=order(l.id+k,it.o),chosen=L.ans['c'+k];
 shell('✅ Quick check · '+l.title,navBtns('<button type="button" data-vpqna="lesson-'+L.i+'">↺ Back to the lesson</button>')+'<small style="color:#5d6d84">Question '+(k+1)+' of 5</small>'+
  box('',(it.img?imgsHtml([it.img]):'')+'<b style="font-size:14px">'+E(it.q)+'</b>'+o.map((x,i)=>optBtn(i,x,chosen===undefined?'':x===it.a?'g':i===chosen?'o':'dim','data-vpqna-qc')).join('')+
  (chosen!==undefined?'<p style="margin:6px 0 0;font-weight:700;color:'+(o[chosen]===it.a?'#1d5e36':'#8a4a0c')+'">'+(o[chosen]===it.a?'✓ Correct.':'Not quite — the answer is in green.')+'</p><p style="margin:4px 0 0;font-size:12.5px">'+E(it.ex)+'</p><div style="text-align:right"><button type="button" data-vpqna="qnext" style="font-weight:800">'+(k<4?'Next question ›':'See my score ›')+'</button></div>':''),'#f7f1fd','#dacfe8'));
}
let R={list:[],at:0,chosen:{},key:false,title:''};
function run(list,title,at=0){R={list,at,chosen:{},key:false,title};runRender()}
function runRender(){
 const it=R.list[R.at],n=R.list.length,o=opts(it),ch=R.chosen[R.at];
 const nav='<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><button type="button" data-vpqna="home">← Anatomy</button><button type="button" data-vpqna="rprev" '+(R.at===0?'disabled':'')+'>‹ Previous</button><button type="button" data-vpqna="rnext" '+(R.at>=n-1?'disabled':'')+'>Next ›</button><small style="color:#5d6d84;margin-left:auto">'+(it.img.length?'Film':'Question')+' '+(R.at+1)+' of '+n+'</small></div>';
 const done=Object.keys(R.chosen).length===n,score=R.list.filter((x,i)=>R.chosen[i]!==undefined&&opts(x)[R.chosen[i]]===x.a).length;
 shell('🎯 '+R.title,nav+imgsHtml(it.img)+
  box('','<b style="font-size:14px">'+E(it.q)+'</b>'+o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===it.a?'g':i===ch?'o':'dim','data-vpqna-ans')).join('')+
  (ch!==undefined?'<p style="margin:6px 0 0;font-weight:700;color:'+(o[ch]===it.a?'#1d5e36':'#8a4a0c')+'">'+(o[ch]===it.a?'✓ Correct.':'Not quite — the answer is in green.')+(R.reward?' '+E(R.reward):'')+'</p><p style="margin:4px 0 0;font-size:12.5px">'+E(it.ex)+'</p>'+(it.src?'<p style="margin:4px 0 0;font-size:11px;color:#6b7a90">Source: '+E(String(it.src).replace(/^Exam 4 · /,''))+'</p>':'')+
   (it.key?'<div class="buttonrow" style="margin-top:6px"><button type="button" data-vpqna="rkey">'+(R.key?'🙈 Hide the labels':'👉 Show me where (labels)')+'</button></div>'+(R.key?'<a href="'+E(U(it.key))+'" target="_blank" rel="noopener"><img loading="lazy" src="'+E(U(it.key))+'" alt="Marked slide" style="display:block;width:100%;border-radius:10px;margin-top:6px"></a>':''):''):''),'#f7f1fd','#dacfe8')+
  (done?box('🏁 Round finished','<b style="font-size:15px;color:'+(score>=n*.8?'#1d5e36':'#8a4a0c')+'">'+score+' / '+n+'</b><div class="buttonrow" style="margin-top:6px"><button type="button" data-vpqna="home">← Pick another skill</button></div>','#eefaf3','#c7e7d4'):'')+nav);
}
let CS={i:0,step:0,chosen:[],key:false};
function caseOpen(i){CS={i,step:0,chosen:[],key:false};caseRender()}
function caseRender(){
 const cdef=CASES[CS.i],c=pub(cdef.id);if(!c)return home();
 const views=(c.images||[]).filter(v=>v.url&&!isKey(v)).map(v=>v.url),keys=(c.images||[]).filter(v=>v.url&&isKey(v));
 const name=String(c.title||'').split(' · ').slice(2).join(' · ');
 const stepHtml=cdef.steps.map((s,k)=>{
  if(k>CS.step)return '<div style="border:1px dashed #d8dfea;border-radius:12px;padding:8px 11px;margin:0 0 8px;color:#9aa5b8"><b>Step '+(k+1)+'</b> · locked</div>';
  const o=order(cdef.id+k,s.o),ch=CS.chosen[k];
  return '<div style="background:'+(ch===undefined?'#f7f1fd':'#fff')+';border:'+(ch===undefined?'2px solid #3b4b71':'1px solid #dacfe8')+';border-radius:12px;padding:10px 12px;margin:0 0 8px"><b>Step '+(k+1)+' · '+E(s.q)+'</b>'+o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===s.a?'g':i===ch?'o':'dim','data-vpqna-step')).join('')+
   (ch!==undefined?'<p style="margin:4px 0 0;font-size:12.5px"><b style="color:'+(o[ch]===s.a?'#1d5e36':'#8a4a0c')+'">'+(o[ch]===s.a?'✓ Correct.':'Not quite.')+'</b> '+E(s.ex)+'</p>':'')+'</div>'}).join('');
 const finished=CS.chosen.length===cdef.steps.length&&CS.chosen.every(x=>x!==undefined);
 const score=cdef.steps.filter((s,k)=>CS.chosen[k]!==undefined&&order(cdef.id+k,s.o)[CS.chosen[k]]===s.a).length;
 const pv=CS.i>0,nx=CS.i<CASES.length-1;
 shell('🩺 '+E(cdef.g),'<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><button type="button" data-vpqna="home">← Anatomy</button><button type="button" data-vpqna="cprev" '+(pv?'':'disabled')+'>‹ Previous case</button><button type="button" data-vpqna="cnext" '+(nx?'':'disabled')+'>Next case ›</button><small style="color:#5d6d84;margin-left:auto">Case '+(CS.i+1)+' of '+CASES.length+'</small></div>'+
  '<h2 style="font-size:16px;margin:10px 0 2px;color:#3b4b71">'+E(name)+'</h2><p style="margin:0 0 6px;color:#7d6595;font-size:12px">'+E(c.species||'')+' · '+cdef.steps.length+' steps</p>'+
  (c.history?'<div style="border:1px solid #dbe2f0;border-radius:12px;background:#f4f8ff;padding:9px 12px"><b>🏥 History</b><p style="margin:4px 0 0">'+E(c.history)+'</p></div>':'')+imgsHtml(views)+stepHtml+
  (finished?box('🏁 '+score+' / '+cdef.steps.length+' steps correct','<p style="margin:0 0 4px"><b>Findings.</b> '+E(c.findings||'')+'</p><p style="margin:0"><b>Interpretation.</b> '+E(c.interpretation||'')+'</p>'+
   (keys.length?'<div class="buttonrow" style="margin-top:8px"><button type="button" data-vpqna="ckey">'+(CS.key?'🙈 Hide answer keys':'🖼️ Show answer keys ('+keys.length+')')+'</button></div>'+(CS.key?keys.map(v=>'<figure style="margin:8px 0 0"><a href="'+E(v.url)+'" target="_blank" rel="noopener"><img loading="lazy" src="'+E(v.url)+'" alt="" style="width:100%;border-radius:10px;border:1px solid #cfd8e6"></a><figcaption style="font-size:11px;color:#5d6d84">'+E(String(v.view).replace(/^Annotated (teaching key|comparison|textbook view) · /,''))+'</figcaption></figure>').join(''):''):'')+
   '<p style="font-size:11px;color:#6b7a90;margin:8px 0 0">'+E(c.source||'')+'</p>'+(nx?'<div style="text-align:right"><button type="button" data-vpqna="cnext" style="font-weight:800">Next case ›</button></div>':''),'#f0f9f5','#cce4db'):''));
}

function open(o){back=o||back;return (window.VPQ_IMAGING_PUBLISH?.load?.()||Promise.resolve()).then(home).catch(home)}
function shuffle(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function init(ctx){
 api=ctx;if(api.body.__vpqNaInit)return;api.body.__vpqNaInit=true;
 api.body.addEventListener('click',e=>{
  const qc=e.target.closest('[data-vpqna-qc]');if(qc){e.preventDefault();const k=L.qi;if(L.ans['c'+k]!==undefined)return;const l=LESSONS[L.i],it=l.check[k],o=order(l.id+k,it.o),i=+qc.dataset.vpqnaQc;L.ans['c'+k]=i;L.ans[k]=o[i]===it.a;award('lesson:'+l.id+':'+k,o[i]===it.a);return check()}
  const an=e.target.closest('[data-vpqna-ans]');if(an){e.preventDefault();if(R.chosen[R.at]!==undefined)return;const it=R.list[R.at],i=+an.dataset.vpqnaAns,ok=opts(it)[i]===it.a;R.chosen[R.at]=i;R.reward=award(it.id,ok);if(ok)save(s=>{s.items=s.items||{};s.items[it.id]=true});return runRender()}
  const st=e.target.closest('[data-vpqna-step]');if(st){e.preventDefault();const k=CS.step,cdef=CASES[CS.i];if(CS.chosen[k]!==undefined)return;const s=cdef.steps[k],i=+st.dataset.vpqnaStep,ok=order(cdef.id+k,s.o)[i]===s.a;CS.chosen[k]=i;award('case:'+cdef.id+':'+k,ok);if(k<cdef.steps.length-1)CS.step=k+1;else{const sc=cdef.steps.filter((s2,j)=>order(cdef.id+j,s2.o)[CS.chosen[j]]===s2.a).length;save(s2=>{s2.cases=s2.cases||{};const old=s2.cases[cdef.id]?.score||0;s2.cases[cdef.id]={done:true,score:Math.max(old,sc)}})}return caseRender()}
  const b=e.target.closest('[data-vpqna]');if(!b||b.disabled)return;e.preventDefault();const k=b.dataset.vpqna;
  if(k==='back')return back?.onBack?back.onBack():window.VPQ_IMAGING_SUITE?.xrayHome?.();
  if(k==='home')return home();
  if(k.startsWith('lesson-'))return lesson(+k.slice(7));
  if(k==='check'){L.qi=0;L.ans={};return check()}
  if(k==='qnext'){L.qi++;return check()}
    if(k.startsWith('run-')){const [,sk,c]=k.split('-'),all=skills();let list,title;if(sk==='mixed'){list=shuffle(Object.values(all).flatMap(s=>s.items));title='Mixed practice'}else{list=+c?shuffle(all[sk].items):all[sk].items.slice();title=all[sk].title}if(+c)list=list.slice(0,+c);return run(list,title)}
  if(k.startsWith('pick-')){const [,sk,i]=k.split('-'),all=skills();return run(all[sk].items.slice(),all[sk].title,+i)}
  if(k==='rprev'){R.at=Math.max(0,R.at-1);R.key=false;R.reward='';return runRender()}
  if(k==='rnext'){R.at=Math.min(R.list.length-1,R.at+1);R.key=false;R.reward='';return runRender()}
  if(k==='rkey'){R.key=!R.key;return runRender()}
  if(k.startsWith('case-'))return caseOpen(+k.slice(5));
  if(k==='cprev')return caseOpen(CS.i-1);
  if(k==='cnext')return caseOpen(CS.i+1);
  if(k==='ckey'){CS.key=!CS.key;return caseRender()}
 });
}
window.VPQ_NORMAL_ANATOMY=Object.freeze({init,open,home:open,lessons:LESSONS.length,cases:CASES.length,audit:()=>({lessons:LESSONS.map(l=>({id:l.id,title:l.title,check:l.check})),skills:skills(),cases:CASES})});
})();
