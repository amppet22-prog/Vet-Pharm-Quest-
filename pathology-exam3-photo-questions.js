/* Exam 3 (L32–41) photo questions for atlas topics that had no photo question yet (Phase 3 of the pathology coverage plan).
   Adds a "Photo ID (lecture photos)" section to each lecture in the MCQ center (VPQ_PATH_LECTURE_LEARN).
   Photos are the lecture's own; captions are hidden until answered. Original questions; explanations stay within lecture scope. */
(function(){'use strict';
const QS={
"32": [
{
"id": "photo-e3-32-01",
"lecture": "32",
"prompt": "The cut renal cortex shows many pinpoint red-tan dots (arrows). Which compartment of the kidney does this pattern point to?",
"options": [
"Glomeruli",
"Tubules",
"Renal pelvis",
"Interstitium"
],
"correctIndex": 0,
"explanation": "Pinpoint dots on the cut cortex are enlarged, visible glomeruli, so this is a GLOMERULAR pattern (e.g. glomerulonephritis, amyloidosis). Tubular disease instead makes the cortex swollen, pale and bulging, with radial streaks. Pelvic disease (pyelonephritis) starts at the pelvis and medulla; interstitial nephritis gives white foci or streaks.",
"topic": "Glomerular vs tubular injury",
"courseReferenceImage": "pathology-course-photos/exam3/L32/glomerular-pinpoint.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-32-c1",
"difficulty": "photo ID",
"source": "Pathology L32 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-32-02",
"lecture": "32",
"prompt": "A dog died of acute kidney injury. The cortex is swollen, pale and bulges on cut section, with radial streaks. Which compartment is mainly affected?",
"options": [
"Glomeruli",
"Tubules",
"Renal pelvis",
"Renal vasculature"
],
"correctIndex": 1,
"explanation": "A swollen, pale, bulging cortex with radial streaks is the classic gross look of acute TUBULAR injury (necrosis/degeneration), e.g. from nephrotoxins (aminoglycosides, ethylene glycol, oak) or ischemia. Glomerular disease shows pinpoint glomeruli; pelvic disease starts at the pelvis; vascular disease gives infarcts.",
"topic": "Glomerular vs tubular injury",
"courseReferenceImage": "pathology-course-photos/exam3/L32/tubular-pale-cortex.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-32-c1",
"difficulty": "photo ID",
"source": "Pathology L32 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-32-03",
"lecture": "32",
"prompt": "A dog with chronic pyometra has heavy proteinuria. The kidney is slightly swollen and pale with pinpoint glomeruli (arrows). Which mechanism is most likely?",
"options": [
"Ascending bacterial infection",
"Ischemic tubular necrosis",
"Immune complexes deposited in glomeruli",
"Amyloid deposition from a plasma cell tumor"
],
"correctIndex": 2,
"explanation": "Chronic antigenic stimulation (pyometra, heartworm, Lyme, FIP, chronic infections) produces circulating immune complexes that lodge in glomerular capillary walls and fix complement (type III). Result: glomerulonephritis with proteinuria. Ascending infection causes pyelonephritis; ischemia causes tubular necrosis; AA amyloid (not AL) is the usual reactive amyloid.",
"topic": "Immune-complex glomerulonephritis",
"courseReferenceImage": "pathology-course-photos/exam3/L32/ic-gn-kidney.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-32-c2",
"difficulty": "photo ID",
"source": "Pathology L32 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-32-04",
"lecture": "32",
"prompt": "A young Labrador Retriever from a tick-endemic area has acute protein-losing kidney failure; the kidneys have red-mottled cortices. Which infectious cause is classically linked to this breed-associated glomerulonephritis?",
"options": [
"Leptospira interrogans",
"Ehrlichia canis",
"Dirofilaria immitis",
"Borrelia burgdorferi"
],
"correctIndex": 3,
"explanation": "Lyme nephritis (Borrelia burgdorferi) is an immune-complex glomerulonephritis with tubular necrosis/regeneration and lymphoplasmacytic interstitial nephritis, over-represented in Labradors and Golden Retrievers, and often fatal. Leptospirosis causes tubulointerstitial nephritis (often with liver involvement); Ehrlichia and heartworm can cause GN but are not the breed-linked classic.",
"topic": "Lyme nephritis",
"courseReferenceImage": "pathology-course-photos/exam3/L32/lyme-kidney.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-32-c3",
"difficulty": "photo ID",
"source": "Pathology L32 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-32-05",
"lecture": "32",
"prompt": "A grower pig has red-purple skin macules over the hindquarters; both kidneys are enlarged and pale with cortical petechiae. Which agent is associated with this syndrome?",
"options": [
"Porcine circovirus 2",
"Erysipelothrix rhusiopathiae",
"Classical swine fever virus",
"Streptococcus suis"
],
"correctIndex": 0,
"explanation": "Porcine dermatitis and nephropathy syndrome (PDNS) is linked to PCV2 and is an immune-complex (type III) vasculitis: hindquarter skin lesions plus big, pale kidneys with fibrinonecrotic glomerulonephritis and petechiae. Erysipelas gives diamond skin lesions and endocarditis; CSF gives renal petechiae with splenic infarcts and button ulcers.",
"topic": "PDNS",
"courseReferenceImage": "pathology-course-photos/exam3/L32/pdns-kidneys.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-32-c4",
"difficulty": "photo ID",
"source": "Pathology L32 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-32-06",
"lecture": "32",
"prompt": "A pig with fever and rhomboid skin plaques has a kidney covered in cortical petechiae (A, cut surface B). Which bacterium fits best?",
"options": [
"Actinobacillus suis",
"Erysipelothrix rhusiopathiae",
"Leptospira pomona",
"Escherichia coli (edema disease)"
],
"correctIndex": 1,
"explanation": "Acute swine erysipelas causes septicemia with vascular damage: cortical petechiae, embolic glomerulitis, diamond skin infarcts, and later vegetative endocarditis and arthritis. Leptospira gives white-spotted interstitial nephritis; edema disease gives edema of eyelids and stomach wall.",
"topic": "Erysipelas embolic nephritis",
"courseReferenceImage": "pathology-course-photos/exam3/L32/erysipelas-kidney.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-32-c5",
"difficulty": "photo ID",
"source": "Pathology L32 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-32-07",
"lecture": "32",
"prompt": "A 10-day-old puppy from a litter with several sudden deaths has kidneys with many small cortical hemorrhages. Which agent is most likely?",
"options": [
"Canine parvovirus 2",
"Canine adenovirus 1",
"Canine herpesvirus 1",
"Leptospira canicola"
],
"correctIndex": 2,
"explanation": "Canine herpesvirus 1 kills neonatal puppies (under ~3 weeks, which cannot keep warm enough to limit viral replication), causing multifocal necrosis and hemorrhage in kidney, liver and lung, with intranuclear inclusions. The \"hemorrhagic speckled kidney\" is classic. Parvovirus hits gut and (in neonates) myocardium; CAV-1 hits liver and endothelium.",
"topic": "Canine herpesvirus",
"courseReferenceImage": "pathology-course-photos/exam3/L32/herpes-puppy-kidney.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-32-06",
"difficulty": "photo ID",
"source": "Pathology L32 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-32-08",
"lecture": "32",
"prompt": "Renal tubular epithelium contains acid-fast intranuclear inclusions (arrow). Which toxicant is classically associated?",
"options": [
"Ethylene glycol",
"Oxalate-containing plants",
"Aminoglycosides",
"Lead"
],
"correctIndex": 3,
"explanation": "Lead forms acid-fast intranuclear inclusions in proximal tubular cells (and hepatocytes), a diagnostic clue alongside basophilic stippling of red cells. Ethylene glycol leaves birefringent calcium oxalate crystals; oxalate plants do the same; aminoglycosides cause proximal tubular necrosis without inclusions.",
"topic": "Lead nephrotoxicity",
"courseReferenceImage": "pathology-course-photos/exam3/L32/lead-inclusions.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-32-c8",
"difficulty": "photo ID",
"source": "Pathology L32 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-32-09",
"lecture": "32",
"prompt": "In autumn, cattle that grazed in a wooded pasture developed kidney failure; the kidneys are pale and swollen with perirenal edema. Which plant toxin is most likely?",
"options": [
"Oak (tannins/gallotannins)",
"Hairy vetch",
"Bracken fern",
"Pigweed nitrates only"
],
"correctIndex": 0,
"explanation": "Oak buds and acorns contain gallotannins that cause acute proximal tubular necrosis, with pale swollen kidneys and often perirenal edema (pigweed causes a similar picture). Hairy vetch causes granulomatous multisystemic disease; bracken fern causes enzootic hematuria (bladder tumors).",
"topic": "Oak toxicosis",
"courseReferenceImage": "pathology-course-photos/exam3/L32/oak-kidney.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-32-c9",
"difficulty": "photo ID",
"source": "Pathology L32 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-32-10",
"lecture": "32",
"prompt": "A dog ate a bag of raisins 2 days ago and is now anuric. The kidney histology shows the lesion pictured. What is it?",
"options": [
"Membranoproliferative glomerulonephritis",
"Acute proximal tubular necrosis",
"Lymphoplasmacytic interstitial nephritis",
"Renal amyloidosis"
],
"correctIndex": 1,
"explanation": "Grape/raisin (tartaric acid) toxicosis in dogs causes acute PROXIMAL tubular necrosis and acute kidney injury; the dose is unpredictable. The other choices are glomerular, interstitial or deposition diseases, not the acute toxic tubular lesion.",
"topic": "Grape/raisin toxicosis",
"courseReferenceImage": "pathology-course-photos/exam3/L32/grape-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-32-c10",
"difficulty": "photo ID",
"source": "Pathology L32 lecture photo · original Claude question (2026-12-16)"
}
],
"33": [
{
"id": "photo-e3-33-01",
"lecture": "33",
"prompt": "A cow kept with sheep has fever, corneal opacity and oral erosions. The kidney has grey-white cortical nodules. Which disease best fits?",
"options": [
"Bovine viral diarrhea (mucosal disease)",
"Enzootic bovine leukosis",
"Malignant catarrhal fever",
"Leptospirosis"
],
"correctIndex": 2,
"explanation": "MCF (ovine gammaherpesvirus 2, sheep-associated) causes lymphoproliferative and necrotizing vasculitis in many organs: the kidney gets white foci of lymphocytic interstitial nephritis. Corneal opacity, erosions and lymphadenopathy complete the picture. BVD-MD has erosions without lymphoid vasculitis; lymphoma has true neoplastic masses; lepto causes tubulointerstitial nephritis without the eye lesion.",
"topic": "Malignant catarrhal fever",
"courseReferenceImage": "pathology-course-photos/exam3/L33/mcf-kidney.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-33-c4",
"difficulty": "photo ID",
"source": "Pathology L33 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-33-02",
"lecture": "33",
"prompt": "An incidental finding in a dog: small grey-white subcapsular nodules in the kidney (arrows); each is a granuloma around a larva. What is the most likely cause?",
"options": [
"Metastatic carcinoma",
"Embolic bacterial nephritis",
"Dioctophyme renale",
"Migrating Toxocara canis larvae"
],
"correctIndex": 3,
"explanation": "Toxocara canis larvae migrate through tissues and become trapped, forming small eosinophilic granulomas in the renal cortex (often incidental). Metastases are larger masses; bacterial emboli form abscesses; Dioctophyme renale is a giant worm that destroys the right kidney.",
"topic": "Toxocara granulomas",
"courseReferenceImage": "pathology-course-photos/exam3/L33/toxocara-kidney.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-33-c6",
"difficulty": "photo ID",
"source": "Pathology L33 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-33-03",
"lecture": "33",
"prompt": "Cattle on pasture develop dermatitis, diarrhea and wasting; the kidneys have multifocal to coalescing pale cortical infiltrates with eosinophils and giant cells. Which plant is classically responsible?",
"options": [
"Hairy vetch (Vicia villosa)",
"Oak (Quercus)",
"Bracken fern (Pteridium)",
"Lilies (Lilium)"
],
"correctIndex": 0,
"explanation": "Hairy vetch causes a systemic granulomatous disease (likely hypersensitivity): infiltrates of eosinophils, macrophages and multinucleated giant cells in kidney, heart, skin and other organs. Oak causes tubular necrosis; bracken causes bladder tumors; lilies cause tubular necrosis in cats.",
"topic": "Hairy vetch toxicosis",
"courseReferenceImage": "pathology-course-photos/exam3/L33/hairy-vetch-kidney.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-33-c6",
"difficulty": "photo ID",
"source": "Pathology L33 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-33-04",
"lecture": "33",
"prompt": "An old dog has a single, small, well-circumscribed pale nodule bulging from the renal cortex, found incidentally. What is the most likely diagnosis?",
"options": [
"Renal infarct",
"Renal adenoma",
"Metastatic carcinoma",
"Renal abscess"
],
"correctIndex": 1,
"explanation": "A single, well-demarcated, expansile cortical nodule is typical of a benign renal (tubular) adenoma. Infarcts are wedge-shaped (base at capsule); metastases are usually multiple and random; abscesses contain pus.",
"topic": "Renal adenoma",
"courseReferenceImage": "pathology-course-photos/exam3/L33/renal-adenoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-33-c7",
"difficulty": "photo ID",
"source": "Pathology L33 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-33-05",
"lecture": "33",
"prompt": "Both kidneys contain multiple, randomly scattered, well-defined pale nodules of different sizes. What does this distribution suggest most?",
"options": [
"Primary renal adenoma",
"Embolic renal infarcts",
"Metastatic neoplasia",
"Polycystic kidney disease"
],
"correctIndex": 2,
"explanation": "Multiple random nodules of varying size in both kidneys are typical of hematogenous metastasis (e.g. lymphoma, carcinomas, hemangiosarcoma). A primary tumor is usually single; infarcts are wedges; polycystic kidneys contain fluid-filled cysts, not solid nodules.",
"topic": "Metastatic renal neoplasia",
"courseReferenceImage": "pathology-course-photos/exam3/L33/metastatic-cut.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-33-c8",
"difficulty": "photo ID",
"source": "Pathology L33 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-33-06",
"lecture": "33",
"prompt": "A 1-year-old dog has polyuria/polydipsia and azotemia. Both kidneys are small, pale, firm and irregular, with a thin cortex and small cysts on cut section. What is the most likely diagnosis?",
"options": [
"Acute tubular necrosis from a nephrotoxin",
"Multicentric renal lymphoma infiltration",
"Chronic ascending pyelonephritis",
"Renal dysplasia / progressive juvenile nephropathy"
],
"correctIndex": 3,
"explanation": "End-stage, small, fibrotic kidneys in a YOUNG dog point to inherited/developmental renal dysplasia (progressive juvenile nephropathy), e.g. Shih Tzu, Lhasa Apso, Golden Retriever. Acute tubular necrosis makes kidneys swollen; lymphoma makes them large and pale; pyelonephritis affects the pelvis and medulla.",
"topic": "Juvenile nephropathy",
"courseReferenceImage": "pathology-course-photos/exam3/L33/pjn-small.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-33-c11",
"difficulty": "photo ID",
"source": "Pathology L33 lecture photo · original Claude question (2026-12-16)"
}
],
"34": [
{
"id": "photo-e3-34-01",
"lecture": "34",
"prompt": "A wether goat is straining to urinate with no urine flow. At the tip of the penis, a calculus is lodged in this structure. Name the structure.",
"options": [
"Urethral process",
"Sigmoid flexure",
"Ischial arch",
"Urethral recess"
],
"correctIndex": 0,
"explanation": "In small ruminants the urethral process (vermiform appendage) is the most common site of urolith lodgement; the sigmoid flexure is the next site. Castration early limits urethral growth, raising the risk, along with high-grain, high-phosphorus diets (struvite).",
"topic": "Obstructive urolithiasis",
"courseReferenceImage": "pathology-course-photos/exam3/L34/goat-urethral-process.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-34-c1",
"difficulty": "photo ID",
"source": "Pathology L34 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-34-02",
"lecture": "34",
"prompt": "A horse fed alfalfa hay has colic, hematuria and hypocalcemia. Cystoscopy shows severe hemorrhagic, erosive cystitis. What toxin is most likely?",
"options": [
"Red maple leaves (Acer rubrum)",
"Cantharidin (blister beetles)",
"Oak buds and acorns (Quercus)",
"Bracken fern (Pteridium aquilinum)"
],
"correctIndex": 1,
"explanation": "Blister beetles crushed in alfalfa hay release cantharidin, a vesicant that causes erosion and ulceration of the GI and urinary mucosa (hemorrhagic cystitis), plus hypocalcemia, hypomagnesemia and myocardial necrosis. Red maple causes hemolysis; oak causes tubular necrosis; bracken causes bladder tumors in cattle.",
"topic": "Cantharidin toxicosis",
"courseReferenceImage": "pathology-course-photos/exam3/L34/cantharidin-cystoscopy-2.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-34-c2",
"difficulty": "photo ID",
"source": "Pathology L34 lecture photo · original Claude question (2026-12-16)"
}
],
"35": [
{
"id": "photo-e3-35-01",
"lecture": "35",
"prompt": "A dog with end-stage kidneys has swollen, dark red, ulcerated gastric rugae with mineralization. What is the mechanism?",
"options": [
"Helicobacter colonizing the fundic glands",
"NSAID-induced loss of protective prostaglandins",
"Uremia damages vessels and mucosa (urea → ammonia)",
"Gastrin-secreting tumor (Zollinger–Ellison)"
],
"correctIndex": 2,
"explanation": "In uremia, gastric bacteria turn urea into ammonia, which damages the mucosa, and uremic vasculopathy causes ischemia; mineralization of the mucosa follows high Ca×P. Together: ulcerative, hemorrhagic gastritis. Uremia also causes oral ulcers, intercostal mineralization and fibrinous pericarditis.",
"topic": "Uremic gastropathy",
"courseReferenceImage": "pathology-course-photos/exam3/L35/uremic-gastritis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-35-21",
"difficulty": "photo ID",
"source": "Pathology L35 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-35-02",
"lecture": "35",
"prompt": "A dog in chronic renal failure has gritty white streaks in the kidney; histology (bottom) shows mineralized tubules. What is this change called?",
"options": [
"Renal amyloidosis",
"Urolithiasis",
"Hydronephrosis",
"Nephrocalcinosis"
],
"correctIndex": 3,
"explanation": "Nephrocalcinosis is mineral deposited in the renal tubules, basement membranes and interstitium, from a high calcium × phosphorus product in chronic renal failure or hypercalcemia (e.g. vitamin D toxicity). Uroliths are free stones in the collecting system; amyloid is waxy and extracellular.",
"topic": "Nephrocalcinosis",
"courseReferenceImage": "pathology-course-photos/exam3/L35/nephrocalcinosis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-urinary-35-c2",
"difficulty": "photo ID",
"source": "Pathology L35 lecture photo · original Claude question (2026-12-16)"
}
],
"36": [
{
"id": "photo-e3-36-01",
"lecture": "36",
"prompt": "A horse died suddenly with severe neurologic signs; the liver lobes are dark red and mottled, and histology shows entire lobules necrotic and hemorrhagic. What is the distribution of necrosis?",
"options": [
"Massive (panlobular)",
"Centrilobular only",
"Periportal only",
"Random multifocal"
],
"correctIndex": 0,
"explanation": "Necrosis of ENTIRE lobules is massive (panlobular). Causes include equine serum hepatitis, hepatosis dietetica in pigs (vitamin E/Se), and some toxins. Centrilobular (zone 3) necrosis follows hypoxia and many toxins; periportal (zone 1) follows direct-acting toxins; random foci suggest infection.",
"topic": "Massive hepatic necrosis",
"courseReferenceImage": "pathology-course-photos/exam3/L36/panlobular-necrosis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-36-02",
"difficulty": "photo ID",
"source": "Pathology L36 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-36-02",
"lecture": "36",
"prompt": "A cow has bright yellow sclera. Which change in the blood causes this?",
"options": [
"High carotenoids in the diet",
"High bilirubin (hyperbilirubinemia)",
"Methemoglobinemia",
"High blood urea"
],
"correctIndex": 1,
"explanation": "Icterus is yellow tissue from hyperbilirubinemia: prehepatic (hemolysis), hepatic (liver failure) or posthepatic (bile duct obstruction). Carotenoids color fat yellow in cattle and horses but not the sclera or white connective tissue; methemoglobin makes blood brown; urea causes uremia, not jaundice.",
"topic": "Icterus",
"courseReferenceImage": "pathology-course-photos/exam3/L36/icterus-sclera.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-36-c3",
"difficulty": "photo ID",
"source": "Pathology L36 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-36-03",
"lecture": "36",
"prompt": "In this liver section, green-brown plugs fill the bile canaliculi between hepatocytes. What does this indicate?",
"options": [
"Hemosiderosis",
"Lipofuscin accumulation",
"Cholestasis",
"Glycogen accumulation"
],
"correctIndex": 2,
"explanation": "Bile plugs in canaliculi = cholestasis (impaired bile flow), seen with intrahepatic disease or bile duct obstruction. Hemosiderin is golden-brown and granular in macrophages/hepatocytes; lipofuscin is fine brown \"wear and tear\" pigment; glycogen is clear, feathery cytoplasm.",
"topic": "Cholestasis",
"courseReferenceImage": "pathology-course-photos/exam3/L36/cholestasis-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-36-c3",
"difficulty": "photo ID",
"source": "Pathology L36 lecture photo · original Claude question (2026-12-16)"
}
],
"37": [
{
"id": "photo-e3-37-01",
"lecture": "37",
"prompt": "A dog with a PCV of 9% (severe hemolytic anemia) has a liver with an enhanced lobular pattern. Which zone is most damaged, and why?",
"options": [
"Periportal (zone 1) — it receives toxins first",
"Midzonal (zone 2) — it has the most mitochondria",
"Random — bacteria lodge anywhere",
"Centrilobular (zone 3) — it gets the least oxygen"
],
"correctIndex": 3,
"explanation": "Blood flows from the portal tract (zone 1) toward the central vein (zone 3), so centrilobular hepatocytes receive the lowest oxygen. Severe anemia, shock or right heart failure causes centrilobular degeneration/necrosis, accentuating the lobular pattern. Periportal necrosis follows direct-acting toxins; random foci suggest infection.",
"topic": "Liver in severe anemia",
"courseReferenceImage": "pathology-course-photos/exam3/L37/anemia-lobular-pattern.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-37-c1",
"difficulty": "photo ID",
"source": "Pathology L37 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-37-02",
"lecture": "37",
"prompt": "A young Yorkshire Terrier has high serum bile acids but no shunt on imaging. Portal tracts show small or absent portal veins with extra arterioles (arrows). What is the diagnosis?",
"options": [
"Portal vein hypoplasia (microvascular dysplasia)",
"Chronic lymphoplasmacytic hepatitis",
"Diffuse hepatic lipidosis",
"Congenital hepatic fibrosis with ductal plates"
],
"correctIndex": 0,
"explanation": "Portal vein hypoplasia/microvascular dysplasia: small or absent portal veins with arteriolar proliferation and lymphatic dilation, the same histologic picture as a portosystemic shunt but without a large shunting vessel. Small breeds are predisposed. Chronic hepatitis needs inflammation and fibrosis.",
"topic": "Portal vein hypoplasia",
"courseReferenceImage": "pathology-course-photos/exam3/L37/pvh-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-37-c3",
"difficulty": "photo ID",
"source": "Pathology L37 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-37-03",
"lecture": "37",
"prompt": "An old dog has crusted, fissured footpads and a \"honeycomb\" liver of nodules surrounded by pale vacuolated tissue. What is the syndrome?",
"options": [
"Hepatogenous photosensitization (phylloerythrin)",
"Hepatocutaneous syndrome (superficial necrolytic dermatitis)",
"Pemphigus foliaceus with steroid hepatopathy",
"Zinc-responsive dermatosis with lipidosis"
],
"correctIndex": 1,
"explanation": "Hepatocutaneous syndrome links a distinctive vacuolar hepatopathy with nodular regeneration (\"honeycomb\" liver) or glucagonoma to superficial necrolytic dermatitis (footpads, mucocutaneous junctions), thought to be driven by low plasma amino acids. Photosensitization needs phylloerythrin and light-exposed white skin.",
"topic": "Hepatocutaneous syndrome",
"courseReferenceImage": "pathology-course-photos/exam3/L37/hepatocutaneous-liver.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-37-c5",
"difficulty": "photo ID",
"source": "Pathology L37 lecture photo · original Claude question (2026-12-16)"
}
],
"38": [
{
"id": "photo-e3-38-01",
"lecture": "38",
"prompt": "A calf with omphalitis has a liver with many small, random pale foci. What is the most likely route of infection?",
"options": [
"Ascending infection from the common bile duct",
"Direct extension from a penetrating reticular wire",
"Hematogenous (bacterial emboli via the umbilical vein/blood)",
"Toxic zonal injury from ingested plant toxins"
],
"correctIndex": 2,
"explanation": "Random, multifocal pale foci = hematogenous spread of bacteria (embolic hepatitis/necrosis). In neonates the umbilical vein carries bacteria straight to the liver. Ascending infection follows bile ducts (cholangiohepatitis); hardware penetration gives a single abscess near the reticulum; toxins give zonal patterns.",
"topic": "Acute embolic hepatitis",
"courseReferenceImage": "pathology-course-photos/exam3/L38/acute-hepatitis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-38-c1",
"difficulty": "photo ID",
"source": "Pathology L38 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-38-02",
"lecture": "38",
"prompt": "A young Standard Poodle has ascites; the liver is small and SMOOTH, and fibrosis wraps individual hepatocytes and small groups (B). What is the diagnosis?",
"options": [
"Copper-associated chronic hepatitis with cirrhosis",
"Hepatic amyloidosis",
"Hepatic lipidosis",
"Lobular dissecting hepatitis"
],
"correctIndex": 3,
"explanation": "Lobular dissecting hepatitis is a form of chronic hepatitis in young dogs in which fine fibrosis dissects lobules into single cells and small groups; the liver is small but smooth (no big regenerative nodules). Copper-associated hepatitis (Bedlington, Labrador, Dobermann) progresses to nodular cirrhosis.",
"topic": "Lobular dissecting hepatitis",
"courseReferenceImage": "pathology-course-photos/exam3/L38/lobular-dissecting.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-38-c2",
"difficulty": "photo ID",
"source": "Pathology L38 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-38-03",
"lecture": "38",
"prompt": "A fast-growing pig died suddenly; the liver has a mottled pattern of dark red, hemorrhagic necrotic lobules alternating with pale lobules. Which deficiency causes this?",
"options": [
"Vitamin E/selenium",
"Copper and molybdenum",
"Vitamin A and zinc",
"Thiamine (vitamin B1)"
],
"correctIndex": 0,
"explanation": "Hepatosis dietetica is massive hepatic necrosis in young, fast-growing pigs deficient in vitamin E/selenium (loss of antioxidant protection). It occurs with mulberry heart disease and nutritional myopathy. The mottled \"checkerboard\" of necrotic and normal lobules is classic.",
"topic": "Hepatosis dietetica",
"courseReferenceImage": "pathology-course-photos/exam3/L38/hepatosis-dietetica.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-38-08",
"difficulty": "photo ID",
"source": "Pathology L38 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-38-04",
"lecture": "38",
"prompt": "An aborted bovine fetus has a liver with many tiny, random white foci of necrosis. Which agent group is most typical?",
"options": [
"Neospora caninum",
"Herpesvirus (e.g. BoHV-1)",
"Bovine viral diarrhea virus",
"Brucella abortus"
],
"correctIndex": 1,
"explanation": "Herpesviruses (BoHV-1 in cattle, EHV-1 in horses, CHV-1 in puppies, SuHV-1 in pigs) cause random multifocal necrosis in fetal/neonatal liver (and other organs) with intranuclear inclusions. Neospora causes encephalitis and myocarditis; BVDV causes congenital defects; Brucella causes placentitis.",
"topic": "Herpesviral hepatitis",
"courseReferenceImage": "pathology-course-photos/exam3/L38/herpes-fetal-liver.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-38-c3",
"difficulty": "photo ID",
"source": "Pathology L38 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-38-05",
"lecture": "38",
"prompt": "An adult horse that received tetanus antitoxin 2 months ago has acute hepatic encephalopathy. The liver is small, flabby and dark. What is the diagnosis?",
"options": [
"Pyrrolizidine alkaloid toxicosis",
"Equine hyperlipemia with lipidosis",
"Theiler's disease (equine serum hepatitis)",
"Tyzzer's disease (Clostridium piliforme)"
],
"correctIndex": 2,
"explanation": "Theiler's disease: acute massive hepatic necrosis 4–10 weeks after equine-origin biologics (tetanus antitoxin, plasma), now linked to equine parvovirus-hepatitis. The liver is small and flabby. Pyrrolizidine toxicosis is chronic (megalocytosis, fibrosis); hyperlipemia gives a yellow greasy liver; Tyzzer's disease affects foals.",
"topic": "Equine serum hepatitis",
"courseReferenceImage": "pathology-course-photos/exam3/L38/serum-hepatitis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-38-c4",
"difficulty": "photo ID",
"source": "Pathology L38 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-38-06",
"lecture": "38",
"prompt": "A dog with icterus and acute kidney failure; a silver stain of kidney shows the black organisms pictured. What are they?",
"options": [
"Clostridium piliforme",
"Helicobacter",
"Histoplasma yeasts",
"Leptospira spirochetes"
],
"correctIndex": 3,
"explanation": "Thin, coiled, black-staining organisms on silver stain are spirochetes: Leptospira, which causes hepatitis with icterus and tubulointerstitial nephritis (zoonotic). C. piliforme (Tyzzer's) forms bundles of filamentous bacilli inside hepatocytes; Histoplasma forms small intracellular yeasts.",
"topic": "Leptospirosis",
"courseReferenceImage": "pathology-course-photos/exam3/L38/lepto-silver.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-38-c5",
"difficulty": "photo ID",
"source": "Pathology L38 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-38-07",
"lecture": "38",
"prompt": "A dog collapses with hemoglobinuria and acute liver congestion. Adult worms are found in the caudal vena cava at the liver. What is the syndrome?",
"options": [
"Heartworm caval syndrome",
"Aelurostrongylus infection",
"Angiostrongylus vasorum",
"Strongylus vulgaris arteritis"
],
"correctIndex": 0,
"explanation": "In caval syndrome, a heavy Dirofilaria immitis burden moves into the right atrium and caudal vena cava, obstructing venous return (severe hepatic congestion) and the tricuspid valve, and causing intravascular hemolysis (hemoglobinuria). Surgical worm removal is needed.",
"topic": "Caval syndrome",
"courseReferenceImage": "pathology-course-photos/exam3/L38/caval-syndrome-liver.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-38-c6",
"difficulty": "photo ID",
"source": "Pathology L38 lecture photo · original Claude question (2026-12-16)"
}
],
"39": [
{
"id": "photo-e3-39-01",
"lecture": "39",
"prompt": "Several dogs fed the same bag of corn-based food become icteric; the liver is swollen, yellow-orange and fatty, with a ductular reaction on histology. What is the likely cause?",
"options": [
"Xylitol",
"Aflatoxin",
"Copper storage disease",
"Acetaminophen"
],
"correctIndex": 1,
"explanation": "Aflatoxins (Aspergillus on corn/peanuts) are hepatotoxic: acute necrosis, fatty change, bile duct proliferation and later fibrosis and megalocytosis; outbreaks follow contaminated food. Xylitol causes hypoglycemia and acute necrosis; acetaminophen causes centrilobular necrosis (and methemoglobinemia in cats); copper storage is breed-related and chronic.",
"topic": "Aflatoxicosis",
"courseReferenceImage": "pathology-course-photos/exam3/L39/aflatoxin-liver.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-39-c2",
"difficulty": "photo ID",
"source": "Pathology L39 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-39-02",
"lecture": "39",
"prompt": "An obese pony mare in late pregnancy stops eating; her serum is cloudy (lipemic). The liver is yellow-orange, swollen and greasy. What is the diagnosis?",
"options": [
"Theiler's disease",
"Pyrrolizidine alkaloid toxicosis",
"Hyperlipemia with hepatic lipidosis",
"Hepatic amyloidosis"
],
"correctIndex": 2,
"explanation": "Ponies, miniature horses and donkeys in negative energy balance (pregnancy, lactation, illness) mobilize huge amounts of fat; insulin resistance worsens it. Triglycerides accumulate in blood (lipemia) and liver (lipidosis), which can rupture. Cattle have the analogous fat cow syndrome/ketosis around calving.",
"topic": "Equine hyperlipemia",
"courseReferenceImage": "pathology-course-photos/exam3/L39/equine-steatosis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-39-c4",
"difficulty": "photo ID",
"source": "Pathology L39 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-39-03",
"lecture": "39",
"prompt": "An old dog with chronic inflammation has an enlarged, pale tan, waxy and friable liver. Which deposit is most likely?",
"options": [
"Glycogen",
"Lipid",
"Copper",
"AA amyloid"
],
"correctIndex": 3,
"explanation": "Waxy, pale, enlarged and friable = amyloidosis (AA, reactive, in chronic inflammation; also familial in Shar-Pei and some cats). It deposits in the space of Disse, compresses hepatocytes, and can cause liver rupture and hemorrhage. Congo red with apple-green birefringence confirms it.",
"topic": "Hepatic amyloidosis",
"courseReferenceImage": "pathology-course-photos/exam3/L39/amyloid-liver.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-39-17",
"difficulty": "photo ID",
"source": "Pathology L39 lecture photo · original Claude question (2026-12-16)"
}
],
"40": [
{
"id": "photo-e3-40-01",
"lecture": "40",
"prompt": "A dog with chronic hepatitis has a liver studded throughout with nodules of varying size separated by fibrous tissue. What is this end-stage lesion?",
"options": [
"Cirrhosis (nodular regeneration with fibrosis)",
"Nodular hyperplasia (incidental, no fibrosis)",
"Metastatic carcinoma throughout the liver",
"Multifocal hepatocellular carcinoma"
],
"correctIndex": 0,
"explanation": "Cirrhosis = diffuse fibrosis + regenerative nodules + loss of normal architecture, the end stage of chronic injury. Nodular hyperplasia is common, incidental, and lacks fibrosis; metastases are random masses of tumor; HCC is usually a single large mass.",
"topic": "Cirrhosis",
"courseReferenceImage": "pathology-course-photos/exam3/L40/regenerative-nodules.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-40-c1",
"difficulty": "photo ID",
"source": "Pathology L40 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-40-02",
"lecture": "40",
"prompt": "An old dog has a single, well-demarcated, bulging pale mass in one liver lobe; the rest of the liver is normal. Which diagnosis is most likely, and what is the main risk?",
"options": [
"Cholangiocarcinoma; early metastasis",
"Hepatocellular adenoma; it can rupture and bleed",
"Cirrhosis; hepatic failure",
"Hemangiosarcoma; implantation in the abdomen"
],
"correctIndex": 1,
"explanation": "A single, well-demarcated mass in an otherwise normal liver favors a benign hepatocellular adenoma (or well-differentiated HCC — histology needed). The main danger is rupture and hemoabdomen. Cholangiocarcinomas are firm, umbilicated and often multiple; cirrhosis is diffuse.",
"topic": "Hepatocellular adenoma",
"courseReferenceImage": "pathology-course-photos/exam3/L40/hepatocellular-adenoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-40-c2",
"difficulty": "photo ID",
"source": "Pathology L40 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-40-03",
"lecture": "40",
"prompt": "This gallbladder wall is thickened by inflammation, and gallstones were in the lumen. What is the morphologic diagnosis?",
"options": [
"Gallbladder mucocele",
"Cystic mucinous hyperplasia only",
"Cholecystitis with cholelithiasis",
"Gallbladder adenocarcinoma"
],
"correctIndex": 2,
"explanation": "Inflammation of the gallbladder wall = cholecystitis; stones in the lumen = cholelithiasis (often linked to bacterial infection and bile stasis). A mucocele is distension with immobile green-black mucus; cystic mucinous hyperplasia is mucosal hyperplasia without inflammation.",
"topic": "Cholecystitis",
"courseReferenceImage": "pathology-course-photos/exam3/L40/cholecystitis-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-hepatic-40-23",
"difficulty": "photo ID",
"source": "Pathology L40 lecture photo · original Claude question (2026-12-16)"
}
],
"41": [
{
"id": "photo-e3-41-01",
"lecture": "41",
"prompt": "An old cat's pancreas has small, clear, glistening nodules in its connective tissue (arrows), with no other lesions. What are they?",
"options": [
"Metastatic carcinoma nodules (seeded)",
"Nodular hyperplasia of exocrine acini",
"Foci of enzymatic fat necrosis (saponified)",
"Pacinian corpuscles (normal, incidental)"
],
"correctIndex": 3,
"explanation": "Pacinian corpuscles are normal pressure receptors, easily seen in cats as small translucent \"pearls\" in pancreatic/mesenteric connective tissue. They are incidental. Metastases are firm and solid; nodular hyperplasia is in the parenchyma; fat necrosis is chalky white.",
"topic": "Pacinian corpuscles",
"courseReferenceImage": "pathology-course-photos/exam3/L41/pacinian-corpuscles.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-pancreas-41-02",
"difficulty": "photo ID",
"source": "Pathology L41 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-41-02",
"lecture": "41",
"prompt": "A dog recovering from acute pancreatitis has a fluid-filled sac beside the pancreas (arrow). Its wall is fibrous tissue without an epithelial lining. What is it?",
"options": [
"Pancreatic pseudocyst",
"Pancreatic abscess",
"Congenital pancreatic cyst",
"Pancreatic adenoma"
],
"correctIndex": 0,
"explanation": "A pseudocyst is a collection of pancreatic fluid walled by fibrous/granulation tissue WITHOUT an epithelial lining, usually after pancreatitis. A true cyst is epithelium-lined; an abscess contains pus; an adenoma is solid.",
"topic": "Pancreatic pseudocyst",
"courseReferenceImage": "pathology-course-photos/exam3/L41/pancreatic-pseudocyst.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-pancreas-41-03",
"difficulty": "photo ID",
"source": "Pathology L41 lecture photo · original Claude question (2026-12-16)"
},
{
"id": "photo-e3-41-03",
"lecture": "41",
"prompt": "An old dog has a single, well-demarcated, lobulated pale mass in the pancreas; histology resembles normal acini with a thin capsule. What is it?",
"options": [
"Exocrine pancreatic carcinoma",
"Exocrine pancreatic adenoma",
"Insulinoma",
"Nodular hyperplasia"
],
"correctIndex": 1,
"explanation": "A single, encapsulated, well-differentiated acinar mass = exocrine adenoma (rare). Carcinomas are firm, infiltrative, with early metastasis and carcinomatosis; insulinomas cause hypoglycemia with neuroendocrine packets; nodular hyperplasia gives multiple unencapsulated nodules.",
"topic": "Exocrine pancreatic adenoma",
"courseReferenceImage": "pathology-course-photos/exam3/L41/pancreatic-adenoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam3-pancreas-41-08",
"difficulty": "photo ID",
"source": "Pathology L41 lecture photo · original Claude question (2026-12-16)"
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
window.VPQ_PATH_EXAM3_PHOTO_QUESTIONS={questions:QS,apply,count:Object.values(QS).reduce((a,l)=>a+l.length,0)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else setTimeout(apply,0);
window.addEventListener('load',apply);
})();
