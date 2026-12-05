/* Additive Clinical Pathology Master Study. No referral-case or XP mutations. */
window.VPQ_CLINPATH_MASTER=(function(){
'use strict';
let subject='clinpath';
const isPara=()=>subject==='parasitology';
const key=()=>isPara()?'vpq-parasitology-master-v1':'vpq-clinpath-master-v1';
const sessionKey=()=>isPara()?'vpq-parasitology-master-session-v2':'vpq-clinpath-master-session-v2';
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Owner-authored teaching text: escaped Markdown, including blank-line spacing. */
function formatStudyText(value){
 if(window.VPQ_RICH)return window.VPQ_RICH.render(value);
 let html=E(value).replace(/\r\n?/g,'\n');
 html=html.replace(/\*\*([^\n*]+)\*\*/g,'<strong>$1</strong>');
 html=html.replace(/(^|[^*])\*([^\n*]+)\*/g,'$1<em>$2</em>');
 html=html.replace(/(^|\n)[ \t]*[-•][ \t]+([^\n]+)/g,'$1• $2');
 return html.replace(/\n/g,'<br>');
}

const bank=[
['46-01','Young patient','A bright 10-week-old puppy has mildly low HCT/globulins, higher phosphorus and ALP. Best interpretation?',['Age-related values are plausible; recent hemorrhage is still possible','Congenital liver failure is certain','Renal failure and cholestasis are proven','Marrow failure is established'],0,"**Why age matters:** Puppies are still growing, so bone ALP and phosphorus can be higher than adult values. Their erythron and immunoglobulin concentrations can also differ from adults.\n\n**Clinical connection:** A young patient with possible GI injury may still have acute hemorrhage. Use age-appropriate intervals and serial PCV/TP rather than attributing every abnormality to age."],
['46-02','Anemia','A dog has mild nonregenerative anemia one day after possible GI injury. What explains absent reticulocytes?',['Renal EPO deficiency is proven','Very recent hemorrhage can be pre-regenerative','Hemolysis is confirmed','Bleeding must show immediate regeneration'],1,"**Mechanism:** Acute hemorrhage removes circulating RBCs immediately. The kidneys respond to reduced oxygen delivery with erythropoietin, but marrow production and release of reticulocytes take several days.\n\n*Clinical takeaway:* A nonregenerative appearance early after blood loss can be pre-regenerative; repeat the CBC and absolute reticulocyte count."],
['46-03','Anemia','Immediately after major trauma, PCV and total protein are normal. What follows?',['Normal values exclude significant bleeding','The bleeding is too slow to show yet','Whole-blood loss has not equilibrated yet','Hemolysis will lower PCV within hours'],2,"**Normal concentration:** PCV measures the proportion of blood volume occupied by RBCs; TP measures protein concentration. Acute hemorrhage removes RBCs and plasma together, so neither concentration necessarily falls immediately.\n\n**Later:** Interstitial fluid enters vessels or IV fluid is administered, diluting RBCs and proteins. Serial PCV/TP and assessment for internal bleeding are essential."],
['46-04','Liver','A traumatized dog has raised ALT/AST and muscle bruising. Which test helps assess muscle contribution to AST?',['Fructosamine','CK','Bile acids','USG'],1,"**Mechanism:** AST is released from damaged muscle and hepatocytes, whereas CK is primarily associated with muscle injury. Bruising or trauma can therefore increase both AST and CK.\n\n**Clinical connection:** Compare CK, ALT, history and trends; concurrent liver injury remains possible."],
['46-05','Liver','A growing young dog has isolated increased ALP. Most likely source?',['Bone-associated ALP','Obstructive biliary ALP is proven','Placental ALP','Cushing syndrome is proven'],0,"**Mechanism:** Osteoblasts express bone ALP during bone formation. A growing puppy has increased skeletal turnover, so increased ALP may reflect physiologic growth rather than biliary disease.\n\n**Clinical connection:** Interpret age, other liver analytes and signs before calling cholestasis."],
['46-06','Liver','An older dog on phenobarbital has increased ALP but minimally changed ALT and normal bilirubin. Best initial interpretation?',['Irreversible necrosis is proven','Drug-induced enzyme activity is plausible','Bone cancer is certain','All cholestasis is excluded'],1,"**Mechanism:** Phenobarbital can induce hepatic enzyme synthesis and increase ALP activity without necessarily causing major hepatocellular injury.\n\n**Clinical connection:** Normal bilirubin and minimal ALT changes support considering induction, but do not exclude hepatotoxicity or cholestasis. Follow the full chemistry pattern and clinical status."],
['46-07','Renal','A cachectic hyperthyroid cat has high-normal creatinine. What is the key limitation?',['Normal creatinine rules out renal disease','Low muscle mass and increased GFR can mask renal dysfunction','High USG guarantees healthy kidneys','Thyroid disease directly increases creatinine'],1,"**Two masking mechanisms:**\n• Muscle wasting decreases creatinine production.\n• Hyperthyroidism can increase renal blood flow and GFR, increasing creatinine clearance.\n\nBoth can lower serum creatinine despite underlying renal dysfunction. **Clinical takeaway:** Reassess renal values, USG and muscle condition after thyroid control."],
['46-08','Proteins','A dehydrated cat has HCT 26% and normal albumin. After rehydration, what may happen?',['Both must increase','HCT stays constant','HCT and albumin may decrease as hemoconcentration resolves','Albumin becomes independent of plasma volume'],2,"**Mechanism:** Dehydration reduces plasma water, concentrating RBCs and plasma proteins. Thus even a normal albumin may be inappropriately high for the patient's true protein status, and anemia may look milder.\n\nRehydration restores plasma water; measured HCT and albumin can fall without new RBC or protein loss."],
['46-09','Renal','A dehydrated azotemic cat has high phosphorus and USG 1.011. Most likely?',['Pure prerenal azotemia from dehydration','Renal azotemia, possibly plus prerenal','Postrenal azotemia from obstruction','Prerenal; dehydration diluted the urine'],1,"**Normal response:** A dehydrated cat should conserve water by producing concentrated urine. USG 1.011 is near isosthenuria, so the urine is inappropriately dilute for that situation.\n\n**Why phosphorus rises:** Reduced GFR limits renal phosphorus clearance. Renal dysfunction is likely, with additional prerenal hypoperfusion possible from dehydration. Reassess after stabilization."],
['46-10','Renal','An azotemic dog has USG 1.045 before fluids and no obstructive signs. First favored mechanism?',['Prerenal hypoperfusion with maintained concentration','Advanced concentrating failure','Bladder rupture','Urea overproduction alone'],0,"**Mechanism:** Decreased circulating volume reduces renal perfusion and GFR, causing retention of urea and creatinine. If tubular concentrating ability is intact, the kidney responds to water deficit by concentrating urine.\n\nUSG 1.045 supports a prerenal component in context. It does not absolutely exclude concurrent kidney disease."],
['46-11','Urinalysis','A traumatic cystocentesis sample shows RBCs and 1+ protein. Before diagnosing PLN?',['Run a UPC on this sample now','Check the sediment and repeat later','Diagnose PLN from the dipstick','Start an ACE inhibitor for proteinuria'],1,"**Why:** Cystocentesis can introduce blood into urine. RBC-associated proteins and plasma proteins from bleeding may contribute to measured protein; inflammation can also produce postrenal proteinuria.\n\n**Next step:** Reassess an inactive sediment sample and quantify persistent proteinuria with UPC as appropriate before diagnosing PLN."],
['46-12','Proteins','Persistent inactive-sediment proteinuria plus low albumin and high cholesterol suggests?',['Glomerular albumin loss','Exclusive globulin deficiency','Sample-related hematuria','Generalized hemorrhage alone'],0,"**Mechanism:** Glomerular injury allows albumin to leak into urine while many larger proteins remain relatively retained. Persistent urinary loss lowers serum albumin; altered lipoprotein metabolism can increase cholesterol.\n\n**Clinical connection:** Low albumin + persistent renal proteinuria + hypercholesterolemia supports glomerular disease. Edema/effusion would complete the classic nephrotic syndrome pattern."],
['46-13','Proteins','Albumin and globulins are both decreased. Which mechanism fits better than classic selective PLN?',['Glomerular albumin loss only','Generalized loss through GI tract or hemorrhage','Steroid ALP induction','Renal glucosuria'],1,"**Mechanism:** GI protein leakage and hemorrhage remove multiple plasma proteins, so both albumin and globulins can fall. Dilution can cause a similar concentration pattern.\n\n**Contrast:** Many cases of PLN preferentially lose albumin. Use UPC, urine sediment, GI history and evidence of bleeding rather than the protein pattern alone."],
['46-14','Liver','A cat has low BUN, albumin, cholesterol and increased bile acids. What is supported?',['Portal shunt is confirmed','Mild ALT excludes severe liver dysfunction','Abnormal liver function/portal handling; localization requires more tests','Pancreatitis is proven'],2,"**Normal:** Hepatocytes extract and recycle bile acids from portal blood. The liver also synthesizes albumin and urea and contributes to cholesterol metabolism.\n\n**Disease:** Reduced functional mass or portal bypass can increase circulating bile acids and reduce some functional analytes. Bile acids do not distinguish a shunt from all other hepatopathies; localization requires further testing."],
['46-15','Electrolytes','Low total calcium occurs with marked hypoalbuminemia. Most informative next measurement?',['Ionized calcium','ALP isoenzymes','Urine fructosamine','PCV'],0,"**Normal:** Total calcium includes ionized calcium, protein-bound calcium and calcium complexed to anions. Albumin binds a portion of circulating calcium.\n\n**Hypoalbuminemia:** Less bound calcium may lower total calcium despite adequate biologically active ionized calcium.\n\n**Clinical takeaway:** Measure iCa directly rather than diagnosing physiologic hypocalcemia from total calcium alone."],
['46-16','Endocrine','A stressed cat has glucose 205 mg/dL, no glucosuria and normal fructosamine. Favored explanation?',['Sustained uncontrolled diabetes','Transient stress hyperglycemia','Insulinoma','Severe synthetic liver failure'],1,"**Mechanism:** Stress hormones increase hepatic glucose release and reduce insulin-mediated glucose uptake. In cats, a brief marked glucose increase can result from handling or illness.\n\nFructosamine reflects glycation over a longer period; a normal result supports a transient increase, with clinical context. Persistent glucose elevation, glucosuria and compatible signs raise concern for diabetes."],
['46-17','Endocrine','A ferret has repeated collapse, seizures and documented hypoglycemia. High priority differential?',['Hyperthyroidism','Insulinoma','Primary hypoparathyroidism','Isolated cholestasis'],1,"**Mechanism:** An insulin-secreting pancreatic beta-cell tumor can produce inappropriate insulin despite low blood glucose. Insulin increases cellular glucose uptake and suppresses hepatic glucose production.\n\n**Clinical connection:** Neuroglucopenia causes weakness, collapse and seizures. Confirm genuine hypoglycemia and consider alternative causes."],
['46-18','Artifacts','A healthy ferret sample sat unseparated for hours and shows low glucose. Best next step?',['Repeat on a fresh, promptly spun sample','Measure insulin on the same sample','Run bile acids for liver function','Start dextrose and diagnose insulinoma'],0,"**Mechanism:** RBCs and leukocytes remain metabolically active after collection and consume glucose through glycolysis. Delayed separation can therefore produce a falsely low result.\n\n**Next step:** Repeat promptly using an appropriately processed sample before attributing hypoglycemia to an endocrine tumor."],
['46-19','Renal','A thin cat after IV fluids has low BUN, creatinine and albumin. Which interpretation fits?',['Hepatic failure explains all three','Less urea and muscle production, plus dilution','A high-protein diet lowering BUN','Early chronic kidney disease'],1,"**Why each falls:**\n• BUN: reduced hepatic urea production, low protein intake or dilution/increased clearance.\n• Creatinine: reduced muscle production or dilution.\n• Albumin: dilution, reduced synthesis, inflammation or loss.\n\n**Clinical takeaway:** Low values do not establish normal renal function or a single cause. Interpret fluid timing, body condition and liver/renal findings."],
['46-20','Pancreas','An azotemic cat has mildly raised amylase without other evidence of pancreatitis. Best assessment?',['Pancreatitis proven','Amylase may rise from reduced renal clearance','Amylase is pancreas-specific in cats','Hyperthyroidism proven'],1,"**Why:** Amylase has nonpancreatic sources and renal clearance contributes to its removal. Reduced GFR can raise its activity without pancreatitis.\n\nIn cats especially, routine amylase is a poor stand-alone pancreatic marker. Use clinical signs, imaging and feline pancreatic lipase testing as appropriate."],
['46-21','CBC','A cat has a low automated platelet count but many platelet clumps on smear. Best interpretation?',['DIC is established','Possible pseudothrombocytopenia; assess smear adequacy','Definite true thrombocytopenia','Lymphopenia proves marrow failure'],1,"**Mechanism:** Feline platelets frequently aggregate during or after collection. Automated analyzers may fail to count clumps as individual platelets, giving a falsely low count.\n\n**Clinical takeaway:** Inspect the smear including the feathered edge for clumps and estimate platelet adequacy before diagnosing true thrombocytopenia."],
['46-22','Endocrine','A thin tachycardic cat has high total T4 and mildly raised liver enzymes. Most supported?',['Hyperthyroidism with possible secondary enzyme changes','Free T4 mandatory in every case','Primary biliary obstruction proven','Hypothyroidism most likely'],0,"**Mechanism:** Excess thyroid hormone increases metabolic activity and can produce weight loss, tachycardia and secondary liver enzyme changes.\n\nA clearly elevated TT4 with compatible signs strongly supports hyperthyroidism. Free T4 is more useful for selected equivocal cases; reassess renal and hepatic findings during management."],
['46-23','CBC','A chronically ill dog has mild nonregenerative anemia and lymphopenia. Best mechanisms?',['Inflammation suppresses erythropoiesis; cortisol redistributes lymphocytes','Acute hemolysis and marrow cancer proven','Iron deficiency causes immediate macrocytosis','Two values prove liver failure'],0,"**Two mechanisms:** Inflammatory cytokines can restrict iron availability and suppress erythropoiesis, producing mild nonregenerative anemia. Endogenous corticosteroids redistribute circulating lymphocytes, causing lymphopenia.\n\nThese patterns can coexist in chronic illness, but neither is uniquely diagnostic."],
['46-24','Liver','Severe liver functional impairment occurs with only slightly high ALT. Why?',['ALT is cleared faster in liver failure','Few hepatocytes remain to leak ALT','Cholestasis suppresses ALT release','ALT leaks only from regenerating cells'],1,"**Injury vs function:** ALT and AST increase when damaged cells release enzymes. Severe chronic disease may leave fewer viable hepatocytes available to leak enzymes.\n\n**Clinical takeaway:** Mild ALT does not rule out major functional impairment. Evaluate GUAC, bile acids and other functional findings in context."],
['46-25','Endocrine','A dog with clinical hypoglycemia is labeled insulinoma from one glucose value. What is missing?',['A fructosamine to confirm chronicity','Ultrasound to find the pancreatic mass','Ruling out sepsis, liver, adrenal and artifact','Nothing; one low glucose is diagnostic'],2,"**Mechanisms:** Hypoglycemia can reflect excess insulin, insufficient hepatic production or substrate, increased consumption by systemic illness, hormonal deficiency, toxins or sample glycolysis.\n\nConfirm true hypoglycemia, review medications/toxin exposure and clinical findings, and select tests to distinguish inappropriate insulin secretion from other causes."]
].map(([id,topic,q,options,correct,why])=>({id:'l'+id,topic,q,options,correct,why,source:'Lectures 46–47 case practice',exams:['5','4']}));
const cards=[
['rule01','CBC','What are the three major mechanisms of anemia?','Loss, lysis, and lack of production.'],
['rule02','CBC','Why can PCV be normal immediately after acute hemorrhage?','Whole blood is lost; concentration may not change until fluid shifts.'],
['rule03','Renal','What must be evaluated alongside BUN and creatinine?','Hydration, urine specific gravity, muscle mass and urinary history.'],
['rule04','Urinalysis','What must be checked before interpreting proteinuria?','Urine concentration, collection method and active sediment.'],
['rule05','Liver','What is GUAC used to remember?','Low glucose, urea, albumin and cholesterol may suggest reduced hepatic function.'],
['rule06','Liver','Does increased bile acids alone diagnose a portosystemic shunt?','No; it supports impaired handling or altered portal circulation.'],
['rule07','Electrolytes','Which calcium test best assesses true hypocalcemia with low albumin?','Ionized calcium.'],
['rule08','Endocrine','How is stress hyperglycemia distinguished from persistent diabetes in cats?','Clinical signs, repeat glucose, urinalysis and fructosamine.'],
['rule09','Artifacts','Why may glucose fall in a delayed unseparated sample?','Cells continue consuming glucose after collection.'],
['rule10','CBC','How should unexpectedly low feline platelet counts be confirmed?','Review the blood smear, especially for platelet clumps.'],
['rule11','Liver','Which test can support muscle as a source of increased AST?','Creatine kinase (CK).'],
['rule12','Proteins','Which protein pattern suggests generalized loss instead of selective PLN?','Concurrent low albumin and globulins.']
].map(([id,topic,q,back])=>({id,topic,q,back,source:'Lecture 46 comprehensive interpretation rules',exams:['5','4']}));
const ruleExplanations={"rule01":"**Loss:** hemorrhage removes RBCs from circulation. **Lysis:** RBCs are destroyed prematurely. **Lack of production:** marrow output is inadequate (e.g., chronic inflammation, renal EPO deficiency or marrow disease).\n\nUse reticulocytes and history to separate these; recent loss or lysis may initially appear nonregenerative.","rule02":"**Normal concentration:** PCV measures the proportion of blood volume occupied by RBCs; TP measures protein concentration. Acute hemorrhage removes RBCs and plasma together, so neither concentration necessarily falls immediately.\n\n**Later:** Interstitial fluid enters vessels or IV fluid is administered, diluting RBCs and proteins. Serial PCV/TP and assessment for internal bleeding are essential.","rule03":"**BUN** depends on hepatic urea production and renal clearance; **creatinine** depends on muscle mass and filtration. USG indicates concentrating ability and hydration provides the context. Interpret all together rather than equating azotemia with renal failure.","rule04":"**Why:** Cystocentesis can introduce blood into urine. RBC-associated proteins and plasma proteins from bleeding may contribute to measured protein; inflammation can also produce postrenal proteinuria.\n\n**Next step:** Reassess an inactive sediment sample and quantify persistent proteinuria with UPC as appropriate before diagnosing PLN.","rule05":"The liver maintains glucose, converts ammonia to urea, synthesizes albumin and contributes to cholesterol metabolism. Simultaneous decreases raise concern for reduced hepatic functional mass or portal bypass, but each analyte has nonhepatic differentials.","rule06":"**Normal:** Hepatocytes extract and recycle bile acids from portal blood. The liver also synthesizes albumin and urea and contributes to cholesterol metabolism.\n\n**Disease:** Reduced functional mass or portal bypass can increase circulating bile acids and reduce some functional analytes. Bile acids do not distinguish a shunt from all other hepatopathies; localization requires further testing.","rule07":"**Normal:** Total calcium includes ionized calcium, protein-bound calcium and calcium complexed to anions. Albumin binds a portion of circulating calcium.\n\n**Hypoalbuminemia:** Less bound calcium may lower total calcium despite adequate biologically active ionized calcium.\n\n**Clinical takeaway:** Measure iCa directly rather than diagnosing physiologic hypocalcemia from total calcium alone.","rule08":"**Mechanism:** Stress hormones increase hepatic glucose release and reduce insulin-mediated glucose uptake. In cats, a brief marked glucose increase can result from handling or illness.\n\nFructosamine reflects glycation over a longer period; a normal result supports a transient increase, with clinical context. Persistent glucose elevation, glucosuria and compatible signs raise concern for diabetes.","rule09":"**Mechanism:** RBCs and leukocytes remain metabolically active after collection and consume glucose through glycolysis. Delayed separation can therefore produce a falsely low result.\n\n**Next step:** Repeat promptly using an appropriately processed sample before attributing hypoglycemia to an endocrine tumor.","rule10":"**Mechanism:** Feline platelets frequently aggregate during or after collection. Automated analyzers may fail to count clumps as individual platelets, giving a falsely low count.\n\n**Clinical takeaway:** Inspect the smear including the feathered edge for clumps and estimate platelet adequacy before diagnosing true thrombocytopenia.","rule11":"**Mechanism:** AST is released from damaged muscle and hepatocytes, whereas CK is primarily associated with muscle injury. Bruising or trauma can therefore increase both AST and CK.\n\n**Clinical connection:** Compare CK, ALT, history and trends; concurrent liver injury remains possible.","rule12":"**Mechanism:** GI protein leakage and hemorrhage remove multiple plasma proteins, so both albumin and globulins can fall. Dilution can cause a similar concentration pattern.\n\n**Contrast:** Many cases of PLN preferentially lose albumin. Use UPC, urine sediment, GI history and evidence of bleeding rather than the protein pattern alone."};
cards.forEach(x=>{if(ruleExplanations[x.id])x.why=ruleExplanations[x.id]});
// Cumulative reference cards: course values distinct from clinical guidance. Stable IDs.
const referenceCards=[
 {
  "id": "ref-final-usg-dog",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Adequately concentrated USG in a dog?",
  "back": "≥1.030",
  "why": "A dog conserving water should reach this lecture cutoff. Interpret hydration, azotemia and fluid therapy together.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-usg-cat",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Adequately concentrated USG in a cat?",
  "back": "≥1.035",
  "why": "Cats normally have substantial concentrating capacity. A dehydrated azotemic cat with lower USG warrants investigation.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-usg-horse",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Adequately concentrated USG in a horse?",
  "back": "≥1.025",
  "why": "Compare with hydration and renal markers.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-usg-cattle",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Adequately concentrated USG in cattle?",
  "back": "≥1.025",
  "why": "Compare with hydration and renal markers.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-hypo",
  "topic": "Reference · Renal & Urinalysis",
  "q": "2026 lecture: hyposthenuria USG?",
  "back": "<1.008",
  "why": "**Mechanism:** Urine is more dilute than plasma filtrate; active dilution demonstrates some tubular function. Consider water intake, ADH deficiency/resistance and other causes.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-iso",
  "topic": "Reference · Renal & Urinalysis",
  "q": "2026 lecture: isosthenuria USG?",
  "back": "1.008–1.013",
  "why": "**Mechanism:** Little net concentration or dilution. In a dehydrated azotemic patient, this supports impaired renal concentrating ability. A single sample does not prove irreversible disease.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-usg-apply",
  "topic": "Reference · Renal & Urinalysis",
  "q": "USG 1.030: adequately concentrated in a dog or cat by course cutoffs?",
  "back": "Dog, not cat.",
  "why": "Dog cutoff ≥1.030; cat ≥1.035. Inadequate concentration is interpreted in context, not as a diagnosis by itself.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true,
  "options": [
   "Both dog and cat",
   "Dog only",
   "Cat only",
   "Neither dog nor cat"
  ],
  "correct": 1
 },
 {
  "id": "ref-final-usg-azotemia",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Dehydrated azotemic cat with USG 1.011: what mechanism is concerning?",
  "back": "Renal azotemia, potentially with a prerenal component.",
  "why": "**Normal response:** conserve water. **Finding:** isosthenuria despite dehydration suggests impaired concentration; dehydration can additionally reduce GFR.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true,
  "options": [
   "Pure prerenal azotemia",
   "Renal azotemia, possibly mixed with prerenal",
   "Postrenal azotemia proven",
   "Physiologically adequate concentration"
  ],
  "correct": 1
 },
 {
  "id": "ref-final-gluc-dog",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Canine renal glucose threshold (2026 lecture)?",
  "back": "180–220 mg/dL",
  "why": "Above the tubular transport capacity, filtered glucose remains in urine and can cause osmotic diuresis.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-gluc-cat",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Feline renal glucose threshold (2026 lecture)?",
  "back": "290 mg/dL",
  "why": "Glucosuria can accompany marked stress hyperglycemia in cats. Pair with glucose and clinical history.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-gluc-la",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Equine and bovine renal glucose threshold?",
  "back": "150 mg/dL",
  "why": "Lecture approximation; glucosuria below the threshold suggests considering tubular dysfunction.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ph-sa",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Normal urine pH in dogs and cats?",
  "back": "6.0–7.5",
  "why": "Diet, systemic acid-base status, sample age and infection influence pH.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ph-la",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Normal urine pH in horses and cattle?",
  "back": "7.5–8.5",
  "why": "Herbivorous diets typically produce more alkaline urine.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-rbc",
  "topic": "Reference · Renal & Urinalysis",
  "q": "How many urine RBCs per HPF may be physiologic?",
  "back": "<5/HPF",
  "why": "Interpret with collection method and urine concentration. Cystocentesis can introduce RBCs.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-wbc",
  "topic": "Reference · Renal & Urinalysis",
  "q": "How many urine WBCs per HPF may be physiologic?",
  "back": "<5/HPF",
  "why": "Consider collection method and USG. Increased leukocytes suggest inflammation, not necessarily bacterial infection.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-casts",
  "topic": "Reference · Renal & Urinalysis",
  "q": "How many casts per LPF may be physiologic?",
  "back": "<2/LPF, generally hyaline.",
  "why": "Casts form in renal tubules. Increased or cellular casts can indicate tubular injury.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-volume",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Minimum urine sample volume taught in lecture?",
  "back": "5 mL",
  "why": "Course target for routine urinalysis; smaller samples may still yield useful results.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-time",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Ideal time from urine collection to processing?",
  "back": "Within 1 hour.",
  "why": "Cells and casts deteriorate, crystals change and bacteria may proliferate during storage.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-loss",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Approximate tubular loss associated with loss of concentrating ability in lecture?",
  "back": "Two-thirds (66%).",
  "why": "Course teaching approximation, not a direct measurement of nephron loss from USG.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-washout",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Lecture sodium cutoff associated with medullary washout?",
  "back": "≤120 mmol/L",
  "why": "Low sodium and/or low BUN can impair the medullary osmotic gradient, decreasing water reabsorption.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-gradient",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Lecture contributions to the medullary concentrating gradient?",
  "back": "50% urea (BUN) and 50% sodium salts.",
  "why": "These solutes support the medullary osmotic gradient necessary for collecting-duct water reabsorption.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-bil",
  "topic": "Reference · Renal & Urinalysis",
  "q": "What degree of bilirubinuria may be physiologic in concentrated canine urine?",
  "back": "1+ may be seen.",
  "why": "Canine kidneys can conjugate and excrete bilirubin; interpret degree and concentration. In other species investigate bilirubinuria.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-prot",
  "topic": "Reference · Renal & Urinalysis",
  "q": "What urine protein dipstick results can occur in healthy dogs with adequately concentrated urine?",
  "back": "Negative, trace or 1+.",
  "why": "Dipstick primarily detects albumin; interpret against USG and sediment.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-cystatin",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Lecture urinary cystatin B threshold suggesting renal injury?",
  "back": "≥100 ng/mL",
  "why": "Assay-specific marker of tubular injury; follow with urinalysis and functional renal markers. Not a CKD stage.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-upc-normal",
  "topic": "Reference · Renal & Urinalysis",
  "q": "General course UPC range in healthy dogs/cats?",
  "back": "Usually <0.5; some healthy cats may reach 0.6.",
  "why": "Course general range, not IRIS substaging. Persistent renal proteinuria needs contextual interpretation.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-upc-equiv",
  "topic": "Reference · Renal & Urinalysis",
  "q": "General course equivocal UPC range?",
  "back": "0.5–1.0",
  "why": "Use the course convention for general review; the 2026 slide specifies this range for non-azotemic patients. IRIS uses separate species-specific thresholds.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-upc-abnormal",
  "topic": "Reference · Renal & Urinalysis",
  "q": "General course clearly abnormal high UPC threshold? ",
  "back": ">1.0",
  "why": "Course general threshold, not a universal minimum for clinically significant renal proteinuria. IRIS has lower cutoffs.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-upc-glom",
  "topic": "Reference · Renal & Urinalysis",
  "q": "What UPC often indicates marked glomerular proteinuria?",
  "back": "≥2.0",
  "why": "Large glomerular protein loss is a concern; exclude active sediment, hemorrhage and other causes before localizing proteinuria.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-pln",
  "topic": "Reference · Renal & Urinalysis",
  "q": "What chemistry and urine pattern suggests PLN?",
  "back": "Marked renal proteinuria + hypoalbuminemia, with or without hypercholesterolemia.",
  "why": "Glomerular injury permits albumin loss. Lipoprotein metabolism may change and cholesterol rise.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-nephrotic",
  "topic": "Reference · Renal & Urinalysis",
  "q": "Four components of nephrotic syndrome?",
  "back": "Proteinuria, hypoalbuminemia, hypercholesterolemia, edema/ascites.",
  "why": "Loss of albumin lowers oncotic pressure; fluid leaves vessels. Not every PLN patient has nephrotic syndrome.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ph",
  "topic": "Reference · Acid–Base",
  "q": "Course normal blood gas pH?",
  "back": "7.35–7.45",
  "why": "Below range is acidemia; above is alkalemia. A normal pH does not exclude a mixed disorder.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-pco2",
  "topic": "Reference · Acid–Base",
  "q": "Course normal pCO₂ range?",
  "back": "29–42 mmHg",
  "why": "CO₂ is the respiratory acid component. Actual intervals vary by species, sample type and analyzer.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-hco3-dog",
  "topic": "Reference · Acid–Base",
  "q": "Course canine HCO₃⁻ reference interval?",
  "back": "16–25 mmol/L",
  "why": "Bicarbonate is the metabolic base component; assess with pH and pCO₂.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-hco3-cat",
  "topic": "Reference · Acid–Base",
  "q": "Course feline HCO₃⁻ reference interval?",
  "back": "13–22 mmol/L",
  "why": "Bicarbonate is the metabolic base component; assess with pH and pCO₂.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ma",
  "topic": "Reference · Acid–Base",
  "q": "Primary metabolic acidosis: primary change and expected respiratory compensation?",
  "back": "↓ HCO₃⁻; ↓ pCO₂.",
  "why": "Hyperventilation removes CO₂, tending to raise pH toward normal. Compensation must be evaluated quantitatively when possible.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-malk",
  "topic": "Reference · Acid–Base",
  "q": "Primary metabolic alkalosis: primary change and expected respiratory compensation?",
  "back": "↑ HCO₃⁻; ↑ pCO₂.",
  "why": "Reduced ventilation retains CO₂, tending to lower pH. Respiratory compensation is limited by oxygen needs.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ra",
  "topic": "Reference · Acid–Base",
  "q": "Primary respiratory acidosis: primary change and expected renal compensation?",
  "back": "↑ pCO₂; ↑ HCO₃⁻.",
  "why": "Renal acid excretion and bicarbonate retention increase over time.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ralk",
  "topic": "Reference · Acid–Base",
  "q": "Primary respiratory alkalosis: primary change and expected renal compensation?",
  "back": "↓ pCO₂; ↓ HCO₃⁻.",
  "why": "Renal bicarbonate retention decreases over time.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ag",
  "topic": "Reference · Acid–Base",
  "q": "Anion gap formula excluding potassium?",
  "back": "Na⁺ − (Cl⁻ + HCO₃⁻)",
  "why": "Estimates unmeasured anions. A formula including K⁺ uses a different RI. Use the course/case method and interval.",
  "source": "General acid–base rule; formula convention labeled",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-cl",
  "topic": "Reference · Acid–Base",
  "q": "Corrected chloride formula?",
  "back": "Measured Cl⁻ × (reference midpoint Na⁺ / measured Na⁺)",
  "why": "Adjusts chloride for water-balance changes inferred from sodium. Compare with appropriate chloride interval.",
  "source": "General acid–base rule; formula convention labeled",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-titration",
  "topic": "Reference · Acid–Base",
  "q": "Titrational versus secretory metabolic acidosis?",
  "back": "Titrational: acid addition consumes bicarbonate. Secretory: bicarbonate loss or impaired acid excretion.",
  "why": "Titrational processes often increase anion gap; GI bicarbonate loss often gives relative hyperchloremia. Mixed processes are possible.",
  "source": "General acid–base rule",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ret-dog",
  "topic": "Reference · Hematology",
  "q": "Course canine absolute reticulocyte threshold for regeneration?",
  "back": "80,000/µL",
  "why": "Compare magnitude with severity and duration of anemia. Early blood loss can precede reticulocytosis.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ret-cat",
  "topic": "Reference · Hematology",
  "q": "Course feline absolute reticulocyte threshold for regeneration?",
  "back": "60,000 aggregate reticulocytes/µL",
  "why": "Aggregate reticulocytes reflect recent marrow response. Punctate reticulocytes persist longer and are not equivalent.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ret-time",
  "topic": "Reference · Hematology",
  "q": "Approximate delay before regeneration is evident after acute anemia?",
  "back": "3–4 days.",
  "why": "Marrow must respond to erythropoietin and release immature RBCs. Timing and species influence response.",
  "source": "Course review: erythron",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ret-horse",
  "topic": "Reference · Hematology",
  "q": "Do horses normally release appreciable reticulocytes into blood in response to anemia?",
  "back": "No.",
  "why": "Evaluate marrow erythroid response when indicated and serial CBC changes instead.",
  "source": "Course review: erythron",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ca70",
  "topic": "Reference · Chemistry",
  "q": "Ca × phosphorus product: course metastatic mineralization risk threshold?",
  "back": ">70 (mg/dL)²",
  "why": "Multiply total calcium and phosphorus in mg/dL. This is a risk indicator, not proof of mineralization.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ca100",
  "topic": "Reference · Chemistry",
  "q": "Ca × phosphorus product: course threshold for concern for active mineralization?",
  "back": ">100 (mg/dL)²",
  "why": "Course concern threshold; confirm actual mineralization using appropriate diagnostics.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ca-case",
  "topic": "Reference · Chemistry",
  "q": "Ca 11 mg/dL, phosphorus 8 mg/dL: product and interpretation?",
  "back": "88 (mg/dL)²; above 70 risk threshold, below >100 concern threshold.",
  "why": "11 × 8 = 88. The product does not independently prove mineralization.",
  "source": "Owner-confirmed course values",
  "exams": [],
  "reference": true,
  "options": [
   "19; below risk threshold",
   "88; above risk threshold",
   "88; above 100 threshold",
   "110; above 100 threshold"
  ],
  "correct": 1
 },
 {
  "id": "ref-final-guac",
  "topic": "Reference · Chemistry",
  "q": "What four decreased analytes form GUAC?",
  "back": "Glucose, urea (BUN), albumin, cholesterol.",
  "why": "Reduced hepatic functional mass or portal bypass can lower these analytes; each has nonhepatic differentials.",
  "source": "Lectures 46–47: comprehensive chemistry cases",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-liver",
  "topic": "Reference · Chemistry",
  "q": "Three categories of liver chemistry interpretation?",
  "back": "Injury (ALT/AST), flow (ALP/GGT/bilirubin), function (GUAC and bile acid handling).",
  "why": "Leakage enzymes do not measure synthetic capacity. Normal bilirubin does not exclude cholestasis.",
  "source": "Lectures 46–47: comprehensive chemistry cases",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-act-dog",
  "topic": "Reference · Hemostasis",
  "q": "2026 lecture normal canine ACT?",
  "back": "<125 seconds.",
  "why": "Whole blood test of intrinsic/common pathways; method and temperature matter.",
  "source": "2026 CP18 Hemostasis",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-act-cat",
  "topic": "Reference · Hemostasis",
  "q": "2026 lecture normal feline ACT?",
  "back": "<165 seconds.",
  "why": "Whole blood test of intrinsic/common pathways.",
  "source": "2026 CP18 Hemostasis",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-act-horse",
  "topic": "Reference · Hemostasis",
  "q": "2026 lecture normal equine ACT?",
  "back": "<200 seconds.",
  "why": "Whole blood test of intrinsic/common pathways.",
  "source": "2026 CP18 Hemostasis",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-coag",
  "topic": "Reference · Hemostasis",
  "q": "Which pathways do PT and aPTT assess?",
  "back": "PT: extrinsic + common. aPTT: intrinsic + common.",
  "why": "Both assess secondary hemostasis; normal values do not rule out primary platelet dysfunction.",
  "source": "2026 CP18 Hemostasis",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-bile-fluid",
  "topic": "Reference · Cytology & Fluids",
  "q": "Canine effusion: bilirubin more than twice serum suggests what?",
  "back": "Bile peritonitis.",
  "why": "Bile leakage concentrates bilirubin in abdominal fluid. Interpret with imaging and cytology.",
  "source": "Exam 5 additional uploaded questions",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-fluid",
  "topic": "Reference · Cytology & Fluids",
  "q": "General protein/cell patterns of transudate vs exudate?",
  "back": "Transudate: low protein and low cells. Exudate: relatively high protein and high cells.",
  "why": "Pressure/oncotic imbalance can cause transudation; inflammation increases vascular permeability and cellular migration. Exact thresholds depend on fluid and lecture convention.",
  "source": "Exam 5 additional uploaded questions",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-mchc",
  "topic": "Reference · Suspect Artifact",
  "q": "Dog MCHC 46 g/dL: what should you suspect first?",
  "back": "Artifact or analytical interference.",
  "why": "Hemolysis, lipemia, Heinz bodies or agglutination can distort calculated MCHC. Check sample and smear; species-specific intervals matter.",
  "source": "Course review: artifact recognition",
  "exams": [],
  "reference": true,
  "options": [
   "True marked hyperchromasia",
   "Artifact or analytical interference",
   "Iron deficiency alone",
   "Physiologic regeneration alone"
  ],
  "correct": 1
 },
 {
  "id": "ref-final-clumps",
  "topic": "Reference · Suspect Artifact",
  "q": "Low automated platelets with abundant platelet clumps?",
  "back": "Pseudothrombocytopenia is possible.",
  "why": "Clumps may not be counted as individual platelets. Review smear including feathered edge.",
  "source": "Course review: artifact recognition",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-storage",
  "topic": "Reference · Suspect Artifact",
  "q": "Old EDTA blood: expected RBC swelling artifact?",
  "back": "↑ MCV and ↓ MCHC (often ↑ calculated HCT).",
  "why": "Storage-related swelling changes measured RBC volume and calculated indices. Repeat with fresh sample.",
  "source": "Course review: artifact recognition",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-hyperna",
  "topic": "Reference · Suspect Artifact",
  "q": "Marked hypernatremia: possible analyzer-induced RBC size artifact?",
  "back": "Falsely increased MCV (and decreased calculated MCHC).",
  "why": "RBCs equilibrated to hyperosmolar plasma can swell in relatively less concentrated analyzer diluent; analyzer dependent.",
  "source": "Course review: artifact recognition",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-hypona",
  "topic": "Reference · Suspect Artifact",
  "q": "Marked hyponatremia: possible analyzer-induced RBC size artifact?",
  "back": "Falsely decreased MCV.",
  "why": "RBCs may shrink in relatively hyperosmolar analyzer diluent; analyzer dependent.",
  "source": "Course review: artifact recognition",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-nrbc",
  "topic": "Reference · Suspect Artifact",
  "q": "Why can numerous nucleated RBCs falsely increase WBC count?",
  "back": "Some analyzers count nRBCs as leukocytes.",
  "why": "Review smear; if reported WBC includes nRBCs, corrected WBC = measured nucleated count × 100 / (100 + nRBCs per 100 WBC).",
  "source": "Course review: artifact recognition",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-glycolysis",
  "topic": "Reference · Suspect Artifact",
  "q": "Delayed unseparated blood: what glucose artifact?",
  "back": "Falsely decreased glucose.",
  "why": "Cells continue consuming glucose in vitro. Prompt separation/processing helps prevent this.",
  "source": "Course review: artifact recognition",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-usg",
  "topic": "Reference · Suspect Artifact",
  "q": "Marked urine glucose or protein: what USG pitfall?",
  "back": "May overestimate concentrating ability.",
  "why": "Refractometry responds to dissolved solutes, not solely renal water conservation.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-citrate",
  "topic": "Reference · Suspect Artifact",
  "q": "Underfilled citrate tube: what happens to PT/aPTT?",
  "back": "May be falsely prolonged.",
  "why": "Excess citrate relative to plasma binds added calcium needed for the assay.",
  "source": "2026 CP18 Hemostasis",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-cysto",
  "topic": "Reference · Suspect Artifact",
  "q": "Bloody urine following cystocentesis: what proteinuria pitfall?",
  "back": "Collection-related blood can contribute to measured protein.",
  "why": "Evaluate sediment and repeat when bleeding resolves before attributing protein to glomerular loss.",
  "source": "2026 Urinalysis L27–28",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-lipemia",
  "topic": "Reference · Suspect Artifact",
  "q": "Marked lipemia: which CBC and electrolyte artifacts are possible?",
  "back": "Falsely increased Hb/MCHC; pseudohyponatremia with indirect ISE.",
  "why": "Light scatter can affect photometric assays; displacement of aqueous plasma affects indirect ISE, not all analyzers. Check method.",
  "source": "Course review: artifact recognition",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-young-alp",
  "topic": "Reference · Neonatal & Pediatric",
  "q": "Why may ALP be higher in a growing puppy?",
  "back": "Bone ALP from increased osteoblastic activity.",
  "why": "Growth-associated ALP does not prove cholestasis. Interpret age and other hepatic findings.",
  "source": "Lectures 46–47: comprehensive chemistry cases",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-young-phos",
  "topic": "Reference · Neonatal & Pediatric",
  "q": "Why can phosphorus be higher in a growing animal?",
  "back": "Growth-associated mineral metabolism.",
  "why": "Use pediatric reference intervals; consider renal function and clinical context rather than assuming renal disease.",
  "source": "Lectures 46–47: comprehensive chemistry cases",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-young-ca",
  "topic": "Reference · Neonatal & Pediatric",
  "q": "Mildly high calcium and phosphorus in a growing puppy: what physiologic differential?",
  "back": "Skeletal growth.",
  "why": "Age-related mineral changes may contribute; persistent or marked increases require other differentials and appropriate calcium assessment.",
  "source": "Lectures 46–47: comprehensive chemistry cases",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-young-glob",
  "topic": "Reference · Neonatal & Pediatric",
  "q": "Why might a young puppy have relatively low globulins?",
  "back": "Age-dependent immune development and passive immunity.",
  "why": "Use age-appropriate reference intervals; consider loss, inflammation, and passive transfer context as appropriate.",
  "source": "Lectures 46–47: comprehensive chemistry cases",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-young-hct",
  "topic": "Reference · Neonatal & Pediatric",
  "q": "Why should adult HCT reference intervals not automatically be used for young animals?",
  "back": "Erythron values change with age and development.",
  "why": "A low HCT relative to adult values may be age-related, but acute bleeding or disease must still be considered.",
  "source": "Lectures 46–47: comprehensive chemistry cases",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-iris-stage",
  "topic": "Reference · IRIS",
  "q": "When should IRIS CKD staging be performed?",
  "back": "After CKD is established, in a stable adequately hydrated patient.",
  "why": "Creatinine/SDMA help stage filtration impairment; UPC and blood pressure substage independent risk. Not a staging system for unstable AKI.",
  "source": "IRIS clinical guidance (separate from course cutoffs)",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-iris-dog-upc",
  "topic": "Reference · IRIS",
  "q": "IRIS canine UPC substages?",
  "back": "<0.2 nonproteinuric; 0.2–0.5 borderline; >0.5 proteinuric.",
  "why": "Clinical guideline cutoffs are distinct from general lecture UPC ranges; confirm persistent renal origin.",
  "source": "IRIS clinical guidance (separate from course cutoffs)",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-iris-cat-upc",
  "topic": "Reference · IRIS",
  "q": "IRIS feline UPC substages?",
  "back": "<0.2 nonproteinuric; 0.2–0.4 borderline; >0.4 proteinuric.",
  "why": "Clinical guideline cutoffs are distinct from general lecture UPC ranges.",
  "source": "IRIS clinical guidance (separate from course cutoffs)",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-iris-aki",
  "topic": "Reference · IRIS",
  "q": "IRIS AKI guidance: what creatinine rise within 48 hours may indicate AKI even within RI?",
  "back": "≥0.3 mg/dL above known baseline.",
  "why": "Assess urine output, hydration and serial trends. This is clinical guideline information, not a course RI.",
  "source": "IRIS AKI summary 2026",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-glucose-dog",
  "topic": "Reference · Chemistry",
  "q": "Typical canine Glucose reference interval in the Exam 4 summary?",
  "back": "65–120 mg/dL",
  "why": "Persistent hyperglycemia with glucosuria and compatible signs supports diabetes; stress hyperglycemia is common in cats.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-glucose-cat",
  "topic": "Reference · Chemistry",
  "q": "Typical feline Glucose reference interval in the Exam 4 summary?",
  "back": "70–135 mg/dL",
  "why": "Persistent hyperglycemia with glucosuria and compatible signs supports diabetes; stress hyperglycemia is common in cats.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-bun-dog",
  "topic": "Reference · Chemistry",
  "q": "Typical canine BUN reference interval in the Exam 4 summary?",
  "back": "8–33 mg/dL",
  "why": "BUN reflects hepatic urea production, protein metabolism, renal filtration and tubular reabsorption.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-bun-cat",
  "topic": "Reference · Chemistry",
  "q": "Typical feline BUN reference interval in the Exam 4 summary?",
  "back": "8–29 mg/dL",
  "why": "BUN reflects hepatic urea production, protein metabolism, renal filtration and tubular reabsorption.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-creatinine-dog",
  "topic": "Reference · Chemistry",
  "q": "Typical canine Creatinine reference interval in the Exam 4 summary?",
  "back": "0.5–1.5 mg/dL",
  "why": "Interpret with muscle mass, hydration, USG and trends; low muscle mass can mask reduced GFR.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-creatinine-cat",
  "topic": "Reference · Chemistry",
  "q": "Typical feline Creatinine reference interval in the Exam 4 summary?",
  "back": "0.9–2.0 mg/dL",
  "why": "Interpret with muscle mass, hydration, USG and trends; low muscle mass can mask reduced GFR.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-phosphorus-dog",
  "topic": "Reference · Chemistry",
  "q": "Typical canine Phosphorus reference interval in the Exam 4 summary?",
  "back": "3.0–6.0 mg/dL",
  "why": "Reduced renal clearance, cellular injury and vitamin D effects can increase phosphorus. PTH promotes phosphaturia.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-phosphorus-cat",
  "topic": "Reference · Chemistry",
  "q": "Typical feline Phosphorus reference interval in the Exam 4 summary?",
  "back": "~3.0–7.2 mg/dL",
  "why": "Reduced renal clearance, cellular injury and vitamin D effects can increase phosphorus. PTH promotes phosphaturia.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-total-ca-dog",
  "topic": "Reference · Chemistry",
  "q": "Typical canine Total calcium reference interval in the Exam 4 summary?",
  "back": "~8.8–11.0 mg/dL",
  "why": "Total calcium includes protein-bound, complexed and ionized calcium; measure iCa when true calcium status is uncertain.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-total-ca-cat",
  "topic": "Reference · Chemistry",
  "q": "Typical feline Total calcium reference interval in the Exam 4 summary?",
  "back": "~8.9–11.6 mg/dL",
  "why": "Total calcium includes protein-bound, complexed and ionized calcium; measure iCa when true calcium status is uncertain.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-mg-dog",
  "topic": "Reference · Chemistry",
  "q": "Typical canine Magnesium reference interval in the Exam 4 summary?",
  "back": "1.4–2.7 mEq/L",
  "why": "Reduced renal clearance can increase Mg; deficiency may impair neuromuscular function and PTH physiology.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-mg-cat",
  "topic": "Reference · Chemistry",
  "q": "Typical feline Magnesium reference interval in the Exam 4 summary?",
  "back": "1.9–2.6 mEq/L",
  "why": "Reduced renal clearance can increase Mg; deficiency may impair neuromuscular function and PTH physiology.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-na-dog",
  "topic": "Reference · Chemistry",
  "q": "Typical canine Sodium reference interval in the Exam 4 summary?",
  "back": "140–151 mEq/L",
  "why": "Sodium concentration reflects relative water and sodium balance, not total body sodium alone.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-na-cat",
  "topic": "Reference · Chemistry",
  "q": "Typical feline Sodium reference interval in the Exam 4 summary?",
  "back": "149–164 mEq/L",
  "why": "Sodium concentration reflects relative water and sodium balance, not total body sodium alone.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-k-dog",
  "topic": "Reference · Chemistry",
  "q": "Typical canine Potassium reference interval in the Exam 4 summary?",
  "back": "3.8–5.4 mEq/L",
  "why": "High potassium can impair cardiac conduction; assess renal/postrenal disease, Addison's and sample artifact.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-k-cat",
  "topic": "Reference · Chemistry",
  "q": "Typical feline Potassium reference interval in the Exam 4 summary?",
  "back": "3.6–5.4 mEq/L",
  "why": "High potassium can impair cardiac conduction; assess renal/postrenal disease, Addison's and sample artifact.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-cl-dog",
  "topic": "Reference · Chemistry",
  "q": "Typical canine Chloride reference interval in the Exam 4 summary?",
  "back": "105–120 mEq/L",
  "why": "Compare chloride with sodium to separate water balance from disproportionate chloride changes.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-cl-cat",
  "topic": "Reference · Chemistry",
  "q": "Typical feline Chloride reference interval in the Exam 4 summary?",
  "back": "119–134 mEq/L",
  "why": "Compare chloride with sodium to separate water balance from disproportionate chloride changes.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-ag-dog",
  "topic": "Reference · Acid–Base",
  "q": "Typical canine Anion gap reference interval in the Exam 4 summary?",
  "back": "15–25 mEq/L",
  "why": "Use the course formula (Na + K) − (Cl + HCO₃). Increased AG can indicate unmeasured anions. Different methods have different intervals.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-ag-cat",
  "topic": "Reference · Acid–Base",
  "q": "Typical feline Anion gap reference interval in the Exam 4 summary?",
  "back": "~13–27 mEq/L",
  "why": "Use the course formula (Na + K) − (Cl + HCO₃). Increased AG can indicate unmeasured anions. Different methods have different intervals.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-chol-dog",
  "topic": "Reference · Chemistry",
  "q": "Typical canine Cholesterol reference interval in the Exam 4 summary?",
  "back": "110–314 mg/dL",
  "why": "Increased with some endocrine diseases, cholestasis and PLN; decreased with PLE or impaired liver function in context.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-chol-cat",
  "topic": "Reference · Chemistry",
  "q": "Typical feline Cholesterol reference interval in the Exam 4 summary?",
  "back": "77–258 mg/dL",
  "why": "Increased with some endocrine diseases, cholestasis and PLN; decreased with PLE or impaired liver function in context.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-alt-dog",
  "topic": "Reference · Chemistry",
  "q": "Typical canine ALT reference interval in the Exam 4 summary?",
  "back": "10–95 IU/L",
  "why": "Hepatocellular leakage, not a direct measure of hepatic function.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-alt-cat",
  "topic": "Reference · Chemistry",
  "q": "Typical feline ALT reference interval in the Exam 4 summary?",
  "back": "29–145 IU/L",
  "why": "Hepatocellular leakage, not a direct measure of hepatic function.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-ast-dog",
  "topic": "Reference · Chemistry",
  "q": "Typical canine AST reference interval in the Exam 4 summary?",
  "back": "15–52 IU/L",
  "why": "AST can originate from liver or muscle; compare CK and other hepatic analytes.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-ast-cat",
  "topic": "Reference · Chemistry",
  "q": "Typical feline AST reference interval in the Exam 4 summary?",
  "back": "12–42 IU/L",
  "why": "AST can originate from liver or muscle; compare CK and other hepatic analytes.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-alp-dog",
  "topic": "Reference · Chemistry",
  "q": "Typical canine ALP reference interval in the Exam 4 summary?",
  "back": "20–320 IU/L",
  "why": "Interpret cholestasis, bone growth and canine steroid/drug induction; feline elevations can be meaningful.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-alp-cat",
  "topic": "Reference · Chemistry",
  "q": "Typical feline ALP reference interval in the Exam 4 summary?",
  "back": "10–72 IU/L",
  "why": "Interpret cholestasis, bone growth and canine steroid/drug induction; feline elevations can be meaningful.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-ggt-dog",
  "topic": "Reference · Chemistry",
  "q": "Typical canine GGT reference interval in the Exam 4 summary?",
  "back": "~1–10 IU/L",
  "why": "Biliary-associated enzyme; compare with ALP and bilirubin.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-ggt-cat",
  "topic": "Reference · Chemistry",
  "q": "Typical feline GGT reference interval in the Exam 4 summary?",
  "back": "~0–5 IU/L",
  "why": "Biliary-associated enzyme; compare with ALP and bilirubin.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ri-ck-dog",
  "topic": "Reference · Chemistry",
  "q": "Typical canine CK reference interval in the Exam 4 summary?",
  "back": "55–309 IU/L",
  "why": "A muscle-associated leakage enzyme that rises and falls relatively quickly; cat RI is lab dependent in this source.\n\n**Reference caveat:** Use the interval supplied with the actual case or analyzer first.",
  "source": "Exam 4 CP Master Summary, p. 2 · typical course/manual RI",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ag-course",
  "topic": "Reference · Acid–Base",
  "q": "Which anion gap formula is used in the Exam 4 course summary?",
  "back": "(Na⁺ + K⁺) − (Cl⁻ + HCO₃⁻)",
  "why": "**Course convention:** Includes potassium. Do not apply its reference interval to the potassium-free formula. Increased AG can reflect accumulated unmeasured acids.",
  "source": "Exam 4 CP Master Summary, p. 1–2",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ag-example",
  "topic": "Reference · Acid–Base",
  "q": "Using the course formula, calculate AG: Na 145, K 4, Cl 110, HCO₃ 15 (mEq/L).",
  "back": "24 mEq/L",
  "why": "(145 + 4) − (110 + 15) = 24. Compare with the species- and method-specific reference interval. This is an invented calculation exercise using the course formula.",
  "source": "Exam 4 CP Master Summary, p. 1–2",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-nak",
  "topic": "Reference · Acid–Base",
  "q": "How do you calculate Na:K and interpret a low ratio?",
  "back": "Na ÷ K. A low ratio supports Addison's as a differential but is not diagnostic.",
  "why": "Other renal, GI and urinary disorders can alter both electrolytes. Interpret with history and adrenal testing.",
  "source": "Exam 4 CP Master Summary, p. 1–2",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-osmgap",
  "topic": "Reference · Acid–Base",
  "q": "What is the osmolal gap formula?",
  "back": "Measured osmolality − calculated osmolality.",
  "why": "A discrepancy suggests unmeasured osmoles or method differences. Use the applicable calculation and interval; the handwritten course note does not establish a universal cutoff.",
  "source": "Exam 4 CP Master Summary, p. 1 handwritten note",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-comp",
  "topic": "Reference · Acid–Base",
  "q": "Can simple physiologic compensation overcorrect the primary acid–base disturbance?",
  "back": "No.",
  "why": "If pH crosses to the opposite side or compensation is inappropriate, consider a mixed disturbance. Lungs change CO₂ quickly; renal compensation takes longer.",
  "source": "Exam 4 CP Master Summary, p. 1–2",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-airgas",
  "topic": "Reference · Suspect Artifact",
  "q": "What happens to a typical blood gas exposed to room air?",
  "back": "pCO₂ ↓, pH ↑, pO₂ usually ↑; HCO₃⁻ may ↓.",
  "why": "Gases equilibrate toward ambient air. Oxygen may decrease instead if initial pO₂ is above ambient equilibrium. CO₂ loss reduces H⁺ and increases pH. Keep the sample anaerobic.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-sealedgas",
  "topic": "Reference · Suspect Artifact",
  "q": "What changes occur in a sealed blood gas sample with delayed analysis?",
  "back": "pO₂ ↓ and pH ↓; pCO₂ generally ↑.",
  "why": "Cells remain metabolically active, consuming oxygen and producing carbon dioxide and acids. Analyze promptly. The guide explicitly lists falling pO₂ and pH; CO₂ rise is the physiological explanation.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-heparin",
  "topic": "Reference · Suspect Artifact",
  "q": "Why can excess liquid heparin distort blood gas results?",
  "back": "Dilution and binding/interference can alter electrolytes, iCa and gas values.",
  "why": "Use the appropriate balanced heparinized collection device and correct fill volume. Blood gas results are time-sensitive and cannot be treated as routine add-ons.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-edta",
  "topic": "Reference · Suspect Artifact",
  "q": "Marked hyperkalemia with profound hypocalcemia and possibly low Mg: suspect which collection artifact?",
  "back": "Potassium-EDTA contamination.",
  "why": "Potassium-containing EDTA introduces K and chelates divalent cations. Recollect in the correct tube; do not assume all such abnormalities are artifacts.",
  "source": "Exam 4 CP Master Summary, p. 1–2",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ica-fraction",
  "topic": "Reference · Chemistry",
  "q": "Approximately what fraction of circulating calcium is ionized?",
  "back": "~50%.",
  "why": "Ionized calcium is the biologically active fraction. Albumin affects protein-bound calcium; low total Ca can coexist with normal iCa.",
  "source": "Exam 4 CP Master Summary, p. 1–2",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ca-pth",
  "topic": "Reference · Chemistry",
  "q": "Increased iCa with decreased phosphorus suggests what hormonal mechanism?",
  "back": "PTH or PTHrP effect.",
  "why": "PTH raises Ca while decreasing proximal tubular phosphate reabsorption. Distinguish primary hyperparathyroidism from malignancy using PTH and PTHrP; the pattern is not diagnostic.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ca-vitd",
  "topic": "Reference · Chemistry",
  "q": "Increased calcium AND phosphorus: what mechanism links vitamin D excess and granulomatous inflammation?",
  "back": "Increased active vitamin D effect.",
  "why": "Activated macrophages can produce calcitriol, increasing intestinal absorption of both minerals. Granulomatous disease may cause hypercalcemia; phosphorus is variable. Consider vitamin D exposure and other causes.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-ca-hypopth",
  "topic": "Reference · Chemistry",
  "q": "Low iCa and increased phosphorus: what hormonal deficiency should be considered?",
  "back": "Hypoparathyroidism.",
  "why": "Reduced PTH decreases calcium support and renal phosphate excretion. Confirm iCa and interpret PTH relative to calcium.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-phos-nonrenal",
  "topic": "Reference · Chemistry",
  "q": "List nonrenal mechanisms of hyperphosphatemia from the remediation guide.",
  "back": "Vitamin D effect, decreased PTH action, intracellular release, increased tubular reabsorption and possible artifact.",
  "why": "Check calcium, CK, potassium, renal markers and sample quality. Acromegaly can increase tubular phosphate reabsorption; muscle injury releases intracellular phosphate.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-phos-ck",
  "topic": "Reference · Chemistry",
  "q": "Increased phosphorus and markedly increased CK with relatively normal renal values suggests what mechanism?",
  "back": "Intracellular phosphate release from muscle/tissue injury.",
  "why": "Cell injury releases phosphate and can also release potassium. CK supports skeletal muscle injury. Check GFR and sample interference too.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-equine-min",
  "topic": "Reference · Chemistry",
  "q": "What calcium/phosphorus pattern may occur in equine chronic renal disease compared with acute renal injury?",
  "back": "Chronic disease: hypercalcemia ± hypophosphatemia. Acute injury: often hypocalcemia + hyperphosphatemia.",
  "why": "These are course patterns, not universal rules. Interpret renal markers and individual reference intervals.",
  "source": "Exam 4 CP Master Summary, p. 1–2",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-milk",
  "topic": "Reference · Chemistry",
  "q": "Periparturient cow with flaccid weakness and recumbency: expected mineral pattern?",
  "back": "Hypocalcemia, often hypophosphatemia.",
  "why": "Milk fever occurs when calcium demand exceeds the ability to maintain circulating calcium.",
  "source": "Exam 4 CP Master Summary, p. 1–2",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-grass",
  "topic": "Reference · Chemistry",
  "q": "Hyperexcitable or seizuring grazing ruminant: what mineral pattern suggests grass tetany?",
  "back": "Marked hypomagnesemia, often with hypocalcemia.",
  "why": "Mg is essential for normal neuromuscular function and PTH physiology.",
  "source": "Exam 4 CP Master Summary, p. 1–2",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-rest-cort",
  "topic": "Reference · Endocrine",
  "q": "Course resting cortisol cutoff that essentially rules out canine Addison's?",
  "back": ">2 µg/dL.",
  "why": "**Rule-out, not rule-in:** A low resting cortisol does not diagnose Addison's; ACTH stimulation is needed if suspicion remains. Interpret assay and glucocorticoid exposure.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-acth-flat",
  "topic": "Reference · Endocrine",
  "q": "Low baseline cortisol with little/no rise after ACTH: two major interpretations?",
  "back": "Hypoadrenocorticism or iatrogenic adrenal suppression.",
  "why": "ACTH tests adrenal cortisol reserve. Chronic exogenous steroids can suppress ACTH and cause cortical atrophy, yielding a flat response. Obtain medication history.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-acth-normal",
  "topic": "Reference · Endocrine",
  "q": "Does a normal ACTH stimulation response exclude spontaneous hyperadrenocorticism?",
  "back": "No.",
  "why": "Some dogs with HAC have an apparently normal response. Interpret the test with clinical context and other screening tests.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-acth-exag",
  "topic": "Reference · Endocrine",
  "q": "Exaggerated cortisol rise after ACTH suggests what, and what is its limitation?",
  "back": "May support HAC in context; not all HAC cases have an exaggerated response.",
  "why": "A response pattern is not sufficient by itself to diagnose or localize HAC.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-add-typical",
  "topic": "Reference · Endocrine",
  "q": "Typical primary Addison's: hormone loss and electrolyte pattern?",
  "back": "Cortisol and aldosterone ↓; Na/Cl ↓, K ↑, low Na:K.",
  "why": "Loss of aldosterone impairs Na retention and K excretion, causing hypovolemia and possible metabolic acidosis; cortisol deficiency impairs stress response.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-add-atyp",
  "topic": "Reference · Endocrine",
  "q": "Can primary atypical Addison's have normal Na and K?",
  "back": "Yes.",
  "why": "Glucocorticoid deficiency may occur without overt mineralocorticoid deficiency. Normal electrolytes do not exclude Addison's.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-add-sec",
  "topic": "Reference · Endocrine",
  "q": "Secondary Addison's: which hormone axis is impaired and why may Na/K remain normal?",
  "back": "ACTH deficiency causes low cortisol; aldosterone often remains preserved.",
  "why": "Aldosterone is primarily controlled by RAAS and potassium, unlike cortisol. Steroid withdrawal can suppress the HPA axis.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-iatro",
  "topic": "Reference · Endocrine",
  "q": "How do iatrogenic HAC and iatrogenic hypoadrenocorticism differ?",
  "back": "Chronic exogenous steroids cause Cushingoid excess; abrupt withdrawal can cause cortisol deficiency.",
  "why": "Both can involve suppressed endogenous ACTH and adrenal atrophy. Medication history is essential for interpreting a flat ACTH test.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-acth-sample",
  "topic": "Reference · Endocrine",
  "q": "What specimen is required for endogenous ACTH according to the remediation guide?",
  "back": "Carefully handled frozen EDTA plasma.",
  "why": "ACTH is unstable; check the submitting laboratory's protocol. Not a casual add-on to an unsuitable specimen.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-acth-local",
  "topic": "Reference · Endocrine",
  "q": "Endogenous ACTH patterns in pituitary-dependent vs functional adrenal neoplasia HAC?",
  "back": "PDH: within RI to increased. Functional adrenal neoplasia: decreased.",
  "why": "Autonomous adrenal cortisol suppresses pituitary ACTH. Endogenous ACTH helps differentiate established HAC, not diagnose HAC alone.",
  "source": "Exam 4 Remediation Guide, p. 4 embedded lecture slide",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-uccr",
  "topic": "Reference · Endocrine",
  "q": "What is the main use of urine cortisol-to-creatinine ratio in canine HAC testing?",
  "back": "Screening to help rule out HAC; elevation does not establish diagnosis.",
  "why": "Stress and nonadrenal illness can elevate cortisol. Confirm suspected HAC with appropriate diagnostic testing.",
  "source": "Exam 4 Remediation Guide, p. 4 embedded lecture slide",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-dex",
  "topic": "Reference · Endocrine",
  "q": "What should dexamethasone do to ACTH/cortisol in a healthy patient?",
  "back": "Suppress pituitary ACTH and endogenous cortisol.",
  "why": "Interpret baseline and later concentrations, suppression and escape, with the test protocol; a pattern alone is not definitive.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-fructo",
  "topic": "Reference · Endocrine",
  "q": "Approximate period reflected by fructosamine in the remediation guide?",
  "back": "~2–3 weeks.",
  "why": "Glycation of serum proteins reflects recent glycemic exposure. Protein turnover and concentration influence results.",
  "source": "Exam 4 Remediation Guide, p. 1–3",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-thyroid-dog",
  "topic": "Reference · Endocrine",
  "q": "What thyroid panel pattern supports primary canine hypothyroidism?",
  "back": "TT4 ↓, free T4 ↓, cTSH ↑.",
  "why": "Loss of thyroid hormone feedback can increase TSH. Nonthyroidal illness and medications can lower T4; no single test establishes every case.",
  "source": "Exam 4 CP Master Summary, p. 1–2",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-thyroid-cat",
  "topic": "Reference · Endocrine",
  "q": "Why can treatment of feline hyperthyroidism unmask CKD?",
  "back": "Treatment reduces thyroid-associated hyperfiltration; muscle wasting can also mask creatinine elevation.",
  "why": "Reassess creatinine, urine concentration and renal status before and after thyroid control.",
  "source": "Exam 4 CP Master Summary, p. 1–2",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-dka-k",
  "topic": "Reference · Endocrine",
  "q": "Why can DKA have normal/high serum potassium despite total-body potassium depletion?",
  "back": "Insulin deficiency and other shifts move K out of cells while urinary/GI losses deplete total-body stores.",
  "why": "Osmotic diuresis and dehydration contribute; serum potassium is not a direct measure of total stores.",
  "source": "Exam 4 CP Master Summary, p. 1–2",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-dka-ag",
  "topic": "Reference · Endocrine",
  "q": "What acid–base pattern is typical of DKA?",
  "back": "High anion gap metabolic acidosis.",
  "why": "Ketoacids consume bicarbonate and increase unmeasured anions. Interpret ketones, glucose and blood gas together.",
  "source": "Exam 4 CP Master Summary, p. 1–2",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-lipidosis",
  "topic": "Reference · Chemistry",
  "q": "Feline hepatic lipidosis: characteristic ALP/GGT relationship?",
  "back": "ALP markedly increased with normal or relatively less increased GGT.",
  "why": "Compare with anorexia/weight loss, bilirubin and imaging; this pattern supports but does not prove lipidosis.",
  "source": "Exam 4 CP Master Summary, p. 1–2",
  "exams": [],
  "reference": true
 },
 {
  "id": "ref-final-nak27",
  "topic": "Reference · Endocrine",
  "q": "Course Na:K ratio raising suspicion for Addison's?",
  "back": "<27; <19 is highly associated.",
  "why": "Not diagnostic. Other electrolyte disorders can lower the ratio. Confirm suspected hypoadrenocorticism with ACTH stimulation.",
  "source": "Exam 4 updated master guide · course synthesis",
  "reference": true,
  "exams": []
 },
 {
  "id": "ref-final-dex-time",
  "topic": "Reference · Endocrine",
  "q": "Course dexamethasone suppression test sampling times?",
  "back": "Baseline, 4 h, 8 h.",
  "why": "Assess cortisol suppression at each time; 8 h is particularly important for screening interpretation.",
  "source": "Exam 4 adrenal lecture transcript + remediation guide",
  "reference": true,
  "exams": []
 },
 {
  "id": "ref-final-dex-cut",
  "topic": "Reference · Endocrine",
  "q": "Typical course cortisol suppression cutoff after dexamethasone?",
  "back": "<1.4 µg/dL (lab dependent).",
  "why": "The transcript contains a unit transcription error; the surrounding cortisol discussion uses µg/dL. Use assay-specific decision limits.",
  "source": "Exam 4 adrenal lecture transcript + remediation guide",
  "reference": true,
  "exams": []
 },
 {
  "id": "ref-final-dex-cat",
  "topic": "Reference · Endocrine",
  "q": "Why does the course use a higher dexamethasone dose in cats than dogs?",
  "back": "Cats are relatively resistant to suppression at the canine low dose.",
  "why": "The lecture describes roughly 10-fold higher feline dose and 15–20% of cats failing to suppress with the canine low dose. Follow species-specific protocol.",
  "source": "Exam 4 adrenal lecture transcript + remediation guide",
  "reference": true,
  "exams": []
 },
 {
  "id": "ref-final-hhs-glu",
  "topic": "Reference · Endocrine",
  "q": "Course HHS glucose threshold?",
  "back": ">600 mg/dL.",
  "why": "Interpret with marked hyperosmolality, dehydration, little ketosis and acid-base status.",
  "source": "Exam 4 updated master guide · course synthesis",
  "reference": true,
  "exams": []
 },
 {
  "id": "ref-final-hhs-osm",
  "topic": "Reference · Endocrine",
  "q": "Course HHS osmolality threshold?",
  "back": ">350 mOsm/kg.",
  "why": "Severe hyperosmolality causes cellular water loss and neurologic dysfunction. These are course criteria, not universal diagnostic requirements.",
  "source": "Exam 4 updated master guide · course synthesis",
  "reference": true,
  "exams": []
 },
 {
  "id": "ref-final-hhs-ph",
  "topic": "Reference · Endocrine",
  "q": "Course HHS pH and bicarbonate pattern?",
  "back": "pH >7.3; HCO₃⁻ >15 mmol/L.",
  "why": "Minimal ketosis/acidosis distinguishes classic HHS from DKA; overlap exists.",
  "source": "Exam 4 updated master guide · course synthesis",
  "reference": true,
  "exams": []
 },
 {
  "id": "ref-final-hypoglycemia",
  "topic": "Reference · Endocrine",
  "q": "Course glucose level below which hypoglycemic signs become increasingly likely?",
  "back": "<60 mg/dL.",
  "why": "Signs depend on severity and rate of fall. Confirm true hypoglycemia and check sample handling.",
  "source": "Exam 4 updated master guide · course synthesis",
  "reference": true,
  "exams": []
 },
 {
  "id": "ref-final-be",
  "topic": "Reference · Acid–Base",
  "q": "What does base excess help assess on a blood gas?",
  "back": "Metabolic contribution to acid–base status.",
  "why": "Negative BE suggests a metabolic acidifying contribution; positive BE a metabolic alkalinizing contribution. Interpret with pH, pCO₂ and bicarbonate.",
  "source": "Exam 4 blood gas lecture, slides 13–19",
  "reference": true,
  "exams": []
 },
 {
  "id": "ref-final-arterial",
  "topic": "Reference · Acid–Base",
  "q": "Which sample is needed to assess pulmonary oxygenation with pO₂?",
  "back": "Arterial blood.",
  "why": "Venous pO₂ reflects tissue extraction and cannot substitute for arterial oxygenation. Venous pCO₂ also has a different RI.",
  "source": "Exam 4 blood gas lecture, slides 13–19",
  "reference": true,
  "exams": []
 },
 {
  "id": "ref-final-emia",
  "topic": "Reference · Acid–Base",
  "q": "Acidemia versus acidosis?",
  "back": "Acidemia = measured low blood pH; acidosis = acidifying process.",
  "why": "A mixed disorder can contain acidosis even with normal or elevated net pH.",
  "source": "Exam 4 blood gas lecture, slides 13–19",
  "reference": true,
  "exams": []
 },
 {
  "id": "ref-final-tco2",
  "topic": "Reference · Acid–Base",
  "q": "Is chemistry TCO₂ the same as blood gas pCO₂?",
  "back": "No; TCO₂ approximates bicarbonate, pCO₂ is gas partial pressure.",
  "why": "TCO₂ helps assess metabolic acid-base status; pCO₂ assesses ventilation.",
  "source": "Exam 4 blood gas lecture, slides 13–19",
  "reference": true,
  "exams": []
 },
 {
  "id": "ref-final-osm-formula",
  "topic": "Reference · Acid–Base",
  "q": "Common calculated total osmolality formula with glucose and BUN in mg/dL?",
  "back": "2 × Na + glucose/18 + BUN/2.8 (approximate).",
  "why": "**Supplemental formula, not a verified course convention.** Some veterinary formulas include K; use the formula specified in your case. Effective osmolality excludes urea.",
  "source": "Supplemental physiology; formula convention labeled",
  "reference": true,
  "exams": []
 },
 {
  "id": "ref-final-ketones",
  "topic": "Reference · Endocrine",
  "q": "Which ketone is missed by standard urine nitroprusside testing?",
  "back": "β-hydroxybutyrate.",
  "why": "The course UA lecture lists acetoacetate/acetone detection. β-hydroxybutyrate may predominate in DKA, so urine ketones can underestimate severity.",
  "source": "2026 Urinalysis L27–28",
  "reference": true,
  "exams": []
 }
];
const exam4MasteryCards=[
 {
  "id": "exam4-mastery-ab-01",
  "topic": "Exam 4 Mastery · Acid–Base",
  "q": "Dog with profuse diarrhea: HCO₃ 12 (16–25), corrected Cl 128 (105–120), AG 20 (15–25). Which mechanism best explains the metabolic disturbance?",
  "options": [
   "Loss of bicarbonate with relative chloride retention",
   "Accumulation of unmeasured ketoacids",
   "Loss of gastric hydrochloric acid",
   "Primary CO₂ retention"
  ],
  "correct": 0,
  "why": "**Normal physiology:** Chloride and bicarbonate help balance extracellular charge.\n\n**Disease:** Diarrheal bicarbonate loss lowers HCO₃, and chloride becomes relatively increased without a large rise in unmeasured anions. This is secretional (normal-gap, hyperchloremic) metabolic acidosis. A blood gas is required to describe net pH.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-ab-02",
  "topic": "Exam 4 Mastery · Acid–Base",
  "q": "Dog in shock: Na 145, K 4, Cl 108, HCO₃ 10 (all mEq/L); course AG RI 15–25. Which result and mechanism fit?",
  "options": [
   "31; gastric acid loss",
   "31; bicarbonate loss alone",
   "20; unmeasured anion accumulation",
   "31; accumulation of unmeasured acids"
  ],
  "correct": 3,
  "why": "**Calculation:** (145 + 4) − (108 + 10) = 31. This exceeds the supplied RI.\n\n**Mechanism:** Lactate and other unmeasured anions accumulate as bicarbonate buffers added acid. Shock makes lactic acidosis plausible; measure lactate rather than assuming it is the only cause.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-ab-03",
  "topic": "Exam 4 Mastery · Acid–Base",
  "q": "Vomiting dog: Na 130, Cl 98, HCO₃ 31; normal Na midpoint 145, Cl RI 105–120. Corrected chloride is closest to what?",
  "options": [
   "88 mEq/L; relatively low",
   "109 mEq/L; within RI",
   "130 mEq/L; relatively high",
   "145 mEq/L; within RI"
  ],
  "correct": 1,
  "why": "**Calculation:** 98 × (145/130) = 109.3.\n\nRaw chloride is low, but corrected chloride is normal. Sodium-associated water balance may explain the low measured Cl. Elevated bicarbonate still needs interpretation; do not label chloride depletion solely from raw Cl.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-ab-04",
  "topic": "Exam 4 Mastery · Acid–Base",
  "q": "Dog with gastric outflow obstruction: Na 145, Cl 82, HCO₃ 36 (16–25). What is the expected primary chemistry process?",
  "options": [
   "Secretional metabolic acidosis",
   "Titrational metabolic acidosis",
   "Metabolic alkalosis from acid loss",
   "Primary respiratory alkalosis"
  ],
  "correct": 2,
  "why": "**Mechanism:** Loss or sequestration of gastric HCl reduces extracellular chloride and acid, leaving relative bicarbonate excess. Volume depletion and potassium loss can maintain the alkalosis.\n\n**Clinical connection:** Corrected Cl, hydration and blood gas help confirm the pattern.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-ab-05",
  "topic": "Exam 4 Mastery · Acid–Base",
  "q": "Blood gas: pH 7.25 (7.35–7.45), pCO₂ 25 (29–42), HCO₃ 11 (16–25). Which broad interpretation fits?",
  "options": [
   "Primary respiratory alkalosis without compensation",
   "Primary metabolic acidosis with a respiratory alkalinizing response",
   "Primary metabolic alkalosis with respiratory compensation",
   "Mixed respiratory and metabolic acidosis"
  ],
  "correct": 1,
  "why": "Low pH identifies acidemia. Low HCO₃ explains it; low CO₂ opposes it through hyperventilation. This direction is consistent with respiratory compensation. Quantitative adequacy requires the relevant species/sample compensation convention.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-ab-06",
  "topic": "Exam 4 Mastery · Acid–Base",
  "q": "Blood gas: pH 7.13, pCO₂ 60, HCO₃ 19; for this case RI pH 7.35–7.45, pCO₂ 29–42, HCO₃ 22–26. Which pattern is most concerning?",
  "options": [
   "Simple respiratory alkalosis",
   "Compensated metabolic alkalosis",
   "Mixed respiratory and metabolic acidosis",
   "Simple metabolic acidosis with appropriate hyperventilation"
  ],
  "correct": 2,
  "why": "CO₂ is high and bicarbonate is low: both changes acidify blood. The expected compensatory response to metabolic acidosis would LOWER CO₂; the response to respiratory acidosis would raise bicarbonate. Both primary processes may coexist.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-ab-07",
  "topic": "Exam 4 Mastery · Acid–Base",
  "q": "Blood gas: pH 7.41, pCO₂ 20, HCO₃ 12 (dog RI pCO₂ 29–42, HCO₃ 16–25). What should you conclude?",
  "options": [
   "Normal pH excludes any acid–base process",
   "Pure metabolic alkalosis",
   "Pure respiratory acidosis",
   "Opposing processes; evaluate for mixed disease"
  ],
  "correct": 3,
  "why": "Low CO₂ is alkalinizing and low bicarbonate acidifying. A nearly normal pH can conceal major opposing abnormalities. Evaluate expected compensation using the case's species and sample type before labeling the final disorder.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-ab-08",
  "topic": "Exam 4 Mastery · Acid–Base",
  "q": "A chronically coughing dog has pH 7.29, pCO₂ 65, HCO₃ 30 (case RI 16–25). Which direction best fits?",
  "options": [
   "Respiratory acidosis with metabolic alkalinizing compensation",
   "Metabolic acidosis with respiratory compensation",
   "Respiratory alkalosis with bicarbonate retention",
   "Metabolic alkalosis with normal ventilation"
  ],
  "correct": 0,
  "why": "Elevated CO₂ explains acidemia. Increased bicarbonate opposes the respiratory acid burden and can reflect renal compensation during chronic hypoventilation. Assess chronology and expected magnitude.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-ab-09",
  "topic": "Exam 4 Mastery · Acid–Base",
  "q": "A Holstein has pH 7.61, pCO₂ 61, HCO₃ >60, Cl 63, lactate 8.1 and acidic urine. Which broad pattern is most important?",
  "options": [
   "Lactic acidosis alone",
   "Primary respiratory acidosis alone",
   "Severe metabolic alkalosis with possible concurrent acidifying process",
   "Normal compensation with no primary disturbance"
  ],
  "correct": 2,
  "why": "**Course case:** Severe alkalemia with markedly increased HCO₃ indicates metabolic alkalosis, commonly associated with GI chloride sequestration. Increased pCO₂ is alkalosis-opposing. High lactate suggests a concurrent acidifying mechanism despite alkalemia. Volume/chloride depletion can produce paradoxical aciduria. Use the case-specific bovine intervals.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-ab-10",
  "topic": "Exam 4 Mastery · Acid–Base",
  "q": "Two samples from the same dog differ: the one left exposed to air has lower CO₂ and higher pH. Best explanation?",
  "options": [
   "CO₂ diffused out of the sample",
   "Ongoing cellular oxygen consumption alone",
   "Excess potassium-EDTA increased CO₂",
   "Renal bicarbonate retention occurred in the syringe"
  ],
  "correct": 0,
  "why": "CO₂ equilibrates toward ambient air, lowering carbonic acid and raising pH. Sample pO₂ tends toward ambient equilibrium. Repeat an anaerobically collected, promptly analyzed sample if results are suspect.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-ab-11",
  "topic": "Exam 4 Mastery · Acid–Base",
  "q": "A sealed blood gas syringe is left unprocessed. Which change best supports ongoing cellular metabolism?",
  "options": [
   "pO₂ rises and pH rises",
   "pO₂ falls and pH falls",
   "pCO₂ falls and pH rises",
   "pH remains unchanged as cells stop metabolism"
  ],
  "correct": 1,
  "why": "Cells remain alive after collection and consume oxygen while generating CO₂ and acids. This can mimic or exaggerate hypoxemia/acidemia. The remediation guide emphasizes immediate analysis.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-ab-12",
  "topic": "Exam 4 Mastery · Acid–Base",
  "q": "An acidemic patient has decreased bicarbonate and increased pCO₂. What is the error in calling the high pCO₂ compensation?",
  "options": [
   "CO₂ is the metabolic base",
   "Compensation always raises pH above normal",
   "Bicarbonate cannot decrease in acidemia",
   "High CO₂ worsens, rather than opposes, metabolic acidosis"
  ],
  "correct": 3,
  "why": "Respiratory compensation for metabolic acidosis requires CO₂ removal. Retaining CO₂ adds a respiratory acidifying process. Opposite-system change must oppose the primary disturbance, not worsen it.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-en-01",
  "topic": "Exam 4 Mastery · Endocrine",
  "q": "Dog with PU/PD and compatible HAC findings: dexamethasone cortisol baseline 4.0, 4 h 0.5, 8 h 3.4 µg/dL; suppression cutoff <1.4. Interpret.",
  "options": [
   "Sustained normal suppression",
   "Escape pattern supporting PDH in context",
   "Flat ACTH stimulation response",
   "Definitive functional adrenal neoplasia"
  ],
  "correct": 1,
  "why": "**Graph in numbers:** 4.0 → 0.5 → 3.4. Cortisol initially suppresses, then escapes. This can support pituitary-dependent HAC in a compatible patient. Nonadrenal disease can confound testing; interpret the full clinical picture.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-en-02",
  "topic": "Exam 4 Mastery · Endocrine",
  "q": "Dog with compatible HAC signs: dex cortisol 4.2 → 4.0 → 4.1 µg/dL at baseline/4/8 h (suppression <1.4). What can you infer?",
  "options": [
   "Failure to suppress proves PDH",
   "Failure to suppress proves adrenal neoplasia",
   "Normal suppression excludes HAC",
   "Failure to suppress supports HAC but does not localize cause"
  ],
  "correct": 3,
  "why": "Persistent cortisol despite dexamethasone supports abnormal feedback suppression in context. This pattern does not distinguish pituitary-dependent from functional adrenal neoplasia; endogenous ACTH and imaging can help localize.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-en-03",
  "topic": "Exam 4 Mastery · Endocrine",
  "q": "A dog has baseline cortisol 3.5, 4 h 0.4, 8 h 0.5 µg/dL after dexamethasone. Which pattern is demonstrated?",
  "options": [
   "Sustained suppression",
   "Escape at 8 hours",
   "Failure to suppress",
   "Exaggerated ACTH response"
  ],
  "correct": 0,
  "why": "Both post-dexamethasone values are below the course typical threshold of 1.4. This is the expected suppression pattern. Interpret test performance and clinical context rather than claiming absolute exclusion.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-en-04",
  "topic": "Exam 4 Mastery · Endocrine",
  "q": "A vomiting dog with Na 138, K 4.8 and basal cortisol 1.1 µg/dL has no obvious electrolyte pattern. Next interpretation?",
  "options": [
   "Addison's confirmed without further tests",
   "Normal potassium rules out Addison's",
   "ACTH stimulation is indicated if suspicion persists",
   "Low cortisol establishes secondary Addison's"
  ],
  "correct": 2,
  "why": "A resting cortisol below 2 is a screening result, not diagnostic. Atypical primary or secondary hypoadrenocorticism may lack classic electrolyte changes. ACTH stimulation assesses cortisol reserve.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-en-05",
  "topic": "Exam 4 Mastery · Endocrine",
  "q": "A dog with chronic glucocorticoid exposure has a pot belly and thin skin but a flat ACTH response. Mechanism?",
  "options": [
   "Autonomous cortisol-producing adrenal tumor proven",
   "Exogenous steroid excess with suppressed endogenous adrenal function",
   "Primary mineralocorticoid excess",
   "Normal adrenal response to chronic stress"
  ],
  "correct": 1,
  "why": "Exogenous glucocorticoids produce Cushingoid effects while suppressing CRH/ACTH, causing adrenal cortical atrophy. The adrenal may not respond to ACTH even though the animal has glucocorticoid-excess signs.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-en-06",
  "topic": "Exam 4 Mastery · Endocrine",
  "q": "A dog with established spontaneous HAC has low endogenous ACTH. Which mechanism is favored?",
  "options": [
   "Pituitary-dependent HAC",
   "Iatrogenic HAC from prednisone",
   "Ectopic ACTH secretion",
   "Functional adrenal neoplasia"
  ],
  "correct": 3,
  "why": "Autonomous adrenal cortisol produces negative feedback at the pituitary. PDH more often has normal-to-increased ACTH. Endogenous ACTH localizes established HAC and needs correctly handled frozen EDTA plasma.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-en-07",
  "topic": "Exam 4 Mastery · Endocrine",
  "q": "Dog with shock, bradycardia, Na 123, K 7.8. Na:K is approximately 15.8. Best conclusion?",
  "options": [
   "Typical primary Addison's is a major differential; confirm with ACTH stimulation",
   "Ratio alone definitively proves Addison's",
   "Secondary Addison's invariably causes severe hyperkalemia",
   "Hyperkalemia rules out hypoadrenocorticism"
  ],
  "correct": 0,
  "why": "Low aldosterone impairs sodium retention and potassium excretion. Severe hypovolemia and hyperkalemia explain shock and possible bradycardia. Ratio <19 is strongly associated in the course framework but not diagnostic; renal/postrenal disease can mimic it.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-en-08",
  "topic": "Exam 4 Mastery · Endocrine",
  "q": "A clinician requests an add-on endogenous ACTH from routine stored serum. Which concern is most important?",
  "options": [
   "ACTH is stable in all samples",
   "Serum is required and freezing destroys ACTH",
   "The correct carefully handled frozen EDTA plasma is required",
   "Endogenous ACTH should be measured only after dexamethasone"
  ],
  "correct": 2,
  "why": "ACTH is unstable and requires an appropriate sample/handling protocol. It helps differentiate causes of established HAC, not screen indiscriminately. Verify the reference laboratory's requirements.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-en-09",
  "topic": "Exam 4 Mastery · Endocrine",
  "q": "Obese diabetic cat: glucose 780 mg/dL, osmolality 370 mOsm/kg, pH 7.36, HCO₃ 19, minimal ketones, severe dehydration. Best course pattern?",
  "options": [
   "Classic DKA with severe ketotic acidosis",
   "Hyperosmolar hyperglycemic state",
   "Insulinoma",
   "Transient stress hyperglycemia alone"
  ],
  "correct": 1,
  "why": "**Course HHS:** glucose >600, osmolality >350, pH >7.3, HCO₃ >15, little ketosis and profound dehydration. Hyperosmolality and volume depletion explain altered mentation. HHS and DKA can overlap; emergency evaluation is required.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-en-10",
  "topic": "Exam 4 Mastery · Endocrine",
  "q": "Diabetic dog: glucose 480, positive ketones, low bicarbonate and increased AG. Which mechanism distinguishes this from classic HHS?",
  "options": [
   "Marked ketone production consuming bicarbonate",
   "Suppression of glucagon by excess insulin",
   "Isolated respiratory CO₂ retention",
   "Hyperosmolality without metabolic acid accumulation"
  ],
  "correct": 0,
  "why": "Insulin deficiency promotes lipolysis and hepatic ketogenesis. Ketoacids consume bicarbonate and increase AG, creating titrational acidosis. HHS has disproportionate hyperosmolality with little ketosis in the classic course pattern.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-en-11",
  "topic": "Exam 4 Mastery · Endocrine",
  "q": "Dog with DKA has serum K 5.2 (RI 3.8–5.4) despite osmotic diuresis. Why can total-body K still be low?",
  "options": [
   "Serum K measures total-body stores directly",
   "Insulin deficiency drives all potassium into cells",
   "K is retained because glomerular filtration always increases",
   "Extracellular shifts mask losses through urine and GI tract"
  ],
  "correct": 3,
  "why": "Insulin normally promotes cellular K uptake. Insulin deficiency and metabolic derangements can increase extracellular K while osmotic diuresis and vomiting deplete whole-body stores. Normal serum concentration does not establish adequate stores.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-en-12",
  "topic": "Exam 4 Mastery · Endocrine",
  "q": "Frightened cat has glucose 240 mg/dL, no glucosuria, normal fructosamine and no persistent PU/PD. Most likely interpretation?",
  "options": [
   "Established DKA",
   "Transient stress hyperglycemia",
   "Confirmed chronic diabetes mellitus",
   "Hyperosmolar hyperglycemic state"
  ],
  "correct": 1,
  "why": "Catecholamines/cortisol can transiently raise glucose. Fructosamine reflects roughly 2–3 weeks of exposure, so normal fructosamine supports a short-lived increase in context. Repeat glucose and assess compatible signs.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-en-13",
  "topic": "Exam 4 Mastery · Endocrine",
  "q": "Dog with severe systemic illness has low TT4 but no characteristic hypothyroid phenotype. Most appropriate next interpretation?",
  "options": [
   "Primary hypothyroidism confirmed",
   "Secondary hypothyroidism confirmed",
   "Consider nonthyroidal illness or drug effects before diagnosis",
   "Low TT4 proves thyroid gland destruction"
  ],
  "correct": 2,
  "why": "Systemic illness and drugs alter thyroid hormone concentrations without primary thyroid failure. Use clinical history, fT4/cTSH as appropriate and reassessment. Low TT4 alone is not diagnostic.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-en-14",
  "topic": "Exam 4 Mastery · Endocrine",
  "q": "Thin hyperthyroid cat has high-normal creatinine before treatment. Why reassess kidneys after thyroid control?",
  "options": [
   "Reduced GFR after treatment may reveal previously masked renal dysfunction",
   "Thyroid hormone directly destroys all renal tubules",
   "Treatment always produces postrenal obstruction",
   "High-normal creatinine excludes CKD"
  ],
  "correct": 0,
  "why": "Hyperthyroidism can raise renal blood flow/GFR while muscle wasting reduces creatinine production. Treatment can reduce hyperfiltration, revealing underlying kidney dysfunction.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-min-01",
  "topic": "Exam 4 Mastery · Minerals",
  "q": "Dog with elevated iCa, low phosphorus, PTH inappropriately normal and negative PTHrP. Best mechanism?",
  "options": [
   "Hypoparathyroidism",
   "Vitamin D deficiency",
   "Primary hyperparathyroidism",
   "Protein-bound calcium increase only"
  ],
  "correct": 2,
  "why": "PTH should be suppressed in true hypercalcemia. An inappropriately normal or high value supports autonomous PTH activity. PTH increases Ca and promotes phosphate excretion; assess assay and imaging.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-min-02",
  "topic": "Exam 4 Mastery · Minerals",
  "q": "Dog with lymphoma, increased iCa, low phosphorus, suppressed PTH and increased PTHrP. Best mechanism?",
  "options": [
   "Humoral hypercalcemia of malignancy",
   "Primary hypoparathyroidism",
   "Renal phosphate retention alone",
   "Physiologic skeletal growth"
  ],
  "correct": 0,
  "why": "Tumor-derived PTHrP mimics PTH effects, increasing Ca and promoting phosphaturia. Elevated Ca suppresses endogenous PTH. The pattern supports HHM in context.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-min-03",
  "topic": "Exam 4 Mastery · Minerals",
  "q": "Dog with granulomatous fungal disease has increased iCa and phosphorus. Which mechanism explains both increases?",
  "options": [
   "PTH-driven renal phosphate wasting",
   "Loss of albumin binding sites",
   "Suppression of intestinal mineral absorption",
   "Macrophage-associated active vitamin D production"
  ],
  "correct": 3,
  "why": "Activated macrophages may produce calcitriol, increasing intestinal absorption of Ca and P. Phosphorus is variable clinically; the paired increase is a course clue, not an obligatory finding.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-min-04",
  "topic": "Exam 4 Mastery · Minerals",
  "q": "Dog with tetany has decreased iCa, increased phosphorus and low PTH. Which physiological change explains phosphorus?",
  "options": [
   "Increased PTH-mediated phosphaturia",
   "Reduced PTH-mediated phosphate excretion",
   "Loss of all dietary phosphorus absorption",
   "Increased bone ALP activity alone"
  ],
  "correct": 1,
  "why": "PTH normally decreases proximal tubular phosphate reabsorption. With deficient PTH, phosphate excretion decreases while calcium support is impaired.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-min-05",
  "topic": "Exam 4 Mastery · Minerals",
  "q": "Dog with muscle necrosis has very high CK and high P, but creatinine is within RI. Which mechanism deserves priority?",
  "options": [
   "Cellular phosphate release",
   "Confirmed chronic renal failure",
   "PTH excess causing phosphate retention",
   "Physiologic hypophosphatemia"
  ],
  "correct": 0,
  "why": "Phosphate is largely intracellular, and severe muscle injury releases it. CK supports myocyte injury. Normal creatinine does not absolutely exclude renal dysfunction; evaluate the complete panel and sample quality.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-min-06",
  "topic": "Exam 4 Mastery · Minerals",
  "q": "Sample shows K 9, very low Ca and Mg in a clinically stable dog; repeat collection history reveals possible tube contamination. Best initial concern?",
  "options": [
   "Primary hyperparathyroidism",
   "Isolated vitamin D excess",
   "Potassium-EDTA contamination",
   "Pure stress leukogram"
  ],
  "correct": 2,
  "why": "Potassium EDTA adds potassium and chelates Ca and Mg, creating a characteristic discordant pattern. Confirm promptly with a correctly collected specimen; dangerous true hyperkalemia must not be dismissed.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-min-07",
  "topic": "Exam 4 Mastery · Minerals",
  "q": "Dog with multiple myeloma has high total Ca, high globulins and normal iCa. What explains the discrepancy?",
  "options": [
   "Definite true ionized hypercalcemia",
   "PTH deficiency raises calcium binding",
   "All calcium is ionized",
   "Increased protein-associated calcium or assay interference"
  ],
  "correct": 3,
  "why": "Total Ca includes protein-associated calcium. Hyperproteinemia can alter total Ca without increasing biologically active iCa. Interpret the measured iCa rather than diagnosing true hypercalcemia from total Ca alone.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-min-08",
  "topic": "Exam 4 Mastery · Minerals",
  "q": "Cow soon after calving is weak and recumbent; another grazing cow has tremors and seizures. Which mineral patterns best distinguish milk fever and grass tetany?",
  "options": [
   "Milk fever: Mg high; grass tetany: Ca high",
   "Milk fever: Ca low; grass tetany: Mg low",
   "Milk fever: phosphorus high only; grass tetany: Na high",
   "Both invariably have high iCa"
  ],
  "correct": 1,
  "why": "Milk fever reflects increased calcium demand around lactation. Grass tetany reflects magnesium depletion and can also lower calcium. Clinical signs and measured minerals help separate them.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-chem-01",
  "topic": "Exam 4 Mastery · Integrated Chemistry",
  "q": "Dog with chronic diarrhea, albumin and globulins low, cholesterol low, UPC 0.2. Which process fits best?",
  "options": [
   "Selective glomerular loss",
   "Dehydration",
   "Protein-losing enteropathy",
   "Monoclonal gammopathy"
  ],
  "correct": 2,
  "why": "GI protein loss can reduce both protein fractions and may reduce cholesterol. Low UPC argues against marked renal protein loss in this case. Evaluate GI disease, hemorrhage and other causes.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-chem-02",
  "topic": "Exam 4 Mastery · Integrated Chemistry",
  "q": "Dog with marked persistent UPC 4.5, inactive sediment, albumin low, cholesterol high and ascites. Which syndrome fits?",
  "options": [
   "Nephrotic syndrome",
   "Pure dehydration",
   "Isolated steroid enzyme induction",
   "Simple hepatocellular leakage"
  ],
  "correct": 0,
  "why": "Glomerular protein loss lowers albumin and oncotic pressure; edema/ascites develops. Altered lipoprotein metabolism contributes to hypercholesterolemia. The four classic features are present.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-chem-03",
  "topic": "Exam 4 Mastery · Integrated Chemistry",
  "q": "Cat with anorexia and weight loss has ALP markedly increased but GGT relatively normal. Which pattern should you consider?",
  "options": [
   "Isolated skeletal muscle injury",
   "Primary renal azotemia proven",
   "Steroid ALP induction as in dogs",
   "Feline hepatic lipidosis"
  ],
  "correct": 3,
  "why": "Feline hepatic lipidosis often produces disproportionate ALP elevation relative to GGT. Interpret with history, imaging and other tests; the pattern is suggestive, not pathognomonic.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-chem-04",
  "topic": "Exam 4 Mastery · Integrated Chemistry",
  "q": "Traumatized dog has AST 600 (15–52), CK 10,000 (55–309), mild ALT increase. What is the best interpretation?",
  "options": [
   "Severe hepatocellular necrosis",
   "Muscle injury is a major AST source",
   "Hemolysis raising AST and CK",
   "Cholestasis from trauma"
  ],
  "correct": 1,
  "why": "AST is found in muscle and liver. Large CK elevation after trauma supports muscle injury. Concurrent hepatic injury is still possible; assess ALT and hepatic functional markers.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-chem-05",
  "topic": "Exam 4 Mastery · Integrated Chemistry",
  "q": "Dog with low glucose, BUN, albumin and cholesterol but mildly increased ALT. What concern should not be missed?",
  "options": [
   "Reduced hepatic functional capacity or portal bypass",
   "Normal hepatic function because ALT is only mild",
   "Pure muscle necrosis",
   "Isolated dehydration"
  ],
  "correct": 0,
  "why": "GUAC reflects metabolic and synthetic roles of the liver. ALT measures leakage from injured cells, not functional capacity. Reduced hepatocyte mass or portal bypass can impair function with little leakage enzyme elevation.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-chem-06",
  "topic": "Exam 4 Mastery · Integrated Chemistry",
  "q": "Dehydrated azotemic dog has USG 1.045 before fluids, no obstruction and renal values improve after rehydration. Best mechanism?",
  "options": [
   "Postrenal obstruction proven",
   "Irreversible renal failure proven",
   "Prerenal hypoperfusion is strongly supported",
   "Isosthenuric renal azotemia"
  ],
  "correct": 2,
  "why": "Reduced perfusion lowers GFR, increasing urea/creatinine. Appropriately concentrated urine and response to fluids support a prerenal component. Concurrent renal disease is still possible.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-chem-07",
  "topic": "Exam 4 Mastery · Integrated Chemistry",
  "q": "Cat has severe azotemia, hyperkalemia and metabolic acidosis with stranguria and a distended bladder. Which cause is most urgent to consider?",
  "options": [
   "Primary hypothyroidism",
   "Postrenal obstruction",
   "Pure hepatic synthetic failure",
   "Isolated glomerular albumin loss"
  ],
  "correct": 1,
  "why": "Obstruction impairs urine outflow and solute excretion. Retained potassium and acids can produce dangerous systemic abnormalities. Physical exam and imaging are essential to distinguish postrenal disease.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-chem-08",
  "topic": "Exam 4 Mastery · Integrated Chemistry",
  "q": "A dog with HAC-compatible signs has neutrophilia, lymphopenia and marked toxic neutrophil change. What should you avoid?",
  "options": [
   "Calling the lymphopenia a stress change",
   "Checking the liver enzyme pattern",
   "Looking for a concurrent infection",
   "Calling it all a steroid response"
  ],
  "correct": 3,
  "why": "A classic stress leukogram generally lacks toxic change. Toxic neutrophil change raises concern for inflammation and accelerated marrow production. HAC and infection/inflammation can coexist.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-chem-09",
  "topic": "Exam 4 Mastery · Integrated Chemistry",
  "q": "Dog with heme-positive dark urine, few RBCs on sediment, red-brown supernatant after centrifugation and very high CK. Which pigment is favored?",
  "options": [
   "Myoglobin",
   "Intact RBCs only",
   "Conjugated bilirubin",
   "Urochrome alone"
  ],
  "correct": 0,
  "why": "Myoglobin released from damaged muscle remains in the urine supernatant. Heme pad reacts with myoglobin and hemoglobin; marked CK supports muscle origin. Hemolysis remains a differential depending on plasma and CBC.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-chem-10",
  "topic": "Exam 4 Mastery · Integrated Chemistry",
  "q": "Dog with mild high total Ca and marked hypoalbuminemia? What measurement best resolves the true biologically active calcium status?",
  "options": [
   "Corrected chloride",
   "Serum CK",
   "Ionized calcium",
   "Urine specific gravity"
  ],
  "correct": 2,
  "why": "Protein binding influences total Ca. Direct iCa measurement assesses the biologically active fraction. Avoid applying unreliable albumin-correction equations to veterinary calcium results.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-chem-11",
  "topic": "Exam 4 Mastery · Integrated Chemistry",
  "q": "Dog with low Na and low Cl in proportion, normal corrected Cl, and normal bicarbonate. Which primary clue is most appropriate?",
  "options": [
   "Selective chloride loss from vomiting",
   "A water/sodium problem, not chloride loss",
   "A high anion gap acidosis",
   "A hyperchloremic metabolic acidosis"
  ],
  "correct": 1,
  "why": "Na and Cl often move together with water balance. Corrected chloride helps identify disproportionate chloride changes. The available chemistry does not establish a specific primary acid-base disorder.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 },
 {
  "id": "exam4-mastery-chem-12",
  "topic": "Exam 4 Mastery · Integrated Chemistry",
  "q": "A patient has high phosphorus plus azotemia, but the sample is hemolyzed and CK is markedly increased. What is the strongest reasoning?",
  "options": [
   "Reduced GFR alone",
   "Hemolysis artifact alone",
   "Muscle release alone",
   "Several mechanisms at once"
  ],
  "correct": 3,
  "why": "Renal clearance and intracellular release may contribute simultaneously. Review sample quality, CK, hydration, renal values and repeat testing. Hyperphosphatemia is not synonymous with renal failure.",
  "source": "Original application question based on Exam 4 summary, remediation guide and lecture review",
  "exams": [
   "4"
  ],
  "mastery4": true
 }
];
const acronymEntries=[{"a":"HHS","n":"Hyperosmolar hyperglycemic state","d":"Profound hyperglycemia, hyperosmolality and dehydration; classic cases have minimal ketosis.","g":"Endocrine","m":true},{"a":"HAC","n":"Hyperadrenocorticism","d":"Excess glucocorticoid activity; canine ALP elevation and stress leukogram are common.","g":"Endocrine","m":true},{"a":"DKA","n":"Diabetic ketoacidosis","d":"Insulin deficiency promotes ketogenesis and metabolic acidosis.","g":"Endocrine","m":true},{"a":"DM","n":"Diabetes mellitus","d":"Persistent hyperglycemia from impaired insulin secretion or action.","g":"Endocrine","m":true},{"a":"PDH","n":"Pituitary-dependent hyperadrenocorticism","d":"Pituitary ACTH drives adrenal cortisol secretion.","g":"Endocrine","m":true},{"a":"ACTH","n":"Adrenocorticotropic hormone","d":"Stimulates adrenal cortisol production.","g":"Endocrine","m":true},{"a":"LDDST","n":"Low-dose dexamethasone suppression test","d":"Evaluates cortisol suppression in suspected canine HAC.","g":"Endocrine","m":true},{"a":"HDDST","n":"High-dose dexamethasone suppression test","d":"Suppression may support PDH; failure to suppress does not prove an adrenal tumor.","g":"Endocrine","m":true},{"a":"UCCR","n":"Urine cortisol-to-creatinine ratio","d":"Sensitive screening test; positive results are nonspecific.","g":"Endocrine","m":true},{"a":"TSH","n":"Thyroid-stimulating hormone","d":"Interpret with thyroid hormones and clinical context.","g":"Endocrine","m":true},{"a":"T4","n":"Thyroxine","d":"Total T4 is affected by nonthyroidal illness and medications.","g":"Endocrine","m":true},{"a":"fT4","n":"Free thyroxine","d":"Unbound thyroid hormone; interpret with total T4 and clinical findings.","g":"Endocrine","m":true},{"a":"ADH","n":"Antidiuretic hormone OR adrenal-dependent hyperadrenocorticism","d":"Context matters: vasopressin conserves water; adrenal-dependent HAC involves autonomous adrenal cortisol secretion.","g":"Endocrine","m":true},{"a":"USG","n":"Urine specific gravity","d":"Estimates urine concentration; interpret with hydration and azotemia.","g":"Renal and minerals","m":true},{"a":"AKI","n":"Acute kidney injury","d":"Abrupt renal dysfunction; creatinine may lag injury.","g":"Renal and minerals","m":true},{"a":"CKD","n":"Chronic kidney disease","d":"Persistent structural or functional kidney abnormality.","g":"Renal and minerals","m":true},{"a":"GFR","n":"Glomerular filtration rate","d":"Volume of filtrate produced per unit time.","g":"Renal and minerals","m":true},{"a":"BUN","n":"Blood urea nitrogen","d":"Affected by renal clearance, protein intake and GI hemorrhage.","g":"Renal and minerals","m":true},{"a":"SDMA","n":"Symmetric dimethylarginine","d":"Filtration marker less dependent on muscle mass than creatinine.","g":"Renal and minerals","m":true},{"a":"UPC","n":"Urine protein-to-creatinine ratio","d":"Quantifies proteinuria; interpret with sediment and persistence.","g":"Renal and minerals","m":true},{"a":"PLN","n":"Protein-losing nephropathy","d":"Renal protein loss, often predominantly albumin.","g":"Renal and minerals","m":true},{"a":"PLE","n":"Protein-losing enteropathy","d":"Intestinal loss may lower both albumin and globulins.","g":"Renal and minerals","m":true},{"a":"PTH","n":"Parathyroid hormone","d":"Raises calcium and promotes renal phosphate excretion.","g":"Renal and minerals","m":true},{"a":"PTHrP","n":"Parathyroid hormone-related protein","d":"May mediate humoral hypercalcemia of malignancy.","g":"Renal and minerals","m":true},{"a":"iCa","n":"Ionized calcium","d":"Biologically active calcium fraction.","g":"Renal and minerals","m":true},{"a":"tCa","n":"Total calcium","d":"Includes ionized, protein-bound and complexed calcium.","g":"Renal and minerals","m":true},{"a":"IRIS","n":"International Renal Interest Society","d":"Provides CKD staging and AKI grading guidance.","g":"Renal and minerals","m":true},{"a":"AG","n":"Anion gap","d":"Estimates unmeasured anions; calculation conventions differ.","g":"Acid-base","m":true},{"a":"BE","n":"Base excess","d":"Positive suggests metabolic base excess; negative suggests base deficit.","g":"Acid-base","m":true},{"a":"PCO2","n":"Partial pressure of carbon dioxide","d":"Respiratory component of acid-base balance.","g":"Acid-base","m":true},{"a":"HCO3","n":"Bicarbonate","d":"Major extracellular buffer; metabolic component of acid-base assessment.","g":"Acid-base","m":true},{"a":"SID","n":"Strong ion difference","d":"Difference between strong cations and anions; affects acid-base status.","g":"Acid-base","m":true},{"a":"ALT","n":"Alanine aminotransferase","d":"Hepatocellular leakage enzyme in dogs and cats; not a direct function test.","g":"Chemistry","m":true},{"a":"AST","n":"Aspartate aminotransferase","d":"May increase with muscle or liver injury.","g":"Chemistry","m":true},{"a":"ALP","n":"Alkaline phosphatase","d":"May increase with cholestasis, induction or bone growth.","g":"Chemistry","m":true},{"a":"GGT","n":"Gamma-glutamyl transferase","d":"Supports cholestatic interpretation; species differences matter.","g":"Chemistry","m":true},{"a":"CK","n":"Creatine kinase","d":"Marker of muscle injury.","g":"Chemistry","m":true},{"a":"GLDH","n":"Glutamate dehydrogenase","d":"Hepatocellular injury marker particularly useful in large animals.","g":"Chemistry","m":true},{"a":"TBA","n":"Total bile acids","d":"May increase with impaired hepatic clearance or portal shunting.","g":"Chemistry","m":true},{"a":"PSS","n":"Portosystemic shunt","d":"Portal blood bypasses hepatic processing.","g":"Chemistry","m":true},{"a":"TP","n":"Total protein","d":"Includes albumin and globulins; assess hydration and fractions.","g":"Chemistry","m":true},{"a":"A:G","n":"Albumin-to-globulin ratio","d":"Interpret alongside absolute protein concentrations.","g":"Chemistry","m":true},{"a":"CBC","n":"Complete blood count","d":"Evaluates erythrocytes, leukocytes and platelets.","g":"Hematology and coagulation","m":false},{"a":"PCV","n":"Packed cell volume","d":"Fraction of blood occupied by packed erythrocytes.","g":"Hematology and coagulation","m":false},{"a":"HCT","n":"Hematocrit","d":"Fraction of blood volume occupied by erythrocytes.","g":"Hematology and coagulation","m":false},{"a":"RBC","n":"Red blood cell","d":"Erythrocyte; transports oxygen.","g":"Hematology and coagulation","m":false},{"a":"WBC","n":"White blood cell","d":"Leukocyte; interpret absolute differential counts.","g":"Hematology and coagulation","m":false},{"a":"MCV","n":"Mean corpuscular volume","d":"Average erythrocyte volume.","g":"Hematology and coagulation","m":false},{"a":"MCHC","n":"Mean corpuscular hemoglobin concentration","d":"Average hemoglobin concentration in erythrocytes.","g":"Hematology and coagulation","m":false},{"a":"RDW","n":"Red cell distribution width","d":"Reflects variability in erythrocyte size.","g":"Hematology and coagulation","m":false},{"a":"EPO","n":"Erythropoietin","d":"Stimulates erythroid production in marrow.","g":"Hematology and coagulation","m":false},{"a":"IMHA","n":"Immune-mediated hemolytic anemia","d":"Immune destruction of erythrocytes.","g":"Hematology and coagulation","m":false},{"a":"ITP","n":"Immune thrombocytopenia","d":"Immune-mediated platelet destruction.","g":"Hematology and coagulation","m":false},{"a":"PT","n":"Prothrombin time","d":"Evaluates extrinsic and common coagulation pathways.","g":"Hematology and coagulation","m":false},{"a":"aPTT","n":"Activated partial thromboplastin time","d":"Evaluates intrinsic and common pathways.","g":"Hematology and coagulation","m":false},{"a":"ACT","n":"Activated clotting time","d":"Whole-blood screening of intrinsic/common pathways; less sensitive than aPTT.","g":"Hematology and coagulation","m":false},{"a":"DIC","n":"Disseminated intravascular coagulation","d":"Systemic coagulation activation with variable consumption and fibrinolysis.","g":"Hematology and coagulation","m":false},{"a":"vWF","n":"von Willebrand factor","d":"Supports platelet adhesion and carries factor VIII.","g":"Hematology and coagulation","m":false},{"a":"FDP","n":"Fibrin degradation products","d":"Reflect degradation of fibrin or fibrinogen.","g":"Hematology and coagulation","m":false},{"a":"UA","n":"Urinalysis","d":"Includes physical, chemical and sediment evaluation.","g":"Urine and cytology","m":false},{"a":"UTI","n":"Urinary tract infection","d":"Interpret culture and sediment with clinical signs.","g":"Urine and cytology","m":false},{"a":"FNA","n":"Fine-needle aspiration","d":"Collects cells for cytologic evaluation.","g":"Urine and cytology","m":false},{"a":"FNAC","n":"Fine-needle aspiration cytology","d":"Microscopic evaluation of aspirated cells.","g":"Urine and cytology","m":false},{"a":"N:C","n":"Nuclear-to-cytoplasmic ratio","d":"Cell morphology criterion interpreted in context.","g":"Urine and cytology","m":false},{"a":"TNC","n":"Total nucleated cell count","d":"Helps classify body cavity fluids with protein and cytology.","g":"Urine and cytology","m":false},{"a":"TNCC","n":"Total nucleated cell count","d":"Alternate abbreviation used in fluid analysis.","g":"Urine and cytology","m":false}];
const acronymCards=[{"id":"final-acronym-001","topic":"Reference · Acronyms · Endocrine","q":"What does HHS stand for in clinical pathology?","back":"**Hyperosmolar hyperglycemic state**\n\nProfound hyperglycemia, hyperosmolality and dehydration; classic cases have minimal ketosis.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-002","topic":"Reference · Acronyms · Endocrine","q":"What does HAC stand for in clinical pathology?","back":"**Hyperadrenocorticism**\n\nExcess glucocorticoid activity; canine ALP elevation and stress leukogram are common.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-003","topic":"Reference · Acronyms · Endocrine","q":"What does DKA stand for in clinical pathology?","back":"**Diabetic ketoacidosis**\n\nInsulin deficiency promotes ketogenesis and metabolic acidosis.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-004","topic":"Reference · Acronyms · Endocrine","q":"What does DM stand for in clinical pathology?","back":"**Diabetes mellitus**\n\nPersistent hyperglycemia from impaired insulin secretion or action.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-005","topic":"Reference · Acronyms · Endocrine","q":"What does PDH stand for in clinical pathology?","back":"**Pituitary-dependent hyperadrenocorticism**\n\nPituitary ACTH drives adrenal cortisol secretion.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-006","topic":"Reference · Acronyms · Endocrine","q":"What does ACTH stand for in clinical pathology?","back":"**Adrenocorticotropic hormone**\n\nStimulates adrenal cortisol production.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-007","topic":"Reference · Acronyms · Endocrine","q":"What does LDDST stand for in clinical pathology?","back":"**Low-dose dexamethasone suppression test**\n\nEvaluates cortisol suppression in suspected canine HAC.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-008","topic":"Reference · Acronyms · Endocrine","q":"What does HDDST stand for in clinical pathology?","back":"**High-dose dexamethasone suppression test**\n\nSuppression may support PDH; failure to suppress does not prove an adrenal tumor.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-009","topic":"Reference · Acronyms · Endocrine","q":"What does UCCR stand for in clinical pathology?","back":"**Urine cortisol-to-creatinine ratio**\n\nSensitive screening test; positive results are nonspecific.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-010","topic":"Reference · Acronyms · Endocrine","q":"What does TSH stand for in clinical pathology?","back":"**Thyroid-stimulating hormone**\n\nInterpret with thyroid hormones and clinical context.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-011","topic":"Reference · Acronyms · Endocrine","q":"What does T4 stand for in clinical pathology?","back":"**Thyroxine**\n\nTotal T4 is affected by nonthyroidal illness and medications.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-012","topic":"Reference · Acronyms · Endocrine","q":"What does fT4 stand for in clinical pathology?","back":"**Free thyroxine**\n\nUnbound thyroid hormone; interpret with total T4 and clinical findings.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-013","topic":"Reference · Acronyms · Endocrine","q":"What does ADH stand for in clinical pathology?","back":"**Antidiuretic hormone OR adrenal-dependent hyperadrenocorticism**\n\nContext matters: vasopressin conserves water; adrenal-dependent HAC involves autonomous adrenal cortisol secretion.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-014","topic":"Reference · Acronyms · Renal and minerals","q":"What does USG stand for in clinical pathology?","back":"**Urine specific gravity**\n\nEstimates urine concentration; interpret with hydration and azotemia.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-015","topic":"Reference · Acronyms · Renal and minerals","q":"What does AKI stand for in clinical pathology?","back":"**Acute kidney injury**\n\nAbrupt renal dysfunction; creatinine may lag injury.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-016","topic":"Reference · Acronyms · Renal and minerals","q":"What does CKD stand for in clinical pathology?","back":"**Chronic kidney disease**\n\nPersistent structural or functional kidney abnormality.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-017","topic":"Reference · Acronyms · Renal and minerals","q":"What does GFR stand for in clinical pathology?","back":"**Glomerular filtration rate**\n\nVolume of filtrate produced per unit time.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-018","topic":"Reference · Acronyms · Renal and minerals","q":"What does BUN stand for in clinical pathology?","back":"**Blood urea nitrogen**\n\nAffected by renal clearance, protein intake and GI hemorrhage.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-019","topic":"Reference · Acronyms · Renal and minerals","q":"What does SDMA stand for in clinical pathology?","back":"**Symmetric dimethylarginine**\n\nFiltration marker less dependent on muscle mass than creatinine.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-020","topic":"Reference · Acronyms · Renal and minerals","q":"What does UPC stand for in clinical pathology?","back":"**Urine protein-to-creatinine ratio**\n\nQuantifies proteinuria; interpret with sediment and persistence.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-021","topic":"Reference · Acronyms · Renal and minerals","q":"What does PLN stand for in clinical pathology?","back":"**Protein-losing nephropathy**\n\nRenal protein loss, often predominantly albumin.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-022","topic":"Reference · Acronyms · Renal and minerals","q":"What does PLE stand for in clinical pathology?","back":"**Protein-losing enteropathy**\n\nIntestinal loss may lower both albumin and globulins.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-023","topic":"Reference · Acronyms · Renal and minerals","q":"What does PTH stand for in clinical pathology?","back":"**Parathyroid hormone**\n\nRaises calcium and promotes renal phosphate excretion.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-024","topic":"Reference · Acronyms · Renal and minerals","q":"What does PTHrP stand for in clinical pathology?","back":"**Parathyroid hormone-related protein**\n\nMay mediate humoral hypercalcemia of malignancy.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-025","topic":"Reference · Acronyms · Renal and minerals","q":"What does iCa stand for in clinical pathology?","back":"**Ionized calcium**\n\nBiologically active calcium fraction.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-026","topic":"Reference · Acronyms · Renal and minerals","q":"What does tCa stand for in clinical pathology?","back":"**Total calcium**\n\nIncludes ionized, protein-bound and complexed calcium.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-027","topic":"Reference · Acronyms · Renal and minerals","q":"What does IRIS stand for in clinical pathology?","back":"**International Renal Interest Society**\n\nProvides CKD staging and AKI grading guidance.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-028","topic":"Reference · Acronyms · Acid-base","q":"What does AG stand for in clinical pathology?","back":"**Anion gap**\n\nEstimates unmeasured anions; calculation conventions differ.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-029","topic":"Reference · Acronyms · Acid-base","q":"What does BE stand for in clinical pathology?","back":"**Base excess**\n\nPositive suggests metabolic base excess; negative suggests base deficit.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-030","topic":"Reference · Acronyms · Acid-base","q":"What does PCO2 stand for in clinical pathology?","back":"**Partial pressure of carbon dioxide**\n\nRespiratory component of acid-base balance.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-031","topic":"Reference · Acronyms · Acid-base","q":"What does HCO3 stand for in clinical pathology?","back":"**Bicarbonate**\n\nMajor extracellular buffer; metabolic component of acid-base assessment.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-032","topic":"Reference · Acronyms · Acid-base","q":"What does SID stand for in clinical pathology?","back":"**Strong ion difference**\n\nDifference between strong cations and anions; affects acid-base status.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-033","topic":"Reference · Acronyms · Chemistry","q":"What does ALT stand for in clinical pathology?","back":"**Alanine aminotransferase**\n\nHepatocellular leakage enzyme in dogs and cats; not a direct function test.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-034","topic":"Reference · Acronyms · Chemistry","q":"What does AST stand for in clinical pathology?","back":"**Aspartate aminotransferase**\n\nMay increase with muscle or liver injury.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-035","topic":"Reference · Acronyms · Chemistry","q":"What does ALP stand for in clinical pathology?","back":"**Alkaline phosphatase**\n\nMay increase with cholestasis, induction or bone growth.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-036","topic":"Reference · Acronyms · Chemistry","q":"What does GGT stand for in clinical pathology?","back":"**Gamma-glutamyl transferase**\n\nSupports cholestatic interpretation; species differences matter.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-037","topic":"Reference · Acronyms · Chemistry","q":"What does CK stand for in clinical pathology?","back":"**Creatine kinase**\n\nMarker of muscle injury.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-038","topic":"Reference · Acronyms · Chemistry","q":"What does GLDH stand for in clinical pathology?","back":"**Glutamate dehydrogenase**\n\nHepatocellular injury marker particularly useful in large animals.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-039","topic":"Reference · Acronyms · Chemistry","q":"What does TBA stand for in clinical pathology?","back":"**Total bile acids**\n\nMay increase with impaired hepatic clearance or portal shunting.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-040","topic":"Reference · Acronyms · Chemistry","q":"What does PSS stand for in clinical pathology?","back":"**Portosystemic shunt**\n\nPortal blood bypasses hepatic processing.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-041","topic":"Reference · Acronyms · Chemistry","q":"What does TP stand for in clinical pathology?","back":"**Total protein**\n\nIncludes albumin and globulins; assess hydration and fractions.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-042","topic":"Reference · Acronyms · Chemistry","q":"What does A:G stand for in clinical pathology?","back":"**Albumin-to-globulin ratio**\n\nInterpret alongside absolute protein concentrations.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["4","5"],"reference":true,"mastery4":true,"acronym":true},{"id":"final-acronym-043","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does CBC stand for in clinical pathology?","back":"**Complete blood count**\n\nEvaluates erythrocytes, leukocytes and platelets.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-044","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does PCV stand for in clinical pathology?","back":"**Packed cell volume**\n\nFraction of blood occupied by packed erythrocytes.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-045","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does HCT stand for in clinical pathology?","back":"**Hematocrit**\n\nFraction of blood volume occupied by erythrocytes.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-046","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does RBC stand for in clinical pathology?","back":"**Red blood cell**\n\nErythrocyte; transports oxygen.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-047","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does WBC stand for in clinical pathology?","back":"**White blood cell**\n\nLeukocyte; interpret absolute differential counts.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-048","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does MCV stand for in clinical pathology?","back":"**Mean corpuscular volume**\n\nAverage erythrocyte volume.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-049","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does MCHC stand for in clinical pathology?","back":"**Mean corpuscular hemoglobin concentration**\n\nAverage hemoglobin concentration in erythrocytes.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-050","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does RDW stand for in clinical pathology?","back":"**Red cell distribution width**\n\nReflects variability in erythrocyte size.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-051","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does EPO stand for in clinical pathology?","back":"**Erythropoietin**\n\nStimulates erythroid production in marrow.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-052","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does IMHA stand for in clinical pathology?","back":"**Immune-mediated hemolytic anemia**\n\nImmune destruction of erythrocytes.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-053","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does ITP stand for in clinical pathology?","back":"**Immune thrombocytopenia**\n\nImmune-mediated platelet destruction.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-054","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does PT stand for in clinical pathology?","back":"**Prothrombin time**\n\nEvaluates extrinsic and common coagulation pathways.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-055","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does aPTT stand for in clinical pathology?","back":"**Activated partial thromboplastin time**\n\nEvaluates intrinsic and common pathways.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-056","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does ACT stand for in clinical pathology?","back":"**Activated clotting time**\n\nWhole-blood screening of intrinsic/common pathways; less sensitive than aPTT.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-057","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does DIC stand for in clinical pathology?","back":"**Disseminated intravascular coagulation**\n\nSystemic coagulation activation with variable consumption and fibrinolysis.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-058","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does vWF stand for in clinical pathology?","back":"**von Willebrand factor**\n\nSupports platelet adhesion and carries factor VIII.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-059","topic":"Reference · Acronyms · Hematology and coagulation","q":"What does FDP stand for in clinical pathology?","back":"**Fibrin degradation products**\n\nReflect degradation of fibrin or fibrinogen.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-060","topic":"Reference · Acronyms · Urine and cytology","q":"What does UA stand for in clinical pathology?","back":"**Urinalysis**\n\nIncludes physical, chemical and sediment evaluation.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-061","topic":"Reference · Acronyms · Urine and cytology","q":"What does UTI stand for in clinical pathology?","back":"**Urinary tract infection**\n\nInterpret culture and sediment with clinical signs.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-062","topic":"Reference · Acronyms · Urine and cytology","q":"What does FNA stand for in clinical pathology?","back":"**Fine-needle aspiration**\n\nCollects cells for cytologic evaluation.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-063","topic":"Reference · Acronyms · Urine and cytology","q":"What does FNAC stand for in clinical pathology?","back":"**Fine-needle aspiration cytology**\n\nMicroscopic evaluation of aspirated cells.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-064","topic":"Reference · Acronyms · Urine and cytology","q":"What does N:C stand for in clinical pathology?","back":"**Nuclear-to-cytoplasmic ratio**\n\nCell morphology criterion interpreted in context.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-065","topic":"Reference · Acronyms · Urine and cytology","q":"What does TNC stand for in clinical pathology?","back":"**Total nucleated cell count**\n\nHelps classify body cavity fluids with protein and cytology.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true},{"id":"final-acronym-066","topic":"Reference · Acronyms · Urine and cytology","q":"What does TNCC stand for in clinical pathology?","back":"**Total nucleated cell count**\n\nAlternate abbreviation used in fluid analysis.","why":"","source":"Final review · Clinical pathology acronym glossary","exams":["1","2","3","5"],"reference":true,"mastery4":false,"acronym":true}];
function acronymHelp(x,revealed){if(x.acronym&&!revealed)return '';const hay=[x.q,...(x.options||[]),...(revealed?[x.back,x.why]:[])].join(' ');const matches=acronymEntries.filter(t=>{let at=hay.indexOf(t.a);while(at>=0){const before=hay[at-1]||'',after=hay[at+t.a.length]||'';if(!/[A-Za-z0-9]/.test(before)&&!/[A-Za-z0-9]/.test(after))return true;at=hay.indexOf(t.a,at+1)}return false});if(!matches.length)return '';return '<details style="margin:12px 0"><summary style="font-weight:800;cursor:pointer">Acronym reference ('+matches.length+')</summary>'+matches.map(t=>'<p><b>'+E(t.a)+' — '+E(t.n)+'</b>'+ (revealed?'<br>'+E(t.d):'')+'</p>').join('')+'</details>'}
function glossary(query=''){const term=String(query).trim().toLowerCase();const items=all().filter(x=>x.acronym&&(!term||[x.q,x.back,x.topic].join(' ').toLowerCase().includes(term)));show('Clinical Pathology · Acronym Glossary','<p>Search an abbreviation or full term. Practice these same editable cards using the Acronym Mastery pool.</p><label>Search <input type="search" data-cpm-glossary value="'+E(query)+'" placeholder="HHS, cortisol, calcium"></label>'+ '<div style="max-height:55vh;overflow:auto">'+items.map(x=>'<details style="margin:8px 0"><summary>'+E(x.q.replace('What does ','').replace(' stand for in clinical pathology?',''))+'</summary><div>'+formatStudyText(x.back)+'</div>'+btn('Edit card','data-cpm-edit-id',x.id)+'</details>').join('')+'</div>'+btn('← Study menu','data-cpm-action','menu'))}
function installStyles(){if(document.getElementById('vpq-cpm-theme'))return;const style=document.createElement('style');style.id='vpq-cpm-theme';style.textContent="#modalBody .vpq-cpm{font-family:inherit;color:#263f5c;font-size:15px;line-height:1.5}\n#modalBody .vpq-cpm .vpq-cpm-question{background:#eef5ff;border:3px solid #668fc6;border-left:8px solid #426fae;border-radius:15px;padding:17px 20px;margin:13px 0 16px;box-shadow:0 5px 14px rgba(53,98,151,.13)}\n#modalBody .vpq-cpm .vpq-cpm-question h3{font-size:clamp(20px,2.7vw,27px);line-height:1.35;font-weight:900;color:#1e467a;margin:5px 0}\n#modalBody .vpq-cpm .vpq-cpm-response{background:#f0f9f6;border:2px solid #acd8cb;border-radius:12px;padding:14px 17px;margin:12px 0;color:#264e49;font-size:17px;line-height:1.6}\n#modalBody .vpq-cpm .vpq-cpm-response b{font-size:18px;font-weight:900}\n#modalBody .vpq-cpm .vpq-cpm-response, #modalBody .vpq-cpm .vpq-cpm-response p{font-size:17px!important;line-height:1.65!important;color:#264e49!important}\n#modalBody .vpq-cpm .vpq-cpm-response b, #modalBody .vpq-cpm .vpq-cpm-response strong{font-size:18px!important;font-weight:900!important}\n#modalBody .vpq-cpm .vpq-cpm-response p{margin:12px 0 4px}\n#modalBody .vpq-cpm .vpq-cpm-formatted{white-space:normal;overflow-wrap:anywhere;margin:8px 0;line-height:1.7}\n#modalBody .vpq-cpm .vpq-cpm-formatted strong{font-weight:900}\n#modalBody .vpq-cpm .vpq-cpm-formatted em{font-style:italic}\n#modalBody .vpq-cpm .vpq-cpm-rating{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:14px 0}\n#modalBody .vpq-cpm .vpq-cpm-rating button{white-space:normal;min-height:48px;border-width:2px}\n#modalBody .vpq-cpm [data-cpm-rating=\"redo\"]{background:#fff1e9;border-color:#ebb798;color:#814522}\n#modalBody .vpq-cpm [data-cpm-rating=\"almost\"]{background:#fff9e7;border-color:#e7d18b;color:#735718}\n#modalBody .vpq-cpm [data-cpm-rating=\"got\"]{background:#edf8f1;border-color:#9fcfb1;color:#285e43}\n#modalBody .vpq-cpm select,#modalBody .vpq-cpm textarea{background:white;border:2px solid #bdd2e8;border-radius:11px;padding:9px;color:#263f5c;font:inherit;max-width:100%}\n#modalBody .vpq-cpm .choice{font-size:15px;line-height:1.45;padding:12px 14px;text-align:left;white-space:normal}\n#modalBody .vpq-cpm .vpq-cpm-photo{display:block;width:min(100%,620px);height:auto;max-height:470px;object-fit:contain;margin:14px auto;border:2px solid #d8e7f6;border-radius:12px}\n@media(max-width:540px){#modalBody .vpq-cpm .vpq-cpm-rating{gap:5px}#modalBody .vpq-cpm .vpq-cpm-rating button{font-size:12px;padding:9px 5px}#modalBody .vpq-cpm .vpq-cpm-question{padding:13px}}";document.head.appendChild(style)}
function show(title,html){api.showModal(title,'<div class="vpq-cpm">'+html+'</div>')}
let api=null,session=null,pendingPublish=null,editTarget=null,rewardNotice='',settings={mode:'flash',scope:'all',size:25};
function readAt(k){try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch{return {}}}
function read(){return readAt(key())}
function storeAt(k,x){try{localStorage.setItem(k,JSON.stringify(x));return true}catch{return false}}
function store(x){return storeAt(key(),x)}
function data(){const d=read();if(isPara())return {ratings:{...window.VPQ_PATHOGEN_ATLAS?.masterRatings?.(),...d.ratings},stars:d.stars||{},edits:{},added:[]};return {ratings:{...window.VPQ_CYTOLOGY_UNIT?.masterRatings?.(),...d.ratings},stars:d.stars||{},edits:d.edits||{},added:d.added||[]}}
function all(){if(isPara())return window.VPQ_PATHOGEN_ATLAS?.masterItems?.()||[];return clinicalItems()}
function clinicalItems(){const raw=readAt('vpq-clinpath-master-v1'),d={edits:raw.edits||{},added:raw.added||[]},existing=(window.VPQ_CLINPATH_LAB?.questions||[]).map(x=>({id:x.id,topic:x.unit,q:x.prompt,options:x.answers,correct:x.correct,why:x.why,source:x.source,exams:['1','2','3','4']}));const published=window.VPQ_MASTER_PUBLISHER?.all?.()||{};const additional=window.VPQ_CLINPATH_EXAM5_CLASSMATE?.questions||[];const base=[...bank,...cards,...existing,...additional,...referenceCards,...exam4MasteryCards,...acronymCards,...(window.VPQ_CYTOLOGY_UNIT?.masterItems?.()||[]),...(window.VPQ_CLINPATH_EXAM1_UNIT?.masterItems?.()||[]),...(window.VPQ_CLINPATH_EXAM2_UNIT?.masterItems?.()||[]),...(window.VPQ_CLINPATH_EXAM3_UNIT?.masterItems?.()||[]),...(window.VPQ_CLINPATH_EXAM4_UNIT?.masterItems?.()||[]),...(window.VPQ_CLINPATH_FINAL_UNIT?.masterItems?.()||[]),...(window.VPQ_STATION_BANK?.masterItems?.()||[]),...d.added];const ids=new Set(base.map(x=>x.id));for(const [id,item] of Object.entries(published))if(!ids.has(id))base.push({...item,id});return base.map(x=>({...x,...(published[x.id]||{}),...(d.edits[x.id]||{})})).filter(x=>!x.hidden)}
function order(a){const x=[...a];for(let i=x.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x}
function shuffleImportedChoices(x){if(!(isPara()||x.id?.startsWith('class5-')||x.reference||x.mastery4)||!Array.isArray(x.options)||x.options.length<2)return x;const entries=order(x.options.map((answer,index)=>({answer,index})));return {...x,options:entries.map(e=>e.answer),correct:entries.findIndex(e=>e.index===x.correct)};}
function saveSession(){
 if(!session)return;
 try{localStorage.setItem(sessionKey(),JSON.stringify({version:2,ids:session.pool.map(x=>x.id),i:session.i,face:session.face,choice:session.choice,history:session.history||[],previewIndex:session.previewIndex,rated:session.rated||{},settings:{...settings},choiceOrders:session.choiceOrders||{}}))}catch(error){console.warn('[Master Study] Session save failed',error)}
}
function clearSession(){session=null;try{localStorage.removeItem(sessionKey())}catch{}}
function restoreSession(){
 if(session)return true;
 try{
  const saved=JSON.parse(localStorage.getItem(sessionKey())||'null');
  if(!saved||saved.version!==2||!Array.isArray(saved.ids)||!saved.ids.length)return false;
  const lookup=new Map(all().map(x=>[x.id,x]));
  const ids=saved.ids.filter(id=>lookup.has(id));if(!ids.length){clearSession();return false}
  const modes=['flash','mc','mixed'];if(modes.includes(saved.settings?.mode))settings.mode=saved.settings.mode;
  if(saved.settings?.scope)settings.scope=saved.settings.scope;
  if(saved.settings?.size)settings.size=saved.settings.size;
  const choices=saved.choiceOrders||{};
  session={pool:ids.map(id=>applyChoiceOrder(prepareRecall(lookup.get(id)),choices[id])),i:Math.max(0,Math.min(Number(saved.i)||0,ids.length)),face:!!saved.face,choice:Number.isInteger(saved.choice)?saved.choice:null,history:Array.isArray(saved.history)?saved.history:[],previewIndex:Number.isInteger(saved.previewIndex)?saved.previewIndex:null,rated:saved.rated||{},choiceOrders:choices};
  // Older resumable sessions had a cursor but no separate Previous history.
  if(!session.history.length&&session.i>0)session.history=session.pool.slice(0,session.i).map((x,n)=>({id:x.id,rating:session.rated[n]||data().ratings[x.id]||null}));
  return true;
 }catch(error){console.warn('[Master Study] Session restore failed',error);return false}
}
function applyChoiceOrder(item,orderIndices){
 if(!Array.isArray(orderIndices)||!Array.isArray(item.options)||orderIndices.length!==item.options.length)return item;
 return {...item,options:orderIndices.map(n=>item.options[n]),correct:orderIndices.indexOf(item.correct)};
}
function scheduleReview(id,rating){
 const s=session;if(!s)return;
 // Remove any future copy before rescheduling; mastered cards leave the active queue.
 s.pool=s.pool.filter((item,index)=>index<=s.i||item.id!==id);
 if(rating==='got')return;
 const card=s.pool[s.i];
 const delay=rating==='redo'?2:6;
 const at=Math.min(s.pool.length,s.i+delay+1);
 s.pool.splice(at,0,card);
}
function filtered(){const d=data();return all().filter(x=>settings.scope==='all'||(settings.scope==='visual'?x.photoRequired===true:settings.scope==='mastery4'?x.mastery4===true:settings.scope==='reference'?x.reference===true:settings.scope==='acronym'?x.acronym===true:/^[1-5]$/.test(settings.scope)?(x.exams||[]).includes(settings.scope):settings.scope==='star'?d.stars[x.id]:settings.scope==='redo'?['redo','almost'].includes(d.ratings[x.id]):x.topic===settings.scope))}
function btn(title,attr,value){return '<button type="button" '+attr+'="'+E(value)+'">'+title+'</button>'}
function recoveryAvailable(){const ratings=data().ratings;return Object.values(ratings).some(x=>x==='got'||x==='redo'||x==='almost')}
function remainingReviewCount(){const ratings=data().ratings;return filtered().filter(x=>ratings[x.id]!=='got'&&(settings.mode!=='mc'||x.options?.length>=2)).length}
function switchSubject(next){if(subject===next)return;saveSession();subject=next;session=null;editTarget=null;pendingPublish=null;rewardNotice='';settings={mode:next==='parasitology'?'mc':'flash',scope:'all',size:25};restoreSession()}
function openParasitology(){switchSubject('parasitology');paraHome()}
function openClinical(){switchSubject('clinpath');home()}
const PARA_DRAFT_KEY='vpq-parasitology-owner-drafts-v1';
let paraPending=null,paraBusy=false;
function paraDrafts(){return readAt(PARA_DRAFT_KEY)}
function paraOwnerItems(){return window.VPQ_PATHOGEN_ATLAS?.masterItems?.(true)||all()}
function paraBase(id){return paraOwnerItems().find(x=>x.id===id)||(/^para-owner-[a-z0-9-]{8,70}$/.test(id)&&paraDrafts()[id]?.created===true?paraDrafts()[id]:null)}
function paraAdd(){const id='para-owner-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10),drafts=paraDrafts();drafts[id]={id,created:true,hidden:false,subject:'Parasitology',ns:'pathogen',topic:'Parasitology',lecture:'',q:'',options:['','','',''],correct:0,why:'',source:'',photo:''};if(!storeAt(PARA_DRAFT_KEY,drafts))return show('Draft storage unavailable','<p>Unable to create a private draft.</p>'+btn('Back','data-cpm-action','para-manage'));return paraEdit(id)}
function paraManage(query=''){const drafts=paraDrafts(),term=String(query).toLowerCase(),published=paraOwnerItems(),items=[...published,...Object.values(drafts).filter(x=>x.created&&!published.some(p=>p.id===x.id))].filter(x=>[x.q,x.lecture,x.id].join(' ').toLowerCase().includes(term));show('Parasitology · Edit & Publish','<p>Drafts are private to this browser. Publishing requires GitHub repository owner verification. Existing question IDs are retained. Archived cards remain available here for restoration.</p>'+btn('Add question','data-cpm-action','para-add')+'<label>Search <input type="search" data-cpm-para-search value="'+E(query)+'"></label><div style="max-height:55vh;overflow:auto;display:grid;gap:8px">'+items.map(x=>'<button data-cpm-para-edit="'+E(x.id)+'" style="text-align:left;white-space:normal"><b>'+E(x.lecture)+'</b> · '+(x.hidden?'Archived':drafts[x.id]?'Draft saved':'Published / built-in')+'<br>'+E(x.q)+'</button>').join('')+'</div>'+btn('Back to study','data-cpm-action','menu'))}

let paraPhotoCatalog=null,paraPhotoBusy=false,paraPhotoId='';
function paraPhotoPath(p){return typeof p==='string'&&/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_.-]+)+\.(?:jpg|jpeg|png|webp)$/i.test(p)&&!p.includes('..')?'./'+p:''}
async function paraPhotoOpen(){const box=api.body.querySelector('[data-cpm-para-photo-results]');if(!box||paraPhotoBusy)return;paraPhotoBusy=true;box.textContent='Loading shared reference bank…';try{if(!paraPhotoCatalog){const r=await fetch('./media-library/catalog.json',{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);const x=await r.json();if(x.schemaVersion!==1||!x.photos||Array.isArray(x.photos))throw Error('Invalid photo catalog');paraPhotoCatalog=x.photos}if(api.body.querySelector('[data-cpm-para-photo-results]')!==box)return;box.innerHTML='<label>Search Master Photo Reference Bank <input data-cpm-para-photo-search type="search" placeholder="e.g. Babesia, fecal egg, cat"></label><div data-cpm-para-photo-list></div>';paraPhotoSearchInto('parasite')}catch(e){box.textContent='Reference bank unavailable: '+(e.message||String(e))}finally{paraPhotoBusy=false}}
function paraPhotoSearchInto(query){const outer=api.body.querySelector('[data-cpm-para-photo-results]'),box=outer?.querySelector('[data-cpm-para-photo-list]');if(!box)return;const term=String(query).trim().toLowerCase(),tokens=term.split(/\s+/).filter(Boolean),records=Object.values(paraPhotoCatalog||{}).filter(p=>paraPhotoPath(p.path)),matches=records.filter(p=>tokens.every(t=>[p.title,p.description,p.path,p.course,p.species,p.disease,p.etiology,p.photoType,p.tags].flat().join(' ').toLowerCase().includes(t)));box.innerHTML='<p class="tiny">'+matches.length+' matches · showing first 24. Verify the image and permission before selection.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">'+matches.slice(0,24).map(p=>'<div class="infobox"><img loading="lazy" src="'+E(paraPhotoPath(p.path))+'" alt="Reference photograph" style="width:100%;height:100px;object-fit:contain"><b>'+E(p.title||p.path)+'</b><p class="tiny">'+E((p.species||[]).join(', '))+' · '+E(p.verification||'Review needed')+'</p><p class="tiny">'+E(p.description||'')+'</p><p class="tiny">'+E((p.source||[]).join('; '))+'</p><p class="tiny">'+E(p.reuseTerms||'Reuse permission not documented')+'</p>'+btn('Use registered photo','data-cpm-para-photo-select',p.id)+'</div>').join('')+'</div>'}
function paraPhotoSelect(id){const p=paraPhotoCatalog?.[id],path=paraPhotoPath(p?.path);if(!path)return;const set=(k,v)=>{const el=api.body.querySelector('[data-cpm-para-field="'+k+'"]');if(el)el.value=v||''};set('photo',path);set('photoCredit',(p.source||[]).join('; ').replace(/\b(?:Dr\.?\s+)?(?:Harvey|Helmer|Andersson)\b/gi,'').replace(/\s{2,}/g,' ').trim());set('photoRights',p.reuseTerms||'');paraPhotoId=id;const box=api.body.querySelector('[data-cpm-para-photo-results]');if(box)box.innerHTML='<p>Selected: '+E(p.title||p.path)+'</p><img class="vpq-cpm-photo" src="'+E(path)+'" alt="Selected reference photograph"><p class="tiny">Check diagnostic accuracy, attribution and reuse permission before publishing.</p>'}

let paraUploadBusy=false;
function paraUploadFile(input){const file=input.files?.[0],status=api.body.querySelector('[data-cpm-para-status]'),field=api.body.querySelector('[data-cpm-para-field="photo"]'),box=api.body.querySelector('[data-cpm-para-photo-results]');if(!file||!field)return;if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>350000||file.size<12){if(status)status.textContent='Choose a PNG, JPEG or WebP image up to 350 KB.';input.value='';return}if(paraUploadBusy)return;paraUploadBusy=true;const reader=new FileReader();reader.onerror=()=>{paraUploadBusy=false;if(status)status.textContent='Unable to read image.'};reader.onload=()=>{paraUploadBusy=false;if(api.body.querySelector('[data-cpm-para-field="photo"]')!==field)return;const value=String(reader.result||'');if(!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value)){if(status)status.textContent='Invalid image data.';return}field.value=value;paraPhotoId='';if(box)box.innerHTML='<img class="vpq-cpm-photo" src="'+E(value)+'" alt="New image preview"><p class="tiny">Local image only. Complete specimen metadata and permission before publishing.</p>';if(status)status.textContent='Image loaded into editor. Save draft to retain it.';};reader.readAsDataURL(file)}
function paraEdit(id){paraPhotoId='';const base=paraBase(id);if(!base)return paraManage();const x={...base,...paraDrafts()[id]},field=(k,label,v)=>'<label style="display:block;margin:10px 0"><b>'+label+'</b><textarea data-cpm-para-field="'+k+'" rows="3" style="display:block;width:100%">'+E(v??'')+'</textarea></label>';show('Edit Parasitology question','<p>Canonical ID: '+E(id)+' · '+(paraDrafts()[id]?'Local draft':'Published / built-in')+'</p>'+field('q','Multiple-choice prompt',x.q)+field('recallPrompt','Open-recall prompt (optional)',x.recallPrompt)+field('lecture','Lecture assignment',x.lecture)+[0,1,2,3].map(i=>field('option'+i,'Answer '+String.fromCharCode(65+i),x.options?.[i])).join('')+'<label>Correct answer <select data-cpm-para-field="correct">'+[0,1,2,3].map(i=>'<option value="'+i+'" '+(i===x.correct?'selected':'')+'>'+String.fromCharCode(65+i)+'</option>').join('')+'</select></label>'+field('why','Rationale (Markdown supported)',x.why)+field('source','Educational source',x.source)+field('sourceUrl','Reference URL',x.sourceUrl)+field('photo','Photo URL / registered repository path (or uploaded image data)',x.photo)+'<label>Upload new image (PNG, JPEG or WebP, ≤350 KB) <input type="file" accept="image/png,image/jpeg,image/webp" data-cpm-para-upload></label>'+btn('Browse Master Photo Reference Bank','data-cpm-para-photo-open','1')+'<div data-cpm-para-photo-results></div>'+field('photoCredit','Photo attribution',x.photoCredit||x.source)+field('photoRights','Reuse permission for a changed photo',x.photoRights)+field('photoDescription','Specimen description / diagnostic finding (required for upload)',x.photoDescription)+field('photoType','Photograph type (required for upload)',x.photoType)+field('photoSpecies','Species, comma separated (if known)',x.photoSpecies)+ '<p class="tiny">Keep the existing photo URL to preserve the image. Clearing it explicitly removes the image. Visual identification cards require an image. Use a registered image, licensed HTTPS reference or upload a permitted new image. Uploads are registered in the shared catalog when published.</p><p role="status" data-cpm-para-status></p><div class="buttonrow">'+btn('Save Draft','data-cpm-para-save',id)+btn('Preview / Publish Now','data-cpm-para-preview',id)+(paraOwnerItems().some(p=>p.id===id)?btn(base.hidden?'Restore question':'Archive question','data-cpm-para-archive',id):btn('Discard unpublished draft','data-cpm-para-discard',id))+btn('Cancel','data-cpm-action','para-manage')+'</div>')}
function paraCollect(id){if(paraUploadBusy)throw Error('Finish loading the image before saving.');const base=paraBase(id);if(!base)throw Error('Question is no longer available.');const get=k=>String(api.body.querySelector('[data-cpm-para-field="'+k+'"]')?.value??'').trim(),options=[0,1,2,3].map(i=>get('option'+i)),correct=Number(get('correct')),photo=get('photo'),photoChanged=photo!==(base.photo||'')||photo.startsWith('data:');if(!get('q')||!get('lecture')||!get('why')||options.some(v=>!v)||new Set(options).size!==4||!Number.isInteger(correct)||correct<0||correct>3)throw Error('Enter a question, lecture, rationale, four distinct options and a valid answer.');if(base.photoRequired&&!photo)throw Error('Visual identification questions must retain a photo.');if(photo&&!/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(photo)&&!/^https:\/\//i.test(photo)&&!(/^\.\/[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_.-]+)+\.(?:jpg|jpeg|png|webp)$/i.test(photo)&&!photo.includes('..',2)))throw Error('Use a licensed HTTPS image or registered repository image path.');if(photo.startsWith('data:')&&(!get('photoDescription')||!get('photoType')||photo.length>470000))throw Error('New image requires specimen description, photo type and size below 350 KB.');if(photoChanged&&photo&&(!get('photoCredit')||!get('photoRights')))throw Error('A replacement image requires attribution and reuse permission.');return {...base,q:get('q'),recallPrompt:get('recallPrompt'),lecture:get('lecture'),options,correct,why:get('why'),source:get('source'),sourceUrl:get('sourceUrl'),photo,photoCredit:get('photoCredit'),photoRights:get('photoRights'),photoDescription:get('photoDescription'),photoType:get('photoType'),photoSpecies:get('photoSpecies'),photoChanged,photoId:paraPhotoId&&paraPhotoPath(paraPhotoCatalog?.[paraPhotoId]?.path)===photo?paraPhotoId:base.photo===photo?(base.photoId||''):''}}
function paraArchive(id){const base=paraOwnerItems().find(x=>x.id===id);if(!base)return paraManage();paraPending={...base,hidden:!base.hidden,photoChanged:false};show(base.hidden?'Restore Parasitology question':'Archive Parasitology question','<p><b>'+E(base.q)+'</b></p><p>'+(base.hidden?'Restore this question to study pools.':'Remove this question from active practice without deleting its permanent ID or mastery history.')+'</p><label>Owner key password <input data-cpm-para-pass type="password" autocomplete="off"></label><label>GitHub owner token (alternative) <input data-cpm-para-token type="password" autocomplete="off"></label><p data-cpm-para-status role="status"></p>'+btn(base.hidden?'Confirm restore':'Confirm archive','data-cpm-para-confirm',id)+btn('Cancel','data-cpm-action','para-manage'))}
function paraDiscard(id){if(paraOwnerItems().some(x=>x.id===id))return paraManage();const drafts=paraDrafts();if(drafts[id]?.created){delete drafts[id];storeAt(PARA_DRAFT_KEY,drafts)}return paraManage()}
function paraSave(id,preview){const status=api.body.querySelector('[data-cpm-para-status]');try{const item=paraCollect(id),drafts=paraDrafts();drafts[id]=item;if(!storeAt(PARA_DRAFT_KEY,drafts))throw Error('Draft storage failed.');if(!preview){if(status)status.textContent='Draft saved privately on this browser.';return}paraPending=item;show('Preview · Parasitology correction','<p><b>'+E(item.q)+'</b></p>'+item.options.map((o,i)=>'<p>'+String.fromCharCode(65+i)+'. '+E(o)+(i===item.correct?' ✓ Correct':'')+'</p>').join('')+(item.recallPrompt?'<p><b>Recall:</b> '+E(item.recallPrompt)+'</p>':'')+'<div>'+formatStudyText(item.why)+'</div>'+(item.photo?'<img class="vpq-cpm-photo" src="'+E(item.photo)+'" alt="Owner preview"><p>'+E(item.photoCredit)+'</p>':'')+'<p>Source: '+E(item.source)+'</p><p>Publishing updates the shared question. Draft remains local until confirmed.</p><label>Owner key password <input data-cpm-para-pass type="password" autocomplete="off"></label><label>GitHub owner token (alternative) <input data-cpm-para-token type="password" autocomplete="off"></label><p data-cpm-para-status role="status"></p>'+btn('Confirm Publish Now','data-cpm-para-confirm',id)+btn('Back to edit','data-cpm-para-edit',id))}catch(e){if(status)status.textContent=e.message||String(e)}}
async function paraPublish(button,id){if(paraBusy||!paraPending||paraPending.id!==id)return;const item=paraPending,status=api.body.querySelector('[data-cpm-para-status]'),raw=api.body.querySelector('[data-cpm-para-token]'),pass=api.body.querySelector('[data-cpm-para-pass]'),tokenValue=raw?.value.trim()||'',password=pass?.value||'';if(raw)raw.value='';if(pass)pass.value='';paraBusy=true;button.disabled=true;try{const token=tokenValue||await window.VPQ_OWNER_KEY_VAULT?.unlock?.(password);if(!token)throw Error('Enter an owner token or unlock the existing vault.');await window.VPQ_MASTER_PUBLISHER.publish(token,item,msg=>{if(status)status.textContent=msg},'parasitology');const drafts=paraDrafts();delete drafts[id];storeAt(PARA_DRAFT_KEY,drafts);paraPending=null;if(isPara()&&session){clearSession()}else{try{localStorage.removeItem('vpq-parasitology-master-session-v2')}catch{}}if(isPara())show('Parasitology correction published','<p>Committed to GitHub. Other browsers receive it after deployment. The previous review queue was reset to avoid stale answer ordering; mastery ratings and stars are retained.</p>'+btn('Back to questions','data-cpm-action','para-manage'))}catch(e){if(status)status.textContent='Publish failed: '+(e.message||String(e));button.disabled=false}finally{paraBusy=false}}
function paraHome(){const d=data(),items=all(),topics=[...new Set(items.map(x=>x.topic))].sort(),resumable=restoreSession(),recoverable=!resumable&&recoveryAvailable();show('Parasitology · Master Study','<p>Review canonical lecture questions. Exam divisions have not been confirmed; use lecture pools or cumulative review. Choose multiple choice, reviewed open recall, or mixed practice. Includes '+items.filter(x=>x.photoRequired).length+' photographic identification questions.</p><div class="infobox"><b>'+items.length+' questions</b> · '+Object.values(d.stars).filter(Boolean).length+' starred · '+items.filter(x=>x.recallPrompt).length+' reviewed recall variants</div><label>Mode <select data-cpm-setting="mode">'+[['mc','Multiple choice'],['flash','Open recall flashcards'],['mixed','Mixed practice']].map(([k,v])=>'<option value="'+k+'" '+(settings.mode===k?'selected':'')+'>'+v+'</option>').join('')+'</select></label><label>Pool <select data-cpm-setting="scope">'+[['all','All available Parasitology'],['visual','Photograph identification'],['star','Starred only'],['redo','Redo + Almost'],...topics.map(t=>[t,t])].map(([k,v])=>'<option value="'+E(k)+'" '+(settings.scope===k?'selected':'')+'>'+E(v)+'</option>').join('')+'</select></label><label>Questions <select data-cpm-setting="size">'+[10,25,50,'all'].map(n=>'<option '+(settings.size==n?'selected':'')+' value="'+n+'">'+n+'</option>').join('')+'</select></label><div class="buttonrow">'+(resumable?btn('Resume where I left off','data-cpm-action','resume'):recoverable?btn('Continue saved progress','data-cpm-action','recover'):'')+btn('New deck / reset deck','data-cpm-action','start') +btn('Edit / Publish questions','data-cpm-action','para-manage')+btn('Back to Parasitology','data-cpm-action','home')+'</div><p class="tiny">Study sessions and ratings are saved separately from Clinical Pathology. Owner publishing requires GitHub repository owner verification.</p>')}
function home(){
 if(isPara())return paraHome();
 const d=data(),items=all();const topics=[...new Set(items.map(x=>x.topic))].sort();
 const resumable=restoreSession(),recoverable=!resumable&&recoveryAvailable();
 show('🧠 Clinical Pathology · Master Study','<p>General learning only — no referral patient cases. Choose flashcards, multiple choice, or both. The same questions can reinforce multiple exams.</p>'+
 '<div class="infobox"><b>'+items.length+' available study items</b> · '+Object.values(d.stars).filter(Boolean).length+' starred · '+Object.values(d.ratings).filter(v=>v==='redo'||v==='almost').length+' needing review</div>'+
 '<div class="infobox"><b>📋 Overarching Reference Values & Clinical Rules</b><br>Final review · '+items.filter(x=>x.reference).length+' cards · course thresholds and clinical interpretation. Choose the reference pool or a Reference · category below. Use flashcards or mixed mode for all values.</div>'+ '<label>Mode <select data-cpm-setting="mode"><option value="flash" '+(settings.mode==='flash'?'selected':'')+'>Flashcards</option><option value="mc" '+(settings.mode==='mc'?'selected':'')+'>Multiple choice</option><option value="mixed" '+(settings.mode==='mixed'?'selected':'')+'>Flashcards + multiple choice</option></select></label> '+
 '<div class="infobox"><b>Exam 4 Remediation & Mastery</b><br>'+items.filter(x=>x.mastery4).length+ ' application and acronym cards · endocrine patterns, blood gases, minerals and integrated chemistry. Select this pool and Multiple choice or Mixed mode.</div>'+ '<label>Pool <select data-cpm-setting="scope">'+[['all','Final Mastery · All Clinical Pathology'],['1','Exam 1 Mastery'],['2','Exam 2 Mastery'],['3','Exam 3 Mastery'],['4','Exam 4 Mastery'],['5','Exam 5 Mastery'],['mastery4','Exam 4 Remediation & Mastery'],['reference','Overarching Reference Values & Clinical Rules'],['acronym','Acronym Mastery (flashcards)'],['star','Starred only'],['redo','Redo + Almost Got It'],...topics.map(t=>[t,t])].map(([k,v])=>'<option value="'+E(k)+'" '+(settings.scope===k?'selected':'')+'>'+E(v)+'</option>').join('')+'</select></label> '+
 '<label>Questions <select data-cpm-setting="size">'+[10,25,50,'all'].map(n=>'<option '+(settings.size==n?'selected':'')+' value="'+n+'">'+(n==='all'?'All':n)+'</option>').join('')+'</select></label>'+
 '<div class="buttonrow">'+(resumable?btn('▶ Resume where I left off','data-cpm-action','resume'):recoverable?btn('▶ Continue saved progress','data-cpm-action','recover'):'')+btn('▶ New deck / reset deck','data-cpm-action','start')+btn('📖 Search Acronym Glossary','data-cpm-action','glossary')+btn('✏️ Edit & Publish Questions','data-cpm-action','manage')+btn('➕ Add study card','data-cpm-action','add')+btn('← Reference Map','data-cpm-action','home')+'</div>'+
 (recoverable?'<p class="tiny"><b>Older progress detected:</b> Your card ratings are saved, but the original shuffled position is unavailable. Continue saved progress skips Got It cards and prioritizes Redo and Almost cards within the selected pool.</p>':'')+
 '<p class="tiny">Progress saves automatically on this browser. Got It cards stay retired until you reset the deck. Almost returns after about 6 cards; Redo after about 2. New deck resets the study queue (not saved ratings or earned XP).</p>');
}
function modeEligible(x){return !isPara()||settings.mode!=='flash'||!!x.recallPrompt}
function cardIsMC(x){return isPara()?settings.mode==='mc'||!x.recallPrompt||(settings.mode==='mixed'&&!x.useRecall):settings.mode==='mc'||(settings.mode==='mixed'&&x.options?.length)}
function prepareRecall(x){return isPara()?{...x,useRecall:!!x.recallPrompt&&(settings.mode==='flash'||settings.mode==='mixed')}:x}
function start(){
 rewardNotice='';const root=api?.body;
 for(const el of (root?.querySelectorAll?.('[data-cpm-setting]')||[])){settings[el.dataset.cpmSetting]=el.value}
 let pool=filtered();if(settings.mode==='mc')pool=pool.filter(x=>x.options?.length>=2);pool=pool.filter(modeEligible);
 if(!pool.length)return show('No questions match','<p>Change your filters or choose the mixed/flashcard mode.</p>'+btn('Back','data-cpm-action','menu'));
 const orders={},sorted=order(pool).slice(0,settings.size==='all'?pool.length:Number(settings.size));
 const prepared=sorted.map(raw=>{const x=prepareRecall(raw);
  if(!(isPara()||x.id?.startsWith('class5-')||x.reference||x.mastery4)||!Array.isArray(x.options)||x.options.length<2)return x;
  const perm=order(x.options.map((_,i)=>i));orders[x.id]=perm;return applyChoiceOrder(x,perm);
 });
 session={pool:prepared,i:0,face:false,choice:null,history:[],previewIndex:null,rated:{},choiceOrders:orders};
 saveSession();draw();
}
function recover(){
 rewardNotice='';
 // A valid session always takes priority; never replace a recoverable queue.
 if(restoreSession())return draw();
 const root=api?.body;
 for(const el of (root?.querySelectorAll?.('[data-cpm-setting]')||[]))settings[el.dataset.cpmSetting]=el.value;
 const ratings=data().ratings;
 let pool=filtered().filter(x=>ratings[x.id]!=='got');
 if(settings.mode==='mc')pool=pool.filter(x=>x.options?.length>=2);pool=pool.filter(modeEligible);
 if(!pool.length)return show('🏁 Review complete','<p>No unmastered cards remain in this pool. Your saved ratings and XP are safe.</p>'+btn('← Study menu','data-cpm-action','menu'));
 // Known misses appear first; fresh cards are shuffled behind them.
 const priority=x=>ratings[x.id]==='redo'?0:ratings[x.id]==='almost'?1:2;
 const prepared=order(pool).sort((a,b)=>priority(a)-priority(b)).slice(0,settings.size==='all'?pool.length:Number(settings.size));
 const orders={};
 const reviewed=prepared.map(raw=>{const x=prepareRecall(raw);
  if(!(isPara()||x.id?.startsWith('class5-')||x.reference||x.mastery4)||!Array.isArray(x.options)||x.options.length<2)return x;
  const perm=order(x.options.map((_,i)=>i));orders[x.id]=perm;return applyChoiceOrder(x,perm);
 });
 session={pool:reviewed,i:0,face:false,choice:null,history:[],previewIndex:null,rated:{},choiceOrders:orders};
 saveSession();draw();
}
function feedbackGraphic(x){return window.VPQ_CYTOLOGY_UNIT?.feedbackGraphic?.(x)||''}
function drawPrevious(){
 const s=session,old=s.history[s.previewIndex];if(!old){s.previewIndex=null;return draw()}
 const x=s.pool.find(v=>v.id===old.id)||all().find(v=>v.id===old.id);
 if(!x){s.previewIndex=null;return draw()}
 const image=x.cytology?x.photos.map(p=>'<img class="vpq-cpm-photo" src="'+E(p)+'" alt="Study image">').join(''):x.photo?'<img class="vpq-cpm-photo" src="'+E(x.photo)+'" alt="Study image">':'';
 const answer=x.options?.[x.correct]||x.back||'';
 show('Master Study · Previous card',
  '<p>Previously viewed card '+(s.previewIndex+1)+' / '+s.history.length+'</p>'+image+
  '<div class="vpq-cpm-question"><h3>'+formatStudyText(isPara()&&!cardIsMC(x)?x.recallPrompt:x.q)+'</h3>'+(window.VPQ_REF_INTERVALS?.box(x.q)||'')+'</div>'+
  '<div class="vpq-cpm-response"><b>Answer:</b><div class="vpq-cpm-formatted">'+formatStudyText(answer)+'</div>'+(x.why?'<p class="vpq-cpm-formatted">'+formatStudyText(x.why)+'</p>':'')+feedbackGraphic(x)+(isPara()&&x.sourceUrl?'<p class="tiny">'+E(x.source)+' · <a href="'+E(x.sourceUrl)+'" target="_blank" rel="noopener noreferrer">Source reference</a></p>':'')+'</div>'+
  acronymHelp(x,true)+'<p class="tiny">Earlier rating: '+E(old.rating||'Not rated')+'. Reviewing history does not alter the repeat queue.</p>'+
  '<div class="buttonrow">'+(s.previewIndex>0?btn('← Previous','data-cpm-action','prev'):'')+
  btn('Next viewed →','data-cpm-action','next')+btn('Return to current','data-cpm-action','current')+'</div>');
}
function draw(){
 if(!session)return home();
 const s=session;
 if(s.i>=s.pool.length){
  clearSession();
  return show('🏁 Master Study finished','<h3>Deck complete!</h3><p>Saved ratings and stars remain available. Start a new deck to review mastered cards again.</p>'+btn('New deck','data-cpm-action','start')+btn('Reference Map','data-cpm-action','home'));
 }
 const x=s.pool[s.i],d=data(),isMC=cardIsMC(x),answer=x.options?.[x.correct]||x.back||'',revealed=s.face||s.choice!==null;
 const photo=x.cytology?x.photos.map(p=>'<img class="vpq-cpm-photo" src="'+E(p)+'" alt="Study image">').join(''):x.photo&&(/^(https:\/\/|\.\/[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_.-]+)+\.(?:jpg|jpeg|png|webp)$|data:image\/(?:png|jpeg|webp);base64,)/.test(x.photo)&&!x.photo.includes('../'))?'<img src="'+E(x.photo)+'" class="vpq-cpm-photo" alt="Study image">':'';
 const rated=s.rated[s.i]||null;
 const photoStatus=isPara()&&x.photoRequired?'<p class="tiny">This question requires a visible image. If it does not load, skip with Next; do not guess.</p>':'';
 if(s.previewIndex!=null)return drawPrevious();
 show('🧠 Master Study · '+E(x.topic),'<p class="small">Card '+(s.i+1)+' / '+s.pool.length+' · '+E(isPara()&&!revealed?'Parasitology practice':x.source||'General learning')+'</p>'+photo+photoStatus+
 '<div class="vpq-cpm-question"><h3>'+formatStudyText(isPara()&&!isMC?x.recallPrompt:x.q)+'</h3>'+(window.VPQ_REF_INTERVALS?.box(x.q)||'')+'</div>'+
 acronymHelp(x,revealed)+(isMC?x.options.map((a,i)=>'<button class="choice '+(s.choice!==null?(i===x.correct?'right':i===s.choice?'wrong':''):'')+'" data-cpm-choice="'+i+'" '+(s.choice!==null?'disabled':'')+'>'+E(a)+'</button>').join(''):btn(revealed?'Hide answer':'Flip card','data-cpm-action','flip'))+
 (revealed?'<div class="vpq-cpm-response"><b>Answer:</b><div class="vpq-cpm-formatted">'+formatStudyText(answer)+'</div>'+(x.why?'<p class="vpq-cpm-formatted">'+formatStudyText(x.why)+'</p>':'')+feedbackGraphic(x)+(isPara()&&x.sourceUrl?'<p class="tiny">'+E(x.source)+' · <a href="'+E(x.sourceUrl)+'" target="_blank" rel="noopener noreferrer">Source reference</a></p>':'')+'</div>':'')+
 '<div class="vpq-cpm-rating">'+btn('↻ Redo (soon)','data-cpm-rating','redo')+btn('◐ Almost (6 cards)','data-cpm-rating','almost')+btn('✓ Got It (retire)','data-cpm-rating','got')+'</div>'+
 '<div class="buttonrow">'+(s.history.length?btn('← Previous','data-cpm-action','prev'):'')+btn(d.stars[x.id]?'★ Starred':'☆ Star','data-cpm-action','star')+(isPara()?btn('Edit / Publish','data-cpm-para-edit',x.id):btn('✏️ Edit','data-cpm-action','edit'))+btn('Next →','data-cpm-action','next')+btn('Study menu','data-cpm-action','menu')+'</div>'+
 (rewardNotice?'<p class="vpq-cpm-reward" role="status" style="font-weight:900;color:#285e43;font-size:15px">'+E(rewardNotice)+'</p>':'')+
 '<p class="tiny"><b>Keyboard:</b> Space = flip · 1–4 = select MC answer · after reveal, 1 = Redo, 2 = Almost, 3 = Got It · Q = Previous · W = Next.</p><p class="tiny">Review status: '+E(rated||d.ratings[x.id]||'Not rated')+'. Progress is saved automatically. Previous lets you inspect an earlier card without bringing it back into the review queue.</p>');
 saveSession();
}
function manage(query=''){
 const items=all(),term=String(query||'').toLowerCase().trim(),results=items.filter(x=>!term||[x.q,x.topic,x.source].join(' ').toLowerCase().includes(term)).slice(0,80);
 show('✏️ Edit & Publish Master Study','<p>Search for a question to correct its wording, answers, explanations or photo. <b>Save Draft</b> keeps it on this browser; <b>Publish to Site</b> commits the change for everyone.</p>'+
 '<label style="display:block;font-weight:900">Find a question <input type="search" data-cpm-search placeholder="Search question, topic or source" value="'+E(query)+'" style="display:block;width:100%;padding:10px;border:2px solid #bdd2e8;border-radius:10px"></label>'+
 '<p class="tiny">Showing '+results.length+' of '+items.length+' items'+(term?' matching your search':'')+'.</p>'+
 '<div style="max-height:52vh;overflow:auto;display:grid;gap:7px">'+results.map(x=>'<button type="button" data-cpm-edit-id="'+E(x.id)+'" style="text-align:left;white-space:normal;background:#f0f6ff;border:2px solid #c4d8eb;border-radius:12px"><b>✏️ '+E(x.topic)+'</b><span style="display:block;font-size:13px;font-weight:600">'+E(x.q)+'</span></button>').join('')+'</div>'+
 '<div class="buttonrow">'+btn('➕ Add new question','data-cpm-action','add')+btn('← Master Study menu','data-cpm-action','menu')+'</div>');
}
function recordParasitologyRating(id,rating){const k='vpq-parasitology-master-v1',d=readAt(k);d.ratings={...(d.ratings||{}),[id]:rating};storeAt(k,d)}
function markCytology(id,rating){const k='vpq-clinpath-master-v1',d=readAt(k);d.ratings={...(d.ratings||{}),[id]:rating};storeAt(k,d)}
function edit(isNew){
 const x=isNew?{id:'custom-'+Date.now(),topic:'General',q:'',back:'',why:'',source:'Custom study card',exams:['5']}:all().find(x=>x.id===editTarget)||session?.pool[session.i];if(!x)return home();if(x.cytology)return window.VPQ_CYTOLOGY_UNIT?.editQuestion?.(x.id);editTarget=x.id;
 const mc=!!x.options?.length;
 const values=[['exams','Exam membership (1–5, comma separated)'],['topic','Topic'],['q','Question / flashcard front']];
 const field=(key,label)=>'<label style="display:block;margin:9px 0"><b>'+label+'</b>'+
 (key==='back'||key==='why'?'<span class="vpq-cpm-format-tools" style="display:flex;gap:6px;flex-wrap:wrap;margin:7px 0">'+
 '<button type="button" data-cpm-format="bold" data-cpm-format-field="'+key+'"><b>B</b> Bold</button>'+
 '<button type="button" data-cpm-format="italic" data-cpm-format-field="'+key+'"><i>I</i> Italic</button>'+
 '<button type="button" data-cpm-format="paragraph" data-cpm-format-field="'+key+'">¶ Paragraph</button></span>':'')+
 '<textarea rows="'+(key==='q'||key==='options'||key==='back'||key==='why'?5:2)+'" data-cpm-field="'+key+'" style="display:block;width:100%;white-space:pre-wrap">'+E(key==='exams'?(x.exams||[]).join(', '):key==='options'?(x.options||[]).join('\n'):key==='correct'?String((x.correct??0)+1):(x[key]||''))+'</textarea></label>';
 show('✏️ '+(isNew?'Add':'Edit')+' Master Study item','<p class="small">Save Draft changes only this browser. Publish to Site updates the shared question bank after GitHub Pages deploys.</p>'+'<div class="buttonrow" style="position:sticky;top:0;z-index:5;padding:10px;background:#f1f7ff;border:2px solid #bdd2e8;border-radius:12px;margin:8px 0">'+btn('💾 Save Draft','data-cpm-save',x.id)+btn('🚀 Publish to Site','data-cpm-publish-open',x.id)+'</div>'+ '<label style="display:block;margin:12px 0;font-weight:900">Question type<select data-cpm-field="type" style="display:block;width:100%"><option value="mc" '+(mc?'selected':'')+'>Multiple choice</option><option value="flash" '+(!mc?'selected':'')+'>Flashcard / open recall</option></select></label>'+values.map(([k,l])=>field(k,l)).join('')+'<div data-cpm-mc style="display:'+(mc?'block':'none')+'">'+field('options','Multiple-choice options (one per line)')+field('correct','Correct answer number')+'</div><div data-cpm-flash style="display:'+(mc?'none':'block')+'">'+field('back','Flashcard answer')+'</div>'+field('why','Explanation')+field('photo','Photo URL (optional)')+
 '<p class="tiny">Answer formatting: <b>Bold</b> adds **double asterisks**, <i>Italic</i> adds *single asterisks*. Press Enter twice for a new paragraph. Preview is shown when studying.</p>'+
 '<label><b>Replace image from device</b> <input type="file" accept="image/png,image/jpeg,image/webp" data-cpm-photo></label><p class="tiny">Paste a new photo URL above or upload an image. Clear the Photo URL field and save to remove one. Images above 350 KB require a hosted URL.</p><div class="buttonrow">'+btn('Save Draft','data-cpm-save',x.id)+btn('🚀 Publish to Site','data-cpm-publish-open',x.id)+btn('Cancel','data-cpm-action',isNew?'menu':'draw')+'</div>');
}
function save(id){
 const q=k=>api.body.querySelector('[data-cpm-field="'+k+'"]')?.value?.trim()||'';
 if(!q('q'))return show('Question required','<p>Enter a study question before saving.</p>'+btn('Back','data-cpm-action','menu'));
 const mc=q('type')==='mc';let options=mc?q('options').split('\n').map(x=>x.trim()).filter(Boolean):[];
 if(!mc&&!q('back'))return show('Answer required','<p>Enter a flashcard answer.</p>'+btn('Back','data-cpm-action','menu'));
 if(mc && (options.length<2||options.length>6||new Set(options).size!==options.length||!Number.isInteger(Number(q('correct')))||Number(q('correct'))<1||Number(q('correct'))>options.length))return show('Check MC options','<p>Provide at least two choices, or leave the options empty for a flashcard.</p>'+btn('Back','data-cpm-action','menu'));
 const correct=Math.max(0,Math.min(options.length-1,(Number(q('correct'))||1)-1));
 const exams=[...new Set(q('exams').split(/[\s,]+/).filter(v=>/^[1-5]$/.test(v)))];if(!exams.length)return show('Exam membership required','<p>Choose at least one exam number from 1 to 5.</p>'+btn('Back','data-cpm-action','menu'));
 const item={exams,topic:q('topic')||'General',q:q('q'),back:mc?'':q('back'),why:q('why'),photo:q('photo'),options,correct};
 const d=data(),original=all().find(x=>x.id===id);
 if(!original){d.added.push({id,...item,source:'Custom study item',exams})}else d.edits[id]=item;
 if(!store(d))return show('Save failed','<p>Browser storage may be full, particularly with photos.</p>'+btn('Back','data-cpm-action','menu'));
 if(session&&original){session.pool=session.pool.map(x=>x.id===id?{...x,...item}:x);saveSession()}manage();return {...original,id,...item,source:original?.source||'Custom study item',exams};
}
function publishForm(id){
 const item=save(id);if(!item)return;pendingPublish=item;
 const vault=window.VPQ_OWNER_KEY_VAULT;
 show("🚀 Publish Master Study card",
 "<p><b>"+E(item.q)+"</b></p><p>Publish these corrections for everyone after GitHub Pages deploys. Your draft remains private until confirmed.</p>"+
 "<p class=\"tiny\">Requires repository owner access. "+(vault?.exists?.()?"Encrypted owner key available.":"Enter a GitHub token with Contents: read/write permission.")+"</p>"+
 "<label>Owner key password <input data-cpm-pass type=\"password\" autocomplete=\"off\" style=\"display:block;width:100%\"></label>"+
 "<label>GitHub token (alternative) <input data-cpm-token type=\"password\" autocomplete=\"off\" style=\"display:block;width:100%\"></label>"+
 "<p data-cpm-publish-status role=\"status\"></p>"+
 btn("🚀 Confirm Publish to Site","data-cpm-publish-confirm",item.id)+btn("Cancel","data-cpm-action","menu"));
}
async function publishNow(button){
 if(!pendingPublish)throw Error("Save a draft before publishing.");
 const vault=window.VPQ_OWNER_KEY_VAULT,tokenInput=api.body.querySelector("[data-cpm-token]"),passInput=api.body.querySelector("[data-cpm-pass]");
 const raw=tokenInput?.value.trim()||"",password=passInput?.value||"";
 if(tokenInput)tokenInput.value="";if(passInput)passInput.value="";
 const status=message=>{const el=api.body.querySelector("[data-cpm-publish-status]");if(el)el.textContent=message};
 button.disabled=true;
 try{
  const token=raw||await vault?.unlock?.(password);if(!token)throw Error("Enter a GitHub token or unlock the owner key.");
  const item=await window.VPQ_MASTER_PUBLISHER.publish(token,pendingPublish,status);
  const d=data();delete d.edits[item.id];d.added=d.added.filter(x=>x.id!==item.id);store(d);
  if(session){const i=session.pool.findIndex(x=>x.id===item.id);if(i>=0)session.pool[i]={...session.pool[i],...item}}
  pendingPublish=null;
  show("✅ Master Study published","<p>Changes committed to GitHub. They will be visible to all users after deployment.</p>"+btn("Study menu","data-cpm-action","menu"));
 }catch(error){status("Publish failed: "+String(error?.message||error));button.disabled=false}
}
function init(context){
 if(api)return;api=context;installStyles();restoreSession();Promise.all([window.VPQ_MASTER_PUBLISHER?.load?.(),window.VPQ_MASTER_PUBLISHER?.loadCytology?.()]).then(()=>{if(api.body?.querySelector?.('.vpq-cpm [data-cpm-setting]'))home()}).catch(()=>{});
 document.addEventListener('keydown',event=>{
  if(!session||event.repeat||event.ctrlKey||event.altKey||event.metaKey||event.shiftKey||event.isComposing)return;
  const target=event.target;
  if(target?.closest?.('input,textarea,select,[contenteditable]:not([contenteditable="false"])'))return;
  const body=api?.body,root=body?.querySelector?.('.vpq-cpm');
  if(!root||!root.getClientRects().length||!root.querySelector('.vpq-cpm-question'))return;
  const k=event.key.toLowerCase();
  let selector='';
  if(k==='q')selector='[data-cpm-action="prev"]';
  else if(k==='w')selector='[data-cpm-action="next"]';
  else if(k===' ')selector='[data-cpm-action="flip"]';
  else if(['1','2','3','4'].includes(k)){
   const choice=root.querySelector('[data-cpm-choice]:not([disabled])');
   if(choice)selector='[data-cpm-choice="'+(Number(k)-1)+'"]:not([disabled])';
   else if(root.querySelector('.vpq-cpm-response')&&k!=='4')selector='[data-cpm-rating="'+({1:'redo',2:'almost',3:'got'}[k])+'"]';
  }
  const b=selector&&root.querySelector(selector);
  if(!b||b.disabled)return;
  event.preventDefault();event.stopImmediatePropagation();b.click();
 },true);
 document.addEventListener('click',event=>{
  const inside=event.target.closest?.('#modalBody .vpq-cpm');if(!inside)return;
 const b=event.target.closest('[data-cpm-action],[data-cpm-choice],[data-cpm-rating],[data-cpm-format],[data-cpm-save],[data-cpm-publish-open],[data-cpm-publish-confirm],[data-cpm-edit-id],[data-cpm-para-edit],[data-cpm-para-save],[data-cpm-para-preview],[data-cpm-para-confirm],[data-cpm-para-archive],[data-cpm-para-discard],[data-cpm-para-photo-open],[data-cpm-para-photo-select]');if(!b)return;
  event.preventDefault();event.stopImmediatePropagation();
  try{
 if(b.hasAttribute('data-cpm-format')){
  const target=api.body.querySelector('[data-cpm-field="'+b.dataset.cpmFormatField+'"]');
  if(!target)return;
  const start=target.selectionStart,end=target.selectionEnd,selected=target.value.slice(start,end);
  const mode=b.dataset.cpmFormat;
  const insert=mode==='paragraph'?'\n\n':mode==='bold'?'**'+(selected||'text')+'**':'*'+(selected||'text')+'*';
  target.setRangeText(insert,start,end,'select');target.focus();return;
 }
 if(isPara()){if(b.hasAttribute('data-cpm-para-photo-open'))return paraPhotoOpen();if(b.hasAttribute('data-cpm-para-photo-select'))return paraPhotoSelect(b.dataset.cpmParaPhotoSelect);if(b.dataset.cpmAction==='para-add')return paraAdd();if(b.hasAttribute('data-cpm-para-archive'))return paraArchive(b.dataset.cpmParaArchive);if(b.hasAttribute('data-cpm-para-discard'))return paraDiscard(b.dataset.cpmParaDiscard);if(b.hasAttribute('data-cpm-para-edit'))return paraEdit(b.dataset.cpmParaEdit);if(b.hasAttribute('data-cpm-para-save'))return paraSave(b.dataset.cpmParaSave,false);if(b.hasAttribute('data-cpm-para-preview'))return paraSave(b.dataset.cpmParaPreview,true);if(b.hasAttribute('data-cpm-para-confirm'))return paraPublish(b,b.dataset.cpmParaConfirm);if(b.dataset.cpmAction==='para-manage')return paraManage();}
 if(isPara()&&['data-cpm-save','data-cpm-edit-id','data-cpm-publish-open','data-cpm-publish-confirm'].some(a=>b.hasAttribute(a)))return;
 if(b.hasAttribute('data-cpm-save'))return save(b.dataset.cpmSave);
 if(b.hasAttribute('data-cpm-edit-id')){editTarget=b.dataset.cpmEditId;return edit(false)}
 if(b.hasAttribute('data-cpm-publish-open'))return publishForm(b.dataset.cpmPublishOpen);
 if(b.hasAttribute('data-cpm-publish-confirm')){publishNow(b);return}
 if(b.hasAttribute('data-cpm-rating')&&session){
  const item=session.pool[session.i],rating=b.dataset.cpmRating,d=data();if(!item||session.previewIndex!=null)return;if(isPara()&&rating==='got'&&(cardIsMC(item)?session.choice!==item.correct:!session.face)){rewardNotice='Answer correctly or reveal the recall answer before marking Got It. Use Redo or Almost to revisit it.';return draw()}
  d.ratings[item.id]=rating;store(d);if(isPara()&&(session.choice!==null||session.face))window.VPQ_PATHOGEN_ATLAS?.recordMasterAttempt?.(item.id,cardIsMC(item)?session.choice===item.correct:rating==='got');
  if(item.cytology&&rating!=='got')window.VPQ_CYTOLOGY_UNIT?.markMastery?.(item.id,rating);
  session.rated[session.i]=rating;
  scheduleReview(item.id,rating);saveSession();
  rewardNotice='';
  if(rating==='got'){
   const isMC=cardIsMC(item);
   const eligible=isMC?session.choice===item.correct:session.face;
   if(eligible&&typeof api.awardQuestion==='function'){
    // Match the existing lab's ledger for questions reused by the master bank.
    const namespace=item.ns||(item.cytology?'cytology-unit':item.id.startsWith('clp-')?'clinpath':'clinpath-master');
    const reward=api.awardQuestion(namespace,item.id,true);
    if(item.cytology)window.VPQ_CYTOLOGY_UNIT?.markMastery?.(item.id,'got');
    if(reward?.reason==='first-mastery')rewardNotice='⭐ +'+reward.xp+' XP'+(reward.coins?' · 🪙 +'+reward.coins+' coins':' · Coin milestones build as you master questions');
    else rewardNotice='Already rewarded for mastering this question';
   }else if(!eligible){rewardNotice=isMC?'Choose the correct answer to earn a mastery reward.':'Flip the card before marking Got It to earn rewards.'}
  }
  // Rating is the advance action: save the viewed card in Previous history,
  // then move forward without requiring a separate Next click.
  session.history.push({id:item.id,rating});
  session.i++;
  session.face=false;
  session.choice=null;
  session.previewIndex=null;
  saveSession();
  return draw();
 }
 if(b.hasAttribute('data-cpm-choice')&&session&&session.choice===null){session.choice=Number(b.dataset.cpmChoice);saveSession();return draw()}
 const action=b.dataset.cpmAction;
 if(action==='home'){if(isPara()){switchSubject('clinpath');return window.VPQ_PATHOGEN_ATLAS?.courseHub?.()}return window.VPQ_CLINPATH_REFERENCE_HUB?.open?.()}
 if(action==='menu'){rewardNotice='';return home()}
 if(action==='start')return start();
 if(action==='resume'){if(restoreSession())return draw();return home()}
 if(action==='recover')return recover()
 if(isPara()&&['manage','glossary','edit','add'].includes(action))return paraHome();
 if(action==='manage')return manage();
 if(action==='glossary')return glossary();
 if(action==='next'&&session){
  rewardNotice='';
  if(session.previewIndex!=null){
   session.previewIndex++;
   if(session.previewIndex>=session.history.length)session.previewIndex=null;
   saveSession();return draw();
  }
  const current=session.pool[session.i];
  if(current)session.history.push({id:current.id,rating:session.rated[session.i]||null});
  session.i++;session.face=false;session.choice=null;saveSession();return draw();
 }
 if(action==='prev'&&session&&session.history.length){
  session.previewIndex=session.previewIndex==null?session.history.length-1:Math.max(0,session.previewIndex-1);
  saveSession();return draw();
 }
 if(action==='current'&&session){session.previewIndex=null;saveSession();return draw()}
 if(action==='flip'&&session){session.face=!session.face;saveSession();return draw()}
 if(action==='star'&&session){const d=data(),id=session.pool[session.i].id;d.stars[id]=!d.stars[id];store(d);return draw()}
 if(action==='edit'){editTarget=session?.pool[session.i]?.id||null;return edit(false)}
 if(action==='add'){editTarget=null;return edit(true)}
 if(action==='draw')return session?draw():manage();
  }catch(error){console.error('[Master Study] interaction failed',error);show('Master Study · Error','<p>Unable to open this item: '+E(error?.message||error)+'</p>'+btn('← Study menu','data-cpm-action','menu'))}
 },true);
 context.body.addEventListener('change',event=>{
 if(isPara()&&event.target.matches('[data-cpm-para-upload]'))return paraUploadFile(event.target);
 if(isPara()&&event.target.matches('[data-cpm-para-photo-search]'))return paraPhotoSearchInto(event.target.value);
 if(isPara()&&event.target.matches('[data-cpm-para-search]'))return paraManage(event.target.value);
 if(event.target.matches('[data-cpm-glossary]'))return glossary(event.target.value);
 if(event.target.matches('[data-cpm-search]'))return manage(event.target.value);
 const el=event.target;
 if(el.matches('[data-cpm-field="type"]')){api.body.querySelector('[data-cpm-mc]').style.display=el.value==='mc'?'block':'none';api.body.querySelector('[data-cpm-flash]').style.display=el.value==='flash'?'block':'none';return}
 if(el.matches('[data-cpm-setting]')){settings[el.dataset.cpmSetting]=el.value;return}
 if(el.matches('[data-cpm-photo]')&&el.files?.[0]){
 const file=el.files[0];if(file.size>350000){alert('Image exceeds the 350 KB browser-save limit. Use the image URL field instead.');return}
 const reader=new FileReader();reader.onload=()=>{const box=context.body.querySelector('[data-cpm-field="photo"]');if(box)box.value=String(reader.result||'')};reader.readAsDataURL(file);
 }
 });
}
/* Owner Review hook: open the existing editor for one card by ID. */
function editById(id){switchSubject('clinpath');editTarget=id;return edit(false)}
/* Shared star: unit practice screens star the same canonical IDs as Master Study (same saved d.stars). */
function isParasitologyStarred(id){return !!readAt('vpq-parasitology-master-v1').stars?.[id]}
function toggleParasitologyStar(id){if(!window.VPQ_PATHOGEN_ATLAS?.masterItems?.().some(x=>x.id===id))return false;const k='vpq-parasitology-master-v1',d=readAt(k);d.stars=d.stars||{};if(d.stars[id])delete d.stars[id];else d.stars[id]=true;storeAt(k,d);return !!d.stars[id]}
function isStarred(id){return !!readAt('vpq-clinpath-master-v1').stars?.[id]}
function toggleStar(id){const k='vpq-clinpath-master-v1',d=readAt(k);d.stars=d.stars||{};d.stars[id]=!d.stars[id];if(!d.stars[id])delete d.stars[id];storeAt(k,d);return !!d.stars[id]}
function starButton(id){const on=isStarred(id);return '<button type="button" data-vpq-star="'+E(id)+'" aria-pressed="'+on+'" title="Star this question (also starred in Master Study)" style="'+(on?'background:#fff4cc;border-color:#e0b100;color:#7a5a00;font-weight:800':'')+'">'+(on?'★ Starred':'☆ Star')+'</button>'}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-vpq-star]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();const id=b.dataset.vpqStar,on=toggleStar(id);document.querySelectorAll('[data-vpq-star]').forEach(x=>{if(x.dataset.vpqStar===id)x.outerHTML=starButton(id)})},true);
return Object.freeze({init,home:openClinical,openParasitology,recordParasitologyRating,isParasitologyStarred,toggleParasitologyStar,all:clinicalItems,markCytology,editById,isStarred,toggleStar,starButton});
})();
