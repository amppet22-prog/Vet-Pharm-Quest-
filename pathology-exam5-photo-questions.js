/* Exam 5 photo questions for atlas topics that had no photo question yet (Phase 3 of the pathology coverage plan).
   L50–58 (heart, upper and lower respiratory, pleura). Adds to the "Photo ID (lecture photos)" section of each lecture in the MCQ center (VPQ_PATH_LECTURE_LEARN). */
(function(){'use strict';
const QS={
"50": [
{
"id": "photo-e5-50-01",
"lecture": "50",
"prompt": "A dog with mitral valve disease died in respiratory distress. The lungs are heavy and wet with widened interlobular septa, and froth fills the airways. Which side of the heart failed?",
"options": [
"Left side — pulmonary venous congestion and edema",
"Right side — systemic venous congestion",
"Both sides equally, with no lung change",
"Neither — this is an infectious pneumonia"
],
"correctIndex": 0,
"explanation": "Left-sided failure backs blood up into the pulmonary veins and capillaries, raising hydrostatic pressure in the lungs: pulmonary edema (wet, heavy lungs, frothy airway fluid) and later heart-failure cells (hemosiderin macrophages). Right-sided failure causes systemic congestion: nutmeg liver, ascites, subcutaneous edema.",
"topic": "Left-sided heart failure",
"courseReferenceImage": "pathology-course-photos/exam5/L50/pulmonary-edema.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l50-section-3",
"difficulty": "photo ID",
"source": "Pathology L50 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-50-02",
"lecture": "50",
"prompt": "The cut liver has a mottled pattern of dark red centrilobular areas and paler periportal tissue. The animal also had ascites. Which condition explains it?",
"options": [
"Acute hepatic lipidosis from anorexia",
"Chronic passive congestion (right heart failure)",
"Random multifocal bacterial hepatitis",
"Diffuse hepatic amyloidosis (waxy)"
],
"correctIndex": 1,
"explanation": "\"Nutmeg liver\" = chronic passive congestion: right-sided failure raises central venous pressure, so blood pools around central veins (zone 3, dark red) with atrophy/degeneration of centrilobular hepatocytes, while periportal hepatocytes look paler (sometimes fatty). Ascites and brisket edema follow.",
"topic": "Right-sided heart failure",
"courseReferenceImage": "pathology-course-photos/exam5/L50/nutmeg-liver.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l50-section-4",
"difficulty": "photo ID",
"source": "Pathology L50 lecture photo · original Claude question (2026-12-17)"
}
],
"51": [
{
"id": "photo-e5-51-01",
"lecture": "51",
"prompt": "A cat fed a homemade diet has heart failure; the heart has a dilated ventricle with a thin wall. Which nutrient deficiency was the classic cause in cats?",
"options": [
"Thiamine",
"Vitamin E/selenium",
"Taurine",
"Carnitine only"
],
"correctIndex": 2,
"explanation": "Taurine deficiency causes dilated cardiomyopathy in cats (and some dogs on grain-free or homemade diets): eccentric hypertrophy with thin walls and dilated chambers. Supplementation can reverse it. Thiamine deficiency causes neurologic disease; vitamin E/Se deficiency causes myocardial necrosis.",
"topic": "Taurine-deficient DCM",
"courseReferenceImage": "pathology-course-photos/exam5/L51/taurine-dcm-cat.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l51-section-1",
"difficulty": "photo ID",
"source": "Pathology L51 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-51-02",
"lecture": "51",
"prompt": "In a cat with hypertrophic cardiomyopathy, a thrombus has formed in the enlarged left atrium (C, arrow). Which complication commonly follows?",
"options": [
"Pulmonary thromboembolism to the lungs",
"Hemopericardium with cardiac tamponade",
"Isolated right-sided heart failure",
"Aortic thromboembolism to the hind limbs"
],
"correctIndex": 3,
"explanation": "In feline cardiomyopathy the dilated left atrium has slow, turbulent flow (stasis), so thrombi form there; fragments travel down the aorta and lodge at the trifurcation, cutting off blood to the hind limbs (cold, painful, pulseless). Left-sided thrombi go to the systemic circulation, not the lungs.",
"topic": "Atrial thrombus in cardiomyopathy",
"courseReferenceImage": "pathology-course-photos/exam5/L51/la-thrombus.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l51-section-3",
"difficulty": "photo ID",
"source": "Pathology L51 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-51-03",
"lecture": "51",
"prompt": "A cat in heart failure has a left ventricle lined by thick, white, opaque endocardium. What type of cardiomyopathy limits filling this way?",
"options": [
"Restrictive cardiomyopathy (endocardial fibrosis)",
"Dilated cardiomyopathy",
"Hypertrophic cardiomyopathy",
"Arrhythmogenic right ventricular cardiomyopathy"
],
"correctIndex": 0,
"explanation": "Restrictive cardiomyopathy: endocardial/myocardial fibrosis (endomyocardial fibrosis, endocardial fibroelastosis) makes the ventricle stiff, so it cannot fill (diastolic dysfunction), and the atria dilate. HCM thickens the myocardium; DCM thins it; ARVC (Boxers) replaces the RV with fat and fibrous tissue.",
"topic": "Restrictive cardiomyopathy",
"courseReferenceImage": "pathology-course-photos/exam5/L51/rcm-endocardium.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l51-section-4",
"difficulty": "photo ID",
"source": "Pathology L51 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-51-04",
"lecture": "51",
"prompt": "A young Bulldog has a murmur; the opened right outflow tract shows a narrowed region below the valve and a dilated pulmonary trunk (d). How does the right ventricle respond?",
"options": [
"Eccentric hypertrophy (volume overload)",
"Concentric hypertrophy (pressure overload)",
"Atrophy",
"No change"
],
"correctIndex": 1,
"explanation": "Stenosis forces the ventricle to pump against high resistance — pressure overload — so the wall thickens with a small lumen (concentric hypertrophy); turbulent jets dilate the vessel beyond the narrowing (post-stenotic dilation). Volume overload (shunts, valve insufficiency) causes eccentric hypertrophy.",
"topic": "Pulmonic stenosis",
"courseReferenceImage": "pathology-course-photos/exam5/L51/ps-cut.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l51-section-7",
"difficulty": "photo ID",
"source": "Pathology L51 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-51-05",
"lecture": "51",
"prompt": "A young Labrador Retriever has right-sided heart failure; the tricuspid valve is malformed with short, thick chordae and the right atrium is huge. What is the defect?",
"options": [
"Endocardiosis of the mitral valve",
"Pulmonic stenosis",
"Tricuspid valve dysplasia",
"Ventricular septal defect"
],
"correctIndex": 2,
"explanation": "Tricuspid valve dysplasia (Labradors predisposed) causes tricuspid regurgitation — volume overload of the right atrium and ventricle with marked RA dilation and right-sided failure. Mitral endocardiosis affects old small dogs; PS causes concentric RV hypertrophy.",
"topic": "Tricuspid dysplasia",
"courseReferenceImage": "pathology-course-photos/exam5/L51/tv-dysplasia.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l51-section-17",
"difficulty": "photo ID",
"source": "Pathology L51 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-51-06",
"lecture": "51",
"prompt": "An opened heart shows a VSD, an aorta (a) overriding the septum and a thick right ventricle (rv); the animal was cyanotic. Which defect completes this tetralogy?",
"options": [
"Patent ductus arteriosus",
"Atrial septal defect",
"Mitral dysplasia",
"Pulmonic stenosis"
],
"correctIndex": 3,
"explanation": "Tetralogy of Fallot = pulmonic stenosis + VSD + overriding (dextropositioned) aorta + RV hypertrophy (Keeshonds predisposed). Because of the PS, unoxygenated blood shunts right-to-left through the VSD into the aorta, causing cyanosis and polycythemia.",
"topic": "Tetralogy of Fallot",
"courseReferenceImage": "pathology-course-photos/exam5/L51/tof.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l51-section-8",
"difficulty": "photo ID",
"source": "Pathology L51 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-51-07",
"lecture": "51",
"prompt": "A puppy regurgitates solid food after weaning; the esophagus is dilated cranial to the heart, trapped by a ring of aorta and ligamentum arteriosum. What is the anomaly?",
"options": [
"Persistent right aortic arch (vascular ring)",
"Congenital idiopathic megaesophagus",
"Esophageal foreign body with stricture",
"Patent ductus arteriosus (left to right)"
],
"correctIndex": 0,
"explanation": "In PRAA the aorta develops from the right 4th arch, so the ligamentum arteriosum encircles the esophagus with the aorta and heart base; the esophagus dilates CRANIAL to the ring (cranial thoracic megaesophagus). Regurgitation starts at weaning onto solid food; surgery cuts the ligamentum.",
"topic": "PRAA",
"courseReferenceImage": "pathology-course-photos/exam5/L51/praa-ring.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l51-section-9",
"difficulty": "photo ID",
"source": "Pathology L51 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-51-08",
"lecture": "51",
"prompt": "Several 6-week-old puppies in a litter died suddenly; hearts have pale streaks, and histology shows lymphocytes and intranuclear inclusions in myocytes. What happened?",
"options": [
"Taurine-deficient dilated cardiomyopathy",
"Parvoviral myocarditis (early-life infection)",
"Doxorubicin cardiotoxicity from chemo",
"Bacterial vegetative endocarditis"
],
"correctIndex": 1,
"explanation": "Canine parvovirus 2 replicates in dividing cells; in puppies infected before ~8 weeks (before maternal antibodies protect, and while myocytes still divide), it causes necrotizing nonsuppurative myocarditis with intranuclear inclusions and sudden death or later heart failure. Older puppies get the enteric form.",
"topic": "Parvoviral myocarditis",
"courseReferenceImage": "pathology-course-photos/exam5/L51/parvo-myocarditis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l51-section-10",
"difficulty": "photo ID",
"source": "Pathology L51 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-51-09",
"lecture": "51",
"prompt": "A dog treated with chemotherapy for lymphoma develops heart failure; the heart is dilated and flabby. Which drug is the classic cause?",
"options": [
"Vincristine",
"Prednisolone",
"Doxorubicin",
"Cyclophosphamide"
],
"correctIndex": 2,
"explanation": "Doxorubicin (an anthracycline) causes cumulative, dose-dependent cardiotoxicity through oxidative injury: myocyte vacuolation and loss leading to a dilated cardiomyopathy picture and arrhythmias. Cyclophosphamide causes sterile hemorrhagic cystitis; vincristine causes neuropathy.",
"topic": "Doxorubicin cardiotoxicity",
"courseReferenceImage": "pathology-course-photos/exam5/L51/doxorubicin-dilated.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l51-section-11",
"difficulty": "photo ID",
"source": "Pathology L51 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-51-10",
"lecture": "51",
"prompt": "A dog with chronic kidney failure has rough, white-yellow plaques in the left atrium (A) and ulcerated endocardium (B). What process produced them?",
"options": [
"Bacterial vegetative endocarditis",
"Endocardiosis (myxomatous valves)",
"Endocardial fibroelastosis (restrictive)",
"Uremic ulcerative endocarditis"
],
"correctIndex": 3,
"explanation": "In uremia, toxic damage to the left atrial endocardium causes ulceration and mineralization (high Ca × P). It is one of the classic extrarenal lesions of uremia, with gastritis, oral ulcers, intercostal mineralization and fibrinous pericarditis. Bacterial endocarditis forms friable vegetations on valves.",
"topic": "Uremic endocarditis",
"courseReferenceImage": "pathology-course-photos/exam5/L51/uremic-endocarditis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l51-section-18",
"difficulty": "photo ID",
"source": "Pathology L51 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-51-11",
"lecture": "51",
"prompt": "An old German Shepherd collapsed; the pericardial sac is full of blood and there is a dark mass on the right auricle. Why did it die?",
"options": [
"Tamponade: blood in the sac blocks ventricular filling",
"Pulmonary edema from chronic mitral regurgitation",
"Ventricular rupture after myocardial infarction",
"Hemothorax from a ruptured lung tumor"
],
"correctIndex": 0,
"explanation": "Bleeding from a right atrial/auricular hemangiosarcoma fills the pericardial sac; the pressure collapses the thin-walled right heart so it cannot fill (cardiac tamponade), causing weak pulses, muffled heart sounds and shock. Heart-base tumors and idiopathic pericardial effusion are differentials.",
"topic": "Cardiac tamponade",
"courseReferenceImage": "pathology-course-photos/exam5/L51/hemopericardium.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l51-section-14",
"difficulty": "photo ID",
"source": "Pathology L51 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-51-12",
"lecture": "51",
"prompt": "A Boxer has a firm, pale mass at the heart base (arrow) around the great vessels. Which tumor is most likely?",
"options": [
"Right atrial hemangiosarcoma",
"Chemodectoma (aortic body tumor)",
"Mesothelioma",
"Cardiac lymphoma"
],
"correctIndex": 1,
"explanation": "Chemodectomas arise from chemoreceptor cells of the aortic body at the heart base; brachycephalic breeds (Boxers, Boston Terriers) are predisposed, possibly from chronic hypoxia. They are firm, pale neuroendocrine tumors. Ectopic thyroid carcinoma is the main heart-base differential. HSA favors the right atrium/auricle.",
"topic": "Chemodectoma",
"courseReferenceImage": "pathology-course-photos/exam5/L51/chemodectoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l51-section-15",
"difficulty": "photo ID",
"source": "Pathology L51 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-51-13",
"lecture": "51",
"prompt": "A young pig at slaughter has a pale, nodular mass of striated muscle origin in the ventricle. What is it?",
"options": [
"Chemodectoma of the heart base",
"Metastatic osteosarcoma nodule",
"Cardiac rhabdomyoma (benign)",
"Cardiac lymphoma (infiltrative)"
],
"correctIndex": 2,
"explanation": "Cardiac rhabdomyomas are benign tumors (likely hamartomas) of cardiac muscle, reported in pigs and other young animals, usually found incidentally. Chemodectomas are heart-base tumors; bovine lymphoma infiltrates the right atrium.",
"topic": "Cardiac rhabdomyoma",
"courseReferenceImage": "pathology-course-photos/exam5/L51/rhabdomyoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l51-section-16",
"difficulty": "photo ID",
"source": "Pathology L51 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-51-14",
"lecture": "51",
"prompt": "An opened pulmonary artery from a dog shows a rough, villous intima. Which parasite causes this proliferative endarteritis?",
"options": [
"Angiostrongylus vasorum only",
"Aelurostrongylus abstrusus",
"Strongylus vulgaris",
"Dirofilaria immitis"
],
"correctIndex": 3,
"explanation": "Adult Dirofilaria immitis in the pulmonary arteries damage the endothelium, causing villous myointimal proliferation, thrombosis and pulmonary hypertension, which leads to right ventricular hypertrophy and right-sided failure (cor pulmonale). Strongylus vulgaris causes cranial mesenteric arteritis in horses.",
"topic": "Heartworm endarteritis",
"courseReferenceImage": "pathology-course-photos/exam5/L51/heartworm-pa.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l51-section-19",
"difficulty": "photo ID",
"source": "Pathology L51 lecture photo · original Claude question (2026-12-17)"
}
],
"52": [
{
"id": "photo-e5-52-01",
"lecture": "52",
"prompt": "A white arrow marks an opening just below the aortic valve in the interventricular septum. In which direction does blood usually shunt, and why?",
"options": [
"Left to right — LV pressure exceeds RV pressure",
"Right to left — RV pressure exceeds LV pressure",
"Between the atria through the foramen ovale",
"From the aorta into the pulmonary artery"
],
"correctIndex": 0,
"explanation": "A (usually high, membranous) VSD shunts blood left-to-right because LV pressure exceeds RV pressure, causing volume overload of the lungs, LA and LV and a right-sided murmur. If pulmonary hypertension develops, the shunt can reverse (Eisenmenger). Most common congenital defect in cattle and horses.",
"topic": "Ventricular septal defect",
"courseReferenceImage": "pathology-course-photos/exam5/L52/vsd-high.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l52-section-0",
"difficulty": "photo ID",
"source": "Pathology L52 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-52-02",
"lecture": "52",
"prompt": "A probe passes through the wall between the two atria. How does this differ from a patent foramen ovale?",
"options": [
"They are the same lesion with different names",
"ASD is a true hole; PFO is an unsealed fetal flap",
"A PFO is a hole between the two ventricles",
"An ASD always shunts right to left at birth"
],
"correctIndex": 1,
"explanation": "An ASD (septum secundum or primum type) is a real hole in the atrial septum; a patent foramen ovale is the fetal flap valve that never fused, which only opens when right atrial pressure exceeds left. Both may shunt left-to-right; a large ASD causes right-sided volume overload.",
"topic": "Atrial septal defect",
"courseReferenceImage": "pathology-course-photos/exam5/L52/asd-probe.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l52-section-2",
"difficulty": "photo ID",
"source": "Pathology L52 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-52-03",
"lecture": "52",
"prompt": "A young Newfoundland died suddenly; a white fibrous ridge (arrows) lies just below the aortic valve. What will the left ventricle show?",
"options": [
"Eccentric hypertrophy (volume overload)",
"Thin-walled dilation",
"Concentric hypertrophy (pressure overload)",
"Normal thickness"
],
"correctIndex": 2,
"explanation": "Subaortic stenosis (fibrous ring/ridge below the aortic valve; Newfoundlands, Golden Retrievers, Rottweilers, Boxers) creates pressure overload, so the LV wall thickens concentrically; subendocardial ischemia, arrhythmias and sudden death are common, and turbulent flow predisposes to endocarditis.",
"topic": "Subaortic stenosis",
"courseReferenceImage": "pathology-course-photos/exam5/L52/sas-band.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l52-section-3",
"difficulty": "photo ID",
"source": "Pathology L52 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-52-04",
"lecture": "52",
"prompt": "The ventricular wall has pale white streaks (W). Which group of causes should you consider?",
"options": [
"Only bacterial endocarditis with emboli",
"Normal postmortem change (no significance)",
"Congenital septal defects with shunting",
"Vitamin E/Se deficiency, ionophores, gossypol, ischemia"
],
"correctIndex": 3,
"explanation": "Pale white streaks in myocardium are necrosis (often with dystrophic mineralization). Causes: nutritional myopathy (vitamin E/Se), toxins (ionophores, gossypol, cardiac glycoside plants), ischemia, viral myocarditis (parvo). They become pale fibrous scars if the animal survives.",
"topic": "Myocardial necrosis",
"courseReferenceImage": "pathology-course-photos/exam5/L52/myocardial-necrosis-streaks.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l52-section-4",
"difficulty": "photo ID",
"source": "Pathology L52 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-52-05",
"lecture": "52",
"prompt": "Cattle that received an over-mixed feed batch died; the ventricular wall has pale areas of necrosis (arrows). Which feed additive is most likely?",
"options": [
"Monensin (ionophore)",
"Urea (NPN source)",
"Copper sulfate",
"Salt (sodium)"
],
"correctIndex": 0,
"explanation": "Ionophore overdose (or horses and dogs accidentally eating ionophore feed) causes myocardial and skeletal myonecrosis by disrupting ion gradients and mitochondrial function. Urea causes ammonia toxicity; copper causes hemolytic crisis in sheep; salt toxicity affects the brain.",
"topic": "Ionophore cardiotoxicity",
"courseReferenceImage": "pathology-course-photos/exam5/L52/ionophore-cut.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l52-section-5",
"difficulty": "photo ID",
"source": "Pathology L52 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-52-06",
"lecture": "52",
"prompt": "Young pigs fed cottonseed meal developed heart failure; the myocardium is pale and mottled. Which toxin?",
"options": [
"Aflatoxin",
"Gossypol",
"Monensin only",
"Zearalenone"
],
"correctIndex": 1,
"explanation": "Gossypol (from cottonseed) is cardiotoxic, especially in monogastrics and young ruminants: myocardial degeneration/necrosis and heart failure, plus liver congestion. Aflatoxin is hepatotoxic; zearalenone is estrogenic.",
"topic": "Gossypol toxicosis",
"courseReferenceImage": "pathology-course-photos/exam5/L52/gossypol.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l52-section-7",
"difficulty": "photo ID",
"source": "Pathology L52 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-52-07",
"lecture": "52",
"prompt": "A feedlot calf died suddenly; the left ventricular papillary muscles have large pale areas of necrosis and inflammation (arrows). Which bacterium?",
"options": [
"Mannheimia haemolytica",
"Clostridium chauvoei",
"Histophilus somni",
"Trueperella pyogenes"
],
"correctIndex": 2,
"explanation": "Histophilus somni causes vasculitis and thrombosis in many organs: thrombotic meningoencephalitis, pneumonia, polyarthritis and necrotizing myocarditis that classically targets the left ventricular papillary muscles, causing sudden death in feedlot cattle. C. chauvoei causes cardiac blackleg (hemorrhagic, emphysematous).",
"topic": "Histophilus myocarditis",
"courseReferenceImage": "pathology-course-photos/exam5/L52/histophilus-myocarditis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l52-section-8",
"difficulty": "photo ID",
"source": "Pathology L52 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-52-08",
"lecture": "52",
"prompt": "A young steer died suddenly; the myocardium is dark and hemorrhagic, and histology shows gas bubbles among necrotic fibers. Which agent?",
"options": [
"Histophilus somni",
"Vitamin E deficiency",
"Mycobacterium bovis",
"Clostridium chauvoei"
],
"correctIndex": 3,
"explanation": "Clostridium chauvoei can cause cardiac blackleg (necrotizing, hemorrhagic, emphysematous myocarditis), with or without skeletal muscle lesions, causing sudden death in young well-grown cattle. Gas bubbles and gram-positive rods distinguish it from H. somni or nutritional necrosis.",
"topic": "Cardiac blackleg",
"courseReferenceImage": "pathology-course-photos/exam5/L52/blackleg-heart.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l52-section-9",
"difficulty": "photo ID",
"source": "Pathology L52 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-52-09",
"lecture": "52",
"prompt": "A cow's heart has protozoal cysts full of bradyzoites inside myocytes (B), with no inflammation. What is the significance?",
"options": [
"Usually incidental (Sarcocystis)",
"Cause of acute heart failure",
"Reportable disease",
"Sign of Toxoplasma abortion"
],
"correctIndex": 0,
"explanation": "Sarcocysts in cardiac and skeletal muscle of cattle, sheep and pigs are very common and usually incidental (carnivores are definitive hosts). Without inflammation they cause no disease; acute sarcocystosis (massive infection) is different and rare.",
"topic": "Cardiac sarcocysts",
"courseReferenceImage": "pathology-course-photos/exam5/L52/sarcocystis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l52-section-10",
"difficulty": "photo ID",
"source": "Pathology L52 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-52-10",
"lecture": "52",
"prompt": "A calf's atrioventricular valve leaflets have small, dark, blood-filled cysts. What are they?",
"options": [
"Vegetative bacterial endocarditis",
"Hematocysts (incidental, young ruminants)",
"Valvular hemangiosarcoma",
"Endocardiosis (myxomatous)"
],
"correctIndex": 1,
"explanation": "Valvular hematocysts are small blood-filled cysts on AV valves of young calves (and other species); they are incidental and regress. Endocarditis forms friable vegetations; endocardiosis forms smooth white nodules in old dogs.",
"topic": "Hematocysts",
"courseReferenceImage": "pathology-course-photos/exam5/L52/hematocysts.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l52-section-11",
"difficulty": "photo ID",
"source": "Pathology L52 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-52-11",
"lecture": "52",
"prompt": "A dog that ate a cholecalciferol rodenticide has white, gritty, raised plaques (arrows) on the aortic intima and in the left atrium. What process is this?",
"options": [
"Dystrophic mineralization of dead tissue only",
"Atherosclerosis",
"Metastatic mineralization from hypercalcemia",
"Visceral gout"
],
"correctIndex": 2,
"explanation": "Metastatic mineralization occurs in normal tissue when calcium × phosphorus is high (vitamin D toxicity — cholecalciferol rodenticides, Cestrum/Solanum plants — or renal failure), favoring the aorta, left atrium, lungs, kidney and stomach. Dystrophic mineralization happens in dead tissue with normal blood calcium.",
"topic": "Hypervitaminosis D / mineralization",
"courseReferenceImage": "pathology-course-photos/exam5/L52/endocardial-mineral-aorta.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l52-section-12",
"difficulty": "photo ID",
"source": "Pathology L52 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-52-12",
"lecture": "52",
"prompt": "A chicken's heart is coated with a chalky white crust. Which substance and underlying problem?",
"options": [
"Calcium from hypervitaminosis D",
"Fibrin from bacterial pericarditis",
"Fat from obesity",
"Urates from kidney failure or dehydration"
],
"correctIndex": 3,
"explanation": "Birds excrete nitrogen as uric acid; kidney damage (infectious bronchitis nephropathogenic strains, mycotoxins, high protein) or dehydration raises blood uric acid, which precipitates as chalky urate deposits on the serosa (pericardium, liver capsule) — visceral gout. Fibrinous pericarditis is yellow and stringy.",
"topic": "Visceral gout",
"courseReferenceImage": "pathology-course-photos/exam5/L52/visceral-gout.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l52-section-16",
"difficulty": "photo ID",
"source": "Pathology L52 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-52-13",
"lecture": "52",
"prompt": "The epicardium of a young mouse/rodent heart is chalky white (A), with purple mineral on histology (B). Which type of mineralization is typical in some rodent strains?",
"options": [
"Dystrophic epicardial mineralization (strain-related)",
"Metastatic mineralization only from renal failure",
"Urate deposition (gout)",
"Caseous necrosis"
],
"correctIndex": 0,
"explanation": "Epicardial mineralization is a common, often incidental, dystrophic mineralization in some rodent strains (e.g. certain mice), seen as chalky white epicardium. In other species, consider vitamin E/Se deficiency (dystrophic, in dead myocytes) or hypervitaminosis D (metastatic).",
"topic": "Epicardial mineralization",
"courseReferenceImage": "pathology-course-photos/exam5/L52/epicardial-mineralization.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l52-section-17",
"difficulty": "photo ID",
"source": "Pathology L52 lecture photo · original Claude question (2026-12-17)"
}
],
"54": [
{
"id": "photo-e5-54-01",
"lecture": "54",
"prompt": "Countless nodular and villous masses cover the serosa, with effusion. Which tumor arises from the cells that line this surface?",
"options": [
"Pulmonary carcinoma",
"Mesothelioma",
"Hemangiosarcoma",
"Lymphoma"
],
"correctIndex": 1,
"explanation": "Mesothelioma arises from mesothelial cells lining pleura, pericardium and peritoneum, forming innumerable nodular/villous growths with effusion. Reactive mesothelial hyperplasia can look similar. Carcinomatosis (implanted carcinoma) is the main gross differential.",
"topic": "Mesothelioma",
"courseReferenceImage": "pathology-course-photos/exam5/L54/mesothelioma-gross.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l54-section-8",
"difficulty": "photo ID",
"source": "Pathology L54 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-54-02",
"lecture": "54",
"prompt": "Alveoli are lined by plump cuboidal cells (arrows) after an episode of lung injury. What are these cells, and why are they there?",
"options": [
"Neoplastic cells of a pulmonary carcinoma",
"Alveolar macrophages filling the alveoli",
"Type II pneumocytes replacing lost type I cells",
"Club cells migrating from the bronchioles"
],
"correctIndex": 2,
"explanation": "Type I pneumocytes are thin and easily killed; type II pneumocytes are the stem cells that proliferate and differentiate to replace them. Type II hyperplasia is a marker of previous alveolar injury (interstitial pneumonia, toxins, viruses). Club cells repair bronchioles.",
"topic": "Type II pneumocyte hyperplasia",
"courseReferenceImage": "pathology-course-photos/exam5/L54/type2-hyperplasia.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l54-section-7",
"difficulty": "photo ID",
"source": "Pathology L54 lecture photo · original Claude question (2026-12-17)"
}
],
"55": [
{
"id": "photo-e5-55-01",
"lecture": "55",
"prompt": "A cow has a nodular mass at the nostril; the nasal mucosa has multifocal tan granulomas. Which group of causes is typical?",
"options": [
"Malignant catarrhal fever (gammaherpesvirus)",
"Bovine papillomavirus fibropapillomas",
"Bovine herpesvirus 1 (IBR)",
"Fungi, Rhinosporidium or nasal schistosomes"
],
"correctIndex": 3,
"explanation": "Granulomatous rhinitis in cattle is caused by fungi, the protist Rhinosporidium, nasal schistosomes, or atopy (\"summer snuffles\"), forming polypoid nodules. IBR causes acute necrotizing rhinotracheitis; MCF causes erosive and lymphoproliferative lesions.",
"topic": "Granulomatous rhinitis",
"courseReferenceImage": "pathology-course-photos/exam5/L55/granulomatous-rhinitis-cow.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l55-section-4",
"difficulty": "photo ID",
"source": "Pathology L55 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-55-02",
"lecture": "55",
"prompt": "The opened trachea has reddened mucosa with a layer of exudate. How do you describe this in a morphologic diagnosis?",
"options": [
"Trachea: tracheitis, [exudate], diffuse, acute",
"Trachea: collapse, dorsoventral, chronic",
"Trachea: neoplasia, focal, infiltrative",
"Trachea: no lesion (postmortem change)"
],
"correctIndex": 0,
"explanation": "Morphologic diagnosis: organ, then tissue + \"-itis\", then exudate type (serous, catarrhal, fibrinous, suppurative, necrotizing), distribution, chronicity and severity. Causes of tracheitis include IBR, FeHV-1, fowl pox/ILT in birds, and smoke inhalation.",
"topic": "Tracheitis",
"courseReferenceImage": "pathology-course-photos/exam5/L55/tracheitis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l55-section-5",
"difficulty": "photo ID",
"source": "Pathology L55 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-55-03",
"lecture": "55",
"prompt": "A feedlot steer has \"red nose\" — hyperemic, necrotic nasal and pharyngeal mucosa with a diphtheritic membrane. Which virus?",
"options": [
"Bovine respiratory syncytial virus",
"Bovine herpesvirus 1",
"Parainfluenza 3",
"Bovine viral diarrhea virus"
],
"correctIndex": 1,
"explanation": "Infectious bovine rhinotracheitis (BoHV-1) causes necrotizing rhinotracheitis with fibrinonecrotic membranes (\"red nose\"), conjunctivitis, abortion and IPV, and predisposes to Mannheimia pneumonia (BRDC). BRSV and PI-3 cause bronchointerstitial pneumonia; BVDV causes mucosal erosions.",
"topic": "IBR",
"courseReferenceImage": "pathology-course-photos/exam5/L55/ibr-head.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l55-section-new-ibr",
"difficulty": "photo ID",
"source": "Pathology L55 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-55-04",
"lecture": "55",
"prompt": "A dolichocephalic dog has painful nasal discharge and depigmentation of the nose; the conchae are destroyed and covered with fungal plaques (A). Which agent?",
"options": [
"Cryptococcus neoformans",
"Blastomyces dermatitidis",
"Aspergillus fumigatus",
"Rhinosporidium seeberi"
],
"correctIndex": 2,
"explanation": "Canine sinonasal aspergillosis (A. fumigatus) affects mesocephalic/dolichocephalic dogs, destroying the turbinates (turbinate lysis) with fungal plaques; hyphae are septate with acute-angle branching. Cryptococcus causes nasal disease mainly in cats.",
"topic": "Canine nasal aspergillosis",
"courseReferenceImage": "pathology-course-photos/exam5/L55/aspergillosis-dog.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l55-section-12",
"difficulty": "photo ID",
"source": "Pathology L55 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-55-05",
"lecture": "55",
"prompt": "A kitten with sneezing, ocular discharge and keratitis died; the trachea is necrotic and reddened with exudate. Which virus?",
"options": [
"Feline calicivirus",
"Feline coronavirus",
"Feline leukemia virus",
"Feline herpesvirus 1"
],
"correctIndex": 3,
"explanation": "FeHV-1 (feline viral rhinotracheitis) causes necrotizing rhinotracheitis, conjunctivitis and dendritic corneal ulcers, with intranuclear inclusions, and stays latent. Calicivirus mainly causes oral ulcers, and sometimes pneumonia or virulent systemic disease.",
"topic": "Feline herpesvirus 1",
"courseReferenceImage": "pathology-course-photos/exam5/L55/fhv-trachea.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l55-section-7",
"difficulty": "photo ID",
"source": "Pathology L55 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-55-06",
"lecture": "55",
"prompt": "A cat with an upper respiratory infection has a round ulcer on the dorsal tongue. Which virus is most likely?",
"options": [
"Feline calicivirus",
"Feline herpesvirus 1",
"Feline panleukopenia virus",
"Cowpox virus"
],
"correctIndex": 0,
"explanation": "Feline calicivirus classically causes oral (lingual and palatal) ulcers, along with mild URT signs, sometimes limping syndrome and, in virulent strains, systemic vasculitis. FeHV-1 favors the nasal cavity, conjunctiva and cornea.",
"topic": "Feline calicivirus",
"courseReferenceImage": "pathology-course-photos/exam5/L55/fcv-tongue.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l55-section-7",
"difficulty": "photo ID",
"source": "Pathology L55 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-55-07",
"lecture": "55",
"prompt": "A cat has a swollen nose; the cross section of the nasal cavity is filled with gelatinous tissue. Histology shows yeasts with thick clear capsules. What is the agent?",
"options": [
"Aspergillus",
"Cryptococcus",
"Histoplasma",
"Sporothrix"
],
"correctIndex": 1,
"explanation": "Cryptococcus neoformans/gattii (from pigeon droppings and eucalyptus) is the most common systemic fungus of cats; the nasal form forms gelatinous (\"soap bubble\") masses because of the thick polysaccharide capsule, and may spread to the brain and eyes.",
"topic": "Feline nasal cryptococcosis",
"courseReferenceImage": "pathology-course-photos/exam5/L55/cryptococcus-nasal.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l55-section-8",
"difficulty": "photo ID",
"source": "Pathology L55 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-55-08",
"lecture": "55",
"prompt": "Young pigs have swollen, deformed snouts with pus draining from necrotic bone. Which disease and agent?",
"options": [
"Progressive atrophic rhinitis — Pasteurella multocida toxin",
"Inclusion body rhinitis — porcine cytomegalovirus",
"Necrotic rhinitis (\"bullnose\") — Fusobacterium necrophorum",
"Swine influenza"
],
"correctIndex": 2,
"explanation": "Bullnose (necrotic rhinitis) follows wounds (e.g. teeth clipping) infected by Fusobacterium necrophorum, causing necrosis and osteomyelitis of the nose and face. Atrophic rhinitis instead causes loss of the conchae and a shortened, twisted snout without abscesses.",
"topic": "Necrotic rhinitis",
"courseReferenceImage": "pathology-course-photos/exam5/L55/bullnose-pigs.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l55-section-new-bullnose",
"difficulty": "photo ID",
"source": "Pathology L55 lecture photo · original Claude question (2026-12-17)"
}
],
"56": [
{
"id": "photo-e5-56-01",
"lecture": "56",
"prompt": "The thorax contains clear, pale yellow, watery fluid with few cells and low protein. What is this effusion called, and what is a common cause?",
"options": [
"Pyothorax: bacterial infection of the pleural space",
"Chylothorax: lymph leaking from the thoracic duct",
"Hemothorax: trauma or a bleeding disorder",
"Hydrothorax (transudate): heart failure or low albumin"
],
"correctIndex": 3,
"explanation": "Hydrothorax is a transudate (clear, low protein, low cells) from increased hydrostatic pressure (heart failure) or decreased oncotic pressure (hypoalbuminemia). Pyothorax is pus, chylothorax is milky lymph rich in triglyceride, and hemothorax is blood.",
"topic": "Hydrothorax",
"courseReferenceImage": "pathology-course-photos/exam5/L56/hydrothorax.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l56-section-0",
"difficulty": "photo ID",
"source": "Pathology L56 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-56-02",
"lecture": "56",
"prompt": "The thoracic cavity is filled with blood and clots. Which causes should you consider?",
"options": [
"Trauma, coagulopathy or a ruptured tumor/vessel",
"Congestive heart failure (transudate)",
"Thoracic duct rupture (chyle leak)",
"Bacterial pleuritis (purulent exudate)"
],
"correctIndex": 0,
"explanation": "Hemothorax = blood in the pleural cavity: trauma (rib fractures), coagulopathies (anticoagulant rodenticides), ruptured neoplasms (hemangiosarcoma) or vessels, lung lobe torsion. Heart failure gives a transudate; thoracic duct rupture gives chylothorax.",
"topic": "Hemothorax",
"courseReferenceImage": "pathology-course-photos/exam5/L56/hemothorax.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l56-section-1",
"difficulty": "photo ID",
"source": "Pathology L56 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-56-03",
"lecture": "56",
"prompt": "The lungs have many round red foci of hemorrhage over the surface. Which group of causes fits?",
"options": [
"Left-sided heart failure and nothing else",
"Coagulopathy, DIC, septicemia, vasculitis, trauma",
"Normal postmortem hypostatic change",
"Anthracosis from inhaled carbon"
],
"correctIndex": 1,
"explanation": "Multifocal pulmonary petechiae/ecchymoses indicate vascular damage or a bleeding disorder: DIC, septicemia/endotoxemia, vasculitis (viral), anticoagulant rodenticides, thrombocytopenia, trauma, or agonal hemorrhage. EIPH in racehorses is dorsocaudal. Postmortem hypostasis is dependent and diffuse.",
"topic": "Pulmonary hemorrhage",
"courseReferenceImage": "pathology-course-photos/exam5/L56/pulmonary-hemorrhage.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l56-section-6",
"difficulty": "photo ID",
"source": "Pathology L56 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-56-04",
"lecture": "56",
"prompt": "Alveoli are lined by bright pink hyaline membranes (arrows) with edema. What does this indicate?",
"options": [
"Normal lung with postmortem change",
"Chronic bronchitis with mucus",
"Diffuse alveolar damage (ARDS)",
"Pulmonary fibrosis (end-stage)"
],
"correctIndex": 2,
"explanation": "Hyaline membranes form when injured type I pneumocytes and capillaries leak protein and fibrin that mixes with cell debris on the alveolar walls — diffuse alveolar damage (ARDS) after sepsis, toxins, shock or viral injury. Type II hyperplasia follows during repair.",
"topic": "Diffuse alveolar damage",
"courseReferenceImage": "pathology-course-photos/exam5/L56/hyaline-membranes.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l56-section-8",
"difficulty": "photo ID",
"source": "Pathology L56 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-56-05",
"lecture": "56",
"prompt": "A dog with immune-mediated hemolytic anemia died with acute dyspnea. A thrombus fills a pulmonary artery (A) and there is a wedge of infarcted lung (B). Why are infarcts uncommon in the lung?",
"options": [
"Lung tissue tolerates long periods without oxygen",
"Pulmonary arteries almost never form thrombi",
"Alveolar epithelium regenerates within minutes",
"The lung has a dual blood supply (pulmonary + bronchial)"
],
"correctIndex": 3,
"explanation": "Pulmonary thromboembolism is common in hypercoagulable states (IMHA, hyperadrenocorticism, protein-losing disease, neoplasia, heartworm), but infarction is less common because bronchial arteries also perfuse the lung. Infarcts occur when bronchial supply is also compromised (heart failure, existing lung disease).",
"topic": "Pulmonary thromboembolism",
"courseReferenceImage": "pathology-course-photos/exam5/L56/pte-thrombus.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l56-section-12",
"difficulty": "photo ID",
"source": "Pathology L56 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-56-06",
"lecture": "56",
"prompt": "A dog with end-stage kidneys has pale lungs that fail to collapse; histology shows mineral in alveolar walls (inset). What process?",
"options": [
"Metastatic mineralization of alveolar walls (uremia)",
"Pulmonary edema from left heart failure",
"Granulomatous fungal pneumonia, multifocal",
"Anthracosis from inhaled carbon particles"
],
"correctIndex": 0,
"explanation": "In uremia the high Ca × P product causes metastatic mineralization of alveolar septa (and intercostal pleura, stomach, kidney), making the lungs heavy, pale, gritty and non-collapsing. Hypervitaminosis D does the same.",
"topic": "Uremic pneumopathy",
"courseReferenceImage": "pathology-course-photos/exam5/L56/pulmonary-calcification.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l56-section-new-calcification",
"difficulty": "photo ID",
"source": "Pathology L56 lecture photo · original Claude question (2026-12-17)"
}
],
"57": [
{
"id": "photo-e5-57-01",
"lecture": "57",
"prompt": "A nursery pig has mottled tan-red lungs that fail to collapse (interstitial pneumonia); sows on the farm have late abortions. Which virus?",
"options": [
"Swine influenza virus (orthomyxovirus)",
"PRRS virus (arterivirus)",
"Porcine circovirus 2 alone",
"Mycoplasma hyopneumoniae"
],
"correctIndex": 1,
"explanation": "PRRSV (an arterivirus that targets macrophages) causes interstitial pneumonia in young pigs and late-term abortion, mummies and weak piglets in sows, and immunosuppression that invites secondary infections. Swine influenza causes lobular bronchointerstitial pneumonia; M. hyopneumoniae causes cranioventral enzootic pneumonia.",
"topic": "PRRS",
"courseReferenceImage": "pathology-course-photos/exam5/L57/prrs-lung.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l57-section-9",
"difficulty": "photo ID",
"source": "Pathology L57 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-57-02",
"lecture": "57",
"prompt": "A young lamb died suddenly; the esophagus has yellow necrotic streaks, and there was necrotizing tonsillitis. Which agent causes this septicemic syndrome?",
"options": [
"Mannheimia haemolytica (pneumonic form)",
"Clostridium perfringens type D",
"Bibersteinia trehalosi",
"Fusobacterium necrophorum"
],
"correctIndex": 2,
"explanation": "Bibersteinia (formerly Pasteurella) trehalosi causes septicemic pasteurellosis in older lambs/young sheep: sudden death with necrotizing pharyngitis, tonsillitis and esophagitis, plus pulmonary congestion and edema. M. haemolytica causes fibrinous pneumonia; C. perfringens D causes pulpy kidney.",
"topic": "Septicemic pasteurellosis",
"courseReferenceImage": "pathology-course-photos/exam5/L57/bibersteinia-esophagus.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l57-section-25",
"difficulty": "photo ID",
"source": "Pathology L57 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-57-03",
"lecture": "57",
"prompt": "A lamb's lung has many randomly scattered consolidated areas and abscesses after Staphylococcus aureus septicemia. Which distribution pattern is this?",
"options": [
"Cranioventral, aerogenous (inhaled)",
"Diffuse interstitial (viral/toxic)",
"Dorsocaudal only (parasitic)",
"Embolic (random multifocal), hematogenous"
],
"correctIndex": 3,
"explanation": "Random multifocal lesions through all lobes = hematogenous (embolic) pneumonia from bacteremia/septic emboli (endocarditis, jugular thrombophlebitis, liver abscess, tick pyemia in lambs). Inhaled bacteria give cranioventral bronchopneumonia; viruses and toxins give diffuse interstitial patterns.",
"topic": "Embolic pneumonia",
"courseReferenceImage": "pathology-course-photos/exam5/L57/staph-lambs.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l57-section-26",
"difficulty": "photo ID",
"source": "Pathology L57 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-57-04",
"lecture": "57",
"prompt": "A goat's lung has small subpleural nodules (B); histology shows coiled nematode larvae with granulomatous inflammation. Which lungworm?",
"options": [
"Muellerius capillaris",
"Dictyocaulus filaria",
"Aelurostrongylus abstrusus",
"Metastrongylus"
],
"correctIndex": 0,
"explanation": "Muellerius capillaris (small ruminants, snail intermediate host) forms small, grey/green subpleural nodules in the dorsocaudal lung with granulomatous inflammation around eggs and larvae; goats can develop diffuse interstitial pneumonia. Dictyocaulus lives in airways (bronchitis, caudodorsal).",
"topic": "Muellerius capillaris",
"courseReferenceImage": "pathology-course-photos/exam5/L57/muellerius.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l57-section-27",
"difficulty": "photo ID",
"source": "Pathology L57 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-57-05",
"lecture": "57",
"prompt": "An unvaccinated puppy has diffusely red, wet, non-collapsing lungs; insets show inclusions in bronchial epithelium. Which virus?",
"options": [
"Canine adenovirus 2",
"Canine distemper virus",
"Canine parainfluenza virus",
"Canine influenza H3N8"
],
"correctIndex": 1,
"explanation": "Canine distemper causes bronchointerstitial pneumonia with eosinophilic intracytoplasmic and intranuclear inclusions in bronchiolar epithelium (and multinucleated cells), plus enteritis, hyperkeratosis of nose/footpads and later encephalitis; immunosuppression invites secondary bacterial pneumonia.",
"topic": "Distemper pneumonia",
"courseReferenceImage": "pathology-course-photos/exam5/L57/distemper-1.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l57-section-18",
"difficulty": "photo ID",
"source": "Pathology L57 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-57-06",
"lecture": "57",
"prompt": "A 1-week-old puppy has hemorrhagic lungs and multifocal hemorrhages in the kidneys and liver. Which virus?",
"options": [
"Canine distemper virus",
"Canine parvovirus 2",
"Canine herpesvirus 1",
"Canine adenovirus 1"
],
"correctIndex": 2,
"explanation": "Canine herpesvirus 1 is fatal in neonates under ~3 weeks: multifocal hemorrhagic necrosis in kidney (\"speckled kidney\"), liver, lung and other organs with intranuclear inclusions. Low body temperature of neonates favors viral replication.",
"topic": "Canine herpesvirus",
"courseReferenceImage": "pathology-course-photos/exam5/L57/cahv1.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l57-section-28",
"difficulty": "photo ID",
"source": "Pathology L57 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-57-07",
"lecture": "57",
"prompt": "Several shelter dogs die within hours with hemoptysis; lungs are diffusely dark red-black and hemorrhagic. Which bacterium?",
"options": [
"Bordetella bronchiseptica (tracheobronchitis)",
"Mycoplasma cynos (mild bronchitis)",
"Pasteurella multocida (opportunist)",
"Streptococcus equi subsp. zooepidemicus"
],
"correctIndex": 3,
"explanation": "S. zooepidemicus causes peracute hemorrhagic, necrotizing pleuropneumonia in kenneled/shelter dogs, with sudden death and hemorrhagic nasal discharge. Bordetella and Mycoplasma are part of canine infectious respiratory disease complex but cause milder disease.",
"topic": "Streptococcus zooepidemicus pneumonia",
"courseReferenceImage": "pathology-course-photos/exam5/L57/strep-zoo-1.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l57-section-29",
"difficulty": "photo ID",
"source": "Pathology L57 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-57-08",
"lecture": "57",
"prompt": "A cat with fever and dyspnea has necrotizing interstitial pneumonia; histology shows clusters of tachyzoites (arrows). Which organism?",
"options": [
"Toxoplasma gondii",
"Aelurostrongylus abstrusus",
"Cryptococcus",
"Bordetella bronchiseptica"
],
"correctIndex": 0,
"explanation": "Systemic toxoplasmosis in cats (definitive host) causes necrotizing interstitial pneumonia, hepatitis, myocarditis and uveitis/encephalitis, with clusters of tachyzoites in necrotic foci; often with immunosuppression (FIV, FeLV, steroids). Zoonotic.",
"topic": "Toxoplasma pneumonia",
"courseReferenceImage": "pathology-course-photos/exam5/L57/toxo-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l57-section-new-toxoplasma",
"difficulty": "photo ID",
"source": "Pathology L57 lecture photo · original Claude question (2026-12-17)"
}
],
"58": [
{
"id": "photo-e5-58-01",
"lecture": "58",
"prompt": "A newborn puppy has milk coming from its nose; the hard palate is open along the midline. What is the defect, and what is the main risk?",
"options": [
"Choanal atresia; asphyxia",
"Cleft palate; aspiration pneumonia",
"Oronasal fistula from a tooth root",
"Brachycephalic airway syndrome"
],
"correctIndex": 1,
"explanation": "Palatoschisis is failed fusion of the palatine shelves (inherited, or teratogens — griseofulvin, steroids, lupine/hemlock alkaloids, Veratrum). Neonates cannot suckle effectively and aspirate milk, causing aspiration pneumonia.",
"topic": "Palatoschisis",
"courseReferenceImage": "pathology-course-photos/exam5/L58/cleft-palate.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l58-section-6",
"difficulty": "photo ID",
"source": "Pathology L58 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-58-02",
"lecture": "58",
"prompt": "A young horse has a facial swelling; the paranasal sinus is expanded by multiloculated fluid-filled cysts. What is the lesion?",
"options": [
"Progressive ethmoid hematoma",
"Nasal squamous cell carcinoma",
"Paranasal sinus cyst",
"Dental abscess"
],
"correctIndex": 2,
"explanation": "Sinus cysts in horses are expansile, fluid-filled (often yellow) cysts of unknown cause that deform the face and nasal passages; they are benign and treated surgically. PEH is a dark red, hemorrhagic mass of the ethmoid region.",
"topic": "Equine sinus cyst",
"courseReferenceImage": "pathology-course-photos/exam5/L58/sinus-cyst.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l58-section-7",
"difficulty": "photo ID",
"source": "Pathology L58 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-58-03",
"lecture": "58",
"prompt": "A young cat has stertor and ear disease; a pale pedunculated mass (arrows) sits behind the soft palate. What is it?",
"options": [
"Nasal lymphoma (round cells)",
"Squamous cell carcinoma",
"Cryptococcal granuloma (yeasts)",
"Inflammatory (nasopharyngeal) polyp"
],
"correctIndex": 3,
"explanation": "Feline inflammatory polyps arise from the middle ear or auditory tube mucosa and grow into the nasopharynx or ear canal; they are non-neoplastic (fibrovascular stroma with inflammation covered by epithelium) and common in young cats.",
"topic": "Nasopharyngeal polyp",
"courseReferenceImage": "pathology-course-photos/exam5/L58/polyp-cat.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l58-section-8",
"difficulty": "photo ID",
"source": "Pathology L58 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-58-04",
"lecture": "58",
"prompt": "An older horse has intermittent unilateral bloody nasal discharge; a dark red-black pedunculated mass grows in the ethmoid region. What is it?",
"options": [
"Progressive ethmoid hematoma",
"Nasal adenocarcinoma",
"Sinus cyst",
"Guttural pouch mycosis"
],
"correctIndex": 0,
"explanation": "Progressive ethmoid hematoma is a non-neoplastic, slowly expanding, encapsulated hemorrhagic mass of the ethmoid turbinates in horses, causing unilateral epistaxis. Guttural pouch mycosis also causes epistaxis but from fungal plaques eroding the internal carotid artery.",
"topic": "Progressive ethmoid hematoma",
"courseReferenceImage": "pathology-course-photos/exam5/L58/ethmoid-hematoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l58-section-9",
"difficulty": "photo ID",
"source": "Pathology L58 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-58-05",
"lecture": "58",
"prompt": "The epiglottis and vocal folds (arrows) are swollen and gelatinous, narrowing the airway. Which cause is classic in pigs?",
"options": [
"Atrophic rhinitis (P. multocida toxin)",
"Edema disease (Shiga toxin-producing E. coli)",
"Swine influenza (orthomyxovirus)",
"Classical swine fever (pestivirus)"
],
"correctIndex": 1,
"explanation": "Laryngeal edema narrows the airway and can cause asphyxia; causes include anaphylaxis, insect stings, trauma, and in weaned pigs edema disease (Stx2e-producing E. coli: edema of eyelids, gastric submucosa, mesocolon and larynx). Brachycephalic dogs also get laryngeal edema.",
"topic": "Laryngeal edema",
"courseReferenceImage": "pathology-course-photos/exam5/L58/laryngeal-edema.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l58-section-10",
"difficulty": "photo ID",
"source": "Pathology L58 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-58-06",
"lecture": "58",
"prompt": "A horse has firm, pink, waxy nodules on the alar fold and nasal septum; Congo red shows apple-green birefringence. What is the lesion?",
"options": [
"Nasal squamous cell carcinoma",
"Sinus cyst",
"Localized nasal amyloidosis",
"Exuberant granulation tissue"
],
"correctIndex": 2,
"explanation": "Horses can develop localized (often AL) nodular amyloidosis of the nasal mucosa, causing obstruction and epistaxis. Congo red apple-green birefringence under polarized light confirms amyloid.",
"topic": "Nasal amyloidosis",
"courseReferenceImage": "pathology-course-photos/exam5/L58/nasal-amyloid.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l58-section-12",
"difficulty": "photo ID",
"source": "Pathology L58 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e5-58-07",
"lecture": "58",
"prompt": "A young dog has a chronic cough; red nodules protrude into the lumen at the tracheal bifurcation. Which parasite?",
"options": [
"Aelurostrongylus abstrusus",
"Capillaria aerophila",
"Dirofilaria immitis",
"Oslerus osleri"
],
"correctIndex": 3,
"explanation": "Oslerus (Filaroides) osleri adults live in nodules at the tracheal bifurcation of dogs; larvae are passed directly from dam to pups (no intermediate host). Bronchoscopy shows the nodules. Aelurostrongylus is the cat lungworm (alveolar).",
"topic": "Oslerus osleri",
"courseReferenceImage": "pathology-course-photos/exam5/L58/oslerus.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l58-section-new-oslerus",
"difficulty": "photo ID",
"source": "Pathology L58 lecture photo · original Claude question (2026-12-17)"
}
]
};
function apply(){
 const L=window.VPQ_PATH_LECTURE_LEARN;if(!L)return 0;let n=0;
 for(const [lec,list] of Object.entries(QS)){
  const lesson=L[lec]||L[+lec];if(!lesson||!Array.isArray(lesson.sections))continue;
  let sec=lesson.sections.find(s=>s.id==='lecture-photo-id');
  if(!sec){sec={id:'lecture-photo-id',title:'Photo ID (lecture photos)',sourceDetail:'Lecture photos; original practice questions',practiceQuestions:[]};lesson.sections.push(sec)}
  const have=new Set(sec.practiceQuestions.map(q=>q.id));
  for(const q of list)if(!have.has(q.id)){sec.practiceQuestions.push(Object.assign({},q));n++}
 }
 return n;
}
window.VPQ_PATH_EXAM5_PHOTO_QUESTIONS={questions:QS,apply,count:Object.values(QS).reduce((a,l)=>a+l.length,0)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else setTimeout(apply,0);
window.addEventListener('load',apply);
})();
