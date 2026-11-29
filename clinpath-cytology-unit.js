/* Cytology unit (CVM 733 Clinical Pathology · Lectures 41–45 · Amelia Andersson, DVM) — same layout as the imaging units.
 *  1) Start here: 12 short lessons, each with a 5-question quick check.
 *  2) Practice by skill: cell ID · name the inflammation · neoplasm category · infectious agents · fluids · artifacts · technique.
 *  3) Cases step by step: Dr. Andersson's 21 case presentations (Lecture 45) in her own "describe → category → diagnosis" order,
 *     with her answer slides as keys and an advanced "write your own description" box on the describe-it cases.
 * Cytology lives in Clinical Pathology; histology lives in Pathology. Cases point to the pathology side where they overlap.
 * Lectures: 41 Cell Basics, 42 Inflammation, 43 Neoplasia, 44 Miscellaneous, 45 Case Interpretations (adapted by Dr. Andersson from
 * Matthew Williams, DVM, DACVP, Mississippi State). LMU CVM course material used with permission for non-commercial study.
 * Practice/case photos are the clean images embedded in the slides (no handwriting); "key" images are the slides with the student's notes.
 * Added sources (paraphrased, credited, no figures copied): Harshbarger & Meinkoth, Cytologic Grading of Mast Cell Tumors (Today's
 * Veterinary Practice 2023); Meichner, Cytology of Lymph Nodes (TVP 2023); Selting, Lymph Node Cytology: What Should & Should Not Be
 * There; Barger, Cytology of Neoplasia. eClinPath (Cornell University, CC BY-NC-SA) linked where the lecture used it.
 * Badges: SLIDE · SAID IN LECTURE (L43–45 recordings) · SAID IN LECTURE · YOUR NOTES (what Dr. Andersson said, as the student wrote it;
 *  the only record for L41–42, which have no recording) · ADDED SOURCE · STUDY AID · ⚠ CHECK.
 */
(function(){'use strict';
let api=null,back=null;
const NS='cytology-unit',STORE='vpq-cytology-unit-v1';
const BASE='https://raw.githubusercontent.com/amppet22-prog/Vet-Pharm-Quest-/main/clinpath-course-photos/cytology/';
const U=p=>/^https?:/.test(p)?p:BASE+p;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function hash(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function store(){try{return JSON.parse(localStorage.getItem(STORE)||'{}')||{}}catch(e){return {}}}
function save(fn){try{const s=store();fn(s);localStorage.setItem(STORE,JSON.stringify(s))}catch(e){}}
function award(id,ok){try{const r=api.awardQuestion?.(NS,id,ok);return r&&r.xp?'+'+r.xp+' study XP':''}catch(e){return ''}}

const fig=(u,c)=>'<figure style="margin:0"><a href="'+E(U(u))+'" target="_blank" rel="noopener"><img loading="lazy" src="'+E(U(u))+'" alt="'+E(c)+'" style="display:block;width:100%;border-radius:10px;background:#f3eef8"></a><figcaption style="font-size:11px;color:#6b7a90;margin-top:3px">'+E(c)+'</figcaption></figure>';
const grid=(...f)=>'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:10px;margin:8px 0 12px">'+f.join('')+'</div>';
const box=(t,h,bg='#fff',bd='#e2dcef')=>'<div style="background:'+bg+';border:1px solid '+bd+';border-radius:14px;padding:11px 13px;margin:0 0 11px">'+(t?'<b style="display:block;margin-bottom:4px;color:#3b4b71">'+t+'</b>':'')+h+'</div>';
const tag=(t,bg,fg)=>'<span style="font-size:10px;font-weight:800;background:'+bg+';color:'+fg+';border-radius:5px;padding:1px 5px;margin-left:4px">'+t+'</span>';
const SL=tag('SLIDE','#e8f4ff','#2f5f9a'),SAID=tag('SAID IN LECTURE','#e9f7ff','#1d6a8a'),NT=tag('SAID IN LECTURE · YOUR NOTES','#e6f6ee','#23744a'),
 SRC=tag('ADDED SOURCE','#fff1dc','#9a5a12'),AID=tag('STUDY AID','#f4ecff','#7d4fb0'),CAU=tag('⚠ CHECK','#ffe9e6','#a33a2a');
const ul=a=>'<ul style="margin:4px 0;padding-left:18px">'+a.map(x=>'<li style="margin:3px 0">'+x+'</li>').join('')+'</ul>';
const table=(head,rows)=>'<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12.5px"><tr>'+head.map(h=>'<th style="text-align:left;font-size:11px;color:#7d6595;padding:4px 6px">'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map((c,i)=>'<td style="border-top:1px solid #ece7f4;padding:5px 6px;vertical-align:top'+(i===0?';font-weight:700;min-width:6.5em;word-break:normal;overflow-wrap:normal;hyphens:auto':'')+'">'+c+'</td>').join('')+'</tr>').join('')+'</table></div>';
const cmp=h=>box('🔀 Don\'t confuse with',h,'#fff8ef','#f1dcc0');
const added=(t,h,cite)=>box('📚 Added source — '+t+SRC,h+'<p style="margin:6px 0 0;font-size:11px;color:#7a6a55">'+cite+'</p>','#fff8ec','#f1d9b5');
const path=h=>box('🔗 Pathology overlap (histology side)',h,'#f2f7ff','#cfe0f5');
const link=(u,t)=>'<a href="'+E(u)+'" target="_blank" rel="noopener">'+E(t)+'</a>';
const q=(t,a,o,ex)=>({q:t,a,o,ex});
const p2=n=>String(n).padStart(2,'0');
const SF=(L,s,c)=>fig('L'+L+'/s-'+p2(s)+'.jpg','Lecture '+L+', slide '+s+' (with your notes) — '+c);
const QI=(L,p)=>'q/L'+L+'-p'+p2(p)+'.jpg';
const KEY=(L,s)=>'L'+L+'/s-'+p2(s)+'.jpg';
const MCT_SRC='Harshbarger AA, Meinkoth JH. Cytologic Grading of Mast Cell Tumors. Today\'s Veterinary Practice, 2023 (Insights in Clinical Pathology). Paraphrased; figures not reproduced.';
const LN_SRC='Meichner K. Cytology of Lymph Nodes. Today\'s Veterinary Practice, 2023; Selting KA. Lymph Node Cytology: What Should & Should Not Be There. Paraphrased; figures not reproduced.';
const NEO_SRC='Barger A. Cytology of Neoplasia: An Essential Component of Diagnosis. Paraphrased; figures not reproduced.';

/* ================================================================== lessons */
const LESSONS=[
 {id:'why',icon:'🧭',title:'Why cytology? Indications, limits, complications',min:6,
  body:()=>box('Cytology in one line'+SL,ul(['A powerful in-clinic test: minimal restraint or sedation, minimally invasive, few complications, rapid turnaround, inexpensive, can give a definitive diagnosis or a differential list — but it has limitations.']),'linear-gradient(120deg,#f4eaff,#eaf4ff)')+
   box('Indications and limitations'+SL+NT,table(['','Slide','Your notes'],[
    ['Indications','Masses (cutaneous, subcutaneous, visceral) · organomegaly (hepatomegaly, splenomegaly) · metastatic check (e.g. mast cell tumor → liver and spleen; lymphadenomegaly)',''],
    ['Limitations','Not 100% sensitive or specific ("snapshot" of a lesion) · depends on tumor type: mesenchymal tumors exfoliate poorly, carcinomas exfoliate well · cavitated masses · necrotic centers · well-differentiated neoplasm vs reactive tissue look alike','Highlighted: <b>poorly exfoliating</b> (mesenchymal).']]))+
   box('Complications — "when you do NOT want it!"'+SL+NT,table(['Complication','Why (your notes)'],[
    ['Bleeding disorders / platelets <20,000/µL','Thrombocytopenia → aspiration could cause bleeding.'],
    ['Tumor seeding','Your example: urothelial cell carcinoma.'],
    ['Pneumothorax','(thoracic aspirates)'],
    ['Pheochromocytoma','If functional → catecholamine release; most are not functional.'],
    ['Cavitated lesions','You get fluid, not cells.'],
    ['Hemangiosarcoma','You just get blood back.']]))+
   box('Cytology vs histology'+SL+NT,table(['','Cytology','Histology (biopsy)'],[
    ['Looks at','<b>Cell morphology</b> — cell shape, size, cytoplasm, nucleus, nucleolus, chromatin pattern','<b>Cell architecture</b> — cells as a population; gives more behavior information'],
    ['Good at','Fast, cheap, in clinic; inflammation vs neoplasia; tumor category','Grade, margins, invasion, definitive tumor type'],
    ['Where it lives in this game','Clinical Pathology (here)','Pathology / Necropsy wing']]))+
   grid(SF(41,6,'cytology vs histology'),SF(41,7,'complications'))+
   cmp('<b>Mesenchymal</b> tumors exfoliate <b>poorly</b> (few cells) vs <b>carcinomas</b> exfoliate <b>well</b>. A low-cellularity aspirate from a firm mass doesn\'t rule out a sarcoma.')
  ,check:[q('Which platelet count is listed as a reason NOT to aspirate?','<20,000/µL',['<20,000/µL','<200,000/µL','<100,000/µL','>500,000/µL'],'Slide 7; your note: thrombocytopenia → the aspirate could cause bleeding.'),
   q('Why is a hemangiosarcoma a poor FNA target?','You mostly get blood back',['You mostly get blood back','It always seeds the needle tract','It releases catecholamines','It is too firm to aspirate'],'Your note on slide 7.'),
   q('Histology tells you about ___; cytology tells you about ___.','Cell architecture; cell morphology',['Cell architecture; cell morphology','Cell morphology; cell architecture','Chemistry; morphology','Bacteria; fungi'],'Slide 6.'),
   q('Which tumor group exfoliates poorly?','Mesenchymal (sarcomas)',['Mesenchymal (sarcomas)','Carcinomas','Round cell tumors','Lymphoma'],'Slide 5 limitations.'),
   q('A functional pheochromocytoma is a concern to aspirate because…','It can release catecholamines',['It can release catecholamines','It is always cavitated','It contains mast cell granules','It is always malignant'],'Your note: most are not functional.')]},

 {id:'collect',icon:'💉',title:'Getting the sample (FNA, impression, scrape, swab, smears)',min:7,
  body:()=>box('Site preparation'+SL+NT,table(['Situation','Prep'],[['Routine mass','Same as for vaccination or venipuncture (alcohol swab or leave as is)'],['<b>Body cavity</b> sampling or samples needing culture','Surgical prep'],['Ultrasound-guided','Ultrasound gel vs alcohol: gel takes up stain strongly and leaves a lot of artifact that hides cell detail']]))+
   box('Fine-needle technique'+SL+NT,table(['Technique','How','Why / your notes'],[
    ['Non-aspiration ("woodpecker")','Insert the needle, pull back without exiting, redirect and reinsert; then expel with an air-filled syringe','Many passes "dislodge" cells; prevents excess shearing/hemorrhage in one place; avoids surface contamination.'],
    ['Aspiration','Insert, pull back on the plunger (strong negative pressure), keep pressure, redirect and repeat','Don\'t hold too long → hemorrhage, <b>which can obscure the sample</b>. Release pressure before exiting.']]))+
   box('Other ways to collect'+SL+NT,table(['Method','Use it for','Notes'],[
    ['Impression smear','<b>Exudative or ulcerative lesions</b>','Often yields inflammation, debris and surface bacteria; neoplastic cells may not exfoliate → consider biopsy underneath ulcerated areas.'],
    ['Scrape','Firm lesions that exfoliate poorly',''],
    ['Swab','When other options aren\'t practical: ears, vagina, fistulous tracts','<b>Roll, don\'t wipe</b> on the slide.']]))+
   box('Smears and keys to success'+SL+NT,ul(['Blood-smear technique, slide-over-slide (squash) prep, or starfish prep.','Starfish: <b>not preferred</b> — avoids cell damage but too thick to read (your note: it can also smear onto the underlying slide).','<b>Take multiple samples of the same lesion</b> (missed lesion, representative sample, poorly exfoliating lesions, spares for stain problems).','<b>Ideally 4–5 slides per mass</b> — your note: slide-over-slide gives you 2 slides per poke, so 4 slides = only poke the animal twice.','<b>New needle and syringe for each mass.</b>']))+
   box('Equipment'+SL,ul(['20- or 22-gauge needle and a 3–6 mL syringe.']))+
   grid(SF(41,10,'non-aspiration technique'),SF(41,17,'keys to success'))+
   cmp('<b>Non-aspiration</b> = no negative pressure, less blood (good for vascular organs and lymph nodes) vs <b>aspiration</b> = strong negative pressure, more cells from firm tissue but more hemorrhage and nuclear streaming if overdone.')
  ,check:[q('A swab sample should be placed on the slide by…','Rolling it',['Rolling it','Wiping it back and forth','Pressing and twisting','Dabbing hard'],'Slide 14; your note: roll don\'t wipe on slide.'),
   q('How many slides per mass is ideal?','4–5',['4–5','1','2','10'],'Slide 17.'),
   q('Ultrasound gel on an aspirate site causes…','Strong stain uptake and artifact that hides cell detail',['Strong stain uptake and artifact that hides cell detail','Lysis of every cell','Bacteria to grow','No change'],'Slide 8.'),
   q('Which prep is "not preferred" because it is too thick?','Starfish prep',['Starfish prep','Slide-over-slide','Blood-smear technique','Impression smear'],'Slide 16.'),
   q('Impression smears of ulcerated masses often show…','Inflammation, debris and surface bacteria — not the tumor',['Inflammation, debris and surface bacteria — not the tumor','Pure tumor cells','Only red cells','Nothing at all'],'Slide 12: consider biopsy underneath.')]},

 {id:'stain',icon:'🎨',title:'Stain, submit and read the slide',min:7,
  body:()=>box('Romanowsky stains'+SL+NT,ul(['"Romanowsky" is the umbrella term: acidic + basic dyes in methyl alcohol.','Wright\'s, Leishman\'s, May-Grünwald-Giemsa → at the diagnostic lab. <b>Diff-Quik</b> → in clinic (fixative light blue → stain 1 eosin red → stain 2 thiazine blue).','Your note: send some slides <b>UNSTAINED</b> to the lab.']),'linear-gradient(120deg,#f4eaff,#eaf4ff)')+
   box('Common staining mistakes'+SL+NT,table(['Problem','Result'],[
    ['Mast cell granules','Staining is very variable. Your notes: no stain = "fried egg"; classic = granules so dark you can\'t see cytoplasm or chromatin; aqueous stain only → hazy.'],
    ['Thick prep or old/overused stain','Staining times depend on thickness and stain freshness'],
    ['Formalin exposure','Your note: you will get a non-diagnostic report back.'],
    ['<b>Heat fixing</b>','<b>DO NOT</b> — your note: it lyses cells.'],
    ['Refractile artifact in RBCs','Moisture in the Diff-Quik fixative'],
    ['Blood smear stain colour','Ask if stain uptake is part of the condition (polycythemia dark red, anemia pale, gammopathy blue)']]))+
   box('Submitting a sample'+SL+NT,ul(['Rigid plastic slide holders preferred over cardboard (if cardboard, use bubble wrap).','Submit slides + any fluid collected.','<b>Label slides</b> (patient, owner, site) <b>in pencil</b> — marker washes off in stain; white bandage tape if no frosted edge.','Submission form.','Unstained samples are <b>never</b> mailed with or stored near formalin.']))+
   box('Reading the slide'+SL+NT,table(['Step','What to do'],[
    ['Examine everything','Entire slide + all slides. Your example: 10 slides of a lymph node, only one had the Blastomyces organism — check all.'],
    ['Low power (4×)','Find areas to zoom in on (10–20×), large structures (fungal hyphae, contaminants), cellularity and arrangement (clusters vs discrete cells vs windrowing), cell types.'],
    ['Cellularity','Your note: a major diagnostic key. Example: CSF should not be cellular — if it is, something is wrong (inflammatory? neoplastic?). Hypercellular / hypocellular / acellular.'],
    ['Diagnostic region','The <b>monolayer</b> is the diagnostic region (blood smears); thick areas are non-diagnostic — why you want a thin slide.'],
    ['Good blood smear','Has a <b>feathered edge</b>; too much blood or too little = poor.']]))+
   box('Review from the practice slides'+SL+NT,ul(['Nucleated RBCs are normal in birds, reptiles, amphibians and fish; an RBC without a nucleus there is an <b>erythroplastid</b> (low numbers can be normal).','Oval, non-nucleated RBCs → <b>camelid</b> (llama/alpaca/camel).']))+
   grid(SF(41,20,'do not heat fix'),SF(41,24,'low power + cellularity'))+
   cmp('<b>Stain precipitate</b> (extracellular, purple, no inflammation) vs <b>bacteria</b> (often inside neutrophils, with inflammation).')
  ,check:[q('Why should cytology slides never be heat fixed?','Heat lyses the cells',['Heat lyses the cells','It makes bacteria grow','It turns the stain green','It is only fine for mast cells'],'Slide 20 + your note.'),
   q('Slides should be labelled with…','Pencil on the frosted edge',['Pencil on the frosted edge','Permanent marker','Ballpoint pen on the glass','No label needed'],'Marker washes off in stain.'),
   q('Which stain is the in-clinic Romanowsky stain?','Diff-Quik',['Diff-Quik','May-Grünwald-Giemsa','Gram stain','Acid-fast stain'],'Slide 18.'),
   q('The diagnostic region of a blood smear is the…','Monolayer',['Monolayer','Thick body','Label end','Very edge where cells pile up'],'Slide 23/26.'),
   q('Oval non-nucleated RBCs on a smear suggest a…','Camelid',['Camelid','Bird','Reptile','Horse'],'Practice slide 31.')]},

 {id:'cells',icon:'⚪',title:'Inflammatory cells and how to name inflammation',min:8,
  body:()=>box('Your two questions for every cell ID'+NT,ul(['① What does the <b>nucleus</b> look like? Any shape that\'s not a circle → <b>granulocyte</b> (neutrophil, eosinophil, basophil). Any circle → <b>mononuclear</b> (monocyte/macrophage, lymphocyte, plasma cell).','② What is the <b>cytoplasm</b> doing? Neutral (neutrophil) · pink granules (eosinophil) · purple granules (basophil) · lots + vacuoles (macrophage) · scant (lymphocyte) · perinuclear clear zone (plasma cell).']),'linear-gradient(120deg,#f4eaff,#eaf4ff)')+
   box('Cell cheat sheet'+SL+NT,table(['Cell','Look','Means'],[
    ['Neutrophil','Dark segmented nucleus (more segments as it ages); clear cytoplasm with poorly staining (neutral) granules. Rabbits, birds, reptiles = <b>heterophils</b> (same job, larger orange-red granules).','First responder — <b>acute</b> inflammation and tissue injury'],
    ['Degenerate neutrophil','Swollen, pale nuclei','Cell injury: bacterial infection, especially gram-negative/endotoxins. <b>Septic only if you see intracellular bacteria.</b>'],
    ['Macrophage (monocyte in blood)','Large, lots of cytoplasm (low N:C), small vacuoles, round–oval nucleus; may phagocytose debris or organisms; can be multinucleated (giant cell). Your note: no vacuoles doesn\'t mean it isn\'t a macrophage.','<b>Chronic</b> inflammation. Resident: Kupffer cells (liver), Langerhans cells (skin)'],
    ['Eosinophil','Moderate–large <b>pink</b> granules; bi- to multilobed nucleus. Greyhound granules don\'t stain well.','Parasites, allergy, mast cell tumors; usually with other inflammation'],
    ['Lymphocyte','Little cytoplasm, large dark nucleus; size changes with the cause','Chronic inflammation'],
    ['Plasma cell','More cytoplasm than a lymphocyte, dark eccentric nucleus, <b>perinuclear clear zone</b> (Golgi). "Besties with lymphocytes." Can be binucleated — not multinucleated.','Chronic inflammation; makes immunoglobulin'],
    ['Basophil','Moderate–large <b>purple</b> granules; bi- to multilobed nucleus','Uncommon. Dr. Andersson (your notes): she\'s convinced basophils don\'t show up in histology, but we do see them in cytology — just uncommon']]))+
   box('Necrosis words'+SL,table(['Term','Means'],[['Karyolysis','Decreased nuclear stain intensity, swollen lobes'],['Karyorrhexis','Dark purple breakdown (fragments) of nuclear material'],['Pyknosis','Dark, condensed nuclear segments']]))+
   box('Naming inflammation = the PREDOMINANT cell'+SL+NT,table(['Name','Predominant cells','Think'],[
    ['Neutrophilic (suppurative)','Neutrophils','Degenerate → bacterial infection, necrosis, in-vitro swelling in fluids. Non-degenerate → sterile irritant, immune-mediated, neoplasia, occasionally bacteria'],
    ['Histiocytic / macrophagic','Macrophages/histiocytes','Foreign body, chronic stimulus'],
    ['Granulomatous','Epithelioid macrophages + multinucleated giant cells (granulomas)','Your note: mass-like lesion'],
    ['Pyogranulomatous','Mixed neutrophils + macrophages','<b>Fungal, mycobacterial</b> — your note: may not see the organism, but highly suggestive'],
    ['Eosinophilic','>10% eosinophils','Hypersensitivity/allergy, parasites, paraneoplastic (MCT, T-cell lymphoma)'],
    ['Lymphocytic / lymphoplasmacytic','Lymphocytes + plasma cells','Allergy, immune stimulation, early viral infection, chronic inflammation'],
    ['Mixed','No clear predominant cell','<b>State all the cells present</b>']]))+
   box('Your note on the eosinophilic slide'+NT,ul(['"Means dominant cell!! Not the only one!" — an eosinophilic inflammation still has neutrophils and some macrophages; the eosinophil just dominates.','Pyogranulomatous example: macrophages 1 per 2–3 neutrophils and very large → both called; normally neutrophils outnumber macrophages, so this is active.']))+
   grid(SF(42,4,'granulocytes vs mononuclear'),SF(42,14,'histiocytic inflammation'),SF(42,22,'flowchart: feature → differential list'))+
   cmp('<b>Granulomatous</b> (macrophages + giant cells) vs <b>pyogranulomatous</b> (neutrophils + macrophages). <b>Degenerate</b> neutrophils ≠ septic until you see <b>intracellular</b> bacteria.')
  ,check:[q('To call a cytology "septic" you must see…','Intracellular bacteria',['Intracellular bacteria','Degenerate neutrophils only','Any bacteria anywhere on the slide','Macrophages'],'Slide 8.'),
   q('Neutrophils + macrophages in similar numbers =','Pyogranulomatous inflammation',['Pyogranulomatous inflammation','Granulomatous inflammation','Lymphoplasmacytic inflammation','Eosinophilic inflammation'],'Slide 14.'),
   q('Which cell has a perinuclear clear zone?','Plasma cell',['Plasma cell','Lymphocyte','Neutrophil','Basophil'],'Slide 18 (the Golgi).'),
   q('In rabbits, birds and reptiles the neutrophil equivalent is the…','Heterophil',['Heterophil','Eosinophil','Basophil','Monocyte'],'Slide 5.'),
   q('Eosinophilic inflammation is called when eosinophils are…','The predominant cell (>10%), not the only cell',['The predominant cell (>10%), not the only cell','The only cell present','>90% of cells','Seen once on the slide'],'Your note: "means dominant cell, not the only one!"')]},

 {id:'agents',icon:'🦠',title:'Infectious agents you can see',min:7,
  body:()=>box('Agents from Lecture 42'+SL+NT,table(['Agent','What you see','Clues / your notes'],[
    ['<i>Dermatophilus congolensis</i>','"<b>Railroad tracks</b>" (chains of cocci)','Crusting lesions on the dorsum of horses; prolonged moisture exposure'],
    ['<i>Mycobacterium</i>','<b>Negatively staining</b> rods, often inside macrophages; acid-fast positive','Skin, respiratory or disseminated. <b>Tell the lab</b> you suspect it — culture takes 4–6 weeks'],
    ['<i>Clostridium</i>','Spore-forming rods ("safety pin", "tennis racket")','Commensal GI organism; overgrowth → diarrhea. Your note: won\'t always have spores'],
    ['<i>Anaplasma</i>','Inclusions in RBCs (<i>A. marginale</i>, cattle), leukocytes (<i>A. phagocytophilum</i>), platelets (<i>A. platys</i>)','Severe hemolytic anemia and icterus. Your note: NAVLE likes these answer options'],
    ['<i>Ehrlichia</i>','Morulae: <i>E. canis</i> in leukocytes; <i>E. ewingii</i> and <i>A. phagocytophilum</i> in granulocytes','Brown dog tick; acute → subclinical (hyperglobulinemia) → chronic (marrow suppression); serology, Coombs+, PCR'],
    ['<i>Trypanosoma</i>','Extracellular flagellated protozoa in blood (scan low + high power)','Tsetse fly; fever, anemia, weight loss; <b>reportable</b> ("sleeping sickness", zoonotic)'],
    ['<i>Hepatozoon americanum</i>','Negatively staining <b>gamonts in leukocytes</b> ("tic tacs"); meronts in tissue','Ingesting Amblyomma maculatum tick or paratenic host; muscle and bone'],
    ['<i>Cytauxzoon felis</i>','"<b>Signet ring</b>" in feline erythrocytes','Thrombocytopenia almost always; PCR'],
    ['<i>Mycoplasma</i> (hemotropic)','Small organisms on RBCs, variable appearance','Lacks a cell wall. Your note: not always this obvious'],
    ['<i>Aspergillus</i>','Branching ("arborizing") septate hyphae','Mycotic rhinitis (dogs), guttural pouch (horses); culture to confirm'],
    ['<i>Histoplasma</i>','Very small yeasts clustered <b>inside macrophages</b>','Pyogranulomatous inflammation'],
    ['<i>Blastomyces</i>','Large, deep-purple yeast with <b>broad-based budding</b>, extracellular','<b>Zoonotic</b> — do cytology before culture; if you suspect it from pyogranulomatous inflammation, tell the lab'],
    ['<i>Cryptococcus</i>','<b>Thick, negatively staining capsule</b> (clear halo)','Inhaled, hematogenous spread; zoonotic potential'],
    ['<i>Dirofilaria immitis</i>','Microfilariae in blood','Heartworm disease']]))+
   grid(SF(42,26,'Mycobacterium'),SF(42,36,'Blastomyces'),SF(42,37,'Cryptococcus'))+
   cmp('<b>Histoplasma</b> (tiny, many, inside macrophages) vs <b>Blastomyces</b> (big, broad-based bud, mostly extracellular) vs <b>Cryptococcus</b> (clear capsule halo). <b>Mycobacterium</b> rods are <b>negative</b> (clear) on Romanowsky stains.')
  ,check:[q('"Railroad tracks" on cytology from a horse\'s crusted dorsum =','Dermatophilus congolensis',['Dermatophilus congolensis','Clostridium','Mycobacterium','Aspergillus'],'Slide 25.'),
   q('Clear, non-staining rods inside macrophages suggest…','Mycobacterium',['Mycobacterium','Clostridium','Anaplasma','Stain precipitate'],'Slide 26; acid-fast positive.'),
   q('Broad-based budding yeast =','Blastomyces',['Blastomyces','Cryptococcus','Histoplasma','Malassezia'],'Slide 36.'),
   q('A "signet ring" inclusion in a cat\'s RBC suggests…','Cytauxzoon felis',['Cytauxzoon felis','Hepatozoon','Ehrlichia canis','Trypanosoma'],'Slide 32.'),
   q('Which of these is reportable?','Trypanosoma',['Trypanosoma','Clostridium','Malassezia','Dermatophilus'],'Slide 30.')]},

 {id:'malig',icon:'🔎',title:'Features of malignancy + epithelial tumors',min:7,
  body:()=>box('First: inflammation or neoplasia?'+SAID,ul(['Dr. Andersson: getting to inflammation vs neoplasia is already a good place; then category; then a differential list. "Neoplasia" is not the same as malignant — it can be benign.']),'linear-gradient(120deg,#f4eaff,#eaf4ff)')+
   box('Features of malignancy'+SL+NT,table(['Feature','Meaning'],[
    ['Abnormal mitotic figures','Uncontrolled proliferation. Your note: mitotic figures can also be in reactive tissue, so use them with other features.'],
    ['Nuclear/nucleolar changes','Anisokaryosis (nuclear size variation), anisonucleolus, enlarged/multiple nucleoli'],
    ['Nuclear molding','Nuclei deform around each other'],
    ['Increased pleomorphism','Variation in cell size and shape (anisocytosis)'],
    ['Multinucleation','Your note: can also be normal (macrophage giant cells)'],
    ['Poor differentiation, high N:C ratio, coarse chromatin','']])+'<p style="margin:6px 0 0">Your notes: you don\'t need all of these at once — look at all the features, the cell type and the context. Dr. Andersson counts the "tick marks": more features → more likely malignant.</p>')+
   box('The four categories'+SL+SAID,table(['Category','Arrangement','Borders','Shape','Exfoliates'],[
    ['Epithelial','Clusters / groups, tightly adhered','<b>Distinct</b>','Round–polygonal, abundant cytoplasm, central round nucleus','Well'],
    ['Mesenchymal','Individual or loose streams','<b>Indistinct</b>','Spindle/fusiform with tails','Poorly'],
    ['Round cell','Individual, side by side in sheets','<b>Distinct</b>','All round','Moderate–well'],
    ['Neuroendocrine','Clusters, rosettes/pseudorosettes','Indistinct (naked nuclei)','Like epithelial','Cells rupture easily']])+'<p style="margin:6px 0 0">'+SAID+' "Being able to differentiate between these four is going to be really important… something I will assess you on in an exam setting."</p>')+
   box('Epithelial examples'+SL+NT,table(['Tumor','Key look'],[
    ['Perianal gland tumor','Clusters, distinct cell margins and nuclei; your notes: multinucleated, increased pleomorphism, coarse chromatin'],
    ['Squamous cell carcinoma','Round cells, lots of cytoplasm, clear margins; <b>perinuclear vacuolation</b> (keratin production); <b>neutrophilic inflammation secondary to keratin</b>; very inflammatory, so easily ulcerated'],
    ['Urothelial cell carcinoma (formerly TCC)','Prominent nucleoli, pleomorphic; <b>"signet ring" cell</b> = large pink mucin globule pushing the nucleus to the side — characteristic'],
    ['Pulmonary adenoma/carcinoma','Origin only (bronchoalveolar) — <b>cilia</b> help but won\'t always be present; adenoma = fewer malignant features']]))+
   added('Benign vs malignant on cytology',ul(['Benign neoplasms should be a uniform population; carcinomas and sarcomas usually show obvious criteria of malignancy.','Inflammation can make normal cells look atypical, so be careful calling malignancy when there is a lot of inflammation.']),NEO_SRC)+
   grid(SF(43,4,'features of malignancy'),SF(43,11,'SCC'),SF(43,12,'urothelial carcinoma signet ring'))+
   cmp('<b>Signet ring</b> in urothelial carcinoma (mucin globule in a tumor cell) vs <b>signet ring</b> <i>Cytauxzoon</i> (tiny ring inside a cat RBC).')
  ,check:[q('Tight clusters with distinct cell borders =','Epithelial',['Epithelial','Mesenchymal','Round cell','Neuroendocrine'],'Slide 8.'),
   q('Perinuclear vacuolation + secondary neutrophilic inflammation suggests…','Squamous cell carcinoma',['Squamous cell carcinoma','Urothelial carcinoma','Lipoma','Lymphoma'],'Slide 11: keratin production.'),
   q('A "signet ring" tumor cell with a pink mucin globule is typical of…','Urothelial cell carcinoma',['Urothelial cell carcinoma','Perianal gland tumor','Histiocytoma','Fibrosarcoma'],'Slide 12.'),
   q('Which feature can ALSO be seen in normal or reactive cells?','Multinucleation',['Multinucleation','Nuclear molding','Abnormal mitotic figures','Anisonucleolus'],'Your note: multinucleation can be normal.'),
   q('Variation in nuclear size is called…','Anisokaryosis',['Anisokaryosis','Anisocytosis','Poikilocytosis','Karyolysis'],'Slide 4.')]},

 {id:'mesen',icon:'🧵',title:'Mesenchymal tumors',min:6,
  body:()=>box('Mesenchymal cell tumors'+SL+NT,ul(['From connective tissue, blood vessels, lymphatics (mostly stromal cells).','<b>Individual</b> or haphazard streams — your note: not touching like epithelial tumors, no groups/clusters.','Fusiform/<b>spindle</b> shape with tails; <b>indistinct</b> cytoplasmic borders; ± extracellular matrix.','Your note: hard to exfoliate!']),'linear-gradient(120deg,#f4eaff,#eaf4ff)')+
   box('⚠ Caution: reactive fibroblasts'+SL+NT,ul(['Reactive fibroblasts come in during repair and are often misread as neoplastic mesenchymal cells.','Look for the other features that point you one way or the other.']),'#fff4f2','#f3cfc8')+
   box('Examples'+SL+NT,table(['Tumor','Key look'],[
    ['Soft tissue sarcoma','Umbrella term (STS, peripheral nerve sheath tumor, hemangiopericytoma, perivascular wall tumor…). Slow growing, locally invasive, metastasis uncommon; prognosis = margins + histologic grade. Hemangiopericytoma can look clustered around vessels; PNST has indistinct borders.'],
    ['Fibrosarcoma','Tapered, individualized, indistinct borders'],
    ['Osteosarcoma','Can look rounded but borders indistinct; large nucleus, prominent nucleoli, coarse chromatin; <b>pink osteoid matrix</b> inside and outside cells (your note: produced, then expelled)'],
    ['Chondrosarcoma','Not tightly adhered, indistinct borders, vacuolated cytoplasm, pink chondroid stroma'],
    ['Lipoma','Benign; looks like "soap bubbles"; lipid washes out in alcohol fixative → stains poorly. Your note: most of the time skip the fixative.']]))+
   box('Should you FNA a bone tumor?'+SL+NT,ul(['Lytic, expansile proximal humeral lesion: top differential osteosarcoma (mesenchymal → poorly exfoliating; lytic → necrosis can mask tumor cells).','FNA is possible, but depending on the owner, excision + histopathology may be more useful. Your note: think about what to do — it helps the differential list.']))+
   grid(SF(43,16,'reactive fibroblasts'),SF(43,19,'osteosarcoma'),SF(41,34,'bone tumor FNA?'))+
   cmp('<b>Reactive fibroblasts</b> (repair, with inflammation, mild atypia) vs <b>sarcoma</b> (mass, more features of malignancy). <b>Osteoid</b> (pink, osteosarcoma) vs <b>chondroid</b> (pink, chondrosarcoma) — location and imaging help.')
  ,check:[q('Mesenchymal tumor cells are typically…','Spindle-shaped with indistinct borders',['Spindle-shaped with indistinct borders','In tight clusters with distinct borders','Round with distinct borders','Naked nuclei in rosettes'],'Slide 14.'),
   q('Which cells are often mistaken for neoplastic mesenchymal cells?','Reactive fibroblasts',['Reactive fibroblasts','Mast cells','Plasma cells','Neutrophils'],'Slide 16.'),
   q('Pink extracellular matrix in a bone aspirate suggests…','Osteoid (osteosarcoma)',['Osteoid (osteosarcoma)','Keratin (SCC)','Mucin (urothelial carcinoma)','Stain precipitate'],'Slide 19.'),
   q('Soft tissue sarcomas usually…','Are locally invasive with uncommon metastasis',['Are locally invasive with uncommon metastasis','Metastasize early to lungs','Regress in 3 months','Exfoliate very well'],'Slide 17.'),
   q('Lipoma slides stain poorly because…','Lipid dissolves in the alcohol fixative',['Lipid dissolves in the alcohol fixative','Fat cells are too small','Lipomas are always necrotic','Heat fixing'],'Slide 21 + case 8.')]},

 {id:'round',icon:'🔵',title:'Round cell tumors',min:9,
  body:()=>box('Round cell tumors'+SL+NT,ul(['<b>All round!</b> Mostly hemolymphatic origin.','Exfoliate individually and line up side by side in <b>sheets</b> (not clusters); <b>distinct</b> borders; round (sometimes reniform) nuclei.','The list: lymphoma · mast cell tumor · histiocytoma · histiocytic sarcoma · plasma cell tumor · TVT (± melanoma can look round).']),'linear-gradient(120deg,#f4eaff,#eaf4ff)')+
   box('The round cell list'+SL+NT,table(['Tumor','Key look','Clues'],[
    ['Lymphoma','<b>Homogeneous</b> lymphoid population; large cells most common (often >50%); little cytoplasm','Lymphadenopathy, cutaneous, visceral. Small/medium cell (e.g. feline GI) → hard to tell from reactive → histopath or PARR'],
    ['Reactive lymph node','<b>Heterogeneous</b>: mixed sizes, plus plasma cells, neutrophils','Draining inflammation'],
    ['Mast cell tumor','Purple granules (may hide the nucleus); eosinophils','Dogs trunk/limbs; cats head, neck, limbs. Feline granules stain poorly. All need wide excision + histopath (grade)'],
    ['Histiocytoma','Bland, lots of cytoplasm, round nuclei, distinct borders','<b>Young dogs <2 years, head and pinna</b> (key signalment); regresses ~3 months; benign'],
    ['Histiocytic sarcoma','Pleomorphic, vacuolated, multinucleated, prominent nucleoli','Older dogs, certain breeds; malignant'],
    ['Plasma cell tumor','Look like plasma cells; <b>binucleation</b> (not multi); flame figures; Mott cells (Ig in cytoplasm)',''],
    ['TVT','Round cells with many cytoplasmic vacuoles','Cauliflower genital/facial masses; spread by direct contact'],
    ['Melanoma','Pigment can hide nuclei; poorly differentiated ones have little pigment and can look like a round cell tumor','Oral location → behaves malignant']]))+
   box('Lymphocyte size ruler'+SL,table(['Size','Nucleus vs RBC','Look'],[['Small','1–1.5× RBC','Scant cytoplasm, condensed chromatin'],['Medium','2–2.5× RBC',''],['Large','>3× RBC','Pale dispersed chromatin, ± nucleoli, moderate basophilic cytoplasm']])+'<p style="margin:6px 0 0">You can also compare to a neutrophil. Normal node: mix of small and medium, rarely large.</p>')+
   added('Mast cell tumor cytologic grade (Camus system)',ul(['Histology grades MCTs (Kiupel 2-tier: low vs high; Patnaik 1–3).','The Camus cytologic system calls a tumor <b>high grade</b> if it is <b>poorly granulated</b>, or if it has <b>any 2</b> of: mitotic figures · bi-/multinucleated cells · bizarre/pleomorphic nuclei · nuclear size varying ≥2-fold.','Cytologic grade is a helpful early guide; histopathology is still needed for margins and final grade (matches Dr. Andersson\'s case 2).']),MCT_SRC)+
   added('Lymph node aspirates',ul(['Normal/reactive node: mostly small lymphocytes (about 75–95%) with some intermediate and few large cells; reactive nodes add plasma cells and other inflammatory cells.','Large-cell lymphoma: large lymphocytes >50% of cells (most cases 80–90%).','Don\'t count ruptured cells and streaming nuclear material as large lymphocytes.','Metastasis: look at low power for unevenly distributed foreign cells (carcinoma clusters, mast cells, melanocytes).']),LN_SRC)+
   grid(SF(43,25,'lymphoma vs hyperplasia'),SF(43,37,'histiocytoma'),SF(43,42,'plasma cell features'))+
   cmp('<b>Lymphoma</b> (homogeneous, one population) vs <b>reactive node</b> (mixed sizes + plasma cells/neutrophils). <b>Histiocytoma</b> (young, pinna, bland) vs <b>histiocytic sarcoma</b> (older, pleomorphic, multinucleated).')
  ,check:[q('A homogeneous population of large lymphocytes suggests…','Lymphoma',['Lymphoma','Reactive lymph node','Normal lymph node','Plasma cell tumor'],'Slide 25.'),
   q('A round cell tumor on the pinna of a 1-year-old dog is most likely…','Histiocytoma',['Histiocytoma','Histiocytic sarcoma','Mast cell tumor','TVT'],'Slide 37: key signalment.'),
   q('Which feature points to a plasma cell?','Perinuclear clear zone / binucleation',['Perinuclear clear zone / binucleation','Purple granules','Spindle tails','Cilia'],'Slide 42.'),
   q('A large lymphocyte nucleus is…','>3× an RBC',['>3× an RBC','1–1.5× an RBC','Smaller than an RBC','Exactly 2× a neutrophil'],'Slide 28.'),
   q('Small cell lymphoma vs reactive node is often decided by…','Histopathology or PARR',['Histopathology or PARR','Gram stain','Rivalta test','Heat fixing'],'Slide 27.')]},

 {id:'neuro',icon:'🌸',title:'Neuroendocrine tumors + putting categories together',min:7,
  body:()=>box('Neuroendocrine tumors'+SL+NT,ul(['Cells are <b>fragile</b> and rupture easily → "<b>naked nuclei</b>" in a background of free cytoplasm (your note: very easy to rupture).','Intact cells cluster around a space (<b>pseudorosette</b>) or small vessel (<b>rosette</b>) — characteristic when seen.','Similar cytoplasm and nuclei to epithelial cells.']),'linear-gradient(120deg,#f4eaff,#eaf4ff)')+
   box('Examples'+SL+NT,table(['Tumor','Look'],[['Insulinoma','No distinct borders, naked nuclei; looks very similar to epithelial cells'],['Thyroid adenoma vs adenocarcinoma','Adenoma: cells form around a centre; adenocarcinoma: features of malignancy']]))+
   box('Practice: ranking the categories'+SL+NT,ul(['30-year-old gelding, thoracic inlet mass, weight loss, <b>hypercalcemia</b>.','Low power: 1. epithelial vs 2. endocrine (cells clustered) → 3. round cell → 4. mesenchymal (no spindles, not individualized).','Higher power: endocrine moves up (pseudorosettes + indistinct borders) → endocrine tumor, likely parathyroid, with hemorrhage; histology recommended.','Same patient, two sites: carcinoma + mesenchymal cells = fibroblasts of a <b>scirrhous response</b> — your note: why we sample multiple sites!']))+
   path('Hypercalcemia + a thoracic inlet mass ties to the paraneoplastic corner (PTH vs PTHrP). The histology of these tumors (rosettes, packets) is covered on the Pathology side.')+
   grid(SF(43,43,'neuroendocrine'),SF(43,46,'summary of the four categories'),SF(43,53,'scirrhous response'))+
   cmp('<b>Naked nuclei</b> in a neuroendocrine tumor (real feature) vs <b>broken cells</b> from bad technique (artifact everywhere, including in non-tumor samples).')
  ,check:[q('Naked nuclei in a background of free cytoplasm is typical of…','Neuroendocrine tumors',['Neuroendocrine tumors','Lymphoma','Lipoma','Mast cell tumors'],'Slide 43.'),
   q('Cells clustered around a small blood vessel form a…','Rosette',['Rosette','Pseudorosette','Signet ring','Flame figure'],'Slide 43.'),
   q('In the gelding case, what moved "endocrine" to the top?','Pseudorosettes and indistinct cell borders',['Pseudorosettes and indistinct cell borders','Spindle tails','Purple granules','Cilia'],'Slide 57.'),
   q('Spindle cells next to carcinoma cells from the same patient were…','Fibroblasts of a scirrhous response',['Fibroblasts of a scirrhous response','A second sarcoma','Contamination','Macrophages'],'Slide 53.'),
   q('Insulinoma cells look most like…','Epithelial cells',['Epithelial cells','Spindle cells','Lymphocytes','Mast cells'],'Slide 44.')]},

 {id:'fluids',icon:'💧',title:'Fluids: transudate, modified transudate, exudate',min:8,
  body:()=>box('Fluid handling'+SL,ul(['Collect in sterile <b>EDTA</b> (cytology) and <b>red top</b> (microbiology).','Make and stain slides for yourself and for send-out; leave 1–2 unstained.','If fluid is limited, prioritize by the case (culture? cytology? fluid analysis?).','Do not send with or store near formalin.','Centrifuge fluids like urine to concentrate cells — your note: note on the form that it has been spun.']),'linear-gradient(120deg,#f4eaff,#eaf4ff)')+
   box('The three fluid classes'+SL,table(['','Transudate','Modified transudate','Exudate'],[
    ['Nucleated cells','<1,500/µL','1,500–<5,000/µL','>5,000/µL'],
    ['Total protein','<2.5 g/dL','2.5–3.5 g/dL','>3 g/dL'],
    ['Gross','Clear, colourless, transparent','Light yellow, slightly cloudy','Tan/yellow, cloudy'],
    ['Causes','Oncotic pressure (hypoalbuminemia, liver disease), lymphatic obstruction, venous stasis (heart disease)','Increased hydrostatic pressure, neoplasia, mild inflammation, liver disease, FIP','Increased vascular permeability: infection, pancreatitis, foreign body']]))+
   box('Specific fluids'+SL+SAID+NT,table(['Fluid','Key points'],[
    ['Synovial','Aseptic technique (sterile joint). Mucinous → <b>windrowing</b> (cells line up in rows). ~2 cells per 40× field is normal.'],
    ['CSF','Contraindicated: anesthetic risk, coagulopathy, cervical trauma, increased intracranial pressure. Normal ~5 cells/µL (should be nearly acellular); some collection hemorrhage is common.'],
    ['Transtracheal wash / BAL','Quick and cheap; sensitive for inflammation, not for masses. Smear immediately. <b>Curschmann spirals</b> = mucus casts from chronic inflammation/bronchiolar obstruction.'],
    ['FIP','Multicavity effusion, modified transudate. <b>Rivalta test</b>: 1 drop white vinegar + 5 mL distilled water + 1 drop effusion; precipitate that floats or sinks slowly = positive; dissolves in 30 s = negative. Not 100% specific.'],
    ['Bile peritonitis','Green-black/yellow material in macrophages and free; "white bile" = pale blue mucinous material. Effusion bilirubin ≥2× blood = confirmatory. Gallbladder rupture/mucocele, trauma, GDV, choleliths.'],
    ['Hemorrhagic','Neoplasia, trauma, torsion, coagulopathy, GI ulceration, idiopathic pericardial effusion'],
    ['Chylous','Milky white ("strawberry milk" with blood). Idiopathic, lymphatic obstruction, lymphangiectasia, ruptured lymphatic, right-sided heart failure, trauma'],
    ['Uroabdomen','Fluid creatinine 2× serum. Trauma, urolithiasis, neoplasia, patent urachus in foals']]))+
   grid(SF(44,18,'uroabdomen'),SF(44,19,'centrifugation'))+
   cmp('<b>Modified transudate</b> (FIP, neoplasia, heart/liver) vs <b>exudate</b> (infection, pancreatitis). FIP effusions are protein-rich but usually classified as modified transudate in this lecture.')
  ,check:[q('Nucleated cells 800/µL, TP 1.8 g/dL, clear fluid =','Transudate',['Transudate','Modified transudate','Exudate','Chylous effusion'],'Slide 6.'),
   q('Nucleated cells 12,000/µL, TP 4.2 g/dL, cloudy =','Exudate',['Exudate','Transudate','Modified transudate','Normal'],'Slide 6.'),
   q('Uroabdomen is confirmed when fluid creatinine is…','≥2× serum creatinine',['≥2× serum creatinine','Equal to serum','Half of serum','Undetectable'],'Slide 18.'),
   q('Cells lining up in rows in joint fluid is called…','Windrowing',['Windrowing','Rouleaux','Nuclear streaming','Pseudorosettes'],'Slide 10.'),
   q('A positive Rivalta test is…','A precipitate that floats or sinks slowly',['A precipitate that floats or sinks slowly','A drop that dissolves within 30 seconds','A colour change to pink','Bubbles'],'Slide 14.')]},

 {id:'artifact',icon:'🧩',title:'Artifacts and contaminants',min:5,
  body:()=>box('Artifacts'+SL+SAID+NT,table(['Artifact','Look','Tip'],[
    ['Ultrasound gel','Purple granular material; cells take up stain from gel','Clean the skin thoroughly (scrub/alcohol); can be seen after traumatic urethral catheterization'],
    ['Stain precipitate','Purple debris','Don\'t confuse with bacteria: no inflammation, <b>extracellular only</b>, often in a different plane of focus'],
    ['Broken cells / naked nuclei','Ruptured cells everywhere','Bad aspirate technique'],
    ['Nuclear streaming ("comet tails")','The <b>nucleus</b> streams (not the cytoplasm)','Too much negative pressure or too much pressure when smearing'],
    ['Fibers','Collagen = more pink; cotton/synthetic = usually blue','Can be mistaken for fungal hyphae, but no inflammation (horse TTW case)'],
    ['Formalin fumes','Hazy cells, no detail; can\'t tell granules from bacteria','Formalin "fixes" cells but prevents staining → keep cytology away from biopsy jars'],
    ['Keratin clefts (fingerprint)','Deeply stained rolled flakes','Your note: keratin gets onto the slide from your finger'],
    ['Pollen','Can look fungal','Deeper contour; no inflammation'],
    ['Starch','Organized granules with a central cross','Contaminant (e.g. glove powder) — no inflammation']]))+
   grid(SF(44,22,'stain precipitate'),SF(44,24,'nuclear streaming'),SF(44,25,'fibers'))+
   cmp('Real organisms come <b>with a host response</b> (inflammation, phagocytosis). Contaminants sit on top with <b>no inflammation</b>.')
  ,check:[q('Purple granular debris only outside cells, no inflammation =','Stain precipitate',['Stain precipitate','Bacteria','Mast cell granules','Melanin'],'Slide 22.'),
   q('Nuclear streaming is caused by…','Too much negative pressure or smearing pressure',['Too much negative pressure or smearing pressure','Formalin','Heat fixing','Gel'],'Slide 24.'),
   q('Hazy cells with no detail on slides shipped with biopsy jars =','Formalin fumes',['Formalin fumes','Heat fix','Stain precipitate','Old stain'],'Slide 26.'),
   q('Long, thin, refractile structures with no inflammation in a horse TTW are most likely…','Gauze/cloth fibers',['Gauze/cloth fibers','Aspergillus hyphae','Curschmann spirals','Dermatophilus'],'Case 21.'),
   q('Starch contaminant typically comes from…','Glove powder',['Glove powder','Ultrasound gel','The stain','The patient\'s skin'],'Slide 27.')]},

 {id:'method',icon:'🧠',title:'How Dr. Andersson reads a case (your framework)',min:5,
  body:()=>box('Her order, every time'+SAID,table(['Step','Ask'],[
    ['0 · Signalment & history','Age, breed, location → a differential list (owners want at least three).'],
    ['1 · Cellularity','Hypo-, moderately or hypercellular? Are these cells that shouldn\'t be here?'],
    ['2 · Inflammation vs neoplasia','Inflammatory cells, or abnormal cells forming a mass?'],
    ['3a · If inflammation','Nucleus segmented (granulocyte) or round (mononuclear)? Then cytoplasm (neutral / pink / purple granules). Name it by the predominant cell; look for organisms (intracellular?).'],
    ['3b · If neoplasia','Arrangement (clusters / individual / streams / sheets), borders, cell & nuclear shape → category. Count features of malignancy.'],
    ['4 · Narrow it','Cytoplasm clues (vacuoles, granules, clear zone, pigment), signalment, location, gross lesion.'],
    ['5 · What cytology can\'t do','Grade, margins, invasion → histopathology.']]),'linear-gradient(120deg,#f4eaff,#eaf4ff)')+
   box('Phrases from her answer slides (copy this style)'+SL,ul(['"Cells are individualized and side by side in a mildly hemorrhagic background."','"Increased pleomorphism (increased anisocytosis and anisokaryosis)."','"Cells are medium to large with abundant cytoplasm that is frequently vacuolated."','"Nuclei are round to ovoid with coarse chromatin and indistinct nucleoli."','"Some cells are binucleated to multinucleated. There is a mitotic figure present."']))+
   box('Owner communication'+SAID,ul(['Neoplasia ≠ malignant. "Tumor" or "mass" can sound kinder than "neoplasia", depending on the owner.','When unsure (lymphoma vs reactive), give both differentials honestly and wait for the report.']))+
   path('Cytology (here) = cells. Histology (Pathology wing) = architecture. Case 1 shows both for the same tumor: cytology says histiocytic and malignant; histology adds hemophagocytosis, which changes the prognosis.')
  ,check:[q('Her first question on a new slide is about…','Cellularity',['Cellularity','Grade','Margins','Stain brand'],'Case 1 transcript.'),
   q('After deciding "inflammation", the next thing to look at is…','The nucleus shape (segmented vs round)',['The nucleus shape (segmented vs round)','Tumor grade','Gross lesion','Cilia'],'Case 6 transcript.'),
   q('Which question can cytology NOT answer?','Surgical margins and grade',['Surgical margins and grade','Inflammation vs neoplasia','Neoplasm category','Whether bacteria are intracellular'],'Case 2.'),
   q('Neoplasia means…','New growth — benign or malignant',['New growth — benign or malignant','Always malignant','Always benign','Inflammation'],'Case 7 transcript.'),
   q('How many differentials should you be ready to give an owner?','At least three',['At least three','One','None until histology','Exactly ten'],'Case 1 transcript.')]}
];

/* ================================================================== practice by skill */
const T=(id,qq,a,o,ex,img,key,src)=>({id:'cy:'+id,q:qq,a,o,ex,img:img?[].concat(img):[],key,src});
const INF=['Neutrophilic (suppurative) inflammation','Eosinophilic inflammation','Pyogranulomatous inflammation','Histiocytic (granulomatous) inflammation','Lymphoplasmacytic inflammation','Plasmacytic inflammation','Mixed neutrophilic and eosinophilic inflammation'];
const CAT=['Epithelial','Mesenchymal','Round cell','Neuroendocrine'];
const CELL=['Neutrophil','Eosinophil','Basophil','Macrophage','Lymphocyte','Plasma cell','Mast cell'];
const BUG=['Dermatophilus congolensis','Mycobacterium','Clostridium','Anaplasma','Ehrlichia','Trypanosoma','Hepatozoon americanum','Cytauxzoon felis','Mycoplasma','Aspergillus','Histoplasma','Blastomyces','Cryptococcus'];
const FL=['Transudate','Modified transudate','Exudate'];
const ART=['Stain precipitate','Ultrasound gel','Nuclear streaming','Broken cells / naked nuclei','Formalin fumes','Fibers','Keratin clefts','Pollen','Starch'];
function skills(){
 const cell={title:'Cell ID',icon:'⚪',items:[
  T('c1','Segmented nucleus, clear cytoplasm with poorly staining (neutral) granules.','Neutrophil',CELL,'First responder in acute inflammation.'),
  T('c2','Bilobed nucleus, moderate–large PINK granules.','Eosinophil',CELL,'Parasites, allergy, MCT.'),
  T('c3','Segmented nucleus, moderate–large PURPLE granules (uncommon).','Basophil',CELL,'Practice slide 42: basophil.',[QI(42,42)],KEY(42,43),'Lecture 42 practice'),
  T('c4','Round eccentric nucleus, more cytoplasm than a lymphocyte, pale zone beside the nucleus.','Plasma cell',CELL,'Perinuclear clear zone = Golgi.'),
  T('c5','Large cell, lots of cytoplasm with small vacuoles, round–oval nucleus, phagocytosed debris.','Macrophage',CELL,'Chronic inflammation; can be multinucleated.'),
  T('c6','Small round cell, scant cytoplasm, dark round nucleus.','Lymphocyte',CELL,'Chronic inflammation; size varies.'),
  T('c7','Round cell packed with purple granules that hide the nucleus.','Mast cell',CELL,'Feline granules stain less.'),
  T('c8','Heterophils are the equivalent of which cell in mammals?','Neutrophil',CELL,'Rabbits, birds, reptiles.'),
  T('c9','Identify the components of this blood smear.','Lymphocyte, neutrophils and platelets',['Lymphocyte, neutrophils and platelets','Eosinophils and basophils','Monocytes and nRBCs','Mast cells and plasma cells'],'Practice slide 40/41.',[QI(42,40)],KEY(42,40),'Lecture 42 practice'),
  T('c10','A nucleus that is any shape other than a circle puts the cell in which group?','Granulocyte',['Granulocyte','Mononuclear','Round cell tumor','Epithelial'],'Your note on slide 4.')]};
 const I=(id,p,a,ex)=>T(id,'Name the inflammation (by the predominant cell).',a,INF,ex,[QI(42,p)],KEY(42,p+1),'Lecture 42 practice');
 const infl={title:'Name the inflammation',icon:'🔥',items:[
  I('i1',44,'Eosinophilic inflammation','Mostly eosinophils (pink granules); a lymphocyte, basophil and an odd plasma cell are also there. Differentials: allergic, parasitic.'),
  I('i2',46,'Pyogranulomatous inflammation','Neutrophils + macrophages/histiocytes, roughly 1 macrophage per 2–3 neutrophils.'),
  I('i3',48,'Pyogranulomatous inflammation','Mixed neutrophils and histiocytes — eClinPath example.'),
  I('i4',50,'Histiocytic (granulomatous) inflammation','Feline bone marrow; macrophages with non-staining slender rods = Mycobacteria. Your note: no vacuoles doesn\'t mean they aren\'t macrophages.'),
  I('i5',52,'Neutrophilic (suppurative) inflammation','Bacterial suppurative inflammation; wavy/spiral "gull-wing" bacteria = Campylobacter.'),
  I('i6',54,'Neutrophilic (suppurative) inflammation','Neutrophils dominate.'),
  I('i7',56,'Plasmacytic inflammation','Plasma cells with clear zones dominate.'),
  I('i8',58,'Mixed neutrophilic and eosinophilic inflammation','No single dominant cell → state all the cells.'),
  T('i9','Neutrophils + macrophages + multinucleated giant cells — and the class split 50/50 on neoplasia. Answer?','Pyogranulomatous inflammation',INF,'Case 12: reactive macrophages and giant cells can look atypical.',[QI(45,36)],KEY(45,37),'Lecture 45 case 12'),
  T('i10','Degenerate neutrophils WITHOUT any bacteria seen. Can you call it septic?','No — you need intracellular bacteria',['No — you need intracellular bacteria','Yes — degenerate always means septic','Yes, if the cat is febrile','Only if macrophages are present'],'Lecture 42 slide 8.')]};
 const C=(id,p,a,ex,kp)=>T(id,'Which category of neoplasm do these cells fall into?',a,CAT,ex,[QI(43,p)],KEY(43,kp||p+1),'Lecture 43 practice');
 const cat={title:'Neoplasm category',icon:'🧬',items:[
  C('n1',49,'Mesenchymal','Elongated cytoplasm, individualized cells, some features of malignancy (your note).'),
  C('n2',51,'Epithelial','Bearded dragon periorbital SCC: clusters; heterophils invading; binucleation = squamous differentiation.'),
  C('n3',59,'Mesenchymal','No groups or aggregates (your note); spindle cells.'),
  C('n4',61,'Epithelial','SCC: compare neutrophil size; prominent nucleoli, coarse chromatin; anisocytosis/anisokaryosis → neoplasia over inflammation.'),
  T('n5','Gelding, thoracic inlet mass, hypercalcemia. At higher power you see pseudorosettes and indistinct borders.','Neuroendocrine',CAT,'Endocrine tumor, likely parathyroid.',[QI(43,56)],KEY(43,57),'Lecture 43 practice'),
  T('n6','Individual cells side by side in sheets, distinct borders, round nuclei.','Round cell',CAT,'Lecture 43 slide 22.'),
  T('n7','Tight clusters, distinct borders, abundant cytoplasm, central round nucleus.','Epithelial',CAT,'Slide 8.'),
  T('n8','Naked nuclei in free cytoplasm; rosettes.','Neuroendocrine',CAT,'Slide 43.'),
  T('n9','Streaming cytoplasm, elongated to ovoid nuclei, individual cells; hemosiderin in one cell.','Mesenchymal',CAT,'Case 5 — fibrosarcoma.',[QI(45,19)],KEY(45,20),'Lecture 45 case 5'),
  T('n10','Soap-bubble cells that stain poorly.','Mesenchymal',CAT,'Lipoma is mesenchymal (liposarcomas exist).',[QI(45,26)],KEY(45,27),'Lecture 45 case 8')]};
 const bugs={title:'Infectious agents',icon:'🦠',items:[
  T('b1','Horse with crusts on the dorsum after rain; chains of cocci like railroad tracks.','Dermatophilus congolensis',BUG,'Slide 25.',[],KEY(42,25),'Lecture 42'),
  T('b2','Clear rods inside macrophages; acid-fast positive.','Mycobacterium',BUG,'Tell the lab; culture 4–6 weeks.',[],KEY(42,26),'Lecture 42'),
  T('b3','Rods with "safety pin" spores in feces.','Clostridium',BUG,'Spores not always present.',[],KEY(42,27),'Lecture 42'),
  T('b4','Cow with hemolytic anemia and icterus; dots at the RBC margin.','Anaplasma',BUG,'A. marginale.',[],KEY(42,28),'Lecture 42'),
  T('b5','Dog, brown dog tick, morula in a lymphocyte/monocyte, hyperglobulinemia.','Ehrlichia',BUG,'E. canis — leukocytes.',[],KEY(42,29),'Lecture 42'),
  T('b6','Gamonts in leukocytes ("tic tacs"), periosteal bone disease, dog ate a Gulf Coast tick.','Hepatozoon americanum',BUG,'Slide 31.',[],KEY(42,31),'Lecture 42'),
  T('b7','Cat, severe illness, thrombocytopenia, signet-ring RBC inclusions.','Cytauxzoon felis',BUG,'PCR.',[],KEY(42,32),'Lecture 42'),
  T('b8','Branching ("arborizing") hyphae from a dog\'s nasal discharge.','Aspergillus',BUG,'Mycotic rhinitis.',[],KEY(42,34),'Lecture 42'),
  T('b9','Many tiny yeasts clustered inside macrophages; pyogranulomatous inflammation.','Histoplasma',BUG,'Slide 35.',[],KEY(42,35),'Lecture 42'),
  T('b10','Large deep-purple yeast with broad-based budding; eye and lung disease.','Blastomyces',BUG,'Zoonotic — cytology before culture.',[],KEY(42,36),'Lecture 42'),
  T('b11','Yeast with a thick clear capsule; cat with a swollen nose.','Cryptococcus',BUG,'Slide 37.',[],KEY(42,37),'Lecture 42'),
  T('b12','Filamentous rods inside degenerate neutrophils from a cat\'s nodular skin wound.','Actinomyces (filamentous bacteria)',['Actinomyces (filamentous bacteria)','Stain precipitate','Aspergillus','Cotton fibers'],'Case 6.',[QI(45,21)],KEY(45,22),'Lecture 45 case 6')]};
 const fluid={title:'Classify the fluid',icon:'💧',items:[
  T('f1','Clear, colourless; 600 cells/µL; TP 1.5 g/dL.','Transudate',FL,'<1,500 and <2.5.'),
  T('f2','Light yellow, slightly cloudy; 3,000 cells/µL; TP 3.0 g/dL.','Modified transudate',FL,'1,500–<5,000 and 2.5–3.5.'),
  T('f3','Tan, cloudy; 40,000 cells/µL; TP 4.5 g/dL; degenerate neutrophils with bacteria.','Exudate',FL,'Septic exudate.'),
  T('f4','Dog with severe hypoalbuminemia (protein-losing enteropathy): low-cell, low-protein abdominal fluid.','Transudate',FL,'Decreased oncotic pressure.'),
  T('f5','Kitten, distended abdomen, neutrophils + macrophages, Rivalta positive. Classify the fluid.','Modified transudate',FL,'Case 19 — FIP.',[QI(45,51)],KEY(45,52),'Lecture 45 case 19'),
  T('f6','Abdominal fluid creatinine is 2.4× serum.','Uroabdomen',['Uroabdomen','Bile peritonitis','Chylous effusion','Hemorrhagic effusion'],'Slide 18.'),
  T('f7','Effusion bilirubin 3× blood; green-black material in macrophages.','Bile peritonitis',['Bile peritonitis','Uroabdomen','Chylous effusion','FIP'],'Slide 15.'),
  T('f8','Milky white pleural fluid in a cat with right-sided heart failure.','Chylous effusion',['Chylous effusion','Bile peritonitis','Uroabdomen','Transudate'],'Slide 17.'),
  T('f9','CSF with obvious cellularity and inflammation.','Abnormal — CSF should be nearly acellular',['Abnormal — CSF should be nearly acellular','Normal — CSF is always cellular','Normal if from a large dog','Artifact'],'~5 cells/µL normal.'),
  T('f10','Long spirals of deeply staining mucus in a BAL.','Curschmann spirals (chronic inflammation/obstruction)',['Curschmann spirals (chronic inflammation/obstruction)','Fungal hyphae','Cotton fibers','Nuclear streaming'],'Slide 13.')]};
 const art={title:'Artifact or real?',icon:'🧩',items:[
  T('a1','Purple debris in clumps, extracellular only, no inflammation, slightly out of focus.','Stain precipitate',ART,'Not bacteria.',[],KEY(44,22),'Lecture 44'),
  T('a2','Granular purple material everywhere on an ultrasound-guided liver aspirate.','Ultrasound gel',ART,'Clean the skin first.',[],KEY(44,21),'Lecture 44'),
  T('a3','Long purple strands of nuclear material ("comet tails").','Nuclear streaming',ART,'Nucleus streams, not cytoplasm.',[],KEY(44,24),'Lecture 44'),
  T('a4','Hazy cells, no visible nucleus or granules, slide was mailed with a biopsy jar.','Formalin fumes',ART,'Non-diagnostic.',[],KEY(44,26),'Lecture 44'),
  T('a5','Deeply stained rolled flakes after someone pressed the slide with a bare finger.','Keratin clefts',ART,'Fingerprint keratin.',[],KEY(44,27),'Lecture 44'),
  T('a6','Organized granules with a cross pattern near a few RBCs.','Starch',ART,'Glove powder.',[],KEY(44,27),'Lecture 44'),
  T('a7','Lots of ruptured cells and free nuclei from a lymph node aspirate.','Broken cells / naked nuclei',ART,'Bad aspirate technique — don\'t count them as large lymphocytes.',[],KEY(44,23),'Lecture 44'),
  T('a8','Horse tracheal wash: long thin refractile structures, no inflammation.','Fibers',ART,'Case 21.',[QI(45,57)],KEY(45,58),'Lecture 45 case 21'),
  T('a9','Granules both inside and outside the cells of a leg mass. Stain precipitate?','No — real granules (mast cell tumor)',['No — real granules (mast cell tumor)','Yes — always precipitate','Yes — gel','Yes — pollen'],'Precipitate is only extracellular.',[QI(45,9)],KEY(45,10),'Lecture 45 case 2'),
  T('a10','Yeast-like bodies with deep contours and no inflammation.','Pollen',ART,'Can look fungal.',[],KEY(44,27),'Lecture 44')]};
 const tech={title:'Technique & submission',icon:'💉',items:[
  T('t1','Best collection method for an ulcerated, exudative skin lesion?','Impression smear (consider biopsy underneath)',['Impression smear (consider biopsy underneath)','Starfish prep','CSF tap','Rivalta test'],'L41 slide 12.'),
  T('t2','Ear canal sample — how do you put the swab on the slide?','Roll it',['Roll it','Wipe it','Press hard','Dab'],'L41 slide 14.'),
  T('t3','Patient platelets 15,000/µL with a splenic mass. FNA?','Not recommended — bleeding risk',['Not recommended — bleeding risk','Yes, with a larger needle','Yes, heat fix after','Only with aspiration technique'],'L41 slide 7.'),
  T('t4','How do you send slides to the lab?','Rigid holder, pencil labels, some unstained, away from formalin',['Rigid holder, pencil labels, some unstained, away from formalin','Cardboard with formalin jar','Marker labels, all stained','Heat fixed in a bag'],'L41 slide 22.'),
  T('t5','Lipoma slide in clinic — how do you stain it?','Drop of methylene blue + coverslip, no fixative',['Drop of methylene blue + coverslip, no fixative','Full Diff-Quik with fixative','Heat fix then Gram stain','Formalin then stain'],'Case 8.'),
  T('t6','Mast cell tumor FNA — what do many clinicians give first?','An antihistamine',['An antihistamine','A NSAID','Heparin','Nothing ever'],'Case 2.'),
  T('t7','Which needle technique gives fewer RBCs for a vascular organ?','Non-aspiration (woodpecker)',['Non-aspiration (woodpecker)','Strong prolonged aspiration','Starfish','Scrape'],'L41 slide 10.'),
  T('t8','Fluid for cytology and culture goes in…','EDTA (cytology) + red top (micro)',['EDTA (cytology) + red top (micro)','Heparin only','Formalin','Citrate only'],'L44 slide 4.'),
  T('t9','Where is the diagnostic region of a blood smear?','The monolayer near the feathered edge',['The monolayer near the feathered edge','The thick body','The label end','Anywhere'],'L41 slide 23.'),
  T('t10','Why examine ALL slides?','Organisms and tumor cells can be on only one slide',['Organisms and tumor cells can be on only one slide','The first slide is always non-diagnostic','To use up stain','Labs require it'],'Your Blastomyces example.')]};
 return {cell,infl,cat,bugs,fluid,art,tech};
}

/* ================================================================== cases */
const S=(q,a,o,ex,img)=>({q,a,o:o||[],ex,img});
const RC='Round cell tumors',MS='Mesenchymal & melanocytic',EP='Epithelial & location',IN='Inflammation',FA='Fluids & look-alikes';
const CASES=[
 {g:RC,id:'cy1',title:'Case 1 · 8-year-old Bernese, splenic nodules',species:'Canine',
  history:'8-year-old male Bernese Mountain Dog presented for poor-doing and lethargy. Ultrasound: splenomegaly and multiple splenic nodules. Aspirates and a biopsy were taken from the splenic masses.',
  keys:[[45,5],[45,7],[45,8]],
  steps:[S('Signalment first. Which differential comes up because of the breed and age?','Histiocytic sarcoma',['Histiocytic sarcoma','Histiocytoma','Lipoma','Transmissible venereal tumor'],'Said in lecture: older Bernese → histiocytic sarcoma; lymphoma ("for basically anything" that enlarges an organ) and hemangiosarcoma also go on the list. Owners want at least three.'),
   S('Aspirate: her first question — how cellular is it?','Hypercellular',['Hypercellular','Acellular','Hypocellular','Only blood'],'Lots of cells that shouldn\'t be in a spleen, and they don\'t look like lymphocytes.',QI(45,4)),
   S('How are the cells arranged?','Individualized, side by side, not tightly adhered',['Individualized, side by side, not tightly adhered','Tight epithelial clusters','Streams of spindle cells','Rosettes around vessels']," Her slide: individualized and side by side in a mildly hemorrhagic background."),
   S('Which set of malignant features is present?','Pleomorphism, anisocytosis/anisokaryosis, multinucleation and a mitotic figure',['Pleomorphism, anisocytosis/anisokaryosis, multinucleation and a mitotic figure','None — uniform bland cells','Only nuclear molding','Only keratin'],'Four "tick marks" → neoplastic and probably malignant.'),
   S('Abundant, frequently vacuolated cytoplasm points to which cell origin?','Histiocytic (round cell category)',['Histiocytic (round cell category)','Epithelial','Neuroendocrine','Lymphocyte'],'Vacuolated cytoplasm = histiocytic.'),
   S('Biopsy: what extra feature led to the name "hemophagocytic" histiocytic sarcoma?','Neoplastic cells phagocytizing erythrocytes',['Neoplastic cells phagocytizing erythrocytes','Keratin pearls','Osteoid','Cilia'],'Histology showed multinucleated cells containing RBCs → a more aggressive behavior and worse prognosis.',QI(45,6))],
  findings:'Hypercellular aspirate of individualized, pleomorphic, vacuolated round cells with multinucleation and a mitotic figure; biopsy: sheets of pleomorphic cells, some phagocytizing RBCs.',
  interp:'Hemophagocytic histiocytic sarcoma. This is the cytology–histology overlap: cytology gets you to "malignant histiocytic"; histology adds hemophagocytosis and prognosis.',
  desc:{model:'Cells are individualized and side by side in a mildly hemorrhagic background. Increased pleomorphism (increased anisocytosis and anisokaryosis). Cells are medium to large with abundant, frequently vacuolated cytoplasm. Nuclei round to ovoid with coarse chromatin and indistinct nucleoli. Some cells are binucleated to multinucleated. A mitotic figure is present.',
   kw:[['individualized / side by side',/individual|side by side|discrete/i],['pleomorphism',/pleomorph/i],['anisocytosis / anisokaryosis',/aniso/i],['vacuolated cytoplasm',/vacuol/i],['multinucleation',/multi.?nucle|binucle/i],['mitotic figure',/mitotic|mitosis/i],['hemorrhagic background',/hemorrhag|blood/i]]}},
 {g:RC,id:'cy2',title:'Case 2 · 6-year-old Lab mix, rear-leg mass',species:'Canine',
  history:'6-year-old Labrador mix. Fine-needle aspirate of a mass on the rear leg.',keys:[[45,10],[45,11]],
  steps:[S('Granules are inside AND outside the cells. Could this just be stain precipitate?','No — precipitate is only extracellular; these cells make a mass',['No — precipitate is only extracellular; these cells make a mass','Yes — always precipitate','Yes — ultrasound gel','Yes — formalin'],'Said in lecture: if it were precipitate it would only be extracellular.',QI(45,9)),
   S('Arrangement and borders?','Individualized with distinct borders → round cell',['Individualized with distinct borders → round cell','Tight clusters → epithelial','Spindle streams → mesenchymal','Naked nuclei → neuroendocrine'],'Increased pleomorphism too.'),
   S('Diagnosis?','Mast cell tumor',['Mast cell tumor','Melanoma','Plasma cell tumor','Histiocytoma'],'Deeply basophilic granules that hide nucleolar features.'),
   S('What does the owner need for grade and behavior?','Excision + histopathology (grade, margins, invasion)',['Excision + histopathology (grade, margins, invasion)','Nothing — cytology gives the grade','A Rivalta test','A repeat FNA only'],'Cytology cannot tell grade or invasion. (Added source: the Camus cytologic grade can give an early guide.)'),
   S('Why do clinicians often give an antihistamine before aspirating an MCT?','Granules contain histamine — avoid a severe release/anaphylaxis',['Granules contain histamine — avoid a severe release/anaphylaxis','To stain the granules','To shrink the mass permanently','To stop bleeding from low platelets'],'Her answer slide.')],
  findings:'Individualized pleomorphic round cells with abundant deeply basophilic granules obscuring nuclear detail.',interp:'Mast cell tumor; grade needs histology.',
  desc:{model:'Cells are individualized and exhibit increased pleomorphism (increased anisocytosis and anisokaryosis). Cells are small to large with abundant cytoplasm that contains abundant deeply basophilic granules that obscure nucleolar features.',
   kw:[['individualized',/individual|discrete/i],['pleomorphism',/pleomorph|aniso/i],['abundant cytoplasm',/abundant|moderate/i],['granules',/granul/i],['basophilic / purple',/basophil|purple/i],['obscure nuclei',/obscur|hide|hard to see/i]]}},
 {g:RC,id:'cy3',title:'Case 3 · 8-year-old Lab, lymphadenomegaly',species:'Canine',
  history:'8-year-old Labrador with an enlarged lymph node, aspirated.',keys:[[45,13],[45,15]],
  steps:[S('Differentials for lymphadenomegaly alone?','Neoplasia/cyst/hematoma, inflammatory mass (granuloma, abscess), or a reactive node draining inflammation',['Neoplasia/cyst/hematoma, inflammatory mass (granuloma, abscess), or a reactive node draining inflammation','Only lymphoma','Only infection','Normal — nodes are always palpable'],'Her slide 13.',QI(45,12)),
   S('Overall cell type?','Round cells in a sheet',['Round cells in a sheet','Epithelial clusters','Spindle cells','Neuroendocrine rosettes'],'Side by side, not adhered; borders fade but nuclei are easy to outline.',QI(45,14)),
   S('What cells do you see?','Medium and large lymphocytes with abnormal mitotic figures, few other inflammatory cells',['Medium and large lymphocytes with abnormal mitotic figures, few other inflammatory cells','Mostly small lymphocytes with plasma cells and neutrophils','Mast cells and eosinophils','Macrophages with yeast'],'No nice mixed population of plasma cells or neutrophils.'),
   S('Probable diagnosis, and how would you talk to the owner?','Lymphoma — but say reactive node is possible and wait for the report',['Lymphoma — but say reactive node is possible and wait for the report','Definitely reactive — no follow-up','Mast cell tumor metastasis','Normal node'],'Said in lecture: size variation makes this hard; be honest, give both differentials. Added source: large cells >50% supports lymphoma.')],
  findings:'Sheet of medium and large lymphocytes, abnormal mitoses, little else.',interp:'Probable lymphoma (reactive hyperplasia still on the list).'},
 {g:RC,id:'cy4',title:'Case 4 · 2-year-old Boxer, pinna mass',species:'Canine',
  history:'2-year-old Boxer with a small mass on the pinna. Aspirated.',keys:[[45,18]],
  steps:[S('Tumor cell type?','Round cell',['Round cell','Epithelial','Mesenchymal','Neuroendocrine'],'Individualized, distinct borders, round (some reniform) nuclei.',QI(45,17)),
   S('One cell\'s nucleus is protruding out of its cytoplasm. What is it?','Artifact (nuclear streaming) — look away from it',['Artifact (nuclear streaming) — look away from it','A mitotic figure','A signet ring','Mott cell'],'Said in lecture.'),
   S('Moderate–abundant cytoplasm and no perinuclear clear zone point to which mononuclear cell?','Histiocyte',['Histiocyte','Lymphocyte','Plasma cell','Neutrophil'],'Lymphocytes have scant cytoplasm; plasma cells have a clear zone.'),
   S('Diagnosis?','Histiocytoma',['Histiocytoma','Histiocytic sarcoma','Lymphoma','Mast cell tumor'],'Bland cells + young dog + pinna. Usually regresses in ~3 months.',QI(45,16))],
  findings:'Bland individualized round cells, moderate cytoplasm, few malignant features.',interp:'Histiocytoma (supported by signalment and location).'},
 {g:MS,id:'cy5',title:'Case 5 · Spindle cells with pigment',species:'Unknown',history:'Aspirate from a mass (no signalment given).',keys:[[45,20]],
  steps:[S('Cell type?','Mesenchymal',['Mesenchymal','Epithelial','Round cell','Neuroendocrine'],'Streaming cytoplasm, elongated–ovoid nuclei, individualized.',QI(45,19)),
   S('This was a fibrosarcoma. The granules in the central cell are…','Hemosiderin',['Hemosiderin','Melanin','Mast cell granules','Stain precipitate'],'Colour + area of hemorrhage. Said in lecture: guessing a spindle-cell melanoma because of the pigment is fair.')],
  findings:'Individualized spindle cells; one cell with hemosiderin.',interp:'Mesenchymal tumor — fibrosarcoma.'},
 {g:IN,id:'cy6',title:'Case 6 · 4-year-old DSH, nodular skin wound',species:'Feline',history:'4-year-old domestic shorthair cat. FNA of a nodular skin wound.',keys:[[45,22]],
  steps:[S('Inflammation or neoplasia?','Inflammation',['Inflammation','Neoplasia','Artifact only','Normal skin'],'Inflammatory cells, not weird mass-forming cells.',QI(45,21)),
   S('Segmented nuclei with neutral cytoplasm and swollen pale nuclei =','Degenerate neutrophils',['Degenerate neutrophils','Eosinophils','Basophils','Lymphocytes'],'Granulocyte → cytoplasm neutral.'),
   S('The small filamentous rods, some inside cells, are…','Bacteria',['Bacteria','Stain precipitate','Fibers','Keratin'],'Not artifact; surrounded by inflammation.'),
   S('Best diagnosis?','Pyogranulomatous inflammation (Actinomyces)',['Pyogranulomatous inflammation (Actinomyces)','Eosinophilic inflammation','Lymphoma','Squamous cell carcinoma'],'Neutrophilic alone is acceptable; the squished cells are likely macrophages.')],
  findings:'Degenerate neutrophils, a few macrophages, filamentous rods (some intracellular).',interp:'Septic pyogranulomatous inflammation — Actinomyces.'},
 {g:MS,id:'cy7',title:'Case 7 · 7-year-old Bulldog, oral mass',species:'Canine',history:'7-year-old Bulldog with a smooth, rounded, pigmented oral mass.',keys:[[45,25]],
  steps:[S('Why did she move squamous cell carcinoma lower on the list?','Smooth, non-ulcerated mass; oral SCC is more common in cats',['Smooth, non-ulcerated mass; oral SCC is more common in cats','SCC never occurs in dogs','SCC is always pigmented','Bulldogs can\'t get SCC'],'Other differentials: melanoma, fibrosarcoma, gingival hyperplasia (normal pigment).',QI(45,23)),
   S('Black pigment inside and outside cells — what does it point to?','Melanocytic neoplasm',['Melanocytic neoplasm','Stain precipitate','Hemosiderin from bleeding','Mast cell granules'],'Precipitate is extracellular and purple, not black.',QI(45,24)),
   S('What do you tell the owner about behavior?','Probably malignant because of the oral location; histopathology needed',['Probably malignant because of the oral location; histopathology needed','Definitely benign','Cytology proves malignancy','It will regress'],'Skin melanocytic tumors are often benign; oral ones behave malignant. Added source: heavily pigmented tumors tend to be benign; poorly pigmented ones show more malignant criteria.')],
  findings:'Groups of cells heavily laden with black pigment, nuclear detail obscured.',interp:'Melanocytic neoplasm, likely malignant (oral).'},
 {g:MS,id:'cy8',title:'Case 8 · Soap-bubble cells',species:'Unknown',history:'Aspirate from a soft subcutaneous mass.',keys:[[45,27]],
  steps:[S('Cell type?','Mesenchymal',['Mesenchymal','Epithelial','Round cell','Neuroendocrine'],'Looks epithelial at first, but fat is mesenchymal.',QI(45,26)),
   S('Diagnosis?','Lipoma',['Lipoma','Liposarcoma (definitive)','Mast cell tumor','Seroma'],'Liposarcomas exist, so they can be malignant.'),
   S('How do you stain it in practice?','Drop of methylene blue on the dried sample + coverslip; no fixative',['Drop of methylene blue on the dried sample + coverslip; no fixative','Full Diff-Quik with fixative','Heat fix','Formalin'],'Fixative (alcohol) dissolves the fat.')],
  findings:'Clusters of large lipid-filled adipocytes.',interp:'Lipoma.'},
 {g:RC,id:'cy9',title:'Case 9 · Round cells with vacuoles',species:'Canine',history:'Aspirate from a mass; then you see the gross lesion.',keys:[[45,29],[45,31]],
  steps:[S('Cell type?','Round cell',['Round cell','Epithelial','Mesenchymal','Neuroendocrine'],'Sheets, distinct circular borders, round nuclei.',QI(45,28)),
   S('Which features shape the differential list?','Abundant vacuolated cytoplasm, no clear zone → histiocytic tumor or TVT first',['Abundant vacuolated cytoplasm, no clear zone → histiocytic tumor or TVT first','Purple granules → MCT first','Scant cytoplasm → lymphoma first','Clear zone → plasma cell tumor first'],'Full list: histiocytic, TVT, plasma cell, lymphoma, MCT.'),
   S('Gross: cauliflower masses on the muzzle, vulva, penis/prepuce. Diagnosis?','Transmissible venereal tumor (TVT)',['Transmissible venereal tumor (TVT)','Histiocytoma','Papilloma','SCC'],'TVT spreads by direct contact between dogs.',QI(45,30))],
  findings:'Bland round cells with vacuolated cytoplasm, a mitotic figure.',interp:'TVT.'},
 {g:EP,id:'cy10',title:'Case 10 · Where is this from?',species:'Unknown',history:'Unlabelled aspirate.',keys:[[45,33]],
  steps:[S('Tight groups of columnar cells with finger-like projections at the top. Location?','Respiratory tract',['Respiratory tract','Skin','Lymph node','Joint'],'The projections are cilia.',QI(45,32)),
   S('So the cell type is…','Bronchoalveolar epithelial cells',['Bronchoalveolar epithelial cells','Mesothelial cells','Urothelial cells','Hepatocytes'],'Cilia won\'t always be there — label your slides!')],
  findings:'Ciliated columnar epithelium.',interp:'Bronchoalveolar epithelium.'},
 {g:RC,id:'cy11',title:'Case 11 · Count the malignant features',species:'Unknown',history:'Aspirate of a mass.',keys:[[45,35]],
  steps:[S('Which characteristics of malignancy are present?','Too many abnormal cells, abnormal mitotic figure, multiple nuclei/nucleoli, pleomorphism',['Too many abnormal cells, abnormal mitotic figure, multiple nuclei/nucleoli, pleomorphism','None — benign','Only inflammation','Only artifact'],'The "giant neutrophil" is a multinucleated cell.',QI(45,34)),
   S('Best category?','Round cell tumor — recommend biopsy',['Round cell tumor — recommend biopsy','Epithelial','Mesenchymal','Neuroendocrine'],'Individualized, not spindled, few naked nuclei; maybe plasma cell, but biopsy for more.')],
  findings:'Pleomorphic individualized cells with an abnormal mitosis and multinucleation.',interp:'Malignant round cell tumor.'},
 {g:IN,id:'cy12',title:'Case 12 · Giant cells',species:'Unknown',history:'Aspirate.',keys:[[45,37]],
  steps:[S('Which cells are present?','Neutrophils and macrophages',['Neutrophils and macrophages','Only lymphocytes','Mast cells','Epithelial cells'],'Similar numbers.',QI(45,36)),
   S('The arrow points to…','A multinucleated giant cell',['A multinucleated giant cell','A mitotic figure','A Mott cell','A signet ring'],'Reactive macrophages can look atypical.'),
   S('Diagnosis?','Pyogranulomatous inflammation',['Pyogranulomatous inflammation','Histiocytic sarcoma','Eosinophilic inflammation','Lymphoma'],'Class split 5/5 on neoplasia — it was inflammation.')],
  findings:'Neutrophils and macrophages in equal numbers, giant cells.',interp:'Granulomatous + neutrophilic = pyogranulomatous.'},
 {g:IN,id:'cy13',title:'Case 13 · Adult cat, gastric lymph node',species:'Feline',history:'Adult cat; gastric lymph node aspirate.',keys:[[45,39]],
  steps:[S('Inflammation or neoplasia?','Inflammation',['Inflammation','Neoplasia','Artifact','Normal'],'',QI(45,38)),
   S('How do you know many cells are eosinophils?','Segmented nucleus + pink cytoplasmic granules',['Segmented nucleus + pink cytoplasmic granules','Round nucleus + clear zone','Purple granules','Cilia'],'Said in lecture.'),
   S('Diagnosis?','Eosinophilic inflammation with mild neutrophilic infiltration and intralesional bacteria',['Eosinophilic inflammation with mild neutrophilic infiltration and intralesional bacteria','Lymphoma','Septic neutrophilic only','Mast cell tumor'],'Eosinophils, degenerate neutrophils, macrophages, rods and cocci.')],
  findings:'Eosinophils dominate, with degenerate neutrophils, macrophages, rods and cocci.',interp:'Eosinophilic inflammation + mild neutrophilic + bacteria.'},
 {g:MS,id:'cy14',title:'Case 14 · 10-year-old Corgi',species:'Canine',history:'10-year-old Welsh Corgi; mass aspirate.',keys:[[45,41]],
  steps:[S('Cell type?','Mesenchymal',['Mesenchymal','Epithelial','Round cell','Neuroendocrine'],'',QI(45,40)),
   S('If associated with skeletal muscle, benign vs malignant names?','Rhabdomyoma / rhabdomyosarcoma',['Rhabdomyoma / rhabdomyosarcoma','Leiomyoma / leiomyosarcoma','Fibroma / fibrosarcoma','Lipoma / liposarcoma'],'Leio- = smooth muscle; rhabdo- = skeletal muscle.')],
  findings:'Mesenchymal cells.',interp:'Muscle origin → rhabdomyoma vs rhabdomyosarcoma.'},
 {g:FA,id:'cy15',title:'Case 15 · Canine joint fluid',species:'Canine',history:'Joint fluid from a dog.',keys:[[45,43]],
  steps:[S('Cells present?','Neutrophils, few macrophages, erythrocytes',['Neutrophils, few macrophages, erythrocytes','Only lymphocytes','Mast cells','Synoviocytes only'],'',QI(45,42)),
   S('Classify it.','Neutrophilic (suppurative) inflammation',['Neutrophilic (suppurative) inflammation','Normal','Eosinophilic','Lymphoplasmacytic'],'Normal joint fluid is ~2 cells per 40× field.'),
   S('What is unusual for a joint sample?','So many erythrocytes — think severe inflammation, trauma, or poor technique',['So many erythrocytes — think severe inflammation, trauma, or poor technique','Windrowing','Mucin','Neutrophils'],'Her answer slide.')],
  findings:'Neutrophils, few macrophages, many RBCs.',interp:'Neutrophilic inflammation; hemorrhage from trauma/technique.'},
 {g:RC,id:'cy16',title:'Case 16 · Canine splenic aspirate',species:'Canine',history:'Splenic aspirate.',keys:[[45,45]],
  steps:[S('Which cells are abnormal?','Plasma cells with multiple nuclei, anisocytosis and anisokaryosis',['Plasma cells with multiple nuclei, anisocytosis and anisokaryosis','Normal small lymphocytes','Neutrophils only','Mast cells'],'Plus mild mixed inflammation.',QI(45,44)),
   S('Classification?','Plasma cell neoplasm (histopath for definitive)',['Plasma cell neoplasm (histopath for definitive)','Reactive spleen','Lymphoma','Hemangiosarcoma'],'')],
  findings:'Atypical multinucleated plasma cells + mild mixed inflammation.',interp:'Plasma cell neoplasm.'},
 {g:MS,id:'cy17',title:'Case 17 · 10-year-old rabbit, axillary mass',species:'Rabbit',history:'10-year-old rabbit; FNA of a mass in the axilla.',keys:[[45,47]],
  steps:[S('Cells present?','Spindle cells (some with multiple nucleoli), heterophils, RBCs',['Spindle cells (some with multiple nucleoli), heterophils, RBCs','Epithelial clusters','Mast cells','Lymphocytes'],'Heterophil = rabbit neutrophil equivalent.',QI(45,46)),
   S('Classify the mass.','Mesenchymal tumor (likely soft tissue sarcoma) with minimal heterophilic inflammation',['Mesenchymal tumor (likely soft tissue sarcoma) with minimal heterophilic inflammation','Abscess','Lymphoma','Lipoma'],'')],
  findings:'Spindle cells + few heterophils.',interp:'Likely soft tissue sarcoma.'},
 {g:EP,id:'cy18',title:'Case 18 · 11-year-old Golden, nasal mass',species:'Canine',history:'11-year-old Golden Retriever with a nasal mass.',keys:[[45,49]],
  steps:[S('Cells present?','Epithelial clusters + neutrophils, few macrophages, few lymphocytes',['Epithelial clusters + neutrophils, few macrophages, few lymphocytes','Spindle cells only','Mast cells','Fungal hyphae'],'',QI(45,48)),
   S('Tumor type and what else?','Epithelial tumor with mild neutrophilic inflammation',['Epithelial tumor with mild neutrophilic inflammation','Aspergillosis','Lymphoma','Normal'],'Nasal carcinoma is a classic older-dog nasal tumor.')],
  findings:'Epithelial clusters, mild neutrophilic inflammation.',interp:'Epithelial neoplasm (carcinoma) + inflammation.'},
 {g:FA,id:'cy19',title:'Case 19 · Kitten with a distended abdomen',species:'Feline',history:'An older kitten presents with a distended abdomen. Abdominal fluid collected.',keys:[[45,52],[45,53]],
  steps:[S('Cells in the fluid?','Neutrophils and macrophages',['Neutrophils and macrophages','Lymphoblasts','Mesothelial cells only','Eosinophils'],'',QI(45,51)),
   S('Classify the fluid and the inflammation.','Pyogranulomatous inflammation; modified transudate',['Pyogranulomatous inflammation; modified transudate','Transudate, no inflammation','Septic exudate','Chylous'],''),
   S('Rivalta positive and PCR positive →','Feline infectious peritonitis',['Feline infectious peritonitis','Bile peritonitis','Lymphoma','Uroabdomen'],'Rivalta isn\'t 100% specific — PCR helps confirm.',QI(45,50))],
  findings:'Pyogranulomatous modified transudate.',interp:'FIP.'},
 {g:FA,id:'cy20',title:'Case 20 · 12-year-old DSH, peritoneal fluid',species:'Feline',history:'12-year-old domestic shorthair. Peritoneal fluid; mesenteric nodules on ultrasound.',keys:[[45,56]],
  steps:[S('Cells present?','Neutrophils, macrophages, clustered pleomorphic large cells with mitotic figures',['Neutrophils, macrophages, clustered pleomorphic large cells with mitotic figures','Only neutrophils','Only lymphocytes','Bacteria'],'',QI(45,55)),
   S('Primary process?','Carcinoma; neutrophilic inflammation is secondary',['Carcinoma; neutrophilic inflammation is secondary','Septic peritonitis','FIP','Lymphoma'],'eClinPath feline peritoneal fluid case.',QI(45,54))],
  findings:'Clusters of pleomorphic epithelial cells with mitoses + neutrophils.',interp:'Carcinomatosis with secondary inflammation.'},
 {g:FA,id:'cy21',title:'Case 21 · Horse tracheal wash',species:'Equine',history:'Tracheal wash from a horse.',keys:[[45,58]],
  steps:[S('Long, thin, refractile structures with no inflammation are…','Gauze/cloth fibers introduced after collection',['Gauze/cloth fibers introduced after collection','Aspergillus hyphae','Curschmann spirals','Dermatophilus'],'Don\'t mistake them for fungal hyphae.',QI(45,57))],
  findings:'Fibers.',interp:'Contaminant, not fungal.'}
];

/* ================================================================== rendering */
function shell(title,html){api.showModal(title,'<div style="font-size:13px;color:#354967;line-height:1.55">'+html+'</div>');try{api.body.scrollTop=0}catch(e){}}
function navBtns(extra){return '<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"><button type="button" data-vpqcy="home">← Cytology unit</button>'+(extra||'')+'</div>'}
function order(seed,arr){return arr.slice().sort((a,b)=>hash(seed+a)-hash(seed+b))}
function opts(it){if(it.o.length<=4)return order(it.id,it.o);const others=order(it.id,it.o.filter(x=>x!==it.a)).slice(0,3);return order(it.id+'x',[it.a,...others])}
const optBtn=(i,x,state,attr)=>{let st='background:#fff;border:1px solid #d8dfea;color:#344f78';if(state==='g')st='background:#e3f6e8;border:2px solid #2e9a57;color:#1d5e36';else if(state==='o')st='background:#fff0e0;border:2px solid #e07b1a;color:#8a4a0c';else if(state==='dim')st='background:#fafafa;border:1px solid #e3e6ee;color:#8a95a8';
 return '<button type="button" '+attr+'="'+i+'" aria-disabled="'+(state!=='')+'" style="display:block;width:100%;text-align:left;margin:6px 0;padding:10px 12px;border-radius:10px;font-weight:700;opacity:1;'+st+'">'+'ABCDEF'[i]+'. '+E(x)+(state==='g'?' ✓':'')+'</button>'};
const imgsHtml=list=>list.length?'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:8px;margin:8px 0">'+list.map((u,i)=>'<figure style="margin:0;background:#f3eef8;border-radius:10px;overflow:hidden"><a href="'+E(U(u))+'" target="_blank" rel="noopener"><img loading="lazy" src="'+E(U(u))+'" alt="Image '+(i+1)+'" style="display:block;width:100%;max-height:420px;object-fit:contain"></a><figcaption style="background:#eef2f8;color:#344f78;font-size:11.5px;padding:5px 8px">Tap to enlarge</figcaption></figure>').join('')+'</div>':'';

function home(){
 const st=store(),Ls=st.lessons||{},items=st.items||{},cs=st.cases||{},sk=skills();
 const rows=LESSONS.map((l,i)=>{const r=Ls[l.id];return '<button type="button" data-vpqcy="lesson-'+i+'" style="display:flex;gap:10px;align-items:center;text-align:left;width:100%;padding:9px 11px;margin:0 0 6px;background:#fff;border:1px solid '+(r?.score>=4?'#2e9a57':r?'#9fd3b5':'#d8dfea')+';border-radius:12px"><span style="font-size:20px">'+l.icon+'</span><span style="flex:1"><b style="color:#344f78">'+(i+1)+'. '+E(l.title)+'</b><small style="display:block;color:#68788a">about '+l.min+' min · quick check: 5 questions'+(r?' · <b style="color:#1d5e36">best '+r.score+'/5</b>':'')+'</small></span><span style="color:#7d6595;font-weight:800">›</span></button>'}).join('');
 const nxt=LESSONS.findIndex(l=>!(Ls[l.id]?.score>=4));
 const card=k=>{const s=sk[k],n=s.items.length,done=s.items.filter(it=>items[it.id]).length;
  return '<div style="background:#fff;border:1px solid #d8dfea;border-radius:12px;padding:9px 11px"><b style="color:#344f78">'+s.icon+' '+E(s.title)+'</b><small style="display:block;color:#68788a">'+n+' questions · '+done+' answered correctly</small><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">'+[5,0].map(c=>'<button type="button" data-vpqcy="run-'+k+'-'+c+'" style="padding:4px 9px;border-radius:8px;font-weight:800;font-size:12px">'+(c?c+' shuffled':'All '+n)+'</button>').join('')+'</div>'+
  '<details style="margin-top:6px"><summary style="cursor:pointer;font-size:12px;color:#5d6d84;font-weight:700">Pick one</summary><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">'+s.items.map((it,i)=>'<button type="button" data-vpqcy="pick-'+k+'-'+i+'" style="padding:3px 8px;border-radius:8px;font-size:12px;'+(items[it.id]?'background:#e3f6e8;border:1px solid #2e9a57':'')+'">'+(it.img.length?'Image ':'Q ')+(i+1)+(items[it.id]?' ✓':'')+'</button>').join('')+'</div></details></div>'};
 const groups=[...new Set(CASES.map(c=>c.g))];
 const caseList=groups.map(g=>'<details open style="margin:0 0 6px"><summary style="cursor:pointer;font-weight:800;color:#3b4b71">'+E(g)+'</summary><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:6px;margin:6px 0">'+CASES.map((c,i)=>[c,i]).filter(([c])=>c.g===g).map(([c,i])=>{const r=cs[c.id];return '<button type="button" data-vpqcy="case-'+i+'" style="text-align:left;padding:8px 10px;background:#fff;border:1px solid '+(r?.done?'#2e9a57':'#d8dfea')+';border-radius:10px"><b style="font-size:12.5px;color:#344f78">'+(r?.done?'⭐ ':'')+E(c.title)+'</b><small style="display:block;color:#68788a">'+E(c.species)+' · '+c.steps.length+' steps'+(c.desc?' · ✍️ write-it':'')+(r?.done?' · '+r.score+'/'+c.steps.length:'')+'</small></button>'}).join('')+'</div></details>').join('');
 shell('🔬 Cytology · Dr. Andersson (Lectures 41–45)',
  '<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"><button type="button" data-vpqcy="back">← '+E(back?.backLabel||'Clinical Pathology')+'</button>'+(window.VPQ_PARANEOPLASTIC?'<button type="button" data-vpqcy="pn">🎗️ Neoplasia corner (pathology side)</button>':'')+'</div>'+
  '<p style="margin:0 0 10px;font-size:12.5px;color:#53647c"><b>Cytology lives here in Clinical Pathology; histology lives in Pathology.</b> They overlap a lot — the cases point out where.</p>'+
  box('📖 1 · Start here — learn it','<p style="margin:0 0 8px;font-size:12.5px;color:#53647c">Suggested order — everything is open. Each lesson ends with a 5-question quick check. Lessons 1–3 = L41, 4–5 = L42, 6–9 = L43, 10–11 = L44, 12 = how she reads a case (L45).</p>'+(nxt>=0?'<button type="button" data-vpqcy="lesson-'+nxt+'" style="margin:0 0 8px;background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800">▶ '+(nxt===0&&!Object.keys(Ls).length?'Start':'Continue')+': '+E(LESSONS[nxt].title)+'</button>':'')+rows,'linear-gradient(120deg,#f4eaff,#eaf4ff)','#ddd2ee')+
  box('🎯 2 · Practice by skill','<p style="margin:0 0 8px;font-size:12.5px;color:#53647c">Practice photos are the clean images from the slides (no handwriting). After you answer, open the slide with your notes.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px">'+Object.keys(sk).map(card).join('')+
   '<div style="background:#fff;border:1px solid #d8dfea;border-radius:12px;padding:9px 11px"><b style="color:#344f78">🔀 Mixed practice</b><small style="display:block;color:#68788a">Every skill, shuffled</small><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px"><button type="button" data-vpqcy="run-mixed-10" style="padding:4px 9px;border-radius:8px;font-weight:800;font-size:12px">10 shuffled</button><button type="button" data-vpqcy="run-mixed-20" style="padding:4px 9px;border-radius:8px;font-weight:800;font-size:12px">20 shuffled</button></div></div></div>','#fff')+
  box('🩺 3 · Dr. Andersson\'s 21 cases, step by step','<p style="margin:0 0 8px;font-size:12.5px;color:#53647c">Her Lecture 45 cases in her order: describe → inflammation or neoplasia → category → diagnosis. <b>Beginner</b> = the multiple-choice steps. <b>Advanced</b> = the ✍️ box on describe-it cases: write your own description and compare it with her answer slide.</p>'+caseList,'#fff')+
  '<p style="font-size:11px;color:#6b7a90">Lectures 41–45 (Cell Basics, Inflammation, Neoplasia, Miscellaneous, Case Interpretations) — Amelia Andersson, DVM; adapted from Matthew Williams, DVM, DACVP. LMU CVM course material used with permission for non-commercial study. Added sources (paraphrased, no figures copied): Harshbarger & Meinkoth 2023; Meichner 2023; Selting; Barger (see each box). '+link('https://eclinpath.com/atlas/','eClinPath atlas')+' — Cornell University, CC BY-NC-SA. Badges: Slide · Said in lecture (recordings, L43–45) · Said in lecture · your notes (what she said, as you wrote it — the only record for L41–42) · Added source · Study aid · ⚠ Check.</p>');
}
let L={i:0,qi:-1,ans:{},ok:{}};
function lesson(i){L={i,qi:-1,ans:{},ok:{}};const l=LESSONS[i];
 shell(l.icon+' Lesson '+(i+1)+' · '+l.title,navBtns((i>0?'<button type="button" data-vpqcy="lesson-'+(i-1)+'">‹ Lesson '+i+'</button>':'')+(i<LESSONS.length-1?'<button type="button" data-vpqcy="lesson-'+(i+1)+'">Lesson '+(i+2)+' ›</button>':''))+l.body()+
  '<div style="text-align:center;margin:14px 0"><button type="button" data-vpqcy="check" style="background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800;padding:10px 16px">✅ Quick check · 5 questions</button></div>')}
function check(){const l=LESSONS[L.i],k=L.qi,it=l.check[k];
 if(k>=l.check.length){const score=Object.values(L.ok).filter(Boolean).length;save(s=>{s.lessons=s.lessons||{};const old=s.lessons[l.id]?.score||0;s.lessons[l.id]={score:Math.max(old,score)}});
  return shell('✅ Quick check · '+l.title,navBtns()+box('',(score>=4?'<b style="color:#1d5e36;font-size:16px">🎉 '+score+' / 5</b><p>Nice — you\'ve got this lesson.</p>':'<b style="color:#8a4a0c;font-size:16px">'+score+' / 5</b><p>Worth a second look before moving on.</p>')+'<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" data-vpqcy="lesson-'+L.i+'">↺ Review the lesson</button>'+(L.i<LESSONS.length-1?'<button type="button" data-vpqcy="lesson-'+(L.i+1)+'" style="background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800">Next: '+E(LESSONS[L.i+1].title)+' ›</button>':'<button type="button" data-vpqcy="run-mixed-10" style="background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800">🔀 Try mixed practice</button>')+'</div>','#fff'))}
 const o=order(l.id+k,it.o),ch=L.ans['c'+k];
 shell('✅ Quick check · '+l.title,navBtns('<button type="button" data-vpqcy="lesson-'+L.i+'">↺ Back to the lesson</button>')+'<small style="color:#5d6d84">Question '+(k+1)+' of 5</small>'+
  box('','<b style="font-size:14px">'+E(it.q)+'</b>'+o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===it.a?'g':i===ch?'o':'dim','data-vpqcy-qc')).join('')+
  (ch!==undefined?'<p style="margin:6px 0 0;font-weight:700;color:'+(o[ch]===it.a?'#1d5e36':'#8a4a0c')+'">'+(o[ch]===it.a?'✓ Correct.':'Not quite — the answer is in green.')+'</p><p style="margin:4px 0 0;font-size:12.5px">'+E(it.ex)+'</p><div style="text-align:right"><button type="button" data-vpqcy="qnext" style="font-weight:800">'+(k<4?'Next question ›':'See my score ›')+'</button></div>':''),'#f7f1fd','#dacfe8'))}
let R={list:[],at:0,chosen:{},key:false,title:'',reward:''};
function run(list,title,at=0){R={list,at,chosen:{},key:false,title,reward:''};runRender()}
function runRender(){const it=R.list[R.at],n=R.list.length,o=opts(it),ch=R.chosen[R.at];
 const nav='<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><button type="button" data-vpqcy="home">← Cytology unit</button><button type="button" data-vpqcy="rprev" '+(R.at===0?'disabled':'')+'>‹ Previous</button><button type="button" data-vpqcy="rnext" '+(R.at>=n-1?'disabled':'')+'>Next ›</button><small style="color:#5d6d84;margin-left:auto">'+(R.at+1)+' of '+n+'</small></div>';
 const done=Object.keys(R.chosen).length===n,score=R.list.filter((x,i)=>R.chosen[i]!==undefined&&opts(x)[R.chosen[i]]===x.a).length;
 shell('🎯 '+R.title,nav+imgsHtml(it.img)+box('','<b style="font-size:14px">'+E(it.q)+'</b>'+o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===it.a?'g':i===ch?'o':'dim','data-vpqcy-ans')).join('')+
  (ch!==undefined?'<p style="margin:6px 0 0;font-weight:700;color:'+(o[ch]===it.a?'#1d5e36':'#8a4a0c')+'">'+(o[ch]===it.a?'✓ Correct.':'Not quite — the answer is in green.')+(R.reward?' '+E(R.reward):'')+'</p><p style="margin:4px 0 0;font-size:12.5px">'+E(it.ex)+'</p>'+(it.src?'<p style="margin:4px 0 0;font-size:11px;color:#6b7a90">Source: '+E(it.src)+'</p>':'')+
   (it.key?'<div class="buttonrow" style="margin-top:6px"><button type="button" data-vpqcy="rkey">'+(R.key?'🙈 Hide the slide':'👉 Show the slide / your notes')+'</button></div>'+(R.key?'<a href="'+E(U(it.key))+'" target="_blank" rel="noopener"><img loading="lazy" src="'+E(U(it.key))+'" alt="Answer slide" style="display:block;width:100%;border-radius:10px;margin-top:6px"></a>':''):''):''),'#f7f1fd','#dacfe8')+
  (done?box('🏁 Round finished','<b style="font-size:15px;color:'+(score>=n*.8?'#1d5e36':'#8a4a0c')+'">'+score+' / '+n+'</b><div class="buttonrow" style="margin-top:6px"><button type="button" data-vpqcy="home">← Pick another skill</button></div>','#eefaf3','#c7e7d4'):'')+nav)}
let CS={i:0,step:0,chosen:[],key:false,desc:'',descRes:''};
function caseOpen(i){CS={i,step:0,chosen:[],key:false,desc:'',descRes:''};caseRender()}
function descBox(c){if(!c.desc)return '';
 return box('✍️ Advanced: write your own description','<p style="margin:0 0 6px;font-size:12.5px">Describe the aspirate the way Dr. Andersson does (arrangement, borders, size, cytoplasm, nuclei, features of malignancy, background). Then compare.</p><textarea id="vpqcy-desc" rows="5" style="width:100%;box-sizing:border-box;border-radius:10px;border:1px solid #cfc3e2;padding:8px;font:inherit">'+E(CS.desc)+'</textarea><div class="buttonrow" style="margin-top:6px"><button type="button" data-vpqcy="cdesc" style="font-weight:800">Compare with her answer</button></div>'+CS.descRes,'#fdfaff','#dacfe8')}
function caseRender(){const c=CASES[CS.i];
 const stepHtml=c.steps.map((s,k)=>{if(k>CS.step)return '<div style="border:1px dashed #d8dfea;border-radius:12px;padding:8px 11px;margin:0 0 8px;color:#9aa5b8"><b>Step '+(k+1)+'</b> · locked</div>';
  const o=order(c.id+k,s.o),ch=CS.chosen[k];
  return '<div '+(k===CS.chosen.length-1?'data-cy-active="1" ':'')+'style="background:'+(ch===undefined?'#f7f1fd':'#fff')+';border:'+(ch===undefined?'2px solid #3b4b71':'1px solid #dacfe8')+';border-radius:12px;padding:10px 12px;margin:0 0 8px"><b>Step '+(k+1)+' · '+E(s.q)+'</b>'+(s.img?imgsHtml([s.img]):'')+o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===s.a?'g':i===ch?'o':'dim','data-vpqcy-step')).join('')+
   (ch!==undefined?'<p style="margin:4px 0 0;font-size:12.5px"><b style="color:'+(o[ch]===s.a?'#1d5e36':'#8a4a0c')+'">'+(o[ch]===s.a?'✓ Correct.':'Not quite.')+'</b> '+E(s.ex)+'</p>':'')+'</div>'}).join('');
 const finished=CS.chosen.length===c.steps.length&&CS.chosen.every(x=>x!==undefined);
 const score=c.steps.filter((s,k)=>CS.chosen[k]!==undefined&&order(c.id+k,s.o)[CS.chosen[k]]===s.a).length;
 const keyImgs=(c.keys||[]).map(([Lx,s])=>KEY(Lx,s));
 shell('🩺 '+E(c.g),'<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><button type="button" data-vpqcy="home">← Cytology unit</button><button type="button" data-vpqcy="cprev" '+(CS.i>0?'':'disabled')+'>‹ Previous case</button><button type="button" data-vpqcy="cnext" '+(CS.i<CASES.length-1?'':'disabled')+'>Next case ›</button><small style="color:#5d6d84;margin-left:auto">Case '+(CS.i+1)+' of '+CASES.length+'</small></div>'+
  '<h2 style="font-size:16px;margin:10px 0 2px;color:#3b4b71">'+E(c.title)+'</h2><p style="margin:0 0 6px;color:#7d6595;font-size:12px">'+E(c.species)+' · '+c.steps.length+' steps</p>'+
  '<div style="border:1px solid #dbe2f0;border-radius:12px;background:#f4f8ff;padding:9px 12px;margin-bottom:8px"><b>🏥 History</b><p style="margin:4px 0 0">'+E(c.history)+'</p></div>'+stepHtml+
  (finished?'<div data-cy-finish="1"></div>'+box('🏁 '+score+' / '+c.steps.length+' steps correct','<p style="margin:0 0 4px"><b>Findings.</b> '+E(c.findings)+'</p><p style="margin:0"><b>Interpretation.</b> '+E(c.interp)+'</p>'+
   (keyImgs.length?'<div class="buttonrow" style="margin-top:8px"><button type="button" data-vpqcy="ckey">'+(CS.key?'🙈 Hide her answer slides':'👉 Show her answer slides')+'</button></div>'+(CS.key?grid(...keyImgs.map(u=>fig(u,'Lecture 45 answer slide '+u.match(/s-(\d+)/)[1]))):''):''),'#eefaf3','#c7e7d4')+descBox(c):''));
 try{const el=api.body.querySelector(CS.key||CS.descRes?'[data-cy-finish]':'[data-cy-active]');if(el)el.scrollIntoView({block:'start'})}catch(e){}}
function compareDesc(){const c=CASES[CS.i];const t=(api.body.querySelector('#vpqcy-desc')?.value||'').trim();CS.desc=t;
 const hits=c.desc.kw.map(([lab,re])=>[lab,re.test(t)]);const n=hits.filter(h=>h[1]).length;
 award(c.id+'-desc',n>=Math.ceil(c.desc.kw.length*.6));
 CS.descRes='<div style="margin-top:8px"><b>'+n+' / '+c.desc.kw.length+' key features mentioned</b>'+ul(hits.map(([lab,ok])=>(ok?'✅ ':'⬜ ')+E(lab)))+'<p style="margin:6px 0 0"><b>Her answer slide:</b> '+E(c.desc.model)+'</p></div>';caseRender()}

function open(o){back=o||back;home()}
function shuffle(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function init(ctx){api=ctx;if(!api?.body)return;
 api.body.addEventListener('click',ev=>{const b=ev.target.closest('[data-vpqcy],[data-vpqcy-qc],[data-vpqcy-ans],[data-vpqcy-step]');if(!b||!api.body.contains(b))return;
  if(b.hasAttribute('data-vpqcy-qc')){const k=L.qi;if(L.ans['c'+k]!==undefined)return;const l=LESSONS[L.i],it=l.check[k],o=order(l.id+k,it.o),i=+b.getAttribute('data-vpqcy-qc');L.ans['c'+k]=i;L.ok[k]=o[i]===it.a;award(l.id+'-q'+k,o[i]===it.a);return check()}
  if(b.hasAttribute('data-vpqcy-ans')){if(R.chosen[R.at]!==undefined)return;const it=R.list[R.at],i=+b.getAttribute('data-vpqcy-ans'),ok=opts(it)[i]===it.a;R.chosen[R.at]=i;R.key=false;R.reward=award(it.id,ok);if(ok)save(s=>{s.items=s.items||{};s.items[it.id]=1});return runRender()}
  if(b.hasAttribute('data-vpqcy-step')){const c=CASES[CS.i],k=CS.step;if(CS.chosen[k]!==undefined)return;const i=+b.getAttribute('data-vpqcy-step');CS.chosen[k]=i;const ok=order(c.id+k,c.steps[k].o)[i]===c.steps[k].a;award(c.id+'-s'+k,ok);if(k<c.steps.length-1)CS.step=k+1;else{const score=c.steps.filter((s,j)=>order(c.id+j,s.o)[CS.chosen[j]]===s.a).length;save(s=>{s.cases=s.cases||{};const old=s.cases[c.id]?.score||0;s.cases[c.id]={done:1,score:Math.max(old,score)}})}return caseRender()}
  const a=b.getAttribute('data-vpqcy');
  if(a==='home')return home();
  if(a==='back'){if(back?.onBack)return back.onBack();return home()}
  if(a==='pn')return window.VPQ_PARANEOPLASTIC?.open?.();
  if(a.startsWith('lesson-'))return lesson(+a.slice(7));
  if(a==='check'){L.qi=0;return check()}
  if(a==='qnext'){L.qi++;return check()}
  if(a.startsWith('run-')){const [,k,c]=a.split('-'),sk=skills();let list,title;
   if(k==='mixed'){list=shuffle(Object.values(sk).flatMap(s=>s.items)).slice(0,+c);title='Mixed practice'}else{list=+c?shuffle(sk[k].items).slice(0,+c):sk[k].items.slice();title=sk[k].title}
   return run(list,title)}
  if(a.startsWith('pick-')){const [,k,i]=a.split('-'),sk=skills();return run(sk[k].items.slice(),sk[k].title,+i)}
  if(a==='rprev'){R.at=Math.max(0,R.at-1);R.key=false;return runRender()}
  if(a==='rnext'){R.at=Math.min(R.list.length-1,R.at+1);R.key=false;return runRender()}
  if(a==='rkey'){R.key=!R.key;return runRender()}
  if(a.startsWith('case-'))return caseOpen(+a.slice(5));
  if(a==='cprev')return caseOpen(Math.max(0,CS.i-1));
  if(a==='cnext')return caseOpen(Math.min(CASES.length-1,CS.i+1));
  if(a==='ckey'){CS.key=!CS.key;return caseRender()}
  if(a==='cdesc')return compareDesc();
 });
}
window.VPQ_CYTOLOGY_UNIT=Object.freeze({init,open,home:open,lessons:LESSONS.length,cases:CASES.length,audit:()=>({lessons:LESSONS.map(l=>({id:l.id,title:l.title,check:l.check})),skills:skills(),cases:CASES})});
})();
