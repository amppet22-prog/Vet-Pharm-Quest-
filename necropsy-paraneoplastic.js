/* Necropsy room · Handbook Shelf → 🎗️ Neoplasia corner: Paraneoplastic syndromes (Lecture 30, Dr. Andersson).
 *  1) Learn: 6 short lessons, each with a 5-question check.
 *  2) Cheat sheet: one table — syndrome · mechanism · tumours · clue · don't confuse.
 *  3) Practice by skill: name the syndrome from the history · which tumour? · photo ID · mixed.
 *  4) Cases step by step (8).
 * Badges: SLIDE = lecture slide · CLASS NOTES = your handwriting on the slides · OTHER LECTURE = where it shows up elsewhere in your course
 * · STUDY AID = general knowledge added for the game. Course photos/slides used with LMU permission for non-commercial study.
 * Later: the rest of the neoplasia section (cytology) will join this corner.
 */
(function(){'use strict';
let api=null;
const NS='paraneoplastic',STORE='vpq-paraneoplastic-v1';
const BASE='https://raw.githubusercontent.com/amppet22-prog/Vet-Pharm-Quest-/main/pathology-course-photos/exam2/L30/';
const U=p=>/^https?:/.test(p)?p:BASE+p;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function hash(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function order(seed,arr){return arr.slice().sort((a,b)=>hash(seed+a)-hash(seed+b))}
function shuffle(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function store(){try{return JSON.parse(localStorage.getItem(STORE)||'{}')||{}}catch(e){return {}}}
function save(fn){try{const s=store();fn(s);localStorage.setItem(STORE,JSON.stringify(s))}catch(e){}}
function award(id,ok){try{const r=api.awardQuestion?.(NS,id,ok);return r&&r.xp?' +'+r.xp+' study XP':''}catch(e){return ''}}
const fig=(u,c)=>'<figure style="margin:0"><a href="'+E(U(u))+'" target="_blank" rel="noopener"><img loading="lazy" src="'+E(U(u))+'" alt="'+E(c)+'" style="display:block;width:100%;border-radius:10px;background:#1f2838"></a><figcaption style="font-size:11px;color:#6b7a90;margin-top:3px">'+E(c)+'</figcaption></figure>';
const grid=(...f)=>'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:10px;margin:8px 0 12px">'+f.join('')+'</div>';
const box=(t,h,bg='#fff',bd='#e2dcef')=>'<div style="background:'+bg+';border:1px solid '+bd+';border-radius:14px;padding:11px 13px;margin:0 0 11px">'+(t?'<b style="display:block;margin-bottom:4px;color:#3b4b71">'+t+'</b>':'')+h+'</div>';
const tag=(t,bg,fg)=>'<span style="font-size:10px;font-weight:800;background:'+bg+';color:'+fg+';border-radius:5px;padding:1px 5px;margin-left:4px">'+t+'</span>';
const SL=tag('SLIDE','#e8f4ff','#2f5f9a'),NT=tag('CLASS NOTES','#e6f6ee','#23744a'),OL=tag('OTHER LECTURE','#eef0ff','#4b4fa8'),AID=tag('STUDY AID','#f4ecff','#7d4fb0'),CAU=tag('⚠ CHECK','#ffe9e6','#a33a2a'),EX=tag('⭐ KNOW FOR EXAM','#fff4c2','#7a5d00');
const ul=a=>'<ul style="margin:4px 0;padding-left:18px">'+a.map(x=>'<li style="margin:3px 0">'+x+'</li>').join('')+'</ul>';
const table=(head,rows)=>'<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12.5px"><tr>'+head.map(h=>'<th style="text-align:left;font-size:11px;color:#7d6595;padding:4px 6px">'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map((c,i)=>'<td style="border-top:1px solid #ece7f4;padding:5px 6px;vertical-align:top'+(i===0?';font-weight:700':'')+'">'+c+'</td>').join('')+'</tr>').join('')+'</table></div>';
const cmp=h=>box('🔀 Don\'t confuse with',h,'#fff8ef','#f1dcc0');
const q=(t,a,o,ex)=>({q:t,a,o,ex});
const P=(f,c)=>fig(f,c);
const N=(s,c)=>fig('notes/s'+String(s).padStart(2,'0')+'.jpg','Slide '+s+' with your notes — '+c);

/* ================================================================== lessons */
const LESSONS=[
 {id:'what',icon:'🎗️',title:'What a paraneoplastic syndrome is + cachexia',min:4,
  body:()=>box('Definition'+SL+NT,ul(['<b>Systemic clinical signs secondary to a tumour</b>, occurring <b>distant</b> to the primary tumour — <b>not</b> metastasis (your note: "what\'s important").','Caused by the tumour producing <b>hormones, cytokines</b>, etc.','Not every cancer produces every syndrome.']),'linear-gradient(120deg,#fde8f0,#f4eaff)')+
   box('The six categories'+SL,'<ol style="margin:4px 0;padding-left:20px"><li><b>Systemic</b> — cachexia</li><li><b>Endocrine</b> — hypercalcemia, hypoglycemia, hyperthyroidism, hyperestrogenism</li><li><b>Skeletal</b> — hypertrophic osteopathy</li><li><b>Vascular / hematopoietic</b> — thrombocytopenia, hyperglobulinemia</li><li><b>Neurologic</b> — myasthenia gravis</li><li><b>Cutaneous</b> — dermatofibrosis, hepatocutaneous syndrome, feline alopecia, exfoliative dermatitis, pemphigus</li></ol>')+
   box('1 · Systemic: cachexia'+SL,ul(['<b>Cachexia</b> = fat and muscle loss during chronic inflammatory states or cancer; complex and multifactorial.','Driven partly by <b>TNF-α, IL-1, IL-6, prostaglandins</b>.','<b>Raises basal metabolic rate</b> and causes <b>anorexia</b> → atrophy/loss of muscle and fat.']))+
   grid(P('cachexia-sheep.jpg','Cachexia'),P('cachexia-lamb.jpg','Emaciated carcass — serous atrophy of fat'),N(4,'summary table of syndromes'))+
   cmp('<b>Cachexia</b> (high metabolic rate + anorexia, cytokines) vs <b>starvation</b> (metabolic rate falls) vs <b>metastasis</b> (tumour growing at a distant site — not paraneoplastic).')
  ,check:[q('A paraneoplastic syndrome is…','Systemic signs caused by tumour products, distant from the tumour',['Systemic signs caused by tumour products, distant from the tumour','Spread of tumour cells to a distant site','A benign tumour next to a malignant one','Any sign at the tumour site'],'Slide 4 — not metastasis.'),
   q('Which cytokine is NOT on the cachexia slide?','IL-4',['IL-4','TNF-α','IL-1','IL-6'],'TNF-α, IL-1, IL-6, prostaglandins.'),
   q('Cancer cachexia does what to basal metabolic rate?','Raises it',['Raises it','Lowers it','No change','Stops it'],'Plus anorexia.'),
   q('How many categories of paraneoplastic syndrome did the lecture list?','Six',['Six','Three','Four','Ten'],'Systemic, endocrine, skeletal, vascular/hematopoietic, neurologic, cutaneous.'),
   q('Tumour cells growing in the lung from a mammary carcinoma are…','Metastasis, not paraneoplastic',['Metastasis, not paraneoplastic','A paraneoplastic syndrome','Cachexia','Hypertrophic osteopathy'],'Paraneoplastic = effect of tumour products.')]},

 {id:'calcium',icon:'🦴',title:'Endocrine I · Hypercalcemia (HHM)',min:6,
  body:()=>box('Hypercalcemia'+SL,ul(['<b>Most common cause of hypercalcemia in dogs is neoplasia.</b>','Mechanisms: (1) tumour <b>PTHrP</b> — the most common cause of tumour-associated hypercalcemia; (2) tumour PGE1/2, IL-1β, TGF-α, etc.; (3) excess calcium production (hypercalcemia of malignancy); (4) bone metastasis — <b>not paraneoplastic</b>, a direct effect of the bony tumour (your note: bony lysis).']),'linear-gradient(120deg,#fde8f0,#f4eaff)')+
   box('Humoral hypercalcemia of malignancy (HHM)'+SL+NT,ul(['Also called <b>pseudohyperparathyroidism</b>: tumour PTHrP has homology with PTH → same effects.','Neoplasia belongs on the hypercalcemia differential list, but it is not the only one — e.g., <b>schistosomiasis</b> also acts through PTHrP. Your note: "DDx list can be long."']))+
   box('Tumours'+SL+NT+EX,table(['Know for the exam','Reference list'],[['<b>Lymphoma</b><br><b>Apocrine gland anal sac adenocarcinoma (AGASACA)</b><br><b>Multiple myeloma</b>','Thyroid carcinoma · mammary carcinoma · melanoma · CLL · parathyroid tumours · SCC · renal cell carcinoma · bronchoalveolar carcinoma · nasal adenocarcinoma · fibrosarcoma (cat) · osteosarcoma (cat)']]))+
   box('What the slides showed'+SL+NT,ul(['AGASACA dog: <b>Ca 17.5 mg/dL</b> (ref 8.8–11.2) on bloodwork; perianal mass. Cut mass: soft, multilobulated, tan to pink (your notes).','Lymphoma: enlarged lymph nodes (two cut open); lymphoma infiltrating the bone marrow; stomach with a roughened "cobblestone" appearance; Ca 12.6 mg/dL.','Cytology: round-cell tumour in sheets (lymphoma) vs gland formation (AGASACA) — your notes.']))+
   grid(P('agasaca.jpg','AGASACA — perianal mass'),P('agasaca-cytology.jpg','Lymphoma cytology — round-cell tumour in sheets (slide 8)'),P('agasaca-histo.jpg','AGASACA histology'),N(10,'AGASACA dog, Ca 17.5'),N(12,'lymphoma can also cause hypercalcemia'),N(13,'lymphoma: stomach, heart'))+
   box('Lab pattern & consequences'+AID+OL,ul(['HHM: <b>high ionized Ca</b>, <b>low/low-normal PTH</b>, <b>high PTHrP</b> (often low phosphorus). Primary hyperparathyroidism instead has high PTH.','Long-standing hypercalcemia → <b>metastatic mineralization</b> (kidney, lung, stomach) and PU/PD — see Lecture 43 (endocrine).','Oral SCC in cats can also cause paraneoplastic hypercalcemia (Lecture 59).','Clinical tip: palpate the <b>anal sacs</b> and <b>lymph nodes</b> in every hypercalcemic dog.']))+
   cmp('<b>HHM</b> (PTHrP, low PTH) vs <b>primary hyperparathyroidism</b> (parathyroid adenoma, high PTH) vs <b>bone metastasis</b> (osteolysis — not paraneoplastic) vs <b>vitamin D toxicosis</b> (rodenticide, plants).')
  ,check:[q('Most common cause of hypercalcemia in dogs?','Neoplasia',['Neoplasia','Vitamin D toxicosis','Primary hyperparathyroidism','Kidney disease'],'Slide 7.'),
   q('Most common mechanism of tumour-associated hypercalcemia?','PTHrP production',['PTHrP production','Bone metastasis','Vitamin D production','Calcitonin deficiency'],'Slide 7.'),
   q('Hypercalcemia from osteosarcoma metastasis to bone is…','Not paraneoplastic — a direct tumour effect',['Not paraneoplastic — a direct tumour effect','Humoral hypercalcemia of malignancy','Pseudohyperparathyroidism','Cachexia'],'Slide 7, mechanism 4.'),
   q('Which three tumours were marked "know for the exam"?','Lymphoma, AGASACA, multiple myeloma',['Lymphoma, AGASACA, multiple myeloma','Insulinoma, thymoma, Sertoli cell tumour','Melanoma, SCC, osteosarcoma','HSA, leiomyoma, HCC'],'Your notes on slide 9.'),
   q('A non-neoplastic disease that also raises calcium through PTHrP:','Schistosomiasis',['Schistosomiasis','Hepatic lipidosis','Pyometra','Parvovirus'],'Slide 8.')]},

 {id:'endo2',icon:'🩸',title:'Endocrine II · Hypoglycemia, hyperthyroidism, hyperestrogenism',min:6,
  body:()=>box('Hypoglycemia'+SL+NT,ul(['Functional beta-cell tumour (<b>insulinoma</b> — your note: most common example) → hyperinsulinemia and hypoglycemia from excess insulin.','Other tumours make an <b>insulin-like hormone</b> → hypoglycemia (your note: "know this"; "super important for the DDx list").']),'linear-gradient(120deg,#fde8f0,#f4eaff)')+
   box('Tumours that cause hypoglycemia'+SL,'Insulinoma · hepatocellular carcinoma · leiomyoma/leiomyosarcoma (your note: mesenchymal tumour) · lymphoma · hemangiosarcoma · oral malignant melanoma · plasma cell tumour/multiple myeloma · mammary tumours · renal tumours · salivary gland tumours.')+
   grid(N(14,'insulinoma: pancreas, IHC, tumour vs normal pancreas'),P('colonic-leiomyoma.jpg','Colonic leiomyoma'),P('insulinoma-ihc.jpg','Insulin IHC — positive'))+
   box('Hyperthyroidism'+SL,'Functional thyroid tumour → excess thyroid hormone.'+grid(P('thyroid-adenoma.jpg','Functional thyroid adenoma'),N(16,'functional thyroid adenoma')))+
   box('Hyperestrogenism'+SL+NT,ul(['<b>Sertoli cell tumour</b> (testicular; metastatic form shown).','Signs: <b>anemia</b>, <b>alopecia</b> (your note: most common), feminization, gynecomastia, <b>squamous metaplasia of the prostate</b> (your note: seen on histology).']))+
   grid(P('sertoli-cell-tumour.jpg','Sertoli cell tumour'),P('hyperestrogenism-dog.jpg','Hyperestrogenism — alopecia'),N(18,'alopecia & mammary changes'),P('metastatic-sertoli.jpg','Metastatic Sertoli cell tumour'))+
   box('Beyond the slides'+AID+OL,ul(['Insulinoma: hypoglycemia with an <b>inappropriately normal–high insulin</b>; non-islet tumours make <b>IGF-II</b> and insulin is low. Lecture 29 (endocrine pancreas): hypoglycemia is required for the diagnosis.','Estrogen toxicity can cause <b>bone marrow aplasia</b> (pancytopenia) — the anemia can be fatal. Cryptorchid testes are at higher risk. Mattoon (ultrasound, Fig. 2.27B) shows a prostate aspirate with squamous metaplasia secondary to a testicular tumour — the same slide-17 change, seen on cytology.','Renal tumours can cause paraneoplastic <b>polycythemia</b> (EPO) — Lecture 33.']))+
   cmp('<b>Insulinoma</b> (islet, high insulin) vs <b>non-islet tumour hypoglycemia</b> (big liver/smooth-muscle tumour, IGF-II) vs sepsis, xylitol, liver failure, Addison\'s. <b>Sertoli cell tumour</b> (estrogen) vs <b>seminoma</b> (usually non-functional) vs <b>interstitial cell tumour</b>.')
  ,check:[q('Most common example of a tumour causing hypoglycemia:','Insulinoma',['Insulinoma','Thymoma','Sertoli cell tumour','AGASACA'],'Your note.'),
   q('A large colonic leiomyoma causes hypoglycemia by…','Producing an insulin-like hormone',['Producing an insulin-like hormone','Producing insulin from beta cells','Destroying the pancreas','Blocking glucose absorption'],'Slide 15.'),
   q('Squamous metaplasia of the prostate in a male dog points to…','Hyperestrogenism (Sertoli cell tumour)',['Hyperestrogenism (Sertoli cell tumour)','Hypercalcemia','Hyperthyroidism','Myasthenia gravis'],'Slide 17.'),
   q('Which is NOT a sign of hyperestrogenism on the slide?','Hypercalcemia',['Hypercalcemia','Anemia','Gynecomastia','Alopecia'],'Slide 17.'),
   q('Which tumour is on the hypoglycemia list?','Hemangiosarcoma',['Hemangiosarcoma','Thymoma','Seminoma','Lipoma'],'Slide 15.')]},

 {id:'skel',icon:'🦵',title:'Skeletal + vascular/hematopoietic',min:6,
  body:()=>box('3 · Hypertrophic osteopathy (HO)'+SL+NT,ul(['<b>Space-occupying neoplastic and non-neoplastic masses in the thoracic cavity</b>; dogs, cats, horses.','<b>Lameness</b> from <b>periosteal new bone</b> on the long bones (your notes: cortical thickening; material laid down on the surface).','May resolve when the primary tumour is removed.','Neoplastic causes: primary lung tumours · pulmonary metastasis (most often osteosarcoma) · bladder rhabdomyosarcoma · esophageal tumours · transitional cell carcinoma. Slide example: thymic lymphoma (your notes: thymic mass, metastatic lesions).']),'linear-gradient(120deg,#fde8f0,#f4eaff)')+
   grid(P('ho-bones.jpg','HO — periosteal new bone'),P('ho-rad.jpg','HO radiograph'),N(22,'thymic lymphoma — a thoracic mass'))+
   box('4 · Thrombocytopenia'+SL+NT,ul(['Immune-mediated destruction of platelets; consumption ± sequestration.','<b>Myelophthisis</b> = replacement of normal marrow with neoplasia or fibrosis (your note: nests of neoplastic cells in the marrow).','Your note: found on bloodwork; clinically you might see little except petechiae.']))+
   box('4 · Hyperglobulinemia'+SL+NT,ul(['Tumours: <b>multiple myeloma</b>, plasma cell tumours (plasmacytomas), malignant lymphoma.','Overproduction of a <b>monoclonal immunoglobulin light chain</b> → <b>monoclonal gammopathy</b> (your note: polyclonal = inflammatory).','Results: hyperviscosity, susceptibility to infection, polyuria, heart failure, bleeding tendencies, renal failure, seizures.','Diagnosis: chemistry panel, urinalysis (<b>Bence Jones proteins</b>), <b>PARR</b> (your note: a PCR test).']))+
   grid(P('petechiae-imt.jpg','Petechiae — immune-mediated thrombocytopenia'),P('plasmacytoma-ear.jpg','Plasma cell tumour'),N(24,'hyperglobulinemia'))+
   box('Beyond the slides'+AID,ul(['HO starts <b>distally</b> (digits/metacarpals) and moves proximally; the periosteal bone is palisading and the joints are spared. Always radiograph the chest.','Multiple myeloma: lytic "punched-out" bone lesions, monoclonal spike on serum protein electrophoresis, Bence Jones proteinuria; hyperviscosity → retinal hemorrhage, epistaxis.']))+
   cmp('<b>HO</b> (adult, thoracic mass, distal limbs) vs <b>hypertrophic osteodystrophy</b> (puppy, metaphyses) vs <b>panosteitis</b> (young large breed, medullary). <b>Monoclonal</b> (myeloma/lymphoma) vs <b>polyclonal</b> gammopathy (inflammation, e.g., FIP, ehrlichiosis).')
  ,check:[q('Hypertrophic osteopathy is triggered by a mass in the…','Thoracic cavity',['Thoracic cavity','Abdominal cavity','Brain','Bone marrow'],'Slide 21.'),
   q('Most common pulmonary metastasis causing HO?','Osteosarcoma',['Osteosarcoma','Lymphoma','Hemangiosarcoma','Melanoma'],'Slide 22.'),
   q('Myelophthisis means…','Marrow replaced by neoplasia or fibrosis',['Marrow replaced by neoplasia or fibrosis','Immune destruction of platelets','Splenic sequestration','Excess platelet production'],'Slide 23.'),
   q('Monoclonal gammopathy tumours:','Multiple myeloma, plasmacytoma, lymphoma',['Multiple myeloma, plasmacytoma, lymphoma','Insulinoma, thymoma','Sertoli cell tumour, seminoma','AGASACA only'],'Slide 24.'),
   q('Urine test on the hyperglobulinemia slide:','Bence Jones proteins',['Bence Jones proteins','Bilirubin','Cortisol:creatinine ratio','Glucose'],'Slide 24.')]},

 {id:'neuroskin',icon:'🧠',title:'Neurologic + cutaneous',min:7,
  body:()=>box('5 · Acquired myasthenia gravis'+SL+NT,ul(['Autoimmune: antibody binds the <b>acetylcholine receptor</b> — a <b>type II</b> hypersensitivity (your note: "Ab → receptor = type 2!").','Muscle weakness and/or flaccid paralysis.','Can be secondary to <b>thymoma</b> — thymic dysfunction breaks immune self-tolerance.','Slide photo: dog in an upright (Bailey) chair — megaesophagus.']),'linear-gradient(120deg,#fde8f0,#f4eaff)')+
   grid(P('thymoma.jpg','Thymoma'),P('megaesophagus-dog.jpg','Megaesophagus — eating upright'))+
   box('6 · Nodular dermatofibrosis'+SL+NT,ul(['Rare; mostly <b>German Shepherds</b>; mostly <b>females</b>.','Associated with <b>renal cystadenocarcinoma</b>, renal cystadenoma, <b>uterine leiomyoma</b>.','<b>Folliculin</b> gene mutation, chromosome 5; autosomal dominant with incomplete penetrance.','Multiple firm dermal/subcutaneous nodules or plaques of dense collagen (your note: collagen expanding the dermis).']))+
   box('6 · Superficial necrolytic dermatitis (hepatocutaneous syndrome)'+SL+NT,ul(['Metabolic hepatic disease → cutaneous nutritional deprivation: alopecia and crusting of <b>paw pads</b>, muzzle, around the eyes. Often fatal in dogs.','Seen with diabetes mellitus, hepatic lipidosis, idiopathic liver disease/cirrhosis, hepatic neoplasia, glucagon-secreting pancreatic neuroendocrine tumours (your note: DDx list).','Profound <b>hypoaminoacidemia</b> (your note: helps further differentiate).']))+
   box('6 · Cats & pemphigus'+SL+NT,ul(['<b>Feline thymoma-associated exfoliative dermatitis.</b>','<b>Feline paraneoplastic alopecia</b> — pancreatic and bile duct carcinomas; etiology unknown.','<b>Paraneoplastic pemphigus</b> — rare severe blistering of mucosa, mucocutaneous junctions and haired skin with internal neoplasms.','<b>Feline lung–digit syndrome</b> is <b>not</b> paraneoplastic — an atypical metastatic pattern (pulmonary adenocarcinoma → digits). Your note: "but very unique!" Zachary (Ch. 6) describes it under metastasis: lameness, nail loss and digital ulceration.']))+
   grid(P('dermatofibrosis.jpg','Nodular dermatofibrosis'),P('hepatocutaneous-paw.jpg','Hepatocutaneous syndrome — crusty paws'),P('feline-paraneoplastic-alopecia.jpg','Feline paraneoplastic alopecia (biliary carcinoma)'),P('thymoma-exfoliative-dermatitis.jpg','Feline exfoliative dermatitis (thymoma)'),N(30,'feline lung–digit syndrome'))+
   box('Beyond the slides'+AID+OL+CAU,ul(['Myasthenia: megaesophagus → regurgitation → <b>aspiration pneumonia</b>; diagnosis = AChR antibody titer.','Feline paraneoplastic alopecia: the skin is <b>shiny/glistening</b>, ventral and symmetric (Lecture 41 exocrine pancreas).','Hepatocutaneous syndrome on ultrasound: a "honeycomb / Swiss-cheese" liver (Mattoon Fig. 9.28J — see the Ultrasound unit, liver lesson).','⚠ <b>Dermatofibrosis — paraneoplastic or not?</b> The textbook (Zachary, <i>Pathologic Basis of Veterinary Disease</i>) says both: Ch. 6 (Neoplasia) lists nodular dermatofibrosis in its paraneoplastic-syndromes table and calls it a heritable disorder with bilateral renal cystadenocarcinomas; Ch. 17 (Integument) says the dermatofibromas are a skin manifestation of a multiorgan genetic (FLCN) condition and <b>not</b> a paraneoplastic syndrome, and its hamartoma table notes it may be better considered an inherited condition. Ch. 11 (Urinary) adds that the renal tumours are bilateral cystadenomas/cystadenocarcinomas and may not show up clinically for months–years after the skin nodules. Your lectures split the same way (L30 vs L74), so for the L30 exam call it paraneoplastic and for skin (L74) call it a genetic skin manifestation. Either way, a GSD with skin nodules → check the kidneys.']))+
   cmp('<b>Paraneoplastic</b> (tumour product causes distant signs) vs <b>lung–digit syndrome</b> (metastasis). <b>Thymoma</b> (epithelial; myasthenia, exfoliative dermatitis) vs <b>thymic lymphoma</b> (young cats/FeLV, sheets of T cells).')
  ,check:[q('Myasthenia gravis is which hypersensitivity type?','Type II',['Type II','Type I','Type III','Type IV'],'Antibody against a cell receptor.'),
   q('Tumour linked to acquired myasthenia gravis:','Thymoma',['Thymoma','Insulinoma','AGASACA','Seminoma'],'Slide 25.'),
   q('German Shepherd with many firm skin nodules — check the…','Kidneys (cystadenocarcinoma)',['Kidneys (cystadenocarcinoma)','Thymus','Anal sacs','Thyroid'],'Slide 26.'),
   q('Crusted paw pads, muzzle and periocular skin + liver disease + low amino acids:','Superficial necrolytic dermatitis',['Superficial necrolytic dermatitis','Paraneoplastic pemphigus','Nodular dermatofibrosis','Exfoliative dermatitis'],'Slide 28.'),
   q('Feline lung–digit syndrome is…','Metastasis, not paraneoplastic',['Metastasis, not paraneoplastic','Paraneoplastic alopecia','Hypertrophic osteopathy','Exfoliative dermatitis'],'Slide 30.')]},

 {id:'virus',icon:'🦠',title:'Oncogenic viruses',min:4,
  body:()=>box('Oncogenic viruses'+SL,'Some neoplasia has an etiologic agent: viruses that induce neoplasia are <b>oncogenic</b> viruses. The big table on slide 31 is for reference (your note).','linear-gradient(120deg,#fde8f0,#f4eaff)')+
   box('Three examples from lecture'+SL+NT,table(['Virus','Facts','Your notes'],[
    ['<b>Marek\'s disease</b>','Gallid herpesvirus-2 (alpha herpesvirus); suppresses the host\'s ability to eliminate neoplastically transformed <b>T cells</b>','"NAVLE question!" Lameness/paralysis; grey eye with an irregular pupil vs normal; lymphoma → lots of masses; lymphocytes make tissue white.'],
    ['<b>Bovine leukosis virus (BLV)</b>','<b>B-cell</b> lymphoma; neoplastic transformation of lymphocytes','Predilection sites = <b>HAULS</b>: Heart, Abomasum, Uterus, Lymph nodes, Spinal cord (epidural).'],
    ['<b>Feline leukemia virus (FeLV)</b>','Leukemias and <b>thymic lymphoma</b> in cats','Thymic mass next to the heart.']]))+
   grid(P('mareks-chicken.jpg','Marek\'s — paralysed chicken'),P('mareks-eye.jpg','Marek\'s — grey eye vs normal'),P('blv-heart.jpg','BLV — heart'),P('blv-abomasum.jpg','BLV — abomasum'),P('felv-thymic-lymphoma.jpg','FeLV — thymic lymphoma'))+
   cmp('<b>Marek\'s</b> (herpesvirus, T cells, nerves + eye) vs <b>avian leukosis</b> (retrovirus, B cells, bursa). <b>BLV</b> (adult cattle, B cells) vs <b>sporadic bovine lymphoma</b> (calf/thymic/skin forms, not BLV).')
  ,check:[q('Marek\'s disease is caused by…','Gallid herpesvirus-2',['Gallid herpesvirus-2','A retrovirus','Avian influenza','A papillomavirus'],'Slide 32.'),
   q('Marek\'s transformed cells are…','T cells',['T cells','B cells','Plasma cells','Neutrophils'],'Slide 32.'),
   q('BLV causes…','B-cell lymphoma',['B-cell lymphoma','T-cell lymphoma','Leukemia in cats','Papillomas'],'Slide 33.'),
   q('HAULS stands for…','Heart, Abomasum, Uterus, Lymph nodes, Spinal cord',['Heart, Abomasum, Uterus, Lymph nodes, Spinal cord','Heart, Adrenal, Udder, Liver, Spleen','Hock, Abomasum, Udder, Lung, Skin','Head, Abdomen, Uterus, Lung, Spine'],'Your notes, slide 33.'),
   q('FeLV is associated with…','Leukemias and thymic lymphoma',['Leukemias and thymic lymphoma','Hypertrophic osteopathy','Nodular dermatofibrosis','Insulinoma'],'Slide 34.')]}
];

/* ================================================================== cheat sheet */
const SHEET=[
 ['Systemic','Cachexia','TNF-α, IL-1, IL-6, PGs → ↑BMR + anorexia','Many cancers','Thin animal with a tumour','Starvation (↓BMR)'],
 ['Endocrine','Hypercalcemia (HHM)','PTHrP (most common); PGE, IL-1β, TGF-α','⭐ Lymphoma, AGASACA, multiple myeloma (+ long list)','PU/PD, high Ca, low PTH','Bone metastasis (not paraneoplastic), 1° hyperparathyroidism, vitamin D, schistosomiasis'],
 ['Endocrine','Hypoglycemia','Insulin (insulinoma) or insulin-like hormone','Insulinoma; HCC, leiomyoma/sarcoma, lymphoma, HSA, melanoma, myeloma…','Weak/seizuring, low glucose','Sepsis, xylitol, liver failure'],
 ['Endocrine','Hyperthyroidism','Excess thyroid hormone','Functional thyroid tumour','Thin, hungry cat with a thyroid nodule','Non-functional canine carcinoma'],
 ['Endocrine','Hyperestrogenism','Estrogen','Sertoli cell tumour','Male dog: alopecia, gynecomastia, anemia, prostatic squamous metaplasia','Seminoma, interstitial cell tumour'],
 ['Skeletal','Hypertrophic osteopathy','Thoracic mass → periosteal new bone','Lung tumours, lung metastases (OSA), bladder rhabdomyosarcoma, esophageal tumours, TCC','Lame, swollen distal limbs','HOD, panosteitis'],
 ['Vascular/hematopoietic','Thrombocytopenia','Immune destruction, consumption ± sequestration, myelophthisis','Many','Petechiae','Other IMT causes'],
 ['Vascular/hematopoietic','Hyperglobulinemia','Monoclonal light chains','Multiple myeloma, plasmacytoma, lymphoma','Hyperviscosity, PU, bleeding, seizures; Bence Jones','Polyclonal (inflammation)'],
 ['Neurologic','Myasthenia gravis','Anti-AChR antibody (type II)','Thymoma','Weakness, megaesophagus','Thymic lymphoma'],
 ['Cutaneous','Nodular dermatofibrosis','Folliculin mutation (chr 5), AD','Renal cystadenocarcinoma/cystadenoma, uterine leiomyoma','Female GSD with many firm skin nodules','⚠ L74 + Zachary Ch. 17: genetic skin manifestation, not paraneoplastic (Zachary Ch. 6 and L30 list it as paraneoplastic)'],
 ['Cutaneous','Superficial necrolytic dermatitis','Metabolic liver disease, hypoaminoacidemia','Hepatic neoplasia, glucagonoma (+ DM, lipidosis, cirrhosis)','Crusty paw pads, muzzle, eyes','Pemphigus, zinc-responsive dermatosis'],
 ['Cutaneous','Feline paraneoplastic alopecia','Unknown','Pancreatic and bile duct carcinoma','Shiny ventral alopecia in an old cat','Psychogenic/endocrine alopecia'],
 ['Cutaneous','Exfoliative dermatitis (cat)','Immune','Thymoma','Scaling cat with a mediastinal mass','—'],
 ['Cutaneous','Paraneoplastic pemphigus','Immune','Internal neoplasms','Blistering mucosa + mucocutaneous junctions','Pemphigus vulgaris'],
 ['NOT paraneoplastic','Lung–digit syndrome (cat)','Metastasis','Pulmonary adenocarcinoma','Swollen digits in a cat','Paronychia']
];

/* ================================================================== practice */
const SYN=['Humoral hypercalcemia of malignancy','Hypoglycemia (insulinoma / insulin-like hormone)','Hyperestrogenism','Hypertrophic osteopathy','Myasthenia gravis','Hyperglobulinemia (monoclonal gammopathy)','Thrombocytopenia','Cachexia','Nodular dermatofibrosis','Superficial necrolytic dermatitis','Feline paraneoplastic alopecia','Hyperthyroidism','Not paraneoplastic — metastasis'];
const TUM=['Apocrine gland anal sac adenocarcinoma','Lymphoma','Multiple myeloma','Insulinoma','Colonic leiomyoma','Sertoli cell tumour','Thymoma','Renal cystadenocarcinoma','Pancreatic / bile duct carcinoma','Pulmonary osteosarcoma metastases','Functional thyroid adenoma','Glucagon-secreting pancreatic tumour','Pulmonary adenocarcinoma'];
const T=(id,qq,a,o,ex,img)=>({id:'pn:'+id,q:qq,a,o,ex,img:img?[].concat(img):[]});
function skills(){
 const syn=[T('s1','10-year-old dog, PU/PD, Ca 17.5 mg/dL, low PTH, perianal mass.','Humoral hypercalcemia of malignancy',SYN,'PTHrP from AGASACA.'),
  T('s2','Dog collapses after exercise; glucose 2.1 mmol/L; insulin inappropriately high.','Hypoglycemia (insulinoma / insulin-like hormone)',SYN,'Insulinoma.'),
  T('s3','Cryptorchid male dog: symmetric alopecia, gynecomastia, pale gums.','Hyperestrogenism',SYN,'Sertoli cell tumour.'),
  T('s4','Lame dog with warm, swollen distal limbs and a lung mass.','Hypertrophic osteopathy',SYN,'Thoracic mass → periosteal new bone.'),
  T('s5','Dog regurgitating with exercise-induced weakness and a cranial mediastinal mass.','Myasthenia gravis',SYN,'Thymoma; anti-AChR antibodies.'),
  T('s6','Dog with epistaxis, retinal hemorrhage, PU, high globulin with a single sharp spike.','Hyperglobulinemia (monoclonal gammopathy)',SYN,'Multiple myeloma.'),
  T('s7','Thin sheep with a tumour; fat and muscle wasted despite feed available.','Cachexia',SYN,'Cytokines raise metabolic rate.'),
  T('s8','Female German Shepherd with many firm dermal nodules on the limbs.','Nodular dermatofibrosis',SYN,'Look for renal cystadenocarcinoma.'),
  T('s9','Old dog with crusted, fissured paw pads and a nodular liver; low plasma amino acids.','Superficial necrolytic dermatitis',SYN,'Hepatocutaneous syndrome.'),
  T('s10','Old cat with sudden shiny, symmetric ventral alopecia.','Feline paraneoplastic alopecia',SYN,'Pancreatic or bile duct carcinoma.'),
  T('s11','Cat with swollen, painful digits on several feet and a lung mass.','Not paraneoplastic — metastasis',SYN,'Lung–digit syndrome.'),
  T('s12','Dog with petechiae; marrow aspirate full of neoplastic cells.','Thrombocytopenia',SYN,'Myelophthisis.')];
 const tum=[T('t1','Hypercalcemic dog: tumour you palpate per rectum?','Apocrine gland anal sac adenocarcinoma',TUM,'AGASACA.'),
  T('t2','Hypercalcemia + generalized lymphadenopathy:','Lymphoma',TUM,'Also infiltrates marrow.'),
  T('t3','Bence Jones proteinuria + monoclonal gammopathy:','Multiple myeloma',TUM,'Plasma cell tumour.'),
  T('t4','Hypoglycemia, big mass in the colon wall, low insulin:','Colonic leiomyoma',TUM,'Insulin-like hormone.'),
  T('t5','Feminized male dog:','Sertoli cell tumour',TUM,'Estrogen.'),
  T('t6','Myasthenia gravis or exfoliative dermatitis in a cat:','Thymoma',TUM,'Thymic dysfunction.'),
  T('t7','Nodular dermatofibrosis (GSD):','Renal cystadenocarcinoma',TUM,'± uterine leiomyoma.'),
  T('t8','Feline paraneoplastic alopecia:','Pancreatic / bile duct carcinoma',TUM,'Lecture 30 + 41.'),
  T('t9','Most common pulmonary metastasis causing HO:','Pulmonary osteosarcoma metastases',TUM,'Slide 22.'),
  T('t10','Hepatocutaneous syndrome from a pancreatic tumour:','Glucagon-secreting pancreatic tumour',TUM,'Slide 28.'),
  T('t11','Lung–digit syndrome primary:','Pulmonary adenocarcinoma',TUM,'Slide 30.')];
 const PH=(id,f,a,o,ex)=>T(id,'What does this photo show?',a,o,ex,[f]);
 const photo=[PH('p1','agasaca.jpg','Apocrine gland anal sac adenocarcinoma',TUM,'Perianal mass — hypercalcemia.'),PH('p2','sertoli-cell-tumour.jpg','Sertoli cell tumour',TUM,'Firm, white, lobulated testis.'),PH('p3','thymoma.jpg','Thymoma',TUM,'Lobulated mediastinal mass.'),PH('p4','colonic-leiomyoma.jpg','Colonic leiomyoma',TUM,'Insulin-like hormone.'),PH('p5','thyroid-adenoma.jpg','Functional thyroid adenoma',TUM,'Hyperthyroidism.'),
  PH('p6','ho-bones.jpg','Hypertrophic osteopathy',SYN,'Periosteal new bone.'),PH('p7','dermatofibrosis.jpg','Nodular dermatofibrosis',SYN,'GSD skin nodules.'),PH('p8','hepatocutaneous-paw.jpg','Superficial necrolytic dermatitis',SYN,'Crusted pads.'),PH('p9','feline-paraneoplastic-alopecia.jpg','Feline paraneoplastic alopecia',SYN,'Biliary carcinoma.'),PH('p10','petechiae-imt.jpg','Thrombocytopenia',SYN,'Petechiae.'),PH('p11','cachexia-sheep.jpg','Cachexia',SYN,'Muscle and fat loss.'),PH('p12','megaesophagus-dog.jpg','Myasthenia gravis',SYN,'Upright feeding for megaesophagus.')];
 return {syn:{title:'Name the syndrome (history)',icon:'🩺',items:syn},tum:{title:'Which tumour?',icon:'🎗️',items:tum},photo:{title:'Photo ID',icon:'📷',items:photo}};
}

/* ================================================================== cases */
const S=(q,a,o,ex)=>({q,a,o,ex});
const CASES=[
 {id:'c-agasaca',title:'Old dog, PU/PD, perianal swelling',history:'10-year-old spayed female dog: PU/PD, lethargy. Bloodwork: Ca 17.5 mg/dL (ref 8.8–11.2). Rectal exam: firm mass at the anal sac.',slides:[9,10,11],
  steps:[S('First thought for this calcium?','Neoplasia (most common cause in dogs)',['Neoplasia (most common cause in dogs)','Normal for age','Hypoparathyroidism','Kidney disease only']),S('Mechanism?','PTHrP — humoral hypercalcemia of malignancy',['PTHrP — humoral hypercalcemia of malignancy','Bone metastasis','Excess vitamin D','Calcitonin deficiency']),S('Expected PTH?','Low / low-normal',['Low / low-normal','Very high','Unmeasurable PTHrP','Normal with high phosphorus']),S('Tumour?','Apocrine gland anal sac adenocarcinoma',['Apocrine gland anal sac adenocarcinoma','Perianal (hepatoid) adenoma','Lymphoma','Seminoma']),S('Which other "know for exam" tumours do this?','Lymphoma and multiple myeloma',['Lymphoma and multiple myeloma','Insulinoma and thymoma','HSA and leiomyoma','Sertoli cell tumour'])]},
 {id:'c-sertoli',title:'Feminized male dog',history:'8-year-old intact male terrier with a retained testis: symmetric flank alopecia, gynecomastia, pendulous prepuce, pale mucous membranes.',slides:[17,18,19,20],
  steps:[S('Syndrome?','Hyperestrogenism',['Hyperestrogenism','Hyperthyroidism','Hypercalcemia','Cachexia']),S('Tumour?','Sertoli cell tumour',['Sertoli cell tumour','Seminoma','Interstitial cell tumour','Thymoma']),S('Why pale gums?','Estrogen-induced anemia (marrow suppression)',['Estrogen-induced anemia (marrow suppression)','Blood loss from the tumour','Hemolysis from PTHrP','Hypoglycemia']),S('Histologic change in the prostate?','Squamous metaplasia',['Squamous metaplasia','Benign hyperplasia','Adenocarcinoma','Atrophy only'])]},
 {id:'c-insulinoma',title:'Dog that collapses after walks',history:'9-year-old dog: episodic weakness and a seizure after exercise; glucose very low; insulin within/above reference despite hypoglycemia.',slides:[14,15],
  steps:[S('Syndrome?','Paraneoplastic hypoglycemia',['Paraneoplastic hypoglycemia','Hypercalcemia','Myasthenia gravis','Hepatocutaneous syndrome']),S('Most likely tumour?','Insulinoma (beta-cell)',['Insulinoma (beta-cell)','Colonic leiomyoma','Thymoma','AGASACA']),S('Confirm on histology with…','Insulin immunohistochemistry',['Insulin immunohistochemistry','Bence Jones test','PARR','Congo red']),S('A big hepatic or smooth-muscle tumour with LOW insulin would make…','An insulin-like hormone',['An insulin-like hormone','Extra glucagon','PTHrP','Estrogen'])]},
 {id:'c-thymoma',title:'Regurgitating, weak dog',history:'Dog with regurgitation, weakness that worsens with exercise, and a cough. Radiographs: dilated esophagus, cranial mediastinal mass, aspiration pneumonia.',slides:[25],
  steps:[S('Syndrome?','Acquired myasthenia gravis',['Acquired myasthenia gravis','Hypertrophic osteopathy','Cachexia','Hyperestrogenism']),S('Antibody target?','Acetylcholine receptor',['Acetylcholine receptor','Platelets','PTH receptor','Insulin receptor']),S('Hypersensitivity type?','Type II',['Type II','Type I','Type III','Type IV']),S('Mass?','Thymoma',['Thymoma','Thymic lymphoma','Heart-base tumour','Esophageal sarcoma'])]},
 {id:'c-ho',title:'Lame dog with swollen legs',history:'Older dog, shifting lameness; all four distal limbs warm and swollen. Limb radiographs: palisading periosteal new bone. Owner reports a cough.',slides:[21,22],
  steps:[S('Syndrome?','Hypertrophic osteopathy',['Hypertrophic osteopathy','Panosteitis','Hypertrophic osteodystrophy','Bone metastasis']),S('Where is the cause?','Thoracic cavity mass',['Thoracic cavity mass','Bone marrow','Pancreas','Anal sac']),S('Next step?','Thoracic radiographs',['Thoracic radiographs','Abdominal ultrasound only','Joint taps','Skin biopsy']),S('Prognosis for the bone change if the mass is removed?','May resolve',['May resolve','Never changes','Always worsens','Becomes malignant'])]},
 {id:'c-gsd',title:'German Shepherd with skin nodules',history:'7-year-old female German Shepherd: many firm dermal/subcutaneous nodules on the limbs, enlarging slowly.',slides:[26,27],
  steps:[S('Skin lesion?','Nodular dermatofibrosis',['Nodular dermatofibrosis','Mast cell tumours','Lipomas','Histiocytomas']),S('What do you check internally?','Kidneys (and uterus)',['Kidneys (and uterus)','Thymus','Anal sacs','Thyroid']),S('Gene?','Folliculin (chromosome 5)',['Folliculin (chromosome 5)','BRCA1','KIT','p53']),S('Inheritance?','Autosomal dominant, incomplete penetrance',['Autosomal dominant, incomplete penetrance','X-linked recessive','Autosomal recessive','Mitochondrial'])]},
 {id:'c-blv',title:'Adult cow with masses at necropsy',history:'6-year-old dairy cow: weight loss, poor milk yield. Necropsy: pale infiltrates in the right atrium, thickened abomasum, enlarged lymph nodes.',slides:[33],
  steps:[S('Diagnosis?','Lymphoma — bovine leukosis virus',['Lymphoma — bovine leukosis virus','Sporadic calf lymphoma','Johne\'s disease','Tuberculosis']),S('Cell type?','B cells',['B cells','T cells','Plasma cells','Mast cells']),S('Predilection sites?','HAULS — heart, abomasum, uterus, lymph nodes, spinal canal',['HAULS — heart, abomasum, uterus, lymph nodes, spinal canal','Liver, spleen, kidney','Skin and thymus','Lung and bone'])]},
 {id:'c-cat',title:'Old cat with a shiny belly',history:'13-year-old cat: sudden symmetric ventral alopecia; the exposed skin is shiny. Weight loss.',slides:[29],
  steps:[S('Syndrome?','Feline paraneoplastic alopecia',['Feline paraneoplastic alopecia','Thymoma exfoliative dermatitis','Psychogenic alopecia','Lung–digit syndrome']),S('Look for…','Pancreatic or bile duct carcinoma',['Pancreatic or bile duct carcinoma','Thymoma','Renal cystadenocarcinoma','Thyroid adenoma']),S('A scaling, exfoliating cat with a mediastinal mass instead suggests…','Thymoma',['Thymoma','Lymphoma','Insulinoma','Sertoli cell tumour'])]}
];

/* ================================================================== rendering */
function shell(title,html){api.showModal(title,'<div style="font-size:13px;color:#354967;line-height:1.55">'+html+'</div>');try{api.body.scrollTop=0}catch(e){}}
const navBtns=extra=>'<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"><button type="button" data-vpqpn="home">← Paraneoplastic syndromes</button>'+(extra||'')+'</div>';
function opts(it){if(it.o.length<=4)return order(it.id,it.o);const others=order(it.id,it.o.filter(x=>x!==it.a)).slice(0,3);return order(it.id+'x',[it.a,...others])}
const optBtn=(i,x,state,attr)=>{let st='background:#fff;border:1px solid #d8dfea;color:#344f78';if(state==='g')st='background:#e3f6e8;border:2px solid #2e9a57;color:#1d5e36';else if(state==='o')st='background:#fff0e0;border:2px solid #e07b1a;color:#8a4a0c';else if(state==='dim')st='background:#fafafa;border:1px solid #e3e6ee;color:#8a95a8';
 return '<button type="button" '+attr+'="'+i+'" aria-disabled="'+(state!=='')+'" style="display:block;width:100%;text-align:left;margin:6px 0;padding:10px 12px;border-radius:10px;font-weight:700;opacity:1;'+st+'">'+'ABCDEF'[i]+'. '+E(x)+(state==='g'?' ✓':'')+'</button>'};
const imgs=list=>list.length?'<div style="max-width:520px;margin:8px auto">'+list.map(u=>'<img loading="lazy" src="'+E(U(u))+'" alt="photo" style="display:block;width:100%;border-radius:10px;background:#111">').join('')+'</div>':'';

function home(){
 const st=store(),Ls=st.lessons||{},items=st.items||{},cs=st.cases||{},sk=skills();
 const rows=LESSONS.map((l,i)=>{const r=Ls[l.id];return '<button type="button" data-vpqpn="lesson-'+i+'" style="display:flex;gap:10px;align-items:center;text-align:left;width:100%;padding:9px 11px;margin:0 0 6px;background:#fff;border:1px solid '+(r?.score>=4?'#2e9a57':r?'#9fd3b5':'#d8dfea')+';border-radius:12px"><span style="font-size:20px">'+l.icon+'</span><span style="flex:1"><b style="color:#344f78">'+(i+1)+'. '+E(l.title)+'</b><small style="display:block;color:#68788a">about '+l.min+' min · quick check: 5 questions'+(r?' · <b style="color:#1d5e36">best '+r.score+'/5</b>':'')+'</small></span><span style="color:#7d6595;font-weight:800">›</span></button>'}).join('');
 const card=k=>{const s=sk[k],n=s.items.length,done=s.items.filter(it=>items[it.id]).length;return '<div style="background:#fff;border:1px solid #d8dfea;border-radius:12px;padding:9px 11px"><b style="color:#344f78">'+s.icon+' '+E(s.title)+'</b><small style="display:block;color:#68788a">'+n+' questions · '+done+' correct</small><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">'+[5,0].map(c=>'<button type="button" data-vpqpn="run-'+k+'-'+c+'" style="padding:4px 9px;border-radius:8px;font-weight:800;font-size:12px">'+(c?c+' shuffled':'All '+n)+'</button>').join('')+'</div></div>'};
 shell('🎗️ Paraneoplastic syndromes · Lecture 30',
  '<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"><button type="button" data-vpqpn="shelf">← Handbook Shelf</button></div>'+
  box('📖 1 · Learn it','<p style="margin:0 0 8px;font-size:12.5px;color:#53647c">Six short lessons in lecture order. Your handwritten notes are marked; "⭐ know for exam" is your own note.</p>'+rows,'linear-gradient(120deg,#fde8f0,#f4eaff)','#ead6e3')+
  box('📋 2 · Cheat sheet','<button type="button" data-vpqpn="sheet" style="font-weight:800">Open the one-page table</button>','#fff')+
  box('🎯 3 · Practice by skill','<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:8px">'+Object.keys(sk).map(card).join('')+'<div style="background:#fff;border:1px solid #d8dfea;border-radius:12px;padding:9px 11px"><b style="color:#344f78">🔀 Mixed</b><div style="margin-top:6px"><button type="button" data-vpqpn="run-mixed-10" style="padding:4px 9px;border-radius:8px;font-weight:800;font-size:12px">10 shuffled</button></div></div></div>','#fff')+
  box('🩺 4 · Cases, step by step','<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:6px">'+CASES.map((c,i)=>'<button type="button" data-vpqpn="case-'+i+'" style="text-align:left;padding:8px 10px;background:#fff;border:1px solid '+(cs[c.id]?'#2e9a57':'#d8dfea')+';border-radius:10px"><b style="font-size:12.5px;color:#344f78">'+(cs[c.id]?'⭐ ':'')+E(c.title)+'</b><small style="display:block;color:#68788a">'+c.steps.length+' steps'+(cs[c.id]?' · '+cs[c.id].score+'/'+c.steps.length:'')+'</small></button>').join('')+'</div>','#fff')+
  '<p style="font-size:11px;color:#6b7a90">Lecture 30, Paraneoplastic Syndromes (Dr. Andersson), LMU CVM — slides and photos used with permission for non-commercial study. The rest of the neoplasia section (cytology) will be added to this corner later.</p>');
}
function sheet(){shell('📋 Paraneoplastic cheat sheet',navBtns()+table(['Category','Syndrome','Mechanism','Tumours','Clue','Don\'t confuse with'],SHEET)+'<p style="font-size:11px;color:#6b7a90;margin-top:8px">⭐ = your "know for exam" note.</p>')}
let L={i:0,qi:-1,ans:{},ok:{}};
function lesson(i){L={i,qi:-1,ans:{},ok:{}};const l=LESSONS[i];shell(l.icon+' Lesson '+(i+1)+' · '+l.title,navBtns((i>0?'<button type="button" data-vpqpn="lesson-'+(i-1)+'">‹ Lesson '+i+'</button>':'')+(i<LESSONS.length-1?'<button type="button" data-vpqpn="lesson-'+(i+1)+'">Lesson '+(i+2)+' ›</button>':''))+l.body()+'<div style="text-align:center;margin:14px 0"><button type="button" data-vpqpn="check" style="background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800;padding:10px 16px">✅ Quick check · 5 questions</button></div>')}
function check(){const l=LESSONS[L.i],k=L.qi,it=l.check[k];
 if(k>=l.check.length){const score=Object.values(L.ok).filter(Boolean).length;save(s=>{s.lessons=s.lessons||{};s.lessons[l.id]={score:Math.max(s.lessons[l.id]?.score||0,score)}});
  return shell('✅ Quick check · '+l.title,navBtns()+box('','<b style="font-size:16px;color:'+(score>=4?'#1d5e36':'#8a4a0c')+'">'+score+' / 5</b><div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px"><button type="button" data-vpqpn="lesson-'+L.i+'">↺ Review</button>'+(L.i<LESSONS.length-1?'<button type="button" data-vpqpn="lesson-'+(L.i+1)+'" style="background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800">Next lesson ›</button>':'<button type="button" data-vpqpn="run-mixed-10" style="background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800">🔀 Mixed practice</button>')+'</div>','#fff'))}
 const o=order(l.id+k,it.o),ch=L.ans[k];
 shell('✅ Quick check · '+l.title,navBtns('<button type="button" data-vpqpn="lesson-'+L.i+'">↺ Back to the lesson</button>')+'<small style="color:#5d6d84">Question '+(k+1)+' of 5</small>'+box('','<b style="font-size:14px">'+E(it.q)+'</b>'+o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===it.a?'g':i===ch?'o':'dim','data-vpqpn-qc')).join('')+(ch!==undefined?'<p style="margin:6px 0 0;font-size:12.5px"><b style="color:'+(o[ch]===it.a?'#1d5e36':'#8a4a0c')+'">'+(o[ch]===it.a?'✓ Correct.':'Not quite.')+'</b> '+E(it.ex)+'</p><div style="text-align:right"><button type="button" data-vpqpn="qnext" style="font-weight:800">'+(k<4?'Next ›':'See my score ›')+'</button></div>':''),'#f7f1fd','#dacfe8'))}
let R={list:[],at:0,chosen:{},title:''};
function run(list,title){R={list,at:0,chosen:{},title};runRender()}
function runRender(){const it=R.list[R.at],n=R.list.length,o=opts(it),ch=R.chosen[R.at];
 const nav='<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><button type="button" data-vpqpn="home">← Paraneoplastic</button><button type="button" data-vpqpn="rprev" '+(R.at===0?'disabled':'')+'>‹ Previous</button><button type="button" data-vpqpn="rnext" '+(R.at>=n-1?'disabled':'')+'>Next ›</button><small style="color:#5d6d84;margin-left:auto">'+(R.at+1)+' of '+n+'</small></div>';
 const done=Object.keys(R.chosen).length===n,score=R.list.filter((x,i)=>R.chosen[i]!==undefined&&opts(x)[R.chosen[i]]===x.a).length;
 shell('🎯 '+R.title,nav+imgs(it.img)+box('','<b style="font-size:14px">'+E(it.q)+'</b>'+o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===it.a?'g':i===ch?'o':'dim','data-vpqpn-ans')).join('')+(ch!==undefined?'<p style="margin:6px 0 0;font-size:12.5px"><b style="color:'+(o[ch]===it.a?'#1d5e36':'#8a4a0c')+'">'+(o[ch]===it.a?'✓ Correct.':'Not quite.')+'</b> '+E(it.ex)+'</p>':''),'#f7f1fd','#dacfe8')+(done?box('🏁 '+score+' / '+n,'','#eefaf3','#c7e7d4'):'')+nav)}
let CS={i:0,step:0,chosen:[],key:false};
function caseOpen(i){CS={i,step:0,chosen:[],key:false};caseRender()}
function caseRender(){const c=CASES[CS.i];
 const stepHtml=c.steps.map((s,k)=>{if(k>CS.step)return '<div style="border:1px dashed #d8dfea;border-radius:12px;padding:8px 11px;margin:0 0 8px;color:#9aa5b8"><b>Step '+(k+1)+'</b> · locked</div>';const o=order(c.id+k,s.o),ch=CS.chosen[k];
  return '<div '+(k===CS.chosen.length-1?'data-pn-active="1" ':'')+'style="background:'+(ch===undefined?'#f7f1fd':'#fff')+';border:'+(ch===undefined?'2px solid #3b4b71':'1px solid #dacfe8')+';border-radius:12px;padding:10px 12px;margin:0 0 8px"><b>Step '+(k+1)+' · '+E(s.q)+'</b>'+o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===s.a?'g':i===ch?'o':'dim','data-vpqpn-step')).join('')+(ch!==undefined?'<p style="margin:4px 0 0;font-size:12.5px;font-weight:700;color:'+(o[ch]===s.a?'#1d5e36':'#8a4a0c')+'">'+(o[ch]===s.a?'✓ Correct.':'Not quite — the answer is in green.')+'</p>':'')+'</div>'}).join('');
 const finished=CS.chosen.length===c.steps.length;const score=c.steps.filter((s,k)=>CS.chosen[k]!==undefined&&order(c.id+k,s.o)[CS.chosen[k]]===s.a).length;
 shell('🩺 '+E(c.title),'<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><button type="button" data-vpqpn="home">← Paraneoplastic</button><button type="button" data-vpqpn="cprev" '+(CS.i>0?'':'disabled')+'>‹ Previous case</button><button type="button" data-vpqpn="cnext" '+(CS.i<CASES.length-1?'':'disabled')+'>Next case ›</button></div>'+
  '<div style="border:1px solid #dbe2f0;border-radius:12px;background:#f4f8ff;padding:9px 12px;margin:8px 0"><b>🏥 History</b><p style="margin:4px 0 0">'+E(c.history)+'</p></div>'+stepHtml+
  (finished?'<div data-pn-finish="1"></div>'+box('🏁 '+score+' / '+c.steps.length,'<button type="button" data-vpqpn="ckey">'+(CS.key?'🙈 Hide the slides':'👉 Show the lecture slides (your notes)')+'</button>'+(CS.key?grid(...c.slides.map(s=>N(s,''))):''),'#eefaf3','#c7e7d4'):''));
 try{const el=api.body.querySelector(CS.key?'[data-pn-finish]':'[data-pn-active]');if(el)el.scrollIntoView({block:'start'})}catch(e){}}

function open(){home()}
function init(ctx){api=ctx;if(!api?.body)return;
 api.body.addEventListener('click',ev=>{const b=ev.target.closest('[data-vpqpn],[data-vpqpn-qc],[data-vpqpn-ans],[data-vpqpn-step]');if(!b||!api.body.contains(b))return;
  if(b.hasAttribute('data-vpqpn-qc')){const k=L.qi;if(L.ans[k]!==undefined)return;const l=LESSONS[L.i],it=l.check[k],o=order(l.id+k,it.o),i=+b.getAttribute('data-vpqpn-qc');L.ans[k]=i;L.ok[k]=o[i]===it.a;award(l.id+'-q'+k,L.ok[k]);return check()}
  if(b.hasAttribute('data-vpqpn-ans')){if(R.chosen[R.at]!==undefined)return;const it=R.list[R.at],i=+b.getAttribute('data-vpqpn-ans'),ok=opts(it)[i]===it.a;R.chosen[R.at]=i;award(it.id,ok);if(ok)save(s=>{s.items=s.items||{};s.items[it.id]=1});return runRender()}
  if(b.hasAttribute('data-vpqpn-step')){const c=CASES[CS.i],k=CS.step;if(CS.chosen[k]!==undefined)return;const i=+b.getAttribute('data-vpqpn-step');CS.chosen[k]=i;award(c.id+'-s'+k,order(c.id+k,c.steps[k].o)[i]===c.steps[k].a);if(k<c.steps.length-1)CS.step=k+1;else{const score=c.steps.filter((s,j)=>order(c.id+j,s.o)[CS.chosen[j]]===s.a).length;save(s=>{s.cases=s.cases||{};s.cases[c.id]={score:Math.max(s.cases[c.id]?.score||0,score)}})}return caseRender()}
  const a=b.getAttribute('data-vpqpn');
  if(a==='home')return home();
  if(a==='shelf'){const btn=document.createElement('button');btn.setAttribute('data-modalaction','necroShelf');btn.style.display='none';api.body.appendChild(btn);btn.click();btn.remove();return}
  if(a==='sheet')return sheet();
  if(a.startsWith('lesson-'))return lesson(+a.slice(7));
  if(a==='check'){L.qi=0;return check()}
  if(a==='qnext'){L.qi++;return check()}
  if(a.startsWith('run-')){const [,k,c]=a.split('-'),sk=skills();if(k==='mixed')return run(shuffle(Object.values(sk).flatMap(s=>s.items)).slice(0,+c),'Mixed practice');return run(+c?shuffle(sk[k].items).slice(0,+c):sk[k].items.slice(),sk[k].title)}
  if(a==='rprev'){R.at=Math.max(0,R.at-1);return runRender()}
  if(a==='rnext'){R.at=Math.min(R.list.length-1,R.at+1);return runRender()}
  if(a.startsWith('case-'))return caseOpen(+a.slice(5));
  if(a==='cprev')return caseOpen(Math.max(0,CS.i-1));
  if(a==='cnext')return caseOpen(Math.min(CASES.length-1,CS.i+1));
  if(a==='ckey'){CS.key=!CS.key;return caseRender()}
 });
}
window.VPQ_PARANEOPLASTIC=Object.freeze({init,open,audit:()=>({lessons:LESSONS.map(l=>({id:l.id,check:l.check})),skills:skills(),cases:CASES})});
})();
