/* Clinical Pathology comprehensive final unit (CVM 733 · Lectures 46–47 · Dr. Helmer) — same layout as the Exam 5 cytology unit.
 *  1) Start here: 6 short lessons in a suggested order (all open), each with a 5-question quick check.
 *  2) Practice by skill: the existing Lectures 46–47 Master Study questions and rule cards (clinpath-master-study.js),
 *     read live from VPQ_CLINPATH_MASTER.all() so owner edits/publishing, ratings and XP stay one canonical record.
 *  3) Cases step by step: Dr. Helmer's six Lecture 47 comprehensive cases in his order
 *     (signalment/history → CBC → chemistry groups → specialized tests → next step).
 * Sources: "Guide to Chemistry Profile Interpretation" slides, "Comprehensive Case Presentations" slides (with discussion),
 *  11/18/2026 Lecture 47 recording transcript, and the student's L46 interpretation-rules study guide.
 * Badges: SLIDE (printed slide text) · SAID IN LECTURE (L47 recording) · STUDY AID (L46 rules guide / written for the game)
 *  · ADDED SOURCE · ⚠ CHECK (speech-to-text conflict or not in the lecture materials — owner should confirm).
 * Stable IDs: never rename lesson, quick-check (fin:Lx-qN) or case ids — progress and XP use them.
 * LMU CVM course material used with permission for non-commercial study. No whole lecture slides are shown.
 */
(function(){'use strict';
let api=null,back=null;
const NS='clinpath-final-unit',MNS='clinpath-master',STORE='vpq-clinpath-final-unit-v1';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function hash(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function store(){try{return JSON.parse(localStorage.getItem(STORE)||'{}')||{}}catch(e){return {}}}
function save(fn){try{const s=store();fn(s);localStorage.setItem(STORE,JSON.stringify(s))}catch(e){}}
function award(ns,id,ok){try{const r=api.awardQuestion?.(ns,id,ok);return r?.xp?'+'+r.xp+' study XP'+(r.coins?' · +'+r.coins+' coins':''):ok&&r?.reason==='already-mastered'?'Previously mastered — no duplicate XP.':''}catch(e){return ''}}
/* Shared progress with Master Study: same id, same rating store, same XP namespace. */
function shareRating(id,ok){try{window.VPQ_CLINPATH_MASTER?.markCytology?.(id,ok?'got':'redo')}catch(e){}}

const box=(t,h,bg='#fff',bd='#d6e1ef')=>'<div style="background:'+bg+';border:1px solid '+bd+';border-radius:14px;padding:11px 13px;margin:0 0 11px">'+(t?'<b style="display:block;margin-bottom:4px;color:#2f4a6e">'+t+'</b>':'')+h+'</div>';
const tag=(t,bg,fg)=>'<span style="font-size:10px;font-weight:800;background:'+bg+';color:'+fg+';border-radius:5px;padding:1px 5px;margin-left:4px;white-space:nowrap">'+t+'</span>';
const SL=tag('SLIDE','#e8f4ff','#2f5f9a'),SAID=tag('SAID IN LECTURE','#e9f7ff','#1d6a8a'),AID=tag('STUDY AID','#f4ecff','#7d4fb0'),
 SRC=tag('ADDED SOURCE','#fff1dc','#9a5a12'),CAU=tag('⚠ CHECK','#ffe9e6','#a33a2a');
const ul=a=>'<ul style="margin:4px 0;padding-left:18px">'+a.map(x=>'<li style="margin:3px 0">'+x+'</li>').join('')+'</ul>';
const table=(head,rows)=>'<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12.5px"><tr>'+head.map(h=>'<th style="text-align:left;font-size:11px;color:#56719a;padding:4px 6px">'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map((c,i)=>'<td style="border-top:1px solid #e6edf6;padding:5px 6px;vertical-align:top'+(i===0?';font-weight:700;min-width:7em':'')+'">'+c+'</td>').join('')+'</tr>').join('')+'</table></div>';
const trap=h=>box('🪤 Exam trap',h,'#fff8ef','#f1dcc0');
const check=h=>box('⚠ Check this',h,'#fff3f1','#f3c9c1');
const q=(t,a,o,ex)=>({q:t,a,o,ex});

/* ───────────── 1 · START HERE ───────────── */
const LESSONS=[
{id:'fin-L1',icon:'🧭',title:'The order Dr. Helmer uses on every case',min:6,body:()=>
 box('Same order, every case'+SL,'<p style="margin:0 0 6px">His slide template for every comprehensive case:</p>'+table(['Step','What goes in it'],[
  ['1. Signalment + history/PE','Species, age, breed, sex; what happened and what the exam found.'],
  ['2. CBC','Erythron · leukon · thrombon · microscopic (smear) findings · total protein.'],
  ['3. Chemistry','Protein profile → renal/UA → electrolytes/acid–base → glucose → liver → amylase/lipase.'],
  ['4. Additional/specialized diagnostics','Thyroid, cortisol, ionized Ca, bile acids… <b>These should confirm or deny the differentials you already built</b> from the other information.']]))+
 box('What he wants you to do'+SAID,ul([
  '"Show your work — like math class." He is not looking for one diagnosis; he wants each abnormality worked through.',
  'Build a <b>problem list</b> by system, list <b>differentials for each problem</b>, then rank them using signalment, history and the other results.',
  'The goal is <b>not</b> to find one thing that explains everything — it is to go through each problem, then see which differentials fit best.',
  'Ruling one mechanism <b>out</b> is a valid, smart answer even when you cannot pick between the last two. Sometimes you will not know — "welcome to reality."',
  'Values within the reference interval still matter: they help you read the pattern of the others.']))+
 box('Specialized tests are not shortcuts'+SAID,'<p style="margin:0">Doing a dexamethasone suppression test on every dog, or a T4 on every senior dog, without looking at the clinical signs and routine bloodwork leads to treating patients that do not have the disease. Many of these are <b>screening tests</b> — interpret them together with the physical exam and bloodwork, or you will more likely <b>overdiagnose</b>.</p>')+
 box('Always look at a smear'+SAID,'<p style="margin:0">In-house analyzer printouts are not infallible. Have someone look at a blood smear when the result is unexpected — even if it is only to look for platelet clumps. Reference labs have a technician check the smear against the printout.</p>')+
 box('One-line script for any case'+AID,'<p style="margin:0">"This is a [severity] [pattern]. The main mechanisms are [A/B/C]. Given the [signalment, history and paired findings], I rank [X] highest because [physiology]. [Y] remains possible because [missing evidence]. I would confirm or monitor with [specific test/trend]."</p>'),
 check:[
 q('Where do specialized tests (TT4, cortisol, ionized Ca, bile acids) fit in Dr. Helmer\'s case order?','Last — to confirm or deny differentials built from the other information',['Last — to confirm or deny differentials built from the other information','First — they make the diagnosis so the CBC can be skipped','Only when the CBC is normal','Instead of the chemistry panel'],'His template ends with additional/specialized diagnostics, which "should confirm or deny initial DDx from other info."'),
 q('Which is the correct order for the chemistry groups on his slides?','Proteins → renal/UA → electrolytes/acid–base → glucose → liver → amylase/lipase',['Proteins → renal/UA → electrolytes/acid–base → glucose → liver → amylase/lipase','Liver → glucose → proteins → renal → electrolytes','Electrolytes → liver → renal → proteins','Amylase/lipase → liver → renal → proteins'],'Every case slide lists the chemistry groups in this order.'),
 q('Why does Dr. Helmer warn against running a T4 on every senior dog without looking at clinical signs?','Screening tests read without context lead to overdiagnosis and treating dogs that are not hypothyroid',['Screening tests read without context lead to overdiagnosis and treating dogs that are not hypothyroid','T4 is never useful in dogs','T4 must always be paired with a bile acids test','T4 is only valid in cats'],'He said you would treat a whole bunch of dogs for hypothyroidism that are not really hypothyroid.'),
 q('An in-house analyzer gives an unexpected platelet count. What did he say you should do?','Look at a blood smear (e.g., for platelet clumps)',['Look at a blood smear (e.g., for platelet clumps)','Trust the printout — the machine is calibrated','Run a bile acids test','Repeat the chemistry panel'],'Printouts are not perfect; smear review is how reference labs check them.'),
 q('In his cases, what is the goal when you cannot tell loss from lack of production?','Rule out what you can (e.g., lysis), keep the remaining differentials and plan how to tell them apart',['Rule out what you can (e.g., lysis), keep the remaining differentials and plan how to tell them apart','Pick the more expensive diagnosis','Pick one and stop','Ignore the anemia'],'He praised the student who ruled lysis out instead of "putting all my money in one basket."')]},

{id:'fin-L2',icon:'⚖️',title:'Reference intervals, normal values and hidden abnormalities',min:5,body:()=>
 box('A reference interval holds ~95% of healthy animals'+SAID,'<p style="margin:0 0 6px">So 5% of normal animals fall outside — 2.5% above and 2.5% below. "Normal animal, value just outside the RI" should always be on your differential list for a <b>mild, single</b> change.</p>'+ul([
  'Fits best when the value is <b>close to</b> the interval (not far outside) and <b>nothing else supports</b> a better differential.',
  'If BUN and creatinine are both a little high with a low USG, that is more likely renal disease than random variation.',
  'This is why some clinics like a patient\'s own baseline values.']))+
 box('Is it the right reference interval?'+SAID,'<p style="margin:0">With a juvenile, ask: <b>"Are these adult reference intervals?"</b> Values flagged abnormal on adult intervals may be physiology, not pathology.</p>'+table(['In young animals','Why'+SAID],[
  ['PCV lower than adults','Physiologic juvenile values'],
  ['Total protein lower — mainly <b>globulin</b>','Immune system is naive; only a few vaccines, little antibody yet'],
  ['Phosphorus (and Ca) higher, bone ALP higher','Active bone growth'],
  ['Glucose may be low','Toy-breed puppies have small reserves — short-term starvation hypoglycemia']]))+
 box('Normal does not always mean no disease',table(['Situation','What can hide'],[
  ['Dehydration'+SAID,'Hemoconcentration raises PCV, albumin and TP — it can <b>mask an anemia or hypoproteinemia</b>. After fluids, the anemia may look worse.'],
  ['Mid-RI proteins in a dehydrated patient'+SAID,'If values are mid-interval, dehydration is unlikely to be hiding a true deficit. If they are just inside the low end, it might be.'],
  ['Acute hemorrhage'+SAID,'PCV/TP can be normal right after a bleed — it has not had time to equilibrate.'],
  ['Low muscle mass'+SAID,'Creatinine is produced by muscle — a thin patient\'s creatinine can be artifactually low.'],
  ['Very recent loss'+AID,'Anemia can be pre-regenerative — reticulocytes take a few days.']]))+
 trap('A sick <b>dog</b> without a stress leukogram (lymphopenia) should make you ask why not. Cats are much less consistent.'+SAID),
 check:[
 q('About what percentage of healthy animals fall outside a reference interval?','5% (about 2.5% above and 2.5% below)',['5% (about 2.5% above and 2.5% below)','0% — every value outside the interval is disease','25%','50%'],'Reference intervals are built to contain ~95% of a healthy population.'),
 q('Which result is most likely "a normal animal just outside the RI"?','A single value slightly outside the interval with nothing else supporting a disease',['A single value slightly outside the interval with nothing else supporting a disease','BUN and creatinine both high with USG 1.012','A value three times the upper limit','Several related values all abnormal in the same direction'],'Mild, isolated, unsupported changes fit normal variation; patterned changes do not.'),
 q('In a 10-week-old puppy, which protein fraction is typically lower than in adults?','Globulin',['Globulin','Albumin','Fibrinogen only','Neither — puppy proteins are higher'],'Dr. Helmer: their immune system is naive, so globulins (antibodies) are lower.'),
 q('A 10–12% dehydrated cat has a moderate anemia. What happens when she is rehydrated?','The anemia may look worse as hemoconcentration resolves',['The anemia may look worse as hemoconcentration resolves','The PCV will rise','Nothing — PCV is unaffected by hydration','The anemia will resolve'],'He asked about Tramp: "Could it be worse than it looks?" — yes.'),
 q('Why might a very thin cat\'s creatinine look better than its kidneys really are?','Less muscle mass means less creatinine is produced',['Less muscle mass means less creatinine is produced','Thin cats concentrate urine better','Creatinine is made by the liver','Weight loss increases creatinine excretion only in cats'],'Low muscle mass lowers creatinine production.')]},

{id:'fin-L3',icon:'🩸',title:'CBC: anemia, leukogram and platelets',min:6,body:()=>
 box('Anemia: the three Ls first'+SAID,'<p style="margin:0 0 6px">"As soon as you see an anemia" think mechanism before cause: <b>Loss · Lysis · Lack of production.</b></p>'+table(['Mechanism','Clues'],[
  ['Loss','History of trauma or GI bleeding; proteins fall with the RBCs; regenerative after a few days (may be pre-regenerative early).'],
  ['Lysis','Needs supporting evidence of hemolysis — do not assign it from anemia alone.'],
  ['Lack of production','Inflammation/chronic disease, chronic kidney disease (no erythropoietin), marrow disease; juvenile physiologic values.']]))+
 box('Normocytic, normochromic, nonregenerative'+SAID,ul([
  '<b>Inflammation (anemia of chronic disease)</b> is by far the most common cause of a mild normocytic, normochromic, nonregenerative anemia.',
  'Chronic kidney disease — they run out of erythropoietin.',
  'Marrow disease.',
  'Very recent hemorrhage (pre-regenerative); juvenile values.',
  'Iron deficiency is <b>classically microcytic and hypochromic</b> — they run out of iron to make hemoglobin.',
  'Chronic loss over weeks should be regenerative by then — unless it is acute.']))+
 box('Lymphopenia'+SAID,table(['Cause','Notes'],[
  ['Cortisol (stress leukogram)','Most likely cause of mild lymphopenia in a sick animal. A <b>days-to-weeks</b> process — not something that happens the moment you grab the cat.'],
  ['Epinephrine (fear/excitement)','Minutes-to-hours, physiologic — causes <b>lymphocytosis</b> if anything, not lymphopenia.'],
  ['Acute inflammation','Possible; ranked lower if there is no neutrophilia or other support.'],
  ['Normal animal outside RI','Always on the list for a mild single change.']]))+
 box('Platelets'+SAID,'<p style="margin:0">Clumped platelets are one of the most common abnormalities on automated analyzers — especially in cats ("shocker"). Go to the feathered edge of the smear and look for clumps before calling thrombocytopenia.</p>')+
 box('Portosystemic shunt on a CBC'+SAID,'<p style="margin:0">Mild <b>microcytosis</b> is sometimes seen with portosystemic shunts — more common in dogs than cats.</p>'),
 check:[
 q('What are the three mechanisms of anemia Dr. Helmer wants named first?','Loss, lysis, lack of production',['Loss, lysis, lack of production','Iron, B12, folate','Regenerative, nonregenerative, mixed','Acute, chronic, congenital'],'"The three Ls."'),
 q('Most common cause of a mild normocytic, normochromic, nonregenerative anemia?','Inflammation / chronic disease',['Inflammation / chronic disease','Iron deficiency','Immune-mediated hemolysis','Acute hemorrhage'],'He said inflammation is by far the most common cause.'),
 q('Iron-deficiency anemia is classically…','Microcytic and hypochromic',['Microcytic and hypochromic','Macrocytic and normochromic','Normocytic and normochromic','Macrocytic and hypochromic'],'No iron → not enough hemoglobin per cell.'),
 q('A cat restrained for a blood draw a moment ago — what does an epinephrine response do to lymphocytes?','Lymphocytosis (if anything)',['Lymphocytosis (if anything)','Marked lymphopenia','No effect ever','Lymphoblasts appear'],'Lymphopenia is the cortisol (days–weeks) pattern; epinephrine causes lymphocytosis.'),
 q('Which CBC change is sometimes seen with portosystemic shunts, more often in dogs?','Mild microcytosis',['Mild microcytosis','Marked macrocytosis','Spherocytosis','Basophilia'],'Mentioned at the end of the young-cat (bile acids) case.')]},

{id:'fin-L4',icon:'🥚',title:'Protein profile: albumin vs globulin',min:5,body:()=>
 box('Split total protein into albumin and globulin'+SL,'<p style="margin:0 0 6px">His slide asks you to reason through every combination:</p>'+table(['TP','Albumin','Globulin','Think…'+AID],[
  ['↑','↑','↑','Dehydration (hemoconcentration)'],
  ['↑','↑','WRI','Dehydration'],
  ['↑','WRI','↑','Inflammation/immune stimulation, neoplasia (monoclonal gammopathy)'],
  ['↓','↓','↓','Pan-hypoproteinemia: hemorrhage, exudation/GI loss, overhydration, severe liver disease'],
  ['↓','↓','WRI','Selective albumin loss (protein-losing nephropathy), ↓ liver synthesis, negative acute-phase response, third spacing'],
  ['↓','WRI','↓','Young age, reduced immunoglobulin production, (immunodeficiency)']]))+
 box('Key facts'+SAID,ul([
  'Most common cause of <b>increased albumin</b>: <b>dehydration</b>. Albumin is not overproduced.',
  '<b>Pan-hypoproteinemia</b> differentials: decreased production (liver), <b>overhydration</b> (e.g., IV fluids under anesthesia), <b>bleeding</b>.',
  'Renal (glomerular) loss is usually <b>selective</b>: low albumin with globulins OK.',
  'Most serum calcium is bound to albumin → low albumin makes total Ca look low. Check <b>ionized calcium</b> for true hypocalcemia.']))+
 box('The "toast" question'+SL,'<p style="margin:0">His Slido question: what food on toast helps you remember the analytes that fall when hepatic functional mass is decreased? → <b>GUAC</b>: low <b>G</b>lucose, <b>U</b>rea (BUN), <b>A</b>lbumin, <b>C</b>holesterol.'+AID+'</p>'),
 check:[
 q('What is the most common cause of increased serum albumin?','Dehydration',['Dehydration','Liver overproduction','Inflammation','Glomerular disease'],'His Slido question; the answer is hemoconcentration.'),
 q('Low albumin with normal globulins most suggests…','Selective albumin loss such as protein-losing nephropathy',['Selective albumin loss such as protein-losing nephropathy','Hemorrhage','Young age','Dehydration'],'Glomerular loss is usually albumin-predominant.'),
 q('A cat recovering from general anesthesia has low albumin AND low globulin. Which differential did Dr. Helmer add from the history?','Overhydration from IV fluids',['Overhydration from IV fluids','Protein-losing nephropathy','Dehydration','Monoclonal gammopathy'],'Pan-hypoproteinemia: production (liver), overhydration, bleeding.'),
 q('GUAC stands for low…','Glucose, urea, albumin, cholesterol',['Glucose, urea, albumin, cholesterol','Globulin, urine, ALT, calcium','Glucose, USG, ALP, creatinine','Gamma-GT, urea, amylase, cholesterol'],'Analytes that fall with decreased hepatic functional mass.'),
 q('Total calcium is low but albumin is also low. Best next test?','Ionized calcium',['Ionized calcium','Repeat total calcium','PTH only','Urine calcium'],'Ionized Ca is the biologically active fraction.')]},

{id:'fin-L5',icon:'🫘',title:'Kidney, urine and electrolytes',min:7,body:()=>
 box('Azotemia: read BUN, creatinine and USG together'+SAID,table(['Finding','Interpretation'],[
  ['Azotemia + concentrated urine','Prerenal favored (kidneys can still concentrate).'],
  ['Azotemia + poorly concentrated urine (e.g., USG 1.011)','Renal. With dehydration there is <b>also a prerenal component</b> — mixed azotemia. Fluids bring BUN/creatinine down, then they <b>plateau</b>.'],
  ['Cat USG &gt; 1.035','Good concentrating ability ("we like it").'],
  ['Low creatinine','Low muscle mass; increased GFR (hyperthyroid cats); diuresis/fluids.'],
  ['Low BUN','Decreased production by the liver; diuresis/fluids.']]))+
 box('Why USG matters even without azotemia'+SAID,'<p style="margin:0">Proteinuria, bilirubinuria and hematuria are more concerning in <b>poorly concentrated</b> urine. In a dog — especially a male dog — some protein and bilirubin can be normal in very concentrated urine (e.g., 1.044).</p>')+
 box('Proteinuria: pre-renal, renal or post-renal?'+SAID,table(['Origin','Examples'],[
  ['Pre-renal','Increased circulating protein'+SL+'; hypertension'+SAID],
  ['Renal','Glomerular or tubular pathology (e.g., glomerulonephritis)'],
  ['Post-renal','Lower urinary tract infection, inflammation, neoplasia, hemorrhage — the urine had no protein when it left the kidney']]))+
 box('Hematuria and bilirubinuria'+SL,ul([
  'Hematuria: pre-renal vs renal vs post-renal; hemorrhage from <b>cystocentesis</b> (needle through a vessel) vs <b>trauma</b> to the bladder.',
  'Bilirubinuria: pre-renal vs renal.']))+
 box('Electrolytes'+SL,ul([
  '<b>Hypermagnesemia</b> in renal disease: likely decreased GFR (Mg is excreted by the kidneys).',
  '<b>Decreased HCO₃⁻ with decreased K⁺</b>: acidemia due to conservation of H⁺ with K⁺ depletion.',
  'Hyperphosphatemia in an azotemic old cat: consistent with renal disease.',
  'Hyperphosphatemia + hypercalcemia in a puppy: growth vs renal failure vs vitamin D toxicity vs hypoadrenocorticism.']))+
 trap('After trauma, ask about a <b>uroabdomen</b> (ruptured bladder → post-renal azotemia). A FAST scan looks for free fluid; a successful cystocentesis shows at least a partly intact bladder.'+SAID),
 check:[
 q('A severely dehydrated cat is azotemic with USG 1.011. Classification?','Renal azotemia with an added prerenal component',['Renal azotemia with an added prerenal component','Purely prerenal azotemia','Postrenal azotemia','No azotemia — dehydration explains it'],'Low USG despite dehydration = renal; dehydration adds prerenal.'),
 q('After fluids in that cat, what do BUN and creatinine do?','Fall somewhat, then plateau',['Fall somewhat, then plateau','Return fully to normal','Rise further','Stay exactly the same'],'Fluids fix the prerenal part; the kidneys limit how far they fall.'),
 q('A dog has 1+ protein and trace bilirubin in urine with USG 1.044. How concerned should you be?','Less concerned — small amounts can occur in very concentrated canine urine',['Less concerned — small amounts can occur in very concentrated canine urine','Very concerned — this is glomerular disease','Very concerned — this is liver failure','Repeat in a cat'],'Concentrated urine makes low-level findings less significant in dogs.'),
 q('Which is a POST-renal cause of proteinuria?','Bladder infection or bladder mass',['Bladder infection or bladder mass','Glomerulonephritis','Tubular injury','Increased circulating protein'],'Post-renal = protein added after the urine leaves the kidney.'),
 q('Hypermagnesemia in a cat with chronic kidney disease is most likely due to…','Decreased GFR',['Decreased GFR','Increased intake','Hyperthyroidism','Hemolysis'],'Mg is filtered and excreted by the kidney.')]},

{id:'fin-L6',icon:'🍳',title:'Liver, glucose and pancreas',min:7,body:()=>
 box('Liver: injury vs cholestasis vs function'+SAID,table(['Question','Markers'],[
  ['Hepatocellular injury?','ALT, AST. AST also comes from <b>muscle</b> → CK helps. Causes in trauma: direct impact, <b>hypoxia</b> (shock). Also anesthesia hypoxia, seizures, hepatic lipidosis (hepatocytes swell and burst), metastasis.'],
  ['Cholestasis / induction?','ALP (membrane-bound, <b>induced</b> enzyme), GGT, bilirubin.'],
  ['Function?','GUAC + bile acids. Less functional mass → <b>smaller</b> ALT rise, because fewer cells are left to injure.']]))+
 box('ALP isoforms in the dog'+SAID,'<p style="margin:0 0 6px">His Slido: name at least 5 isoforms and star the clinically relevant ones.</p>'+table(['Isoform','Clinically relevant?'],[
  ['⭐ Bone','Yes — active turnover (osteoclasts/osteoblasts): growing puppies, osteosarcoma, osteomyelitis, fracture healing'],
  ['⭐ Liver (hepatic)','Yes — cholestasis; <b>drug-induced</b> (anticonvulsants, especially phenobarbital)'],
  ['⭐ Steroid-induced','Yes — dogs only; endogenous (hyperadrenocorticism) or exogenous (prednisone, dexamethasone, steroid ear meds that small dogs groom off)'],
  ['Intestinal','Rarely relevant (short half-life)'],
  ['Placental','Rarely (a male puppy can\'t have it)'],
  ['Mammary','Rarely (a weaned puppy isn\'t ingesting it)']])+'<p style="margin:6px 0 0">Best way to rule out exogenous steroids or drugs: <b>the history</b> — ask the owner, check the record.</p>')+
 box('Bile acids'+SAID,'<p style="margin:0">Increased post-prandial bile acids = <b>decreased hepatic function</b> (less mass to take up and conjugate them). They do <b>not</b> tell you the cause — a shunt needs imaging to confirm and localize (intra- vs extrahepatic).</p>')+
 box('Hyperglycemia: stress or diabetes?'+SAID,table(['','Stress (catecholamine)','Diabetes mellitus'],[
  ['Magnitude','Usually mild','Usually moderate–severe'],
  ['Duration','Transient','Sustained'],
  ['Glucosuria','No','Yes, once above the renal threshold'],
  ['Fructosamine','Normal (reflects average glucose over weeks)','Increased']]))+
 box('Hypoglycemia differentials'+SL+SAID,ul([
  '<b>Artifact</b>: sample left to sit without spinning (cells keep consuming glucose — faster in ferrets). Clinical signs argue against artifact; recheck right away with a glucometer.',
  'Insulinoma (common in ferrets; tends to metastasize to the liver)',
  'Decreased hepatic functional mass (look for low BUN, cholesterol)',
  'Toxin (e.g., xylitol)',
  'Sepsis — always on the list; a normal CBC and weeks-long course make it less likely',
  'Starvation/anorexia (small animals run out quickly — like a puppy)',
  'Hypoadrenocorticism in dogs (ferret adrenal disease is sex-hormone associated, so less relevant there)']))+
 box('Amylase and lipase'+SAID,'<p style="margin:0">A mild amylase increase in an azotemic patient is likely <b>decreased renal clearance</b>, not more pancreatic production. Increased production (pancreatitis) vs decreased clearance (renal) — use other evidence.</p>'),
 check:[
 q('Which three canine ALP isoforms are clinically relevant?','Bone, liver, steroid-induced',['Bone, liver, steroid-induced','Placental, mammary, intestinal','Bone, placental, mammary','Liver, intestinal, mammary'],'He starred bone, hepatic and steroid-induced.'),
 q('What in bone makes ALP increase?','Active turnover (breakdown and new bone formation)',['Active turnover (breakdown and new bone formation)','Simply having a large skeleton','Calcium intake','Bone marrow fat'],'Growing puppies, osteosarcoma, osteomyelitis, fracture healing.'),
 q('A dog has severe loss of liver function but only a mild ALT increase. Why?','Fewer hepatocytes remain to release ALT',['Fewer hepatocytes remain to release ALT','ALT measures function directly','ALP suppresses ALT','Bile acids lower ALT'],'Injury markers and function markers answer different questions.'),
 q('A cat has mild hyperglycemia, no glucosuria and normal fructosamine. Most likely?','Transient stress hyperglycemia',['Transient stress hyperglycemia','Diabetes mellitus','Insulinoma','Liver failure'],'Fructosamine reflects glucose over weeks.'),
 q('Increased post-prandial bile acids in a young cat tell you…','Hepatic function is decreased — not the cause',['Hepatic function is decreased — not the cause','A portosystemic shunt is confirmed','Pancreatitis is present','The cat is hyperthyroid'],'He: "Does this say this cat has a shunt? No."')]}
];

/* ───────────── 3 · CASES (Lecture 47) ───────────── */
const s=(t,a,o,ex)=>({q:t,a,o,ex});
const CASES=[
{id:'fin-case-spunky',panels:[{"name": "CBC", "rows": [["WBC", "10.8 ×10³/µL", "4.9–16.8", ""], ["Segmented neutrophils", "6.2 ×10³/µL", "2.8–11.5", ""], ["Band neutrophils", "0 ×10³/µL", "0–0.3", ""], ["Lymphocytes", "3.8 ×10³/µL", "1.0–4.8", ""], ["Monocytes", "0.5 ×10³/µL", "0.1–1.5", ""], ["Eosinophils", "0.3 ×10³/µL", "0–1.4", ""], ["Hematocrit", "28 %", "39–55", "↓"], ["RBC", "4.14 ×10⁶/µL", "5.8–8.5", "↓"], ["Hemoglobin", "9.2 g/dL", "14.0–19.1", "↓"], ["MCV", "67.0 fL", "60.0–75.0", ""], ["MCHC", "33.0 g/dL", "33.0–36.0", ""]], "notes": ["WBC and RBC morphology: within normal limits", "Platelets: clumped, but appear adequate in number"]}, {"name": "Chemistry", "rows": [["Glucose", "111 mg/dL", "67–135", ""], ["BUN", "23 mg/dL", "8–29", ""], ["Creatinine", "0.6 mg/dL", "0.6–2.0", ""], ["Phosphorus", "9.3 mg/dL", "2.6–7.2", "↑"], ["Calcium", "12.6 mg/dL", "9.4–11.6", "↑"], ["Magnesium", "2.0 mEq/L", "1.7–2.5", ""], ["Total protein", "5.5 g/dL", "5.5–7.8", ""], ["Albumin", "3.2 g/dL", "2.8–4.0", ""], ["Globulin", "2.3 g/dL", "2.3–4.2", ""], ["A/G ratio", "1.5", "0.7–2.1", ""], ["Sodium", "147 mEq/L", "142–163", ""], ["Chloride", "108 mEq/L", "106–126", ""], ["Potassium", "5.4 mEq/L", "3.8–5.4", ""], ["HCO₃", "26 mEq/L", "15–28", ""], ["Anion gap", "18.4 mEq/L", "15–25", ""], ["Total bilirubin", "<0.10 mg/dL", "0.10–0.30", ""], ["ALP", "560 IU/L", "20–320", "↑"], ["GGT", "4 IU/L", "2–10", ""], ["ALT", "20 IU/L", "18–86", ""], ["AST", "39 IU/L", "16–54", ""], ["Cholesterol", "279 mg/dL", "82–355", ""], ["Triglycerides", "158 mg/dL", "30–321", ""], ["Amylase", "541 IU/L", "409–1203", ""]]}],title:'Spunky · retching after eating glass',species:'Dog · 10-week-old male Rottweiler',
 history:'Unproductive retching, then coughed up a small piece of glass. No diarrhea; appropriately vaccinated. Bright and responsive, good body condition, no abnormalities on physical exam.',
 steps:[
 s('Before reading the bloodwork, what is the first question to ask about the reference intervals?','Are these adult intervals? Juvenile values may differ',['Are these adult intervals? Juvenile values may differ','Were they run on a cat analyzer?','Are they in SI units?','No question — intervals are universal'],'With a juvenile, some "abnormal" values may be physiology.'),
 s('CBC: mild normocytic, normochromic anemia without evidence of regeneration. Which mechanism can you rule out?','Lysis',['Lysis','Loss','Lack of production','None of them'],'Nothing supports hemolysis. Loss (pre-regenerative GI bleed from glass) and lack of production (juvenile) both remain — "I don\'t think you can tell between those two."'),
 s('Why can loss still be on the list without reticulocytes?','A bleed in the last day or two can be pre-regenerative',['A bleed in the last day or two can be pre-regenerative','Hemorrhage never causes regeneration','Puppies cannot make reticulocytes','Glass causes hemolysis'],'Regeneration takes a couple of days.'),
 s('Protein profile: low-normal total protein and globulin. Best differentials?','Age (low globulin) vs loss (hemorrhage vs other)',['Age (low globulin) vs loss (hemorrhage vs other)','Dehydration','Monoclonal gammopathy','Liver failure is confirmed'],'Slide: "Age vs Loss." With loss you would expect albumin to fall too. Congenital immunodeficiency was also mentioned.'),
 s('Hyperphosphatemia and hypercalcemia. Which differential ranks highest in this puppy?','Growth',['Growth','Renal failure','Vitamin D toxicity','Hypoadrenocorticism'],'Slide DDx: growth vs renal failure vs vitamin D toxicity vs hypoadrenocorticism — the others lack support (no azotemia, no history, he isn\'t sick enough).'),
 s('ALP is 1.5× the reference interval. Most likely isoform?','Bone (active growth)',['Bone (active growth)','Steroid-induced','Placental','Hepatic from cholestasis'],'No drugs, no cholestasis evidence, male weaned puppy → bone turnover from growth.'),
 s('The owner wants to spend as little as possible. What reasonable plan did the class discuss?','Empirical treatment (e.g., sucralfate) and recheck the CBC in 3–4 days',['Empirical treatment (e.g., sucralfate) and recheck the CBC in 3–4 days','Euthanasia','Bone marrow aspirate today','No follow-up at all'],'If reticulocytes appear with a falling PCV and albumin → active hemorrhage. If unchanged and the puppy is playing → likely age-related. Endoscopy or radiographs + ultrasound are options that cost more.')],
 findings:'Mild normocytic, normochromic nonregenerative anemia; low-normal TP and globulin; hyperphosphatemia and hypercalcemia; ALP 1.5× RI; electrolytes, glucose, amylase/lipase WRI.',
 interp:'No single answer. Anemia: loss (pre-regenerative, GI injury from glass) vs lack of production (juvenile); lysis ruled out. Proteins: age vs loss. Ca/P and ALP: growth (bone). Monitor the PCV and albumin trend for signs of GI blood loss.',
 notes:[['SAID','Rottweilers (black-and-tan breeds) are prone to parvo; young animals: GI parasites, congenital disease, eating odd things, vitamin K antagonist ingestion; toy-breed puppies prone to hypoglycemia.'],
  ['CHECK','The recording says "hypocalcemia" for Spunky, but the slide says HyperPhos and <b>HyperCa</b>. This unit follows the slide.']]},
{id:'fin-case-bandit',panels:[{"name": "CBC", "rows": [["WBC", "8.1 ×10³/µL", "4.9–16.9", ""], ["Segmented neutrophils", "6.8 ×10³/µL", "2.8–11.5", ""], ["Band neutrophils", "0 ×10³/µL", "0–0.3", ""], ["Lymphocytes", "0.5 ×10³/µL", "1.0–4.8", "↓"], ["Monocytes", "0.6 ×10³/µL", "0.1–1.3", ""], ["Eosinophils", "0.2 ×10³/µL", "0–1.3", ""], ["Hematocrit", "45 %", "37–55", ""], ["RBC", "6.59 ×10⁶/µL", "5.5–8.5", ""], ["Hemoglobin", "15.9 g/dL", "12.0–18.0", ""], ["MCV", "68.1 fL", "60.0–77.0", ""], ["MCHC", "34.0 g/dL", "31.0–34.0", ""], ["Platelets", "227 ×10³/µL", "181–525", ""]], "notes": ["WBC and RBC morphology: within normal limits", "Plasma clear and colorless"]}, {"name": "Chemistry", "rows": [["Glucose", "88 mg/dL", "67–135", ""], ["BUN", "18 mg/dL", "8–29", ""], ["Creatinine", "1.1 mg/dL", "0.6–2.0", ""], ["Phosphorus", "3.1 mg/dL", "2.6–7.2", ""], ["Calcium", "10.9 mg/dL", "9.4–11.6", ""], ["Magnesium", "1.9 mEq/L", "1.7–2.5", ""], ["Total protein", "5.9 g/dL", "5.5–7.8", ""], ["Albumin", "3.7 g/dL", "2.8–4.0", ""], ["Globulin", "2.3 g/dL", "2.3–4.2", ""], ["A/G ratio", "1.6", "0.7–1.6", ""], ["Sodium", "148 mEq/L", "142–163", ""], ["Chloride", "112 mEq/L", "111–129", ""], ["Potassium", "4.1 mEq/L", "3.8–5.4", ""], ["HCO₃", "24 mEq/L", "15–28", ""], ["Anion gap", "16.1 mEq/L", "15–25", ""], ["Total bilirubin", "0.03 mg/dL", "0.10–0.30", ""], ["ALP", "79 IU/L", "12–121", ""], ["GGT", "6 IU/L", "2–10", ""], ["ALT", "1505 IU/L", "18–86", "↑"], ["AST", "1411 IU/L", "16–54", "↑"], ["Cholesterol", "39 mg/dL", "30–321", ""], ["Triglycerides", "178 mg/dL", "30–321", ""], ["Amylase", "578 IU/L", "409–1203", ""]]}, {"name": "Urinalysis (cystocentesis)", "rows": [["Appearance", "Dark yellow, hazy", "", ""], ["Specific gravity", "1.044", "", ""], ["pH", "9.0", "", ""], ["Protein", "30 mg/dL", "", "↑"], ["Glucose / ketones", "Negative", "", ""], ["Bilirubin", "1+", "", ""], ["Heme", "3+", "", "↑"]], "notes": ["Sediment: RBC 5–10/hpf, occasional WBC, occasional epithelial cells, no bacteria, 1+ fat droplets and debris"]}],title:'Bandit · hit by a truck',species:'Dog · 1.5-year-old spayed female Labrador',
 history:'Struck on the left thorax by a truck, thrown, lay still, then walked and collapsed in front. Treated for dermatitis in the past; no current medications. Bruising in the left axilla, abrasion over the left radius/ulna, painful swelling of the thoracic wall. Bright and alert. Radiographs: mild pneumothorax only.',
 steps:[
 s('Besides pneumothorax, what other trauma concern did he want checked (e.g., with a FAST scan)?','Free abdominal fluid — hemorrhage or urine (ruptured bladder)',['Free abdominal fluid — hemorrhage or urine (ruptured bladder)','Hypothyroidism','Pancreatitis','Hepatic lipidosis'],'A uroabdomen would be a set-up for post-renal azotemia.'),
 s('What in the bloodwork tells you the bladder is at least partly intact?','Urine was obtained by cystocentesis',['Urine was obtained by cystocentesis','Normal amylase','Mild lymphopenia','Normal PCV'],'There was urine in the bladder to collect.'),
 s('PCV and total protein are normal. Does that rule out internal hemorrhage?','No — acute whole-blood loss has not equilibrated yet',['No — acute whole-blood loss has not equilibrated yet','Yes — PCV would drop immediately','Yes — TP never changes with bleeding','Only if the dog is a cat'],'Recheck PCV/TP (e.g., tomorrow) and/or FAST.'),
 s('Mild lymphopenia — most likely cause in this patient?','Endogenous corticosteroids (stress/cortisol)',['Endogenous corticosteroids (stress/cortisol)','Lymphoma','Epinephrine','Bone marrow failure'],'Slide: "endogenous corticosteroids vs other." Acute inflammation is possible but lower (no neutrophilia).'),
 s('USG 1.044 with mild proteinuria, bilirubinuria, heme and hematuria. Two likely reasons for the hematuria?','Cystocentesis (iatrogenic) or bladder trauma from the truck',['Cystocentesis (iatrogenic) or bladder trauma from the truck','Glomerulonephritis or PLN','Hemolysis or liver failure','Diabetes or insulinoma'],'Low-grade changes in concentrated urine; recheck a urine sample later.'),
 s('ALT and AST are increased with normal ALP and bilirubin. Pattern?','Hepatocellular injury without cholestasis',['Hepatocellular injury without cholestasis','Cholestasis','Decreased hepatic function','Steroid induction'],'Causes: direct trauma, hypoxia (shock), and AST from damaged muscle.'),
 s('Which test, not reported here, would show how much AST came from muscle?','CK (creatine kinase)',['CK (creatine kinase)','Bile acids','Fructosamine','Ionized calcium'],'"It would have been nice if we had a CK."')],
 findings:'Mild lymphopenia; PCV/TP WRI; protein profile WRI (monitor); BUN/creatinine/Ca/P WRI; USG 1.044 with proteinuria, bilirubinuria, heme/hematuria; electrolytes and glucose WRI; ↑ ALT and AST; amylase/lipase WRI.',
 interp:'Stress lymphopenia; internal hemorrhage not excluded — monitor PCV/TP. Urine changes are low-grade in concentrated urine (cystocentesis vs trauma). Hepatocellular injury from trauma/hypoxia, with AST likely partly from muscle.',
 notes:[['SAID','No current medications matters: nothing in the history should be altering ALP or other values.']]},
{id:'fin-case-rover',panels:[{"name": "CBC", "rows": [["WBC", "7.5 ×10³/µL", "4.5–15.7", ""], ["Segmented neutrophils", "5.8 ×10³/µL", "2.1–10.1", ""], ["Lymphocytes", "1.3 ×10³/µL", "1.5–7.0", "↓"], ["Monocytes", "0.2 ×10³/µL", "0–0.9", ""], ["Eosinophils", "0.2 ×10³/µL", "0.0–1.9", ""], ["Hematocrit", "32 %", "28–45", ""], ["RBC", "7.44 ×10⁶/µL", "5.0–10.0", ""], ["Hemoglobin", "10.5 g/dL", "8.0–15.0", ""], ["MCV", "40.6 fL", "39.0–55.0", ""], ["MCHC", "32.8 g/dL", "31.0–35.0", ""]], "notes": ["WBC and RBC morphology: within normal limits", "Platelets: clumped, but appear adequate"]}, {"name": "Chemistry", "rows": [["Glucose", "200 mg/dL", "70–120", "↑"], ["BUN", "25 mg/dL", "15–32", ""], ["Creatinine", "1.9 mg/dL", "0.9–2.1", ""], ["Phosphorus", "4.7 mg/dL", "3.0–6.0", ""], ["Calcium", "10.0 mg/dL", "8.9–11.6", ""], ["Total protein", "7.8 g/dL", "6.0–8.4", ""], ["Albumin", "3.5 g/dL", "2.4–4.0", ""], ["Globulin", "4.3 g/dL", "2.5–5.8", ""], ["A/G ratio", "0.8", "0.7–1.6", ""], ["Sodium", "155 mEq/L", "149–163", ""], ["Chloride", "122 mEq/L", "119–134", ""], ["Potassium", "4.2 mEq/L", "3.6–5.4", ""], ["HCO₃", "22 mEq/L", "13–22", ""], ["Total bilirubin", "0.2 mg/dL", "0.10–0.30", ""], ["ALP", "312 IU/L", "10–72", "↑"], ["ALT", "250 IU/L", "29–145", "↑"], ["AST", "159 IU/L", "12–42", "↑"], ["Cholesterol", "203 mg/dL", "77–258", ""], ["Triglycerides", "25 mg/dL", "25–191", ""], ["Amylase", "791 IU/L", "496–1874", ""]]}, {"name": "Urinalysis", "rows": [["Appearance", "Amber, opaque", "", ""], ["Specific gravity", "1.045", "", ""], ["pH", "7.0", "", ""], ["Protein", "Negative", "", ""], ["Glucose / ketones", "Negative", "", ""], ["Bilirubin", "Negative", "", ""], ["Heme", "Negative", "", ""]], "notes": ["Sediment: 0–5 RBC/hpf, no WBC, casts, epithelial cells or bacteria; trace fat droplets and debris"]}, {"name": "Specialized test", "rows": [["Total T4", "9 µg/dL", "<2.5 (grey zone 2.5–4.5)", "↑"]]}],title:'Rover · old cat losing weight',species:'Cat · 13-year-old neutered male Siamese cross',
 history:'Weight loss with vomiting and diarrhea. Tachycardic with a gallop rhythm, thin, unkempt coat; abdominal palpation unremarkable.',
 steps:[
 s('In a senior cat, which disease categories move up your list?','Neoplastic, degenerative and metabolic',['Neoplastic, degenerative and metabolic','Congenital and parasitic','Infectious only','Toxic only'],'Common differentials: hyperthyroidism, renal failure, diabetes, cardiomyopathy, IBD, lymphoma.'),
 s('Mild lymphopenia and clumped platelets. Most likely explanation for the lymphopenia?','Cortisol response from ongoing disease',['Cortisol response from ongoing disease','Epinephrine from the blood draw','Lymphoma','Artifact from clumping'],'Clumped platelets "not particularly shocking" in a cat — check the smear.'),
 s('BUN and creatinine are high-normal; USG 1.045. Two reasons creatinine could be artifactually low?','Low muscle mass and increased GFR from hyperthyroidism',['Low muscle mass and increased GFR from hyperthyroidism','Dehydration and hemolysis','High protein diet and fasting','Lipemia and icterus'],'Both make the kidneys look better than they are.'),
 s('Mild hyperglycemia. How would you tell stress from diabetes?','Check for glucosuria and measure fructosamine',['Check for glucosuria and measure fructosamine','Run a bile acids test','Measure ionized calcium','Repeat in one hour only'],'Stress: mild, transient, no glucosuria, normal fructosamine.'),
 s('ALT/AST mildly increased and ALP increased. What did the slide list for the ALP?','Hepatic (cholestasis) vs non-hepatic (bone) vs other — GGT not supplied, T bili not increased',['Hepatic (cholestasis) vs non-hepatic (bone) vs other — GGT not supplied, T bili not increased','Steroid-induced ALP (cats have it too)','Placental ALP','Definitely primary liver disease'],'He noted that hyperthyroidism can raise these values.'),
 s('Total T4 is above the reference interval and above the grey zone. Do you need a free T4?','No — free T4 helps when total T4 is in the grey zone',['No — free T4 helps when total T4 is in the grey zone','Yes — always','Yes — total T4 cannot diagnose anything','Only if the cat is a dog'],'Grey zone on the slide: 2.5–4.5 µg/dL. A clearly high total T4 with matching signs supports hyperthyroidism and ties the case together.')],
 findings:'Mild lymphopenia; clumped platelets; proteins mid-RI; BUN and creatinine high-normal; USG 1.045; electrolytes WRI; mild hyperglycemia; mild ↑ ALT/AST; ↑ ALP; amylase/lipase WRI; total T4 above RI and grey zone.',
 interp:'Hyperthyroidism, with stress lymphopenia and likely stress hyperglycemia. Creatinine may be masking reduced renal function (low muscle mass + increased GFR) — recheck renal values after treatment.',
 notes:[['CHECK','The recording\'s speech-to-text says "hypothyroidism" and "hypoglycemia" for Rover; the slides and context mean <b>hyper</b>thyroidism and mild <b>hyper</b>glycemia. This unit follows the slides.']]},
{id:'fin-case-binder',panels:[{"name": "CBC", "rows": [["WBC", "8.8 ×10³/µL", "4.5–15.7", ""], ["Segmented neutrophils", "6.8 ×10³/µL", "2.1–10.1", ""], ["Lymphocytes", "1.7 ×10³/µL", "1.5–7.0", ""], ["Monocytes", "0.2 ×10³/µL", "0–0.9", ""], ["Eosinophils", "0.1 ×10³/µL", "0.0–1.9", ""], ["Hematocrit", "32 %", "28–45", ""], ["RBC", "7.44 ×10⁶/µL", "5.0–10.0", ""], ["Hemoglobin", "10.5 g/dL", "8.0–15.0", ""], ["MCV", "40.6 fL", "39.0–55.0", ""], ["MCHC", "32.8 g/dL", "31.0–35.0", ""]], "notes": ["WBC and RBC morphology: no significant abnormalities", "Platelets: clumped, cannot estimate"]}, {"name": "Chemistry", "rows": [["Glucose", "112 mg/dL", "70–120", ""], ["BUN", "9 mg/dL", "15–32", "↓"], ["Creatinine", "0.7 mg/dL", "0.9–2.1", "↓"], ["Phosphorus", "4.5 mg/dL", "3.0–6.3", ""], ["Calcium", "8.7 mg/dL", "8.9–11.5", "↓"], ["Magnesium", "2.1 mEq/L", "1.9–2.6", ""], ["Total protein", "4.7 g/dL", "6.0–8.4", "↓"], ["Albumin", "2.3 g/dL", "2.4–3.9", "↓"], ["Globulin", "2.4 g/dL", "2.5–5.8", "↓"], ["A/G ratio", "0.9", "0.7–1.6", ""], ["Sodium", "150 mEq/L", "149–164", ""], ["Chloride", "120 mEq/L", "119–134", ""], ["Potassium", "3.6 mEq/L", "3.6–5.4", ""], ["HCO₃", "20 mEq/L", "13–22", ""], ["Anion gap", "14 mEq/L", "9–21", ""], ["Total bilirubin", "0.2 mg/dL", "0.10–0.30", ""], ["ALP", "15 IU/L", "10–72", ""], ["ALT", "150 IU/L", "29–145", "↑"], ["AST", "45 IU/L", "12–42", "↑"], ["Cholesterol", "211 mg/dL", "77–258", ""], ["Triglycerides", "47 mg/dL", "25–191", ""], ["Amylase", "593 IU/L", "496–1874", ""]], "notes": ["Urine was not available on this patient"]}, {"name": "Bile acids", "rows": [["Fasting", "5.0 µmol/L", "<6.0", ""], ["Post-prandial", "54.9 µmol/L", "<10.0", "↑"]]}],title:'"Binder" · young cat with seizures',species:'Cat · 1.5-year-old castrated male tabby with copper eyes',
 history:'Indoor, vaccinated, no other pets. Seizures not controlled with IV diazepam; placed under general anesthesia after blood was collected. On recovery: mental dullness, head pressing, stumbling. No known toxin access.',
 steps:[
 s('CBC is WRI with clumped platelets. If this were a sick DOG with no stress leukogram, what should you ask?','Why is there no lymphopenia? Sick dogs usually show one',['Why is there no lymphopenia? Sick dogs usually show one','Nothing — normal is normal','Whether the dog is hyperthyroid','Whether the platelets are real'],'Cats are much less consistent; in dogs, a missing stress leukogram is worth noticing.'),
 s('Mild ↓ TP with low albumin AND globulin. Which differentials fit?','Loss (hemorrhage/exudate), overhydration (anesthesia fluids), decreased hepatic production',['Loss (hemorrhage/exudate), overhydration (anesthesia fluids), decreased hepatic production','Dehydration','Protein-losing nephropathy only','Monoclonal gammopathy'],'Pan-hypoproteinemia; PLN would usually spare globulins.'),
 s('Low BUN and creatinine (no UA). Differentials?','Diuresis from fluid therapy vs decreased BUN production by the liver',['Diuresis from fluid therapy vs decreased BUN production by the liver','Prerenal azotemia','Renal failure','High-protein diet'],'Both fit the protein findings too.'),
 s('Low calcium with phosphorus WRI. How do you check whether it is true hypocalcemia?','Measure ionized calcium',['Measure ionized calcium','Measure PTH first','Give calcium and see','Check amylase'],'Low albumin lowers total Ca; if ionized Ca is normal, it is from the hypoalbuminemia.'),
 s('ALT and AST are only mildly increased. Why might they be small even with significant liver disease?','Decreased hepatic functional mass — fewer cells to injure',['Decreased hepatic functional mass — fewer cells to injure','The liver is perfectly healthy','ALP is suppressing them','Cats do not have ALT'],'Hypoxia under anesthesia could also cause mild increases.'),
 s('Post-prandial bile acids 54.9 µmol/L (RI &lt;10); fasting 5.0 (RI &lt;6). Interpretation?','Decreased hepatic function — shunt vs other; needs imaging',['Decreased hepatic function — shunt vs other; needs imaging','A shunt is confirmed','Normal — fasting is normal','Pancreatitis'],'"Does this say this cat has a shunt? No." Seizures could be hepatic encephalopathy — or something else.')],
 findings:'CBC WRI (clumped platelets); mild ↓ TP with ↓ albumin and ↓ globulin; ↓ BUN and creatinine; ↓ total Ca, P WRI; electrolytes and glucose WRI; mild ↑ ALT/AST; amylase/lipase WRI; post-prandial bile acids markedly ↑.',
 interp:'Many findings consistent with decreased hepatic functional mass (low albumin, low BUN, ↑ bile acids). Cause not localized — imaging to look for a shunt and whether it is intra- or extrahepatic. Total Ca likely low from hypoalbuminemia (confirm with ionized Ca).',
 notes:[['SAID','The case comes from a textbook, so he couldn\'t rename it ("sitting on a binder"). He mentioned the copper eyes are a trait linked to certain diseases.'],
  ['CHECK','Copper-coloured irises in non-pedigree cats are commonly linked with congenital portosystemic shunts in veterinary references. This was not spelled out in the lecture — confirm before relying on it.']]},
{id:'fin-case-tramp',panels:[{"name": "CBC", "rows": [["WBC", "10.3 ×10³/µL", "4.5–15.7", ""], ["Segmented neutrophils", "9.3 ×10³/µL", "2.1–13.1", ""], ["Lymphocytes", "0.5 ×10³/µL", "1.5–7.0", "↓"], ["Monocytes", "0.5 ×10³/µL", "0–0.9", ""], ["Eosinophils", "0.0 ×10³/µL", "0.0–1.9", ""], ["Hematocrit", "21.6 %", "28–45", "↓"], ["RBC", "4.65 ×10⁶/µL", "5.0–10.0", "↓"], ["Hemoglobin", "7.0 g/dL", "8.0–15.0", "↓"], ["MCV", "42.9 fL", "39.0–55.0", ""], ["MCHC", "35.0 g/dL", "31.0–35.0", ""]], "notes": ["WBC morphology: no significant abnormalities", "Platelets: clumped, but appear adequate"]}, {"name": "Chemistry", "rows": [["Glucose", "200 mg/dL", "70–120", "↑"], ["BUN", "240 mg/dL", "15–32", "↑"], ["Creatinine", "13.1 mg/dL", "0.9–2.1", "↑"], ["Phosphorus", "10.3 mg/dL", "3.0–6.0", "↑"], ["Calcium", "10.0 mg/dL", "8.9–11.6", ""], ["Magnesium", "3.6 mEq/L", "1.9–2.6", "↑"], ["Total protein", "8.2 g/dL", "5.5–7.6", "↑"], ["Albumin", "3.9 g/dL", "2.2–3.4", "↑"], ["Globulin", "4.3 g/dL", "2.5–5.8", ""], ["Sodium", "153 mEq/L", "149–164", ""], ["Chloride", "126 mEq/L", "119–134", ""], ["Potassium", "2.9 mEq/L", "3.9–6.3", "↓"], ["HCO₃", "9.1 mEq/L", "13–22", "↓"], ["Anion gap", "20.8 mEq/L", "13–27", ""], ["Cholesterol", "300 mg/dL", "77–258", "↑"], ["Amylase", "1872 IU/L", "362–1410", "↑"]]}, {"name": "Urinalysis", "rows": [["Appearance", "Yellow, clear", "", ""], ["Specific gravity", "1.011", "", ""], ["pH", "6.5", "", ""], ["Protein", "1+", "", "↑"], ["Glucose", "Negative", "", ""], ["Ketones", "Negative", "", ""], ["Bilirubin", "Negative", "", ""], ["Heme", "Trace", "", ""]], "notes": ["Sediment: 0 RBC/hpf, 0 WBC/hpf, no casts, epithelial cells, bacteria or crystals; trace fat droplets and debris"]}],title:'Tramp · old, dehydrated, pale cat',species:'Cat · 14-year-old spayed female Siamese',
 history:'Declining appetite and lethargy over 3 weeks. Quiet, alert, responsive; 10–12% dehydrated; poor body condition with no palpable fat; very pale mucous membranes; tachycardic.',
 steps:[
 s('Moderate normocytic, normochromic anemia without regeneration in a 10–12% dehydrated cat. Is it worse than it looks?','Yes — rehydration will unmask a lower PCV',['Yes — rehydration will unmask a lower PCV','No — dehydration lowers PCV','No — hydration has no effect','Only if she is male'],'Hemoconcentration hides the true severity.'),
 s('Which differentials remain for this anemia?','Renal (EPO), chronic disease/inflammation, marrow disease',['Renal (EPO), chronic disease/inflammation, marrow disease','Acute hemorrhage','Immune-mediated hemolysis','Iron deficiency'],'No evidence of lysis; loss over 3 weeks should be regenerative by now.'),
 s('↑ TP with ↑ albumin and mid-range globulin. Cause?','Dehydration',['Dehydration','Liver overproduction','Inflammation','Multiple myeloma'],'More evidence of dehydration.'),
 s('Severe azotemia, hyperphosphatemia, normal Ca, USG 1.011. Classification?','Renal azotemia plus a prerenal component',['Renal azotemia plus a prerenal component','Purely prerenal','Postrenal obstruction','Normal for a senior cat'],'Fits the nonregenerative anemia (no EPO), weight loss and inappetence.'),
 s('Hypermagnesemia — likely reason?','Decreased GFR',['Decreased GFR','Magnesium supplements','Hemolysis','Diabetes'],'Mg is excreted by the kidneys.'),
 s('Decreased HCO₃⁻ with decreased K⁺. Slide explanation?','Acidemia from conserving H⁺ with K⁺ depletion',['Acidemia from conserving H⁺ with K⁺ depletion','Alkalosis from vomiting','Artifact from EDTA','Hyperaldosteronism is confirmed'],'Acid–base swap as potassium runs out.'),
 s('Mild amylase increase (lipase not given). Most likely?','Decreased renal clearance',['Decreased renal clearance','Pancreatitis is confirmed','Pancreatic carcinoma','Hyperthyroidism'],'Slide DDx: increased production (pancreatitis) vs decreased clearance (renal) — renal fits this cat.')],
 findings:'Lymphopenia; moderate normocytic, normochromic nonregenerative anemia; ↑ TP with ↑ albumin; severe azotemia, hyperphosphatemia, normocalcemia, USG 1.011; proteinuria/hematuria; hypermagnesemia; ↓ HCO₃⁻ with ↓ K⁺; hyperglycemia; hypercholesterolemia; mild ↑ amylase.',
 interp:'Chronic renal disease with an added prerenal component from dehydration; anemia of renal disease (and possibly chronic disease) that is worse than it looks. Proteinuria/hematuria: cystocentesis vs renal loss. Hypercholesterolemia: nephrotic syndrome vs hemoconcentration vs hepatic synthesis. Hyperglycemia: transient vs sustained.',
 notes:[['SAID','Lymphopenia here is most likely cortisol-related.']]},
{id:'fin-case-ferret',panels:[{"name": "CBC", "rows": [], "notes": ["Complete blood count at the referring veterinarian: within reference intervals"]}, {"name": "Chemistry", "rows": [["Glucose", "30 mg/dL", "95–205", "↓"], ["BUN", "27 mg/dL", "7–40", ""], ["Creatinine", "0.4 mg/dL", "0.3–0.8", ""], ["Phosphorus", "6.1 mg/dL", "4.8–8.7", ""], ["Calcium", "9.6 mg/dL", "8.4–10.7", ""], ["Total protein", "7.3 g/dL", "5.2–7.3", ""], ["Albumin", "3.5 g/dL", "2.8–4.0", ""], ["Globulin", "3.8 g/dL", "2.3–3.8", ""], ["Sodium", "154 mEq/L", "128–159", ""], ["Chloride", "109 mEq/L", "105–120", ""], ["Potassium", "5.1 mEq/L", "4.3–6.0", ""], ["HCO₃", "27 mEq/L", "16–28", ""], ["Total bilirubin", "0.2 mg/dL", "0–0.7", ""], ["ALP", "115 IU/L", "30–120", ""], ["ALT", "554 IU/L", "82–289", "↑"], ["AST", "170 IU/L", "35–150", "↑"], ["Cholesterol", "149 mg/dL", "85–204", ""], ["Triglycerides", "25 mg/dL", "10–32", ""]]}],title:'Ferret · collapse and seizures',species:'Ferret · 4-year-old castrated male',
 history:'Weak and quiet for several weeks; collapsed and had a seizure over the weekend; presented to emergency after another collapse. Face smeared with saliva; recumbent and minimally responsive.',
 steps:[
 s('CBC is WRI. What should you still ask about hydration?','Could dehydration be masking something?',['Could dehydration be masking something?','Nothing — a normal CBC rules out disease','Whether the ferret is anemic from EDTA','Whether platelets clumped'],'Slide question for every case.'),
 s('Hypoglycemia. First split?','Artifact vs real',['Artifact vs real','Type 1 vs type 2 diabetes','Hepatic vs renal','Acute vs chronic'],'Slide: "Artefact vs real" — then sample handling vs toxin vs insulinoma vs hepatic vs sepsis vs other.'),
 s('What makes artifact less likely here?','He has clinical signs that hypoglycemia explains (collapse, seizures)',['He has clinical signs that hypoglycemia explains (collapse, seizures)','Ferret glucose never drops in tubes','The CBC is normal','The ALT is high'],'To check: recheck a fresh sample right away on a glucometer.'),
 s('What makes sepsis less likely?','A normal CBC and a course lasting weeks',['A normal CBC and a course lasting weeks','Normal proteins','Mild ALT increase','His age'],'Sepsis should always be on the list for hypoglycemia, then ranked.'),
 s('Mild ↑ AST/ALT with ALP and bilirubin WRI. Which causes were discussed?','Hypoxia from seizures, insulinoma metastasis to the liver, hepatic lipidosis',['Hypoxia from seizures, insulinoma metastasis to the liver, hepatic lipidosis','Cholestasis','Steroid induction','Bone growth'],'Slide: hepatocellular injury (lipidosis vs metastatic disease vs other).'),
 s('Which specialized test is on his slide?','Glucose:insulin ratio',['Glucose:insulin ratio','ACTH stimulation','Bile acids','Free T4'],'Supports insulinoma when insulin is inappropriately high for the low glucose.')],
 findings:'CBC WRI; proteins WRI (mid-range albumin, high-normal globulin); BUN/creatinine/P/Ca WRI; no UA; electrolytes WRI; hypoglycemia; mild ↑ AST/ALT; ALP/T bili WRI; amylase/lipase not reported.',
 interp:'True hypoglycemia most likely, with insulinoma ranked highly in a ferret. Hepatocellular injury from seizure hypoxia, insulinoma metastasis or hepatic lipidosis. Next: glucose:insulin ratio.',
 notes:[['SAID','Other hypoglycemia differentials raised: xylitol toxicity, anorexia/starvation, decreased hepatic function (but BUN and cholesterol are not low), hypoadrenocorticism (in dogs).']]}
];

/* ───────────── 2 · PRACTICE (canonical Master Study records) ───────────── */
const SKILL_META={'CBC':'🩸','Anemia':'🩸','Proteins':'🥚','Renal':'🫘','Urinalysis':'🧪','Electrolytes':'⚡','Liver':'🍳','Endocrine':'🧬','Pancreas':'🔬','Artifacts':'🧫','Young patient':'🐶'};
function skills(){
 let all=[];try{all=window.VPQ_CLINPATH_MASTER?.all?.()||[]}catch(e){}
 const mine=all.filter(x=>/^(l46-|rule\d)/.test(String(x.id)));
 const groups={};
 for(const x of mine){const t=x.topic||'General';(groups[t]=groups[t]||{title:t,icon:SKILL_META[t]||'🎯',items:[]}).items.push({id:x.id,q:x.q,o:x.options||[],a:(x.options||[])[x.correct??0]??x.back,ex:x.why||x.back||'',src:x.source||''})}
 const quick={title:'Lesson quick checks',icon:'✅',items:LESSONS.flatMap(l=>l.check.map((c,k)=>({id:'fin:'+l.id.slice(4)+'-q'+k,q:c.q,o:c.o,a:c.a,ex:c.ex,src:'Final unit · '+l.title})))};
 return {...groups,quick};
}
/* Quick-check questions are new canonical records; feed them to Master Study (Final Mastery = the "all" pool). */
function masterItems(){return LESSONS.flatMap(l=>l.check.map((c,k)=>{const o=order('fin:'+l.id+k,c.o);return {id:'fin:'+l.id.slice(4)+'-q'+k,topic:'Final · '+l.title,q:c.q,options:o,correct:o.indexOf(c.a),why:c.ex,source:'Lectures 46–47 final unit · quick check',exams:['final']}}))}

function shell(title,html){api.showModal(title,'<div style="font-size:13px;color:#354967;line-height:1.55">'+html+'</div>');try{api.body.scrollTop=0}catch(e){}}
function navBtns(extra){return '<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"><button type="button" data-vpqfin="home">← Final unit</button>'+(extra||'')+'</div>'}
function order(seed,arr){return arr.slice().sort((a,b)=>hash(seed+a)-hash(seed+b))}
function opts(it){return it.o.length?order(it.id,it.o):[]}
const optBtn=(i,x,state,attr)=>{let st='background:#fff;border:1px solid #d8dfea;color:#344f78';if(state==='g')st='background:#e3f6e8;border:2px solid #2e9a57;color:#1d5e36';else if(state==='o')st='background:#fff0e0;border:2px solid #e07b1a;color:#8a4a0c';else if(state==='dim')st='background:#fafafa;border:1px solid #e3e6ee;color:#8a95a8';
 return '<button type="button" '+attr+'="'+i+'" aria-disabled="'+(state!=='')+'" style="display:block;width:100%;text-align:left;margin:6px 0;padding:10px 12px;border-radius:10px;font-weight:700;opacity:1;'+st+'">'+'ABCDEFGH'[i]+'. '+E(x)+(state==='g'?' ✓':'')+'</button>'};
const fmt=t=>E(t).replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
const badge=k=>k==='SAID'?SAID:k==='CHECK'?CAU:k==='SLIDE'?SL:AID;

function home(){
 const st=store(),Ls=st.lessons||{},cs=st.cases||{},sk=skills(),ratings=st.attempts||{};
 const rows=LESSONS.map((l,i)=>{const r=Ls[l.id];return '<button type="button" data-vpqfin="lesson-'+i+'" style="display:flex;gap:10px;align-items:center;text-align:left;width:100%;padding:9px 11px;margin:0 0 6px;background:#fff;border:1px solid '+(r?.score>=4?'#2e9a57':r?'#9fd3b5':'#d8dfea')+';border-radius:12px"><span style="font-size:20px">'+l.icon+'</span><span style="flex:1"><b style="color:#344f78">'+(i+1)+'. '+E(l.title)+'</b><small style="display:block;color:#68788a">about '+l.min+' min · quick check: 5 questions'+(r?' · <b style="color:#1d5e36">best '+r.score+'/5</b>':'')+'</small></span></button>'}).join('');
 const nxt=LESSONS.findIndex(l=>!(Ls[l.id]?.score>=4));
 const keys=Object.keys(sk);
 const card=k=>{const g=sk[k],n=g.items.length,done=g.items.filter(it=>ratings[it.id]?.ok).length,miss=g.items.filter(it=>ratings[it.id]?.ok===false).length;
  return '<div style="background:#fff;border:1px solid #d8dfea;border-radius:12px;padding:9px 11px"><b style="color:#344f78">'+g.icon+' '+E(g.title)+'</b><small style="display:block;color:#68788a">'+n+' questions · '+done+' correct here · '+miss+' last missed</small><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">'+(n>5?'<button type="button" data-vpqfin="run|'+E(k)+'|5" style="padding:4px 9px;border-radius:8px;font-weight:800;font-size:12px">5 shuffled</button>':'')+'<button type="button" data-vpqfin="run|'+E(k)+'|0" style="padding:4px 9px;border-radius:8px;font-weight:800;font-size:12px">All '+n+'</button></div></div>'};
 const total=keys.reduce((a,k)=>a+sk[k].items.length,0);
 const caseList='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:6px;margin:6px 0">'+CASES.map((c,i)=>{const r=cs[c.id];return '<button type="button" data-vpqfin="case-'+i+'" style="text-align:left;padding:8px 10px;background:#fff;border:1px solid '+(r?.done?'#2e9a57':'#d8dfea')+';border-radius:10px"><b style="font-size:12.5px;color:#344f78">'+(r?.done?'⭐ ':'')+E(c.title)+'</b><small style="display:block;color:#68788a">'+E(c.species)+' · '+c.steps.length+' steps'+(r?.done?' · best '+r.score+'/'+c.steps.length:'')+'</small></button>'}).join('')+'</div>';
 shell('🧾 Comprehensive Final · Clinical Pathology · Dr. Helmer (Lectures 46–47)',
  '<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px"><button type="button" data-vpqfin="back">← '+E(back?.backLabel||'Clinical Pathology')+'</button>'+(window.VPQ_CLINPATH_MASTER?'<button type="button" data-vpqfin="master">🧠 Final Mastery (all of Clin Path)</button>':'')+'</div>'+
  '<p style="margin:0 0 10px;font-size:12.5px;color:#53647c"><b>The final is about putting everything together.</b> Lectures 46–47 teach one way to read any CBC + chemistry + UA. Learn the order, practice the rules, then work his six cases.</p>'+
  box('📖 1 · Start here — learn it','<p style="margin:0 0 8px;font-size:12.5px;color:#53647c">Suggested order — everything is open. Each lesson ends with a 5-question quick check (these also appear in Master Study → Final Mastery).</p>'+(nxt>=0?'<button type="button" data-vpqfin="lesson-'+nxt+'" style="margin:0 0 8px;background:#2f4a6e;color:#fff;border-color:#2f4a6e;font-weight:800">▶ '+(nxt===0&&!Object.keys(Ls).length?'Start':'Continue')+': '+E(LESSONS[nxt].title)+'</button>':'')+rows,'linear-gradient(120deg,#eaf3ff,#eefaf3)','#cfe0f2')+
  box('🎯 2 · Practice by skill','<p style="margin:0 0 8px;font-size:12.5px;color:#53647c">'+total+' questions — the Lectures 46–47 questions and rule cards from Master Study plus the lesson quick checks. Same questions, same progress and XP as Master Study: edits and publishing happen there.</p>'+(total?'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:8px">'+keys.map(card).join('')+'<div style="background:#fff;border:1px solid #d8dfea;border-radius:12px;padding:9px 11px"><b style="color:#344f78">🔀 Mixed practice</b><small style="display:block;color:#68788a">Every skill, shuffled</small><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px"><button type="button" data-vpqfin="run|mixed|10" style="padding:4px 9px;border-radius:8px;font-weight:800;font-size:12px">10 shuffled</button><button type="button" data-vpqfin="run|mixed|25" style="padding:4px 9px;border-radius:8px;font-weight:800;font-size:12px">25 shuffled</button></div></div></div><div style="margin-top:8px"><button type="button" data-vpqfin="missed">↻ Review missed</button></div>':'<p>Master Study is still loading — reopen this unit in a moment.</p>'),'#fff')+
  box('🩺 3 · Dr. Helmer\'s six cases, step by step','<p style="margin:0 0 8px;font-size:12.5px;color:#53647c">His Lecture 47 cases in his order: signalment → CBC → chemistry groups → specialized tests → what next. Each step unlocks after you answer. At the end you get the findings, his interpretation and what he said in class.</p>'+caseList,'#fff')+
  '<p style="font-size:11px;color:#6b7a90">CVM 733 Clinical Pathology, Lectures 46–47 (Guide to Chemistry Profile Interpretation; Comprehensive Case Presentations; 11/18/2026 case interpretation lecture) — Dr. Helmer. LMU CVM course material used with permission for non-commercial study. Badges: Slide · Said in lecture (recording) · Study aid · ⚠ Check (recording conflicts or material not in the lecture — please review).</p>')}

let L={i:0,qi:-1,ans:{},ok:{}};
function lesson(i){L={i,qi:-1,ans:{},ok:{}};const l=LESSONS[i];
 shell(l.icon+' Lesson '+(i+1)+' · '+l.title,navBtns((i>0?'<button type="button" data-vpqfin="lesson-'+(i-1)+'">‹ Lesson '+i+'</button>':'')+(i<LESSONS.length-1?'<button type="button" data-vpqfin="lesson-'+(i+1)+'">Lesson '+(i+2)+' ›</button>':''))+l.body()+
  '<div style="text-align:center;margin:14px 0"><button type="button" data-vpqfin="check" style="background:#2f4a6e;color:#fff;border-color:#2f4a6e;font-weight:800;padding:10px 16px">✅ Quick check · 5 questions</button></div>')}
function quick(){const l=LESSONS[L.i],k=L.qi,it=l.check[k];
 if(k>=l.check.length){const score=Object.values(L.ok).filter(Boolean).length;save(st=>{st.lessons=st.lessons||{};const old=st.lessons[l.id]?.score||0;st.lessons[l.id]={score:Math.max(old,score)}});
  return shell('✅ Quick check · '+l.title,navBtns()+box('',(score>=4?'<b style="color:#1d5e36;font-size:16px">🎉 '+score+' / 5</b><p>Nice — you\'ve got this lesson.</p>':'<b style="color:#8a4a0c;font-size:16px">'+score+' / 5</b><p>Worth a second look before moving on.</p>')+'<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" data-vpqfin="lesson-'+L.i+'">↺ Review the lesson</button>'+(L.i<LESSONS.length-1?'<button type="button" data-vpqfin="lesson-'+(L.i+1)+'" style="background:#2f4a6e;color:#fff;border-color:#2f4a6e;font-weight:800">Next: '+E(LESSONS[L.i+1].title)+' ›</button>':'<button type="button" data-vpqfin="case-0" style="background:#2f4a6e;color:#fff;border-color:#2f4a6e;font-weight:800">Try his first case ›</button>')+'</div>','#eefaf3','#c7e7d4'))}
 const o=order('fin:'+l.id+k,it.o),ch=L.ans['c'+k];
 shell('✅ Quick check · '+l.title,navBtns('<button type="button" data-vpqfin="lesson-'+L.i+'">↺ Back to the lesson</button>')+'<small style="color:#5d6d84">Question '+(k+1)+' of 5</small>'+
  box('','<b style="font-size:14px">'+E(it.q)+'</b>'+o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===it.a?'g':i===ch?'o':'dim','data-vpqfin-qc')).join('')+
  (ch!==undefined?'<p style="margin:6px 0 0;font-weight:700;color:'+(o[ch]===it.a?'#1d5e36':'#8a4a0c')+'">'+(o[ch]===it.a?'✓ Correct.':'Not quite — the answer is in green.')+(L.reward?' '+E(L.reward):'')+'</p><p style="margin:4px 0 0;font-size:12.5px">'+E(it.ex)+'</p><div style="text-align:right"><button type="button" data-vpqfin="qnext" style="font-weight:800">'+(k<4?'Next question ›':'See my score ›')+'</button></div>':''),'#f4f8fe','#d6e1ef'))}

let R={list:[],at:0,chosen:{},title:'',reward:''};
function run(list,title){if(!list.length)return shell('No questions here yet',navBtns());R={list,at:0,chosen:{},title,reward:''};runRender()}
function record(it,ok){save(st=>{st.attempts=st.attempts||{};st.attempts[it.id]={ok}});shareRating(it.id,ok);return award(MNS,it.id,ok)}
function runRender(){const it=R.list[R.at],n=R.list.length,o=opts(it),ch=R.chosen[R.at],flash=!o.length;
 const nav='<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><button type="button" data-vpqfin="home">← Final unit</button><button type="button" data-vpqfin="rprev" '+(R.at===0?'disabled':'')+'>‹ Previous</button><button type="button" data-vpqfin="rnext" '+(R.at>=n-1?'disabled':'')+'>Next ›</button><small style="color:#5d6d84;margin-left:auto">'+(R.at+1)+' of '+n+'</small></div>';
 const answered=Object.values(R.chosen).filter(v=>v!==-1).length,score=R.list.filter((x,i)=>R.chosen[i]!==undefined&&R.chosen[i]!==-1&&(x.o.length?opts(x)[R.chosen[i]]===x.a:R.chosen[i]===1)).length;
 const good=flash?ch===1:o[ch]===it.a;
 shell('🎯 '+R.title,nav+box('','<b style="font-size:16px">'+E(it.q)+'</b>'+(flash?(ch===undefined?'<div><button type="button" data-vpqfin="flash-reveal" style="margin-top:8px">Show answer</button></div>':'<p style="font-size:15px"><b>Answer:</b> '+fmt(it.a)+'</p>'):o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===it.a?'g':i===ch?'o':'dim','data-vpqfin-ans')).join(''))+
  (ch!==undefined?(flash&&ch===-1?'<p style="margin:6px 0 4px;font-weight:700">Rate your recall:</p><button type="button" data-vpqfin="flash-redo">Redo</button> <button type="button" data-vpqfin="flash-got">Got it</button>':'<p style="margin:6px 0 0;font-weight:700;color:'+(good?'#1d5e36':'#8a4a0c')+'">'+(good?'✓ Correct.':flash?'Review again.':'Not quite — the answer is in green.')+(R.reward?' '+E(R.reward):'')+'</p>'+(it.ex&&it.ex!==it.a?'<p style="margin:4px 0 0;font-size:14px">'+fmt(it.ex)+'</p>':'')+(it.src?'<p style="margin:4px 0 0;font-size:11px;color:#6b7a90">Source: '+E(it.src)+'</p>':'')):''),'#f4f8fe','#d6e1ef')+
  (answered===n?box('🏁 Round finished','<b style="font-size:15px;color:'+(score>=n*.8?'#1d5e36':'#8a4a0c')+'">'+score+' / '+n+'</b><div class="buttonrow" style="margin-top:6px"><button type="button" data-vpqfin="home">← Pick another skill</button></div>','#eefaf3','#c7e7d4'):'')+nav)}

let CS={i:0,step:0,chosen:[]};
function caseOpen(i){CS={i,step:0,chosen:[]};caseRender()}
function caseRender(){const c=CASES[CS.i];
 const stepHtml=c.steps.map((st,k)=>{if(k>CS.step)return '<div style="border:1px dashed #d8dfea;border-radius:12px;padding:8px 11px;margin:0 0 8px;color:#9aa5b8"><b>Step '+(k+1)+'</b> · locked</div>';
  const o=order(c.id+k,st.o),ch=CS.chosen[k];
  return '<div '+(k===CS.step&&ch===undefined?'data-fin-active="1" ':'')+'style="background:'+(ch===undefined?'#f4f8fe':'#fff')+';border:'+(ch===undefined?'2px solid #2f4a6e':'1px solid #d6e1ef')+';border-radius:12px;padding:10px 12px;margin:0 0 8px"><b>Step '+(k+1)+' · '+st.q+'</b>'+o.map((x,i)=>optBtn(i,x,ch===undefined?'':x===st.a?'g':i===ch?'o':'dim','data-vpqfin-step')).join('')+
   (ch!==undefined?'<p style="margin:4px 0 0;font-size:12.5px"><b style="color:'+(o[ch]===st.a?'#1d5e36':'#8a4a0c')+'">'+(o[ch]===st.a?'✓ Correct.':'Not quite.')+'</b> '+E(st.ex)+'</p>':'')+'</div>'}).join('');
 const finished=CS.chosen.length===c.steps.length&&CS.chosen.every(x=>x!==undefined);
 const score=c.steps.filter((st,k)=>CS.chosen[k]!==undefined&&order(c.id+k,st.o)[CS.chosen[k]]===st.a).length;
 shell('🩺 Lecture 47 · Comprehensive case','<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><button type="button" data-vpqfin="home">← Final unit</button><button type="button" data-vpqfin="cprev" '+(CS.i>0?'':'disabled')+'>‹ Previous case</button><button type="button" data-vpqfin="cnext" '+(CS.i<CASES.length-1?'':'disabled')+'>Next case ›</button><small style="color:#5d6d84;margin-left:auto">Case '+(CS.i+1)+' of '+CASES.length+'</small></div>'+
  '<h2 style="font-size:16px;margin:10px 0 2px;color:#2f4a6e">'+E(c.title)+'</h2><p style="margin:0 0 6px;color:#56719a;font-size:12px">'+E(c.species)+' · '+c.steps.length+' steps</p>'+
  (window.VPQ_CP_CHART?window.VPQ_CP_CHART.render(c,{species:'',src:c.src||'',extraHtml:''}):'<div style="border:1px solid #dbe2f0;border-radius:12px;background:#f4f8ff;padding:9px 12px;margin-bottom:8px"><b>🏥 History / PE</b>'+SL+'<p style="margin:4px 0 0">'+E(c.history)+'</p></div>')+stepHtml+
  (finished?'<div data-fin-finish="1"></div>'+box('🏁 '+score+' / '+c.steps.length+' steps correct','<p style="margin:0 0 4px"><b>Findings</b>'+SL+' '+E(c.findings)+'</p><p style="margin:0 0 4px"><b>Interpretation</b>'+SL+SAID+' '+E(c.interp)+'</p>'+(c.notes||[]).map(([k,t])=>'<p style="margin:4px 0 0;font-size:12.5px">'+badge(k)+' '+t+'</p>').join(''),'#eefaf3','#c7e7d4'):''));
 try{const el=api.body.querySelector(finished?'[data-fin-finish]':'[data-fin-active]');if(el&&CS.chosen.length)el.scrollIntoView({block:'start'})}catch(e){}}

function shuffle(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function open(o){back=o||back;home()}
function init(ctx){api=ctx;if(!api?.body)return;
 api.body.addEventListener('click',ev=>{const b=ev.target.closest('[data-vpqfin],[data-vpqfin-qc],[data-vpqfin-ans],[data-vpqfin-step]');if(!b||!api.body.contains(b))return;
  if(b.hasAttribute('data-vpqfin-qc')){const k=L.qi;if(L.ans['c'+k]!==undefined)return;const l=LESSONS[L.i],it=l.check[k],o=order('fin:'+l.id+k,it.o),i=+b.getAttribute('data-vpqfin-qc'),ok=o[i]===it.a,id='fin:'+l.id.slice(4)+'-q'+k;L.ans['c'+k]=i;L.ok[k]=ok;save(st=>{st.attempts=st.attempts||{};st.attempts[id]={ok}});shareRating(id,ok);L.reward=award(MNS,id,ok);return quick()}
  if(b.hasAttribute('data-vpqfin-ans')){if(R.chosen[R.at]!==undefined)return;const it=R.list[R.at],i=+b.getAttribute('data-vpqfin-ans');R.chosen[R.at]=i;R.reward=record(it,opts(it)[i]===it.a);return runRender()}
  if(b.hasAttribute('data-vpqfin-step')){const c=CASES[CS.i],k=CS.step;if(CS.chosen[k]!==undefined)return;const i=+b.getAttribute('data-vpqfin-step');CS.chosen[k]=i;const ok=order(c.id+k,c.steps[k].o)[i]===c.steps[k].a;award(NS,c.id+'-s'+k,ok);if(k<c.steps.length-1)CS.step=k+1;else{const score=c.steps.filter((st,j)=>order(c.id+j,st.o)[CS.chosen[j]]===st.a).length;save(st=>{st.cases=st.cases||{};const old=st.cases[c.id]?.score||0;st.cases[c.id]={done:1,score:Math.max(old,score)}})}return caseRender()}
  const a=b.getAttribute('data-vpqfin');
  if(a==='home')return home();
  if(a==='back'){if(back?.onBack)return back.onBack();return home()}
  if(a==='master')return window.VPQ_CLINPATH_MASTER?.home?.();
  if(a.startsWith('lesson-'))return lesson(+a.slice(7));
  if(a==='check'){L.qi=0;L.reward='';return quick()}
  if(a==='qnext'){L.qi++;L.reward='';return quick()}
  if(a.startsWith('run|')){const [,k,c]=a.split('|'),sk=skills();let list,title;
   if(k==='mixed'){list=shuffle(Object.values(sk).flatMap(g=>g.items)).slice(0,+c);title='Mixed practice'}else if(sk[k]){list=+c?shuffle(sk[k].items).slice(0,+c):sk[k].items.slice();title=sk[k].title}else return home();
   return run(list,title)}
  if(a==='missed'){const st=store();return run(Object.values(skills()).flatMap(g=>g.items).filter(x=>st.attempts?.[x.id]?.ok===false),'Review missed')}
  if(a==='flash-reveal'&&!R.list[R.at]?.o.length&&R.chosen[R.at]===undefined){R.chosen[R.at]=-1;R.reward='';return runRender()}
  if((a==='flash-redo'||a==='flash-got')&&R.chosen[R.at]===-1){const ok=a==='flash-got';R.chosen[R.at]=ok?1:0;R.reward=record(R.list[R.at],ok);return runRender()}
  if(a==='rprev'){R.at=Math.max(0,R.at-1);R.reward='';return runRender()}
  if(a==='rnext'){R.at=Math.min(R.list.length-1,R.at+1);R.reward='';return runRender()}
  if(a.startsWith('case-'))return caseOpen(+a.slice(5));
  if(a==='cprev')return caseOpen(Math.max(0,CS.i-1));
  if(a==='cnext')return caseOpen(Math.min(CASES.length-1,CS.i+1));
 });
}
window.VPQ_CLINPATH_FINAL_UNIT=Object.freeze({init,open,home:open,lessons:LESSONS.length,cases:CASES.length,masterItems,audit:()=>({lessons:LESSONS.map(l=>({id:l.id,title:l.title,check:l.check})),skills:skills(),cases:CASES})});
})();
