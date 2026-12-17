/* Exam 7 photo questions for atlas topics that had no photo question yet (Phase 3 of the pathology coverage plan).
   L75–79 (repro, obstetrics, ear, eye). Adds to the "Photo ID (lecture photos)" section of each lecture in the MCQ center (VPQ_PATH_LECTURE_LEARN). */
(function(){'use strict';
const QS={
"67": [
{
"id": "photo-e7-67-01",
"lecture": "67",
"prompt": "A nerve tract distal to a crush injury has swollen axons (spheroids, arrows) and digestion chambers. What process is this?",
"options": [
"Wallerian degeneration of the distal axon",
"Primary demyelination with intact axons",
"Neuronal chromatolysis in the cell body",
"Postmortem artifact of the white matter"
],
"correctIndex": 0,
"explanation": "After an axon is cut or crushed, the distal segment degenerates (Wallerian degeneration): axonal swelling (spheroids), fragmentation, and myelin breakdown into \"digestion chambers\" with macrophages. The cell body may show central chromatolysis; PNS axons can regenerate, CNS axons rarely do.",
"topic": "Wallerian degeneration",
"courseReferenceImage": "pathology-course-photos/exam7/L67/wallerian.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam7-2",
"difficulty": "photo ID",
"source": "Pathology L67 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-67-02",
"lecture": "67",
"prompt": "Several neurons (arrows) are shrunken, angular and intensely pink with dark, shrunken nuclei. What is this?",
"options": [
"Central chromatolysis (axon injury)",
"Ischemic neuronal necrosis (\"red dead\")",
"Normal Purkinje cells of the cerebellum",
"Neuronal storage disease (vacuoles)"
],
"correctIndex": 1,
"explanation": "\"Red dead\" neurons have shrunken, hypereosinophilic cytoplasm and pyknotic nuclei — acute neuronal necrosis from hypoxia/ischemia, hypoglycemia, toxins (e.g. salt poisoning, lead), or seizures. Allow ~1–6 h after the injury for the change to become visible.",
"topic": "Neuronal necrosis",
"courseReferenceImage": "pathology-course-photos/exam7/L67/neuronal-necrosis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-67-241",
"difficulty": "photo ID",
"source": "Pathology L67 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-67-03",
"lecture": "67",
"prompt": "Spinal cord white matter has pale, vacuolated areas (arrows) where myelin is lost but axons are largely preserved. Which disease is a classic cause in dogs?",
"options": [
"Rabies virus (Negri bodies)",
"Canine herpesvirus 1 (neonates)",
"Canine distemper virus",
"Lead poisoning (cortical necrosis)"
],
"correctIndex": 2,
"explanation": "Primary demyelination = loss of myelin with relatively spared axons (oligodendrocyte injury). Canine distemper virus causes demyelination in the cerebellar white matter, optic tracts and spinal cord. Secondary demyelination follows axonal loss.",
"topic": "Primary demyelination",
"courseReferenceImage": "pathology-course-photos/exam7/L67/demyelination.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-67-244",
"difficulty": "photo ID",
"source": "Pathology L67 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-67-04",
"lecture": "67",
"prompt": "A dog brain has well-demarcated soft, discolored areas (arrows) in a vascular territory. What type of necrosis occurs in a brain infarct?",
"options": [
"Coagulation necrosis that persists",
"Caseous necrosis",
"Fat necrosis",
"Liquefactive necrosis (malacia)"
],
"correctIndex": 3,
"explanation": "In the CNS, infarcts undergo liquefactive necrosis (malacia): tissue softens, gitter cells (lipid-laden macrophages) clear debris, and a cavity forms. Causes: fibrocartilaginous emboli (spinal cord), thromboemboli, Cuterebra migration (cats), vasculitis.",
"topic": "CNS infarction",
"courseReferenceImage": "pathology-course-photos/exam7/L67/infarction.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-67-246",
"difficulty": "photo ID",
"source": "Pathology L67 lecture photo · original Claude question (2026-12-17)"
}
],
"68": [
{
"id": "photo-e7-68-01",
"lecture": "68",
"prompt": "A horse with fever, depression and ataxia has discolored gray matter in the brain and spinal cord. Which agents fit, and how do they spread?",
"options": [
"EEE/WEE/VEE and West Nile; mosquito-borne",
"Equine herpesvirus 1; respiratory aerosol",
"Rabies; bite wounds",
"Sarcocystis neurona; opossum feces"
],
"correctIndex": 0,
"explanation": "Eastern, Western and Venezuelan equine encephalitis (alphaviruses) and West Nile virus (flavivirus) are mosquito-borne and cause nonsuppurative polioencephalomyelitis (gray matter) in horses; EEE is the most severe, with neutrophils early. Several are zoonotic/reportable.",
"topic": "Equine arboviral encephalitis",
"courseReferenceImage": "pathology-course-photos/exam7/L68/equine-ee-gross.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-68-equine-arboviral-group",
"difficulty": "photo ID",
"source": "Pathology L68 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-68-02",
"lecture": "68",
"prompt": "Neonatal puppies died with necrotizing lesions in the cerebellum and brainstem confirmed by IHC (brown). Which virus?",
"options": [
"Canine distemper virus",
"Canine herpesvirus 1",
"Canine parvovirus",
"Canine adenovirus 2"
],
"correctIndex": 1,
"explanation": "Canine herpesvirus 1 causes fatal generalized necrotizing infection in puppies under ~3 weeks (they cannot regulate temperature; the virus replicates best at lower body temperature): multifocal hemorrhagic necrosis in kidneys, liver, lungs, plus necrotizing encephalitis and intranuclear inclusions.",
"topic": "Canine herpesvirus",
"courseReferenceImage": "pathology-course-photos/exam7/L68/chv1-ihc.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-68-23",
"difficulty": "photo ID",
"source": "Pathology L68 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-68-03",
"lecture": "68",
"prompt": "Inflammatory cells (arrows) line and infiltrate the ventricle wall. Which routes usually cause suppurative ependymitis?",
"options": [
"Inherited lysosomal storage disease",
"Dietary vitamin E deficiency",
"Bacterial septicemia or extension from the meninges",
"Postmortem autolysis of the ventricles"
],
"correctIndex": 2,
"explanation": "Suppurative ependymitis and choroid plexitis usually follow bacterial septicemia (e.g. E. coli and Streptococcus in neonates, Haemophilus/Histophilus) or meningitis; exudate can block CSF flow and cause hydrocephalus. FIP causes pyogranulomatous ependymitis in cats.",
"topic": "Ependymitis",
"courseReferenceImage": "pathology-course-photos/exam7/L68/ependymitis-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-68-4",
"difficulty": "photo ID",
"source": "Pathology L68 lecture photo · original Claude question (2026-12-17)"
}
],
"69": [
{
"id": "photo-e7-69-01",
"lecture": "69",
"prompt": "A neonatal calf has no cerebral hemispheres while the brainstem and cerebellum are present. What is the term?",
"options": [
"Cerebellar hypoplasia (panleukopenia)",
"Hydrocephalus (blocked CSF flow)",
"Lissencephaly (smooth cortex)",
"Cerebral aplasia (in utero destruction)"
],
"correctIndex": 3,
"explanation": "Aplasia = failure of development. Destruction of the developing cerebrum in utero (e.g. Akabane, Schmallenberg, bluetongue, BVD viruses) produces hydranencephaly or porencephaly. Cerebellar hypoplasia is classic for feline panleukopenia and BVD.",
"topic": "Congenital CNS defect",
"courseReferenceImage": "pathology-course-photos/exam7/L69/cerebral-aplasia.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-69-3",
"difficulty": "photo ID",
"source": "Pathology L69 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-69-02",
"lecture": "69",
"prompt": "An aged dog with disorientation and changed sleep cycles has fibrotic leptomeninges in the sulci. Which microscopic change accompanies this?",
"options": [
"Senile plaques and cerebrovascular amyloid",
"Negri bodies in neurons",
"Perivascular cuffs of plasma cells",
"Spongiform change from prions"
],
"correctIndex": 0,
"explanation": "Canine cognitive dysfunction (canine \"Alzheimer-like\" disease) features beta-amyloid senile plaques, cerebrovascular amyloid angiopathy, neuronal loss and ventricular enlargement. Rabies produces Negri bodies; prions cause spongiform change.",
"topic": "Canine cognitive dysfunction",
"courseReferenceImage": "pathology-course-photos/exam7/L69/ccd-gross.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-69-37",
"difficulty": "photo ID",
"source": "Pathology L69 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-69-03",
"lecture": "69",
"prompt": "A Bernese Mountain Dog or retriever has a meningeal mass invading the brain. Which tumor is likely?",
"options": [
"Meningioma (benign)",
"Histiocytic sarcoma",
"Astrocytoma",
"Choroid plexus papilloma"
],
"correctIndex": 1,
"explanation": "Histiocytic sarcoma (dendritic cell origin) can arise in the meninges and invade the brain, especially in Bernese Mountain Dogs, Flat-coated and Golden Retrievers; cells are pleomorphic, Iba-1/CD18 positive. Meningiomas are usually compressive rather than invasive.",
"topic": "CNS histiocytic sarcoma",
"courseReferenceImage": "pathology-course-photos/exam7/L69/histiocytic-sarcoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-69-43",
"difficulty": "photo ID",
"source": "Pathology L69 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-69-04",
"lecture": "69",
"prompt": "A dog hit by a car has hemorrhage over the cerebrum and into the brain base. Why is brain trauma dangerous even without a skull fracture?",
"options": [
"The brain scars over too quickly to recover",
"Blood releases toxins that poison the CSF",
"Edema and hemorrhage raise pressure, causing herniation",
"The brain is unable to form any blood clots"
],
"correctIndex": 2,
"explanation": "In the closed skull, hemorrhage and edema increase intracranial pressure, causing herniation of the cerebellum through the foramen magnum or of cerebral gyri under the tentorium, compressing the brainstem. Coup and contrecoup lesions are typical of trauma.",
"topic": "CNS trauma",
"courseReferenceImage": "pathology-course-photos/exam7/L69/cns-hemorrhage.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-69-49",
"difficulty": "photo ID",
"source": "Pathology L69 lecture photo · original Claude question (2026-12-17)"
}
],
"71": [
{
"id": "photo-e7-71-01",
"lecture": "71",
"prompt": "Skin over this area shows full-thickness loss of epidermis into the dermis with a red base. How does an ulcer differ from an erosion?",
"options": [
"Erosions breach the basement membrane; ulcers do not",
"Ulcers are always neoplastic",
"They are the same lesion",
"Ulcers breach the basement membrane; erosions do not"
],
"correctIndex": 3,
"explanation": "Erosion = partial-thickness epidermal loss with an intact basement membrane, heals without a scar. Ulcer = full-thickness loss through the basement membrane into the dermis, heals by granulation tissue and scarring.",
"topic": "Ulcer",
"courseReferenceImage": "pathology-course-photos/exam7/L71/ulcer.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam7-14",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-71-02",
"lecture": "71",
"prompt": "A dog has shallow, red, moist areas of partial epidermal loss (arrow). How will they heal?",
"options": [
"Re-epithelialization without a scar",
"Granulation tissue with a scar",
"They never heal",
"By forming a keratin horn"
],
"correctIndex": 0,
"explanation": "Erosions heal quickly by epithelial cells migrating from the edges and adnexa because the basement membrane is intact. Ulcers need granulation tissue and leave scars.",
"topic": "Erosion",
"courseReferenceImage": "pathology-course-photos/exam7/L71/erosion.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam7-14",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-71-03",
"lecture": "71",
"prompt": "A dog with chronic itching has thick, leathery, hyperpigmented skin with exaggerated skin markings. What is this?",
"options": [
"Callus over a pressure point",
"Lichenification (chronic rubbing)",
"Calcinosis cutis (Cushing's)",
"Epitheliotropic cutaneous lymphoma"
],
"correctIndex": 1,
"explanation": "Lichenification is thickened, hardened, often hyperpigmented skin with exaggerated surface markings, caused by chronic friction or inflammation (atopy, Malassezia). Histology: epidermal hyperplasia and hyperkeratosis.",
"topic": "Lichenification",
"courseReferenceImage": "pathology-course-photos/exam7/L71/lichenification.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam7-15",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-71-04",
"lecture": "71",
"prompt": "A large dog has a thick, gray, hairless, wrinkled plaque over the elbow. What is the cause?",
"options": [
"Hormonal (endocrine) alopecia",
"Autoimmune skin disease",
"Chronic pressure over a bony point",
"A viral papilloma"
],
"correctIndex": 2,
"explanation": "A callus is a thickened, hyperkeratotic, alopecic plaque from chronic pressure on bony points (elbow, hock, sternum) in large or thin dogs lying on hard floors. It can develop follicular cysts, furunculosis or a hygroma.",
"topic": "Callus",
"courseReferenceImage": "pathology-course-photos/exam7/L71/callus.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam7-15",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-71-05",
"lecture": "71",
"prompt": "White-tan flakes lie on the skin surface of this dog. What are they?",
"options": [
"Dried exudate on the surface (crust)",
"Colonies of dermatophyte fungi",
"Dried sebum from sebaceous glands",
"Shed stratum corneum (hyperkeratosis)"
],
"correctIndex": 3,
"explanation": "Scale = loose fragments of stratum corneum, from abnormal keratinization (seborrhea, ichthyosis, endocrine disease, Cheyletiella \"walking dandruff\"). Crusts are dried serum, blood, pus and cells adhering to the surface.",
"topic": "Scale",
"courseReferenceImage": "pathology-course-photos/exam7/L71/scale.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-71-20",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-71-06",
"lecture": "71",
"prompt": "Brown, adherent, raised material covers the skin. What is a crust made of?",
"options": [
"Dried exudate, blood, cells and debris",
"Excess stratum corneum only (scale)",
"Fungal hyphae and spores",
"Keratin pearls from a carcinoma"
],
"correctIndex": 0,
"explanation": "Crusts are dried serum, blood, pus, cells and debris on the skin surface — a secondary lesion indicating exudation (pyoderma, pemphigus, dermatophilosis, zinc-responsive dermatosis). Lift crusts for cytology or biopsy because they hold organisms and acantholytic cells.",
"topic": "Crust",
"courseReferenceImage": "pathology-course-photos/exam7/L71/crusts.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-71-20",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-71-07",
"lecture": "71",
"prompt": "The epidermis and dermis are thin, with small adnexa. Which disease is a classic cause in dogs?",
"options": [
"Atopic dermatitis (allergy)",
"Hyperadrenocorticism (glucocorticoids)",
"Generalized demodicosis",
"Sarcoptic mange (scabies)"
],
"correctIndex": 1,
"explanation": "Glucocorticoid excess inhibits fibroblasts and keratinocytes, causing thin epidermis and dermis, small inactive follicles, comedones and calcinosis cutis. Thin, fragile skin that tears easily also occurs with feline skin fragility syndrome.",
"topic": "Cutaneous atrophy",
"courseReferenceImage": "pathology-course-photos/exam7/L71/atrophy-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-71-7",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-71-08",
"lecture": "71",
"prompt": "A large dog has a fluid-filled swelling over the elbow. What is a hygroma?",
"options": [
"A cyst lined by follicular epithelium",
"A lipoma beneath the skin",
"An acquired false bursa from repeated pressure",
"A salivary mucocele that migrated"
],
"correctIndex": 2,
"explanation": "A hygroma is a fluid-filled acquired bursa (lined by granulation/fibrous tissue, not epithelium) that forms over pressure points from repeated trauma. It may become infected or ulcerate.",
"topic": "Hygroma",
"courseReferenceImage": "pathology-course-photos/exam7/L71/hygroma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-71-10",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-71-09",
"lecture": "71",
"prompt": "Small, raised, solid bumps under 1 cm are scattered over the skin. What is this primary lesion?",
"options": [
"Plaques",
"Nodules",
"Vesicles",
"Papules"
],
"correctIndex": 3,
"explanation": "Primary lesions: macule (flat color change), papule (small solid raised lesion <1 cm), plaque (flat-topped raised area >1 cm), nodule (solid >1 cm, deeper), vesicle/bulla (fluid-filled), pustule (pus-filled), wheal (edema). Papules often reflect inflammation (e.g. flea bites, scabies).",
"topic": "Primary lesions — papule",
"courseReferenceImage": "pathology-course-photos/exam7/L71/papule.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-71-13",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-71-10",
"lecture": "71",
"prompt": "A dog has a firm, raised, round lesion over 1 cm that extends into the dermis. What is this lesion called?",
"options": [
"Nodule",
"Papule",
"Pustule",
"Wheal"
],
"correctIndex": 0,
"explanation": "A nodule is a solid, raised lesion over 1 cm, extending into deeper dermis or subcutis — caused by neoplasia, granulomas (fungi, foreign bodies) or deep infections. Aspirate or biopsy is needed to tell them apart.",
"topic": "Primary lesions — nodule",
"courseReferenceImage": "pathology-course-photos/exam7/L71/nodule.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-71-15",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-71-11",
"lecture": "71",
"prompt": "A smooth, round, fluctuant swelling lies in the skin. On histology, a lining of epithelium surrounds keratin or fluid. What makes it a true cyst?",
"options": [
"A fibrous capsule with no epithelium",
"An epithelial lining around the contents",
"Neutrophils inside the cavity",
"Blood filling the cavity"
],
"correctIndex": 1,
"explanation": "A true cyst is an epithelium-lined cavity containing fluid or keratin (follicular/infundibular cyst, dermoid). Pseudocysts (hygroma, salivary mucocele) lack an epithelial lining. Abscesses contain pus within granulation tissue.",
"topic": "Cyst",
"courseReferenceImage": "pathology-course-photos/exam7/L71/cyst.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-71-16",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-71-12",
"lecture": "71",
"prompt": "Small, raised, yellow lesions on inflamed skin contain pus. Which two very different diseases commonly cause pustules in dogs?",
"options": [
"A fibrous capsule without any epithelium",
"Neutrophils filling the cavity",
"An epithelial lining around the contents",
"Blood filling the whole cavity"
],
"correctIndex": 2,
"explanation": "Pustules are intraepidermal collections of neutrophils (or eosinophils). Superficial bacterial pyoderma (Staphylococcus pseudintermedius) and pemphigus foliaceus (acantholytic keratinocytes, sterile pustules) both cause them; cytology helps tell them apart.",
"topic": "Pustule",
"courseReferenceImage": "pathology-course-photos/exam7/L71/pustule.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-71-17",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-71-13",
"lecture": "71",
"prompt": "A young dog has white, cauliflower-like growths on the lips. What is the cause?",
"options": [
"Squamous cell carcinoma",
"Bacterial pyoderma",
"Calcinosis circumscripta",
"Canine papillomavirus"
],
"correctIndex": 3,
"explanation": "Papillomas are benign exophytic proliferations of squamous epithelium (fronds on fibrovascular stalks) caused by papillomaviruses; oral papillomatosis in young dogs regresses spontaneously. Koilocytes (vacuolated keratinocytes) and inclusions may be seen.",
"topic": "Papilloma",
"courseReferenceImage": "pathology-course-photos/exam7/L71/papilloma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-71-18",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-71-14",
"lecture": "71",
"prompt": "A recumbent horse has deep ulcers over bony prominences. What is the mechanism?",
"options": [
"Ischemic necrosis from prolonged pressure",
"Viral infection of keratinocytes",
"Autoimmune attack on the basement membrane",
"Photosensitization"
],
"correctIndex": 0,
"explanation": "Decubital (pressure) ulcers develop when prolonged pressure over bony prominences compresses dermal vessels, causing ischemic necrosis and ulceration — common in recumbent large animals and paralyzed dogs.",
"topic": "Decubital ulcer",
"courseReferenceImage": "pathology-course-photos/exam7/L71/decubital-ulcer.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-71-23",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-71-15",
"lecture": "71",
"prompt": "A dog has generalized hair loss with little inflammation. Which group of causes fits a non-inflammatory, symmetric pattern?",
"options": [
"Flea allergy dermatitis (lumbosacral)",
"Endocrine disease (hypothyroidism, Cushing's)",
"Bacterial folliculitis (pustules)",
"Sarcoptic mange (ear margins)"
],
"correctIndex": 1,
"explanation": "Non-pruritic, bilaterally symmetric alopecia with little inflammation suggests endocrine disease (hypothyroidism, hyperadrenocorticism, sex hormone imbalances, alopecia X) or follicular dysplasia. Inflammatory, itchy hair loss suggests parasites, allergy or infection.",
"topic": "Alopecia",
"courseReferenceImage": "pathology-course-photos/exam7/L71/alopecia-dog.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-71-34",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-71-16",
"lecture": "71",
"prompt": "A German Shepherd puppy (right) is much smaller than its littermate and keeps a soft, puppy-like coat. What is the defect?",
"options": [
"Congenital hypothyroidism alone",
"A congenital portosystemic shunt",
"GH deficiency (pituitary hypoplasia/cyst)",
"Malnutrition during early growth"
],
"correctIndex": 2,
"explanation": "Pituitary dwarfism in German Shepherds (LHX3 mutation; Rathke's pouch cysts) causes GH deficiency (low IGF-1): proportionate dwarfism, retained lanugo hair, later alopecia and hyperpigmentation, often with secondary hypothyroidism.",
"topic": "Pituitary dwarfism",
"courseReferenceImage": "pathology-course-photos/exam7/L71/pituitary-dwarf.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-71-40",
"difficulty": "photo ID",
"source": "Pathology L71 lecture photo · original Claude question (2026-12-17)"
}
],
"72": [
{
"id": "photo-e7-72-01",
"lecture": "72",
"prompt": "A goat has crusted, papular lesions on the muzzle with fever and systemic illness. Which disease group must you report?",
"options": [
"Contagious ecthyma (orf) only",
"Bluetongue",
"Dermatophilosis",
"Capripoxvirus (sheep/goat pox)"
],
"correctIndex": 3,
"explanation": "Sheep pox and goat pox (Capripoxvirus; with lumpy skin disease of cattle) are foreign animal diseases in the US: papules, nodules, crusts, fever and lesions in lungs and GI tract, with high mortality. Orf (parapoxvirus) is milder, proliferative and zoonotic.",
"topic": "Capripox",
"courseReferenceImage": "pathology-course-photos/exam7/L72/goatpox.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-72-3",
"difficulty": "photo ID",
"source": "Pathology L72 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-72-02",
"lecture": "72",
"prompt": "A dairy cow has an ulcerated, crusted lesion on the teat. Which poxviruses cause teat lesions in cattle?",
"options": [
"Pseudocowpox and cowpox",
"Bovine herpesvirus 1 (IBR)",
"Lumpy skin disease (capripox)",
"Fowlpox (avipoxvirus)"
],
"correctIndex": 0,
"explanation": "Pseudocowpox (parapoxvirus, \"milker's nodule\" in people) is the common teat infection; cowpox (orthopoxvirus) is rare in cattle (cats and rodents are more often affected in Europe). Bovine herpes mammillitis (BoHV-2) causes deep teat ulcers. Several are zoonotic.",
"topic": "Teat lesions",
"courseReferenceImage": "pathology-course-photos/exam7/L72/cowpox-teat.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-72-5",
"difficulty": "photo ID",
"source": "Pathology L72 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-72-03",
"lecture": "72",
"prompt": "Young cattle have many large, gray, cauliflower-like warts on the head and neck. What is their usual course?",
"options": [
"Rapid metastasis to lymph nodes",
"Spontaneous regression as immunity develops",
"Progression to cutaneous melanoma",
"Steady, lifelong spread over the body"
],
"correctIndex": 1,
"explanation": "Bovine papillomavirus causes fibropapillomas (warts) in young cattle, spread by contact and equipment (ear tags, halters); most regress within months. BPV-1/2 also cause equine sarcoids and, with bracken fern, bladder and GI tumors.",
"topic": "Bovine papillomatosis",
"courseReferenceImage": "pathology-course-photos/exam7/L72/bovine-papilloma-2.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-72-12",
"difficulty": "photo ID",
"source": "Pathology L72 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-72-04",
"lecture": "72",
"prompt": "A wild rabbit has horn-like growths on its head. What causes them?",
"options": [
"Myxoma virus",
"Rabbit hemorrhagic disease virus",
"Cottontail rabbit papillomavirus (Shope)",
"Cuterebra larvae"
],
"correctIndex": 2,
"explanation": "Shope papillomavirus (cottontail rabbit papillomavirus) causes keratinized horn-like papillomas (\"jackalope\" legend) that can progress to squamous cell carcinoma. It was the first papillomavirus linked to cancer. Myxomatosis causes gelatinous swellings instead.",
"topic": "Shope papilloma",
"courseReferenceImage": "pathology-course-photos/exam7/L72/shope-rabbit.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-72-12",
"difficulty": "photo ID",
"source": "Pathology L72 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-72-05",
"lecture": "72",
"prompt": "Young pigs have expanding rings with raised red borders and scaly centers on the ventral abdomen. What is the course?",
"options": [
"Fatal septicemia within days",
"The whole herd must be culled",
"Progresses to cutaneous lymphoma",
"Usually regresses on its own in weeks"
],
"correctIndex": 3,
"explanation": "Porcine pityriasis rosea (psoriasiform dermatitis) is a probably hereditary condition of young pigs (Landrace): expanding, coalescing rings with raised erythematous scaly borders on the ventrum. It resolves spontaneously. Ringworm is the key differential.",
"topic": "Pityriasis rosea (pigs)",
"courseReferenceImage": "pathology-course-photos/exam7/L72/pityriasis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-72-27",
"difficulty": "photo ID",
"source": "Pathology L72 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-72-06",
"lecture": "72",
"prompt": "A dog has papules, pustules and draining tracts on the face. What happens when an inflamed hair follicle ruptures?",
"options": [
"Furunculosis: free keratin and bacteria inflame the dermis",
"The follicle regrows with no inflammation",
"Lymphoma develops in the dermis",
"The skin only becomes thin and atrophic"
],
"correctIndex": 0,
"explanation": "Folliculitis = inflammation of the follicle; when the follicle wall ruptures (furunculosis), free keratin and bacteria trigger deep pyogranulomatous dermatitis with draining tracts and scarring. Causes: Staph, Demodex, dermatophytes.",
"topic": "Folliculitis/furunculosis",
"courseReferenceImage": "pathology-course-photos/exam7/L72/folliculitis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-72-28",
"difficulty": "photo ID",
"source": "Pathology L72 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-72-07",
"lecture": "72",
"prompt": "A bulldog has red, moist, smelly dermatitis in its facial skin folds. What is the main cause?",
"options": [
"Autoimmune attack on the epidermis",
"Moisture and friction in the fold",
"Hypothyroidism on its own",
"Sarcoptes scabiei mites"
],
"correctIndex": 1,
"explanation": "Intertrigo (skin fold pyoderma) arises where folds trap moisture, sebum and heat (face, lip, vulva, tail folds), allowing Staphylococcus and Malassezia overgrowth. Treatment: cleaning and surgical correction of the fold.",
"topic": "Intertrigo",
"courseReferenceImage": "pathology-course-photos/exam7/L72/intertrigo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-72-33",
"difficulty": "photo ID",
"source": "Pathology L72 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-72-08",
"lecture": "72",
"prompt": "A German Shepherd has crusted, eroded, red lips. Which immune-mediated disease is the key differential?",
"options": [
"Atopic dermatitis (allergy)",
"Hypothyroidism (endocrine)",
"Cutaneous (discoid) lupus",
"Zinc-responsive dermatosis"
],
"correctIndex": 2,
"explanation": "Mucocutaneous pyoderma (lips, nasal planum, eyelids; German Shepherds) responds to antibiotics. Cutaneous/discoid lupus looks similar but shows interface dermatitis and depigmentation; biopsy after antibiotic therapy separates them.",
"topic": "Mucocutaneous pyoderma",
"courseReferenceImage": "pathology-course-photos/exam7/L72/mucocutaneous-pyoderma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-72-34",
"difficulty": "photo ID",
"source": "Pathology L72 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-72-09",
"lecture": "72",
"prompt": "A dog suddenly develops a sharply demarcated, moist, red, painful patch after scratching. What is the trigger?",
"options": [
"A primary fungal infection of the hair",
"An autoimmune attack on hair follicles",
"A rapidly growing skin tumor",
"Self-trauma from an itchy cause (fleas, allergy)"
],
"correctIndex": 3,
"explanation": "Pyotraumatic (acute moist) dermatitis — \"hot spot\" — is caused by intense self-trauma in response to itch or pain (fleas, allergies, ear disease, anal sacs); it develops within hours. Underlying causes must be treated.",
"topic": "Pyotraumatic dermatitis",
"courseReferenceImage": "pathology-course-photos/exam7/L72/hot-spot.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-72-35",
"difficulty": "photo ID",
"source": "Pathology L72 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-72-10",
"lecture": "72",
"prompt": "A dog has red, draining nodules between the toes. Which process causes these \"interdigital cysts\"?",
"options": [
"Ruptured follicles with furunculosis",
"True epithelial cysts only",
"Calcinosis circumscripta",
"Melanoma of the digit"
],
"correctIndex": 0,
"explanation": "Interdigital \"cysts\" are mostly sterile or bacterial furunculosis (comedones and follicular cysts that rupture, releasing keratin), promoted by conformation, short bristly hair, and weight bearing on haired skin. Allergies and Demodex are underlying causes.",
"topic": "Interdigital furunculosis",
"courseReferenceImage": "pathology-course-photos/exam7/L72/interdigital-cysts.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-72-36",
"difficulty": "photo ID",
"source": "Pathology L72 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-72-11",
"lecture": "72",
"prompt": "A FeLV-positive cat has hyperkeratotic footpads and crusted skin. What is the histologic hallmark?",
"options": [
"Acantholytic keratinocytes in pustules",
"Multinucleated keratinocytes in the epidermis",
"Eosinophils around collagen flame figures",
"Fungal hyphae within hair follicles"
],
"correctIndex": 1,
"explanation": "FeLV-associated giant cell dermatosis shows epidermal and follicular multinucleated giant keratinocytes with ballooning, causing scaling and crusting (head, pinnae, pads). Pemphigus has acantholytic cells; eosinophilic granulomas have flame figures.",
"topic": "FeLV-associated giant cell dermatosis",
"courseReferenceImage": "pathology-course-photos/exam7/L72/gcd-pads.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-72-48",
"difficulty": "photo ID",
"source": "Pathology L72 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-72-12",
"lecture": "72",
"prompt": "A kitten has ulcers on the nose, lips and paws with fever. Which strain type causes these severe skin lesions?",
"options": [
"Feline herpesvirus 1 (FHV-1)",
"Feline leukemia virus (FeLV)",
"Virulent systemic calicivirus",
"Feline papillomavirus (FcaPV)"
],
"correctIndex": 2,
"explanation": "Virulent systemic FCV strains cause edema and ulceration of the face and paws, hepatic necrosis and high mortality in adults — a severe outbreak form. Typical FCV causes oral ulcers and limping syndrome.",
"topic": "Calicivirus skin lesions",
"courseReferenceImage": "pathology-course-photos/exam7/L72/calici-panel.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-72-49",
"difficulty": "photo ID",
"source": "Pathology L72 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-72-13",
"lecture": "72",
"prompt": "A dog has a rapidly spreading, painful, dark limb lesion with fever and shock. Which organism is classic?",
"options": [
"Staphylococcus pseudintermedius superficial pyoderma",
"Malassezia pachydermatis",
"Demodex canis",
"Streptococcus canis (toxic shock–like syndrome)"
],
"correctIndex": 3,
"explanation": "Streptococcal toxic shock syndrome and necrotizing fasciitis in dogs (Streptococcus canis; superantigens) progress within hours, causing severe pain, fascial necrosis, skin discoloration, shock and DIC. Emergency debridement and antibiotics are needed.",
"topic": "Necrotizing fasciitis",
"courseReferenceImage": "pathology-course-photos/exam7/L72/tss.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-72-52",
"difficulty": "photo ID",
"source": "Pathology L72 lecture photo · original Claude question (2026-12-17)"
}
],
"73": [
{
"id": "photo-e7-73-01",
"lecture": "73",
"prompt": "A pig has multiple small papules and nodules on the ventral skin; nodules contain thick white material with mites. Which mite?",
"options": [
"Demodex",
"Sarcoptes",
"Psoroptes",
"Chorioptes"
],
"correctIndex": 0,
"explanation": "In pigs and cattle, Demodex causes follicular cysts/nodules filled with caseous material and mites (hide damage), often clinically mild. In dogs it causes alopecia, comedones and furunculosis when immunity is impaired.",
"topic": "Demodicosis in pigs and cattle",
"courseReferenceImage": "pathology-course-photos/exam7/L73/demodex-pig.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-73-5",
"difficulty": "photo ID",
"source": "Pathology L73 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-73-02",
"lecture": "73",
"prompt": "Otoscopy of a kitten shows dark brown waxy debris with small white moving mites (arrow). Which parasite?",
"options": [
"Demodex cati",
"Otodectes cynotis",
"Notoedres cati",
"Cheyletiella"
],
"correctIndex": 1,
"explanation": "Otodectes cynotis lives in the external ear canal of cats and dogs, causing pruritus and dry dark brown \"coffee-ground\" cerumen; mites are visible with otoscopy or on mineral-oil smear. It is highly contagious.",
"topic": "Ear mites",
"courseReferenceImage": "pathology-course-photos/exam7/L73/otodectes-scope.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-73-8",
"difficulty": "photo ID",
"source": "Pathology L73 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-73-03",
"lecture": "73",
"prompt": "A horse grazing in autumn develops itchy papules on the lower legs and face. Which parasite stage causes it?",
"options": [
"Adult Sarcoptes mites",
"Chewing lice nymphs",
"Larval trombiculid mites",
"Adult hard ticks"
],
"correctIndex": 2,
"explanation": "Trombiculid larvae (chiggers, harvest mites) feed on animals in late summer/autumn at contact areas (legs, face, ventrum), causing papular, pruritic dermatitis; the orange larvae are visible. Adults are free-living.",
"topic": "Trombiculiasis",
"courseReferenceImage": "pathology-course-photos/exam7/L73/chigger-horse.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-73-12",
"difficulty": "photo ID",
"source": "Pathology L73 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-73-04",
"lecture": "73",
"prompt": "Sheep have rubbed, pulled and matted fleece with intense itching in winter. Which parasite is likely?",
"options": [
"Sheep pox virus",
"Fly strike (myiasis)",
"Copper deficiency",
"Lice (pediculosis)"
],
"correctIndex": 3,
"explanation": "Lice infestations peak in winter (long coats, crowding) and cause pruritus, rubbing, wool/hair loss, and anemia with sucking lice. Lice are host-specific; chewing lice (Bovicola) and sucking lice (Linognathus) affect sheep.",
"topic": "Pediculosis",
"courseReferenceImage": "pathology-course-photos/exam7/L73/lice-sheep.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-73-19",
"difficulty": "photo ID",
"source": "Pathology L73 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-73-05",
"lecture": "73",
"prompt": "A cat has papules and crusts concentrated on the lumbosacral area and tail base. What is the most likely cause?",
"options": [
"Flea allergy dermatitis",
"Dermatophytosis",
"Food allergy only",
"Pemphigus foliaceus"
],
"correctIndex": 0,
"explanation": "Flea allergy dermatitis is a hypersensitivity to flea saliva: pruritic papules and crusts on the dorsal lumbosacral area, tail base and caudal thighs (dogs) and miliary dermatitis (cats). A few bites can trigger it.",
"topic": "Flea allergy dermatitis",
"courseReferenceImage": "pathology-course-photos/exam7/L73/fleas-cat.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-73-21",
"difficulty": "photo ID",
"source": "Pathology L73 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-73-06",
"lecture": "73",
"prompt": "A sheep has a wet, stained, foul-smelling area of fleece around the tail with maggots. What is this?",
"options": [
"Dermatophilosis (rain scald)",
"Fly strike (myiasis)",
"Sheep pox (capripox)",
"Mycotic dermatitis"
],
"correctIndex": 1,
"explanation": "Myiasis = infestation of tissue by fly larvae (e.g. Lucilia blowflies) attracted to soiled fleece, wounds or urine/feces; larvae cause ulceration, toxemia and death. Mulesing, crutching and tail docking reduce risk.",
"topic": "Myiasis",
"courseReferenceImage": "pathology-course-photos/exam7/L73/myiasis-sheep.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-73-22",
"difficulty": "photo ID",
"source": "Pathology L73 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-73-07",
"lecture": "73",
"prompt": "A cat has a nodule; histology shows pyogranulomatous inflammation with brown-pigmented fungal elements. What is this infection?",
"options": [
"Dermatophytosis (ringworm)",
"Cryptococcosis (capsulated yeast)",
"Phaeohyphomycosis (pigmented fungi)",
"Sporotrichosis (cigar-shaped yeast)"
],
"correctIndex": 2,
"explanation": "Phaeohyphomycosis is caused by dematiaceous (melanin-containing) fungi that enter via wounds, causing pyogranulomatous nodules with brown hyphae and yeast-like cells (no stain needed to see them). Chromoblastomycosis has sclerotic (muriform) bodies.",
"topic": "Phaeohyphomycosis",
"courseReferenceImage": "pathology-course-photos/exam7/L73/phaeo-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-73-31",
"difficulty": "photo ID",
"source": "Pathology L73 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-73-08",
"lecture": "73",
"prompt": "A black cow has pale, rusty hair around the eyes (\"spectacles\"). Which deficiency causes this loss of pigment?",
"options": [
"Zinc deficiency (parakeratosis)",
"Selenium toxicosis (keratin)",
"Vitamin A deficiency (eyes)",
"Copper deficiency (tyrosinase)"
],
"correctIndex": 3,
"explanation": "Copper is a cofactor for tyrosinase in melanin synthesis, so deficiency causes achromotrichia (faded or rusty coat, \"spectacles\"), plus poor growth, anemia, bone fragility and enzootic ataxia (swayback) in lambs. Molybdenum and sulfate reduce copper uptake.",
"topic": "Copper deficiency",
"courseReferenceImage": "pathology-course-photos/exam7/L73/copper-cattle.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-73-38",
"difficulty": "photo ID",
"source": "Pathology L73 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-73-09",
"lecture": "73",
"prompt": "A horse grazing on seleniferous plants has a ring at the coronary band and loses its mane and tail hair. What is the cause?",
"options": [
"Chronic selenium toxicosis",
"Laminitis from grain overload",
"Copper deficiency (achromotrichia)",
"Zinc-responsive dermatosis"
],
"correctIndex": 0,
"explanation": "Chronic selenium toxicosis (alkali disease) from Se-accumulator plants: selenium replaces sulfur in keratin, weakening it — circular hoof cracks and sloughing at the coronary band, and loss of long mane and tail hair.",
"topic": "Selenium toxicosis",
"courseReferenceImage": "pathology-course-photos/exam7/L73/selenium-hoof.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-73-39",
"difficulty": "photo ID",
"source": "Pathology L73 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-73-10",
"lecture": "73",
"prompt": "An adult draft horse has scaly, crusted coronary bands on all four feet without lameness. What is this?",
"options": [
"Chronic selenium toxicosis",
"Coronary band dystrophy",
"Pemphigus foliaceus (pustules)",
"Thrush of the frog"
],
"correctIndex": 1,
"explanation": "Coronary band dystrophy is an idiopathic, possibly heritable keratinization disorder of draft breeds, with bilaterally symmetric hyperkeratosis and crusting of the coronary bands. Pemphigus foliaceus is a differential; biopsy tells them apart.",
"topic": "Coronary band dystrophy",
"courseReferenceImage": "pathology-course-photos/exam7/L73/coronary-band.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-73-42",
"difficulty": "photo ID",
"source": "Pathology L73 lecture photo · original Claude question (2026-12-17)"
}
],
"74": [
{
"id": "photo-e7-74-01",
"lecture": "74",
"prompt": "A dog has sharply demarcated necrosis at the edge of the pinna (outlined). Which mechanism is most often responsible?",
"options": [
"Direct bacterial infection of the epidermis",
"Sunburn",
"Immune-complex (type III) vasculitis causing ischemia",
"Hormonal alopecia"
],
"correctIndex": 2,
"explanation": "Cutaneous vasculitis (often type III immune complex; triggered by drugs, vaccines, infections) damages dermal vessels, causing ischemic necrosis of extremities: ear tips, tail tip, pads, with \"punched-out\" ulcers and purpura.",
"topic": "Cutaneous vasculitis",
"courseReferenceImage": "pathology-course-photos/exam7/L74/vasculitis-ear.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam7-25",
"difficulty": "photo ID",
"source": "Pathology L74 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-74-02",
"lecture": "74",
"prompt": "A dog has depigmented, scaly, eroded lesions on the nasal planum with loss of the cobblestone texture. What histologic pattern is expected?",
"options": [
"Subcorneal pustules with acantholysis",
"Subepidermal clefts with eosinophils",
"Perifollicular granulomas",
"Interface dermatitis with basal cell apoptosis"
],
"correctIndex": 3,
"explanation": "Cutaneous (discoid) lupus erythematosus shows lymphocytic interface dermatitis with basal keratinocyte apoptosis and pigment incontinence; UV light worsens it. Pemphigus foliaceus has subcorneal pustules with acantholytic cells.",
"topic": "Cutaneous lupus",
"courseReferenceImage": "pathology-course-photos/exam7/L74/cle-panel.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-74-7",
"difficulty": "photo ID",
"source": "Pathology L74 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-74-03",
"lecture": "74",
"prompt": "A horse treated with a new drug develops widespread sloughing and necrosis of skin. What is the likely diagnosis?",
"options": [
"Stevens–Johnson syndrome / TEN",
"Urticaria (hives) from the drug",
"Dermatophilosis (rain scald)",
"Photosensitization from the drug"
],
"correctIndex": 0,
"explanation": "Erythema multiforme, Stevens–Johnson syndrome and toxic epidermal necrolysis are cytotoxic T-cell reactions (often drug-induced: sulfonamides, penicillins) with keratinocyte apoptosis; TEN causes full-thickness epidermal necrosis and sloughing, often fatal.",
"topic": "Severe cytotoxic dermatitis",
"courseReferenceImage": "pathology-course-photos/exam7/L74/sjs-horse.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-74-11",
"difficulty": "photo ID",
"source": "Pathology L74 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-74-04",
"lecture": "74",
"prompt": "A young Shetland Sheepdog has scarring alopecia and crusts on the face, ear tips and over bony points. What is the disease?",
"options": [
"Generalized demodicosis",
"Familial dermatomyositis",
"Pemphigus vulgaris (oral)",
"Zinc-responsive dermatosis"
],
"correctIndex": 1,
"explanation": "Familial canine dermatomyositis (Shelties, Collies) is a cell-poor vasculopathy causing ischemic dermatopathy (face, ear tips, tail tip, bony prominences) and myositis (muscle atrophy of mastication muscles). Post-rabies vaccine ischemic dermatopathy looks similar at the injection site.",
"topic": "Ischemic dermatopathy",
"courseReferenceImage": "pathology-course-photos/exam7/L74/ischemic-sheltie.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-74-14",
"difficulty": "photo ID",
"source": "Pathology L74 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-74-05",
"lecture": "74",
"prompt": "A large dog has a firm, ulcerated, raised plaque on the front of the carpus that it licks constantly. What is the lesion?",
"options": [
"Squamous cell carcinoma",
"Callus over the carpus",
"Acral lick dermatitis",
"Calcinosis circumscripta"
],
"correctIndex": 2,
"explanation": "Acral lick dermatitis results from chronic licking (boredom, anxiety, allergy, joint pain, infection), producing a firm, ulcerated plaque with fibrosis, hyperplasia and deep furunculosis; secondary deep bacterial infection maintains it.",
"topic": "Acral lick dermatitis",
"courseReferenceImage": "pathology-course-photos/exam7/L74/acral-lick.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-74-19",
"difficulty": "photo ID",
"source": "Pathology L74 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-74-06",
"lecture": "74",
"prompt": "A dog has red, papular dermatitis restricted to the sparsely haired ventral abdomen. What does the location suggest?",
"options": [
"Flea allergy dermatitis (rump)",
"Food allergy (face, ears, feet)",
"Pemphigus foliaceus (face, pads)",
"Contact dermatitis (bedding, chemicals)"
],
"correctIndex": 3,
"explanation": "Contact dermatitis (irritant or type IV allergic) affects sparsely haired contact areas: ventral abdomen, axillae, feet, scrotum, chin; haired skin is spared. Patch testing or avoiding the material confirms it.",
"topic": "Contact dermatitis",
"courseReferenceImage": "pathology-course-photos/exam7/L74/contact-dermatitis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-74-21",
"difficulty": "photo ID",
"source": "Pathology L74 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-74-07",
"lecture": "74",
"prompt": "A cat has a well-demarcated, red-brown ulcer on the upper lip (arrow). What is the term?",
"options": [
"Indolent (eosinophilic) ulcer",
"Squamous cell carcinoma only",
"Calicivirus ulcer",
"Uremic ulcer"
],
"correctIndex": 0,
"explanation": "The feline eosinophilic granuloma complex includes indolent ulcer (upper lip), eosinophilic plaque (ventral abdomen, thighs) and eosinophilic/linear granuloma (caudal thigh, chin, oral cavity). It usually reflects underlying allergy. SCC must be ruled out by biopsy for nonhealing lip ulcers.",
"topic": "Eosinophilic granuloma complex",
"courseReferenceImage": "pathology-course-photos/exam7/L74/eg-lip.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-74-26",
"difficulty": "photo ID",
"source": "Pathology L74 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-74-08",
"lecture": "74",
"prompt": "A cat has a firm swelling of the chin/lower lip. Histology shows eosinophils and collagen flame figures. What is this?",
"options": [
"Feline acne",
"Eosinophilic granuloma",
"Squamous cell carcinoma",
"Cryptococcosis"
],
"correctIndex": 1,
"explanation": "Eosinophilic granuloma (\"fat chin\") shows granulomatous inflammation with eosinophils around degenerate collagen (\"flame figures\"). Feline acne causes comedones on the chin with folliculitis.",
"topic": "Feline \"fat chin\"",
"courseReferenceImage": "pathology-course-photos/exam7/L74/eg-chin.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-74-26",
"difficulty": "photo ID",
"source": "Pathology L74 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-74-09",
"lecture": "74",
"prompt": "A horse has scaly, crusted, exfoliative skin with weight loss and diarrhea. Biopsies show eosinophils infiltrating epithelia in skin and gut. What is this syndrome?",
"options": [
"Pemphigus foliaceus with secondary diarrhea",
"Dermatophilosis (rain scald) with weight loss",
"Multisystemic eosinophilic epitheliotropic disease",
"Multiple equine sarcoids with cachexia"
],
"correctIndex": 2,
"explanation": "Multisystemic eosinophilic epitheliotropic disease (MEED) in young horses causes eosinophilic and lymphocytic infiltrates in skin, GI tract, liver and pancreas with exfoliative dermatitis, weight loss and diarrhea; prognosis is poor.",
"topic": "MEED",
"courseReferenceImage": "pathology-course-photos/exam7/L74/meed-horse.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-74-30",
"difficulty": "photo ID",
"source": "Pathology L74 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-74-10",
"lecture": "74",
"prompt": "A horse has many round, flat-topped, raised wheals that pit on pressure. What is the mechanism?",
"options": [
"Type II cytotoxic antibodies",
"Type IV delayed T-cell reaction",
"Type III immune complex vasculitis",
"Type I hypersensitivity (mast cells)"
],
"correctIndex": 3,
"explanation": "Urticaria (hives) = dermal edema from mast cell histamine release (type I; insect bites, drugs, feed, vaccines), appearing within minutes as wheals; angioedema is deeper, more diffuse swelling. They often resolve within hours.",
"topic": "Urticaria",
"courseReferenceImage": "pathology-course-photos/exam7/L74/urticaria.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-74-32",
"difficulty": "photo ID",
"source": "Pathology L74 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-74-11",
"lecture": "74",
"prompt": "A Bull Terrier puppy has crusted, splayed feet, paronychia, poor growth and diarrhea. What is the disease?",
"options": [
"Lethal acrodermatitis (inherited zinc defect)",
"Zinc-responsive dermatosis of adult Huskies",
"Pemphigus foliaceus of the footpads",
"Generalized demodicosis with pododermatitis"
],
"correctIndex": 0,
"explanation": "Lethal acrodermatitis of Bull Terriers is an inherited (autosomal recessive) disorder of zinc metabolism: hyperkeratosis of the feet and face, paronychia, diarrhea, poor growth, infections; affected pups usually die young and do not respond to zinc.",
"topic": "Lethal acrodermatitis",
"courseReferenceImage": "pathology-course-photos/exam7/L74/acrodermatitis-feet.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-74-39",
"difficulty": "photo ID",
"source": "Pathology L74 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-74-12",
"lecture": "74",
"prompt": "A Miniature Schnauzer has many small, dark, crusted papules along the back. What are they?",
"options": [
"Flea bites with crusting",
"Comedones (follicular keratinization defect)",
"Metastatic melanoma nodules",
"Demodex-filled follicular nodules"
],
"correctIndex": 1,
"explanation": "Schnauzer comedo syndrome is a follicular keratinization disorder: dilated follicles plugged with keratin (comedones) along the dorsal midline, which may become infected (folliculitis/furunculosis). Comedones are also a feature of hyperadrenocorticism and demodicosis.",
"topic": "Schnauzer comedo syndrome",
"courseReferenceImage": "pathology-course-photos/exam7/L74/schnauzer-comedones.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-74-42",
"difficulty": "photo ID",
"source": "Pathology L74 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-74-13",
"lecture": "74",
"prompt": "A horse has crusted, painful lesions only on the white-haired lower limbs. Which condition fits?",
"options": [
"Chorioptic mange of the legs",
"Dermatophilosis on all four legs",
"Pastern leukocytoclastic vasculitis",
"Coronary band dystrophy"
],
"correctIndex": 2,
"explanation": "Pastern leukocytoclastic vasculitis affects non-pigmented skin of the lower limbs in horses (UV light contributes), causing erythema, crusts and painful ulcers. Photosensitization also affects white skin, but is usually more widespread and linked to plants or liver disease.",
"topic": "Pastern vasculitis",
"courseReferenceImage": "pathology-course-photos/exam7/L74/pastern-vasculitis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-74-43",
"difficulty": "photo ID",
"source": "Pathology L74 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-74-14",
"lecture": "74",
"prompt": "A dog has sudden red, edematous plaques on the face and ventral skin; histology shows eosinophils with dermal edema. What is a common trigger?",
"options": [
"Chronic pressure on bony points",
"Copper deficiency in the diet",
"An inherited defect in zinc uptake",
"A drug, food or recent GI illness"
],
"correctIndex": 3,
"explanation": "Canine eosinophilic dermatitis with edema (Wells-like syndrome) causes acute erythematous plaques and wheals, often after GI illness or drug administration; histology shows eosinophils, dermal edema and flame figures.",
"topic": "Eosinophilic dermatitis with edema",
"courseReferenceImage": "pathology-course-photos/exam7/L74/wells-like.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-74-47",
"difficulty": "photo ID",
"source": "Pathology L74 lecture photo · original Claude question (2026-12-17)"
}
],
"75": [
{
"id": "photo-e7-75-01",
"lecture": "75",
"prompt": "An old boar has several dark, raised nodules on the scrotal skin. What are they most likely?",
"options": [
"Melanoma metastases",
"Scrotal hemangiomas (benign)",
"Swine pox pustules",
"Hematomas from fighting"
],
"correctIndex": 1,
"explanation": "Multiple scrotal hemangiomas are common in boars (and scrotal hemangiomas/hemangiosarcomas occur in dogs). They are benign proliferations of blood-filled vascular channels lined by well-differentiated endothelium.",
"topic": "Scrotal hemangioma",
"courseReferenceImage": "pathology-course-photos/exam7/L75/boar-hemangioma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-75-6",
"difficulty": "photo ID",
"source": "Pathology L75 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-75-02",
"lecture": "75",
"prompt": "One testis of this animal is small and lies in the abdomen. Which tumor risk rises in the retained testis?",
"options": [
"Leydig cell tumor only",
"Mast cell tumor",
"Sertoli cell tumor and seminoma",
"Hemangiosarcoma of the scrotum"
],
"correctIndex": 2,
"explanation": "Cryptorchid testes are small, have degenerate tubules (body temperature blocks spermatogenesis) and are at much higher risk of Sertoli cell tumors (feminization) and seminomas. Cryptorchidism is heritable (dogs, horses, pigs; Persian cats over-represented).",
"topic": "Cryptorchidism",
"courseReferenceImage": "pathology-course-photos/exam7/L75/cryptorchid.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam7-26",
"difficulty": "photo ID",
"source": "Pathology L75 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-75-03",
"lecture": "75",
"prompt": "The left testis is small and soft compared with the normal right. What process best explains this?",
"options": [
"Seminoma (germ cell tumor)",
"Orchitis with an abscess",
"Normal variation between the testes",
"Degeneration/atrophy (heat, toxins, ischemia)"
],
"correctIndex": 3,
"explanation": "Testicular degeneration (loss of germ cells, vacuolated Sertoli cells, small tubules) follows heat (fever, insulation), toxins, ischemia, malnutrition, hormones, or ageing; it may progress to atrophy and fibrosis. Unilateral lesions suggest a local cause (torsion, inguinal hernia).",
"topic": "Testicular degeneration",
"courseReferenceImage": "pathology-course-photos/exam7/L75/degeneration-gross.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-75-15",
"difficulty": "photo ID",
"source": "Pathology L75 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-75-04",
"lecture": "75",
"prompt": "A bull has an enlarged, painful testis with necrosis and inflammation. Which bacterium is a classic cause in bulls and rams?",
"options": [
"Brucella (abortus/ovis)",
"Mycoplasma hyopneumoniae",
"Clostridium chauvoei",
"Trueperella only"
],
"correctIndex": 0,
"explanation": "Orchitis and epididymitis are classic for Brucella spp. (B. abortus in bulls, B. ovis in rams, B. canis in dogs, B. suis in boars) — zoonotic and reportable. Lesions: necrosis, abscesses, granulomas, sperm granulomas, infertility.",
"topic": "Orchitis",
"courseReferenceImage": "pathology-course-photos/exam7/L75/orchitis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-75-17",
"difficulty": "photo ID",
"source": "Pathology L75 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-75-05",
"lecture": "75",
"prompt": "A ram has an enlarged, firm epididymal tail and poor fertility. Which agent should you test for?",
"options": [
"Chlamydia abortus",
"Brucella ovis",
"Toxoplasma gondii",
"Campylobacter fetus"
],
"correctIndex": 1,
"explanation": "Brucella ovis is the classic cause of epididymitis in rams (often the tail), producing spermatic granulomas and infertility; Actinobacillus seminis and Histophilus somni cause it in young rams. Screen with palpation and serology.",
"topic": "Epididymitis",
"courseReferenceImage": "pathology-course-photos/exam7/L75/epididymitis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-75-20",
"difficulty": "photo ID",
"source": "Pathology L75 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-75-06",
"lecture": "75",
"prompt": "An old dog's testis has a soft, fleshy, white-gray mass that bulges on cut. Which tumor fits best?",
"options": [
"Sertoli cell tumor",
"Leydig cell tumor",
"Seminoma",
"Testicular hemangioma"
],
"correctIndex": 2,
"explanation": "Testicular tumors in dogs: seminoma (soft, white-gray, bulging; sheets of round germ cells with lymphocytes), Sertoli cell tumor (firm, white, lobulated; estrogen → feminization, bone marrow suppression) and interstitial (Leydig) cell tumor (soft, yellow-tan, often small and incidental).",
"topic": "Seminoma",
"courseReferenceImage": "pathology-course-photos/exam7/L75/seminoma-bulge.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-75-29",
"difficulty": "photo ID",
"source": "Pathology L75 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-75-07",
"lecture": "75",
"prompt": "Sheets of large, uniform round cells with central nuclei and many mitoses fill the testis. What is the tumor?",
"options": [
"Sertoli cell tumor (palisades)",
"Interstitial cell tumor (lipid)",
"Lymphoma of the testis",
"Seminoma (germ cell tumor)"
],
"correctIndex": 3,
"explanation": "Seminomas are germ-cell tumors: diffuse sheets of large round cells with prominent nucleoli and frequent mitoses, often with lymphocyte clusters. They rarely metastasize in dogs. Sertoli cell tumors form palisading cells along fibrous septa.",
"topic": "Seminoma histology",
"courseReferenceImage": "pathology-course-photos/exam7/L75/seminoma-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-75-29",
"difficulty": "photo ID",
"source": "Pathology L75 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-75-08",
"lecture": "75",
"prompt": "An intact male dog has fever, pain on rectal palpation and pus in urine; the prostate has abscessed areas. What predisposes to this?",
"options": [
"Benign prostatic hyperplasia with cysts",
"Castration at a young age",
"Hypothyroidism in middle age",
"A diet that is high in salt"
],
"correctIndex": 0,
"explanation": "Bacterial prostatitis and abscesses (E. coli most often, ascending from the urethra) develop mainly in intact dogs with benign prostatic hyperplasia and cysts. Castration reduces BPH. Prostatic carcinoma occurs in castrated and intact dogs.",
"topic": "Prostatitis",
"courseReferenceImage": "pathology-course-photos/exam7/L75/prostatitis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-75-32",
"difficulty": "photo ID",
"source": "Pathology L75 lecture photo · original Claude question (2026-12-17)"
}
],
"76": [
{
"id": "photo-e7-76-01",
"lecture": "76",
"prompt": "A cow that calved hours ago has an everted, congested, edematous uterus hanging from the vulva. What complication often kills them?",
"options": [
"Ketosis alone",
"Hemorrhage or shock",
"Acute mastitis",
"Ruminal acidosis"
],
"correctIndex": 1,
"explanation": "Uterine prolapse occurs soon after parturition (hypocalcemia, uterine atony, excessive traction). The everted uterus becomes congested, edematous and necrotic; uterine arteries can rupture, causing fatal hemorrhage. Prompt replacement is needed.",
"topic": "Uterine prolapse",
"courseReferenceImage": "pathology-course-photos/exam7/L76/prolapse.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam7-30",
"difficulty": "photo ID",
"source": "Pathology L76 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-76-02",
"lecture": "76",
"prompt": "A cow's pregnant uterus is dark red-purple, distended and twisted. What type of infarction results?",
"options": [
"Pale (arterial) infarction",
"No change to blood flow",
"Hemorrhagic (venous) infarction",
"Fat necrosis"
],
"correctIndex": 2,
"explanation": "Uterine torsion (late gestation, cattle and mares) twists the uterus on its long axis; thin-walled veins are compressed first so blood keeps entering, producing congestion, edema and hemorrhagic infarction, fetal death and sometimes rupture.",
"topic": "Uterine torsion",
"courseReferenceImage": "pathology-course-photos/exam7/L76/torsion.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-76-6",
"difficulty": "photo ID",
"source": "Pathology L76 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-76-03",
"lecture": "76",
"prompt": "A calf and its membranes lie free in the abdomen of a cow that died after a hard calving. What is the lesion?",
"options": [
"Normal postmortem displacement",
"Ectopic pregnancy",
"Mummified fetus",
"Uterine rupture during dystocia"
],
"correctIndex": 3,
"explanation": "Uterine rupture occurs during dystocia, manipulation or torsion; the fetus and membranes may enter the abdomen, with hemorrhage and peritonitis. Antemortem rupture shows hemorrhage at the torn edges.",
"topic": "Uterine rupture",
"courseReferenceImage": "pathology-course-photos/exam7/L76/rupture.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "repro-info-76-uterine-rupture",
"difficulty": "photo ID",
"source": "Pathology L76 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-76-04",
"lecture": "76",
"prompt": "Smooth, rounded, pedunculated masses project into the uterine lumen (arrow) of an old bitch. What are they?",
"options": [
"Endometrial polyps (benign)",
"Uterine adenocarcinoma",
"Pyometra",
"Placental sites"
],
"correctIndex": 0,
"explanation": "Endometrial polyps are benign, pedunculated overgrowths of endometrial glands and stroma, common in older bitches and queens, often with cystic endometrial hyperplasia; they may cause discharge or prolapse.",
"topic": "Endometrial polyps",
"courseReferenceImage": "pathology-course-photos/exam7/L76/polyp.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-76-16",
"difficulty": "photo ID",
"source": "Pathology L76 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-76-05",
"lecture": "76",
"prompt": "The opened uterus has a thickened, inflamed endometrium covered by exudate. Which conditions favor uterine infection?",
"options": [
"High estrogen with an open cervix",
"Retained placenta, dystocia or progesterone",
"Normal involution after an easy birth",
"Ovariectomy in the previous year"
],
"correctIndex": 1,
"explanation": "The uterus is most susceptible under progesterone (closed cervix, reduced immunity), after dystocia or retained fetal membranes. Endometritis can progress to metritis or pyometra; Trueperella pyogenes and E. coli are common.",
"topic": "Endometritis",
"courseReferenceImage": "pathology-course-photos/exam7/L76/endometritis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-76-23",
"difficulty": "photo ID",
"source": "Pathology L76 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-76-06",
"lecture": "76",
"prompt": "An aborted piglet's liver has many small white foci of necrosis; cells show intranuclear inclusions. Which virus?",
"options": [
"Porcine circovirus 2",
"PRRS virus (arterivirus)",
"Suid herpesvirus 1",
"Porcine parvovirus 1"
],
"correctIndex": 2,
"explanation": "Pseudorabies (Aujeszky's disease, suid herpesvirus 1) causes abortion with multifocal necrosis in fetal liver, spleen, lung and tonsil with intranuclear inclusions, plus fatal encephalitis in piglets and \"mad itch\" in cattle and dogs. Reportable.",
"topic": "Pseudorabies",
"courseReferenceImage": "pathology-course-photos/exam7/L76/suhv-liver.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-76-28",
"difficulty": "photo ID",
"source": "Pathology L76 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-76-07",
"lecture": "76",
"prompt": "Kidneys from a 2-week-old puppy are mottled with many red hemorrhagic foci. Which virus?",
"options": [
"Canine parvovirus 2",
"Canine distemper virus",
"Canine adenovirus 1",
"Canine herpesvirus 1"
],
"correctIndex": 3,
"explanation": "Canine herpesvirus 1 kills puppies under ~3 weeks with multifocal hemorrhagic necrosis (\"speckled kidneys\"), lungs and liver, with intranuclear inclusions; in older dogs it causes mild genital or respiratory disease and abortion.",
"topic": "Neonatal canine herpesvirus",
"courseReferenceImage": "pathology-course-photos/exam7/L76/chv-kidney.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-76-29",
"difficulty": "photo ID",
"source": "Pathology L76 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-76-08",
"lecture": "76",
"prompt": "A cow aborted an autolyzed fetus in late gestation. Which virus causes abortion with necrotizing hepatitis and intranuclear inclusions?",
"options": [
"Bovine herpesvirus 1 (IBR)",
"Bovine coronavirus",
"Bovine leukemia virus",
"Bovine papillomavirus"
],
"correctIndex": 0,
"explanation": "BoHV-1 (IBR) causes late-term abortion, often with a fetus autolyzed in utero (death occurs days before expulsion); multifocal necrosis in liver and other organs with intranuclear inclusions. Vaccinating pregnant cows with modified-live vaccine can cause it.",
"topic": "Bovine abortion",
"courseReferenceImage": "pathology-course-photos/exam7/L76/bohv-fetus.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-76-30",
"difficulty": "photo ID",
"source": "Pathology L76 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-76-09",
"lecture": "76",
"prompt": "A cow's udder quarter is cold, dark, oozing and sloughing. Which organism type is classic?",
"options": [
"Streptococcus agalactiae",
"Staphylococcus aureus",
"Mycoplasma bovis",
"Corynebacterium bovis"
],
"correctIndex": 1,
"explanation": "Gangrenous mastitis (Staph aureus alpha-toxin; also Clostridium perfringens, E. coli) causes thrombosis and ischemic necrosis: cold, blue-black, sloughing quarter with systemic toxemia. Coliform mastitis is a peracute toxic mastitis; Strep agalactiae causes chronic contagious mastitis.",
"topic": "Gangrenous mastitis",
"courseReferenceImage": "pathology-course-photos/exam7/L76/bovine-mastitis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-76-34",
"difficulty": "photo ID",
"source": "Pathology L76 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-76-10",
"lecture": "76",
"prompt": "A sow that just farrowed is feverish with red, swollen, hard glands, and her piglets are starving. What is this syndrome?",
"options": [
"Swine erysipelas (diamonds)",
"Normal early lactation",
"Postpartum dysgalactia (MMA)",
"African swine fever"
],
"correctIndex": 2,
"explanation": "Postpartum dysgalactia syndrome (mastitis–metritis–agalactia) in sows within 72 h of farrowing: coliform mastitis with endotoxemia, fever and reduced milk; piglets starve. Management, hygiene and constipation contribute.",
"topic": "Postpartum dysgalactia",
"courseReferenceImage": "pathology-course-photos/exam7/L76/sow-mastitis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-76-40",
"difficulty": "photo ID",
"source": "Pathology L76 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-76-11",
"lecture": "76",
"prompt": "A firm, round, white mass arises from the uterine wall of an old bitch. Which hormone is linked to these tumors?",
"options": [
"Thyroxine",
"Cortisol",
"Insulin",
"Estrogen"
],
"correctIndex": 3,
"explanation": "Uterine and vaginal leiomyomas are common in old, intact bitches and are estrogen-dependent (often with ovarian follicular cysts or granulosa cell tumors); spaying prevents them. Leiomyosarcomas are less common.",
"topic": "Uterine leiomyoma",
"courseReferenceImage": "pathology-course-photos/exam7/L76/leiomyoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-76-44",
"difficulty": "photo ID",
"source": "Pathology L76 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-76-12",
"lecture": "76",
"prompt": "A sexually active stray dog has a red, friable, cauliflower-like mass protruding from the vulva. What is unique about this tumor?",
"options": [
"Tumor cells transfer between dogs as an allograft",
"It is caused by a papillomavirus",
"It only occurs in neutered dogs",
"It is always benign and self-limiting in cats"
],
"correctIndex": 0,
"explanation": "Canine transmissible venereal tumor is spread by coitus, licking or sniffing — the neoplastic round cells themselves are transplanted (a clonal cell line descended from one ancient dog). It is a round-cell tumor with vacuolated cytoplasm, usually responsive to vincristine and may regress.",
"topic": "Transmissible venereal tumor",
"courseReferenceImage": "pathology-course-photos/exam7/L76/tvt-2.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-76-46",
"difficulty": "photo ID",
"source": "Pathology L76 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-76-13",
"lecture": "76",
"prompt": "A mass from a dog's ovary contains hair and other tissues. What is it?",
"options": [
"Granulosa cell tumor",
"Teratoma (several germ layers)",
"Serous cystadenoma",
"Skin dermoid cyst"
],
"correctIndex": 1,
"explanation": "Teratomas arise from germ cells and contain tissues from two or three germ layers (hair, skin, bone, teeth, neural tissue). Ovarian tumors are grouped as epithelial (adenomas/carcinomas), sex cord-stromal (granulosa cell) and germ cell (dysgerminoma, teratoma).",
"topic": "Ovarian teratoma",
"courseReferenceImage": "pathology-course-photos/exam7/L76/ovarian-teratoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-76-47",
"difficulty": "photo ID",
"source": "Pathology L76 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-76-14",
"lecture": "76",
"prompt": "A smooth, large ovarian mass from a bitch shows sheets of round germ cells resembling seminoma. What is it?",
"options": [
"Granulosa cell tumor",
"Teratoma",
"Dysgerminoma",
"Ovarian adenocarcinoma"
],
"correctIndex": 2,
"explanation": "Dysgerminoma is the ovarian counterpart of the testicular seminoma — a germ-cell tumor of large round cells in sheets. Granulosa cell tumors (sex cord-stromal) are most common in mares (aggressive stallion-like behavior from testosterone, inhibin) and can secrete estrogen.",
"topic": "Dysgerminoma",
"courseReferenceImage": "pathology-course-photos/exam7/L76/dysgerminoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-76-52",
"difficulty": "photo ID",
"source": "Pathology L76 lecture photo · original Claude question (2026-12-17)"
}
],
"77": [
{
"id": "photo-e7-77-01",
"lecture": "77",
"prompt": "A dark, dry, leathery fetus with its shape intact was found in a cow's uterus. What conditions produce mummification?",
"options": [
"Fetal death with bacterial infection",
"Death just before birth",
"Gas-producing bacteria in the uterus",
"Fetal death with a closed cervix and no bacteria"
],
"correctIndex": 3,
"explanation": "Mummification: the fetus dies after bone formation, fluids are resorbed, the cervix stays closed and no bacteria enter (sterile); the corpus luteum persists. Maceration needs bacteria (open cervix): soft tissue liquefies, leaving bones. Emphysematous fetus = putrefaction with gas.",
"topic": "Fetal mummification",
"courseReferenceImage": "pathology-course-photos/exam7/L77/l77-s18_1.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "obstetric-compare-77-fetal-outcomes",
"difficulty": "photo ID",
"source": "Pathology L77 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-77-02",
"lecture": "77",
"prompt": "Only bones and dark tissue remnants of a fetus remain inside a uterus with pus. What process occurred?",
"options": [
"Maceration (bacterial digestion after fetal death)",
"Mummification (sterile dehydration)",
"Normal fetal development",
"Fetal emphysema without bacteria"
],
"correctIndex": 0,
"explanation": "Maceration occurs when a dead fetus is retained with an open cervix and bacteria: soft tissues liquefy, leaving bones, with suppurative endometritis/metritis. Bone fragments can embed in the endometrium and cause infertility.",
"topic": "Fetal maceration",
"courseReferenceImage": "pathology-course-photos/exam7/L77/l77-s19_2.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "obstetric-compare-77-fetal-outcomes",
"difficulty": "photo ID",
"source": "Pathology L77 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-77-03",
"lecture": "77",
"prompt": "A calf delivered after a prolonged dystocia is bloated with gas under the skin and hair slipping. What is this?",
"options": [
"Fetal anasarca (fluid edema)",
"Fetal emphysema (putrefaction)",
"Normal neonatal edema",
"Fetal mummification"
],
"correctIndex": 1,
"explanation": "Emphysematous fetus: the fetus dies during prolonged dystocia and putrefactive (gas-producing) bacteria invade within 24–48 h, causing gas in tissues, hair loss and septic metritis that threatens the dam. Anasarca is generalized fluid edema, not gas.",
"topic": "Emphysematous fetus",
"courseReferenceImage": "pathology-course-photos/exam7/L77/l77-s20_1.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "obstetric-compare-77-fetal-outcomes",
"difficulty": "photo ID",
"source": "Pathology L77 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-77-04",
"lecture": "77",
"prompt": "An aborted equine fetus has a twisted, hemorrhagic, edematous umbilical cord. Why is this a cause of abortion in mares?",
"options": [
"The cord releases toxins",
"It causes uterine infection",
"Twisting blocks blood flow to the fetus",
"It is a postmortem change only"
],
"correctIndex": 2,
"explanation": "Excessively long umbilical cords in horses can twist, compressing umbilical vessels and causing fetal death; look for edema, hemorrhage and thrombosis along the twisted cord and urachal dilation. Some cord twisting is normal, so lesions are needed to confirm.",
"topic": "Umbilical cord torsion",
"courseReferenceImage": "pathology-course-photos/exam7/L77/l77-s22_1.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "obstetric-info-77-mare-umbilical-cord-torsion",
"difficulty": "photo ID",
"source": "Pathology L77 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-77-05",
"lecture": "77",
"prompt": "Twin equine fetuses were aborted; the chorion is pale and avillous where the two placentas touched. What caused abortion?",
"options": [
"Brucella abortus infection",
"Equine herpesvirus 1 infection",
"Fescue (ergot alkaloid) toxicosis",
"Placental insufficiency for two fetuses"
],
"correctIndex": 3,
"explanation": "The equine diffuse placenta cannot support twins; where membranes touch, the chorion is avillous and cannot exchange nutrients, so one or both fetuses die (placental insufficiency). Twins are a major non-infectious cause of abortion in mares.",
"topic": "Equine twins",
"courseReferenceImage": "pathology-course-photos/exam7/L77/l77-s23_2.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "obstetric-info-77-equine-twin-pregnancy-and-placental-insufficiency",
"difficulty": "photo ID",
"source": "Pathology L77 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-77-06",
"lecture": "77",
"prompt": "A newborn lamb has a single central eye and facial deformity. Which plant eaten on day 14 of gestation causes this?",
"options": [
"Veratrum californicum (cyclopamine)",
"Locoweed (swainsonine)",
"Lupine (anagyrine)",
"Bracken fern (ptaquiloside)"
],
"correctIndex": 0,
"explanation": "Cyclopamine in Veratrum californicum (skunk cabbage) blocks Sonic hedgehog signalling around day 14 of gestation in ewes, causing cyclopia/holoprosencephaly and prolonged gestation (no fetal pituitary–adrenal signal). Lupine causes crooked calf syndrome.",
"topic": "Veratrum cyclopia",
"courseReferenceImage": "pathology-course-photos/exam7/L77/l77-s24_1.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "obstetric-info-77-veratrum-californicum-cyclopamine-prolonged-gestation",
"difficulty": "photo ID",
"source": "Pathology L77 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-77-07",
"lecture": "77",
"prompt": "Prepubertal gilts have swollen, reddened vulvas and some have vaginal/rectal prolapse. Which mycotoxin causes this?",
"options": [
"Chlamydia abortus",
"Toxoplasma gondii",
"Campylobacter fetus",
"Coxiella burnetii"
],
"correctIndex": 1,
"explanation": "Zearalenone from Fusarium (moldy corn) is estrogenic: vulvovaginitis, vulvar swelling, prolapses and infertility in pigs. Fumonisin causes pulmonary edema in pigs (and leukoencephalomalacia in horses); aflatoxin is hepatotoxic.",
"topic": "Zearalenone",
"courseReferenceImage": "pathology-course-photos/exam7/L77/l77-s25_2.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "obstetric-info-77-endophyte-infected-fescue-ergot-alkaloids",
"difficulty": "photo ID",
"source": "Pathology L77 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-77-08",
"lecture": "77",
"prompt": "An ewe's placenta has dark red cotyledons with small white foci of necrosis; intercotyledonary areas look normal. Which organism?",
"options": [
"Chlamydia abortus",
"Campylobacter fetus",
"Toxoplasma gondii",
"Coxiella burnetii"
],
"correctIndex": 2,
"explanation": "Ovine toxoplasmosis (from cat feces) causes abortion with multifocal white necrotic foci in cotyledons (\"frosted strawberry\") and spared intercotyledonary areas. Chlamydia abortus (enzootic abortion) and Coxiella cause intercotyledonary thickening and exudate.",
"topic": "Toxoplasma abortion",
"courseReferenceImage": "pathology-course-photos/exam7/L77/l77-s45_1.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-77-14",
"difficulty": "photo ID",
"source": "Pathology L77 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-77-09",
"lecture": "77",
"prompt": "Raised, tan bands are found in the endometrium of the pregnant horn of a mare. What are they?",
"options": [
"Endometrial polyps (benign)",
"Placental infarcts (ischemic)",
"Fungal placentitis plaques",
"Normal endometrial cups (eCG)"
],
"correctIndex": 3,
"explanation": "Endometrial cups are formed around days 36–38 by invading chorionic girdle cells and secrete equine chorionic gonadotropin (eCG) until ~day 120; if the fetus dies after they form, they persist and the mare stays in pseudopregnancy.",
"topic": "Endometrial cups",
"courseReferenceImage": "pathology-course-photos/exam7/L77/l77-s13_1.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "obstetric-info-77-mare-endometrial-cups-pseudopregnancy-after-fetal-death",
"difficulty": "photo ID",
"source": "Pathology L77 lecture photo · original Claude question (2026-12-17)"
}
],
"78": [
{
"id": "photo-e7-78-01",
"lecture": "78",
"prompt": "A Cocker Spaniel's ear canal is thickened, nodular and hyperpigmented, nearly closing the lumen. What changes cause this?",
"options": [
"Epidermal and ceruminous gland hyperplasia",
"Acute neutrophilic inflammation only",
"A single benign inflammatory polyp",
"Normal anatomy for the breed"
],
"correctIndex": 0,
"explanation": "Chronic otitis externa leads to epidermal hyperplasia, hyperkeratosis, ceruminous gland hyperplasia/dilation, fibrosis and eventually ossification, narrowing the canal (often needing total ear canal ablation). Underlying causes: allergy, parasites, foreign bodies, conformation.",
"topic": "Chronic otitis externa",
"courseReferenceImage": "pathology-course-photos/exam7/L78/otitis-chronic.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam7-35",
"difficulty": "photo ID",
"source": "Pathology L78 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-78-02",
"lecture": "78",
"prompt": "A dog's ear canal opening is red, swollen and exudative. Which category of cause is most common underneath?",
"options": [
"Primary bacterial infection alone",
"Allergic skin disease (atopy, food)",
"Ear canal tumors",
"Hypothyroidism alone"
],
"correctIndex": 1,
"explanation": "Otitis externa is classified into primary causes (allergy — most common, parasites like Otodectes, foreign bodies, keratinization disorders), predisposing factors (moisture, conformation) and perpetuating factors (bacteria, Malassezia, chronic changes). Treat the primary cause.",
"topic": "Acute otitis externa",
"courseReferenceImage": "pathology-course-photos/exam7/L78/otitis-acute.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam7-35",
"difficulty": "photo ID",
"source": "Pathology L78 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-78-03",
"lecture": "78",
"prompt": "The tip of a calf's ear is black, dry and sharply separated from viable tissue. What is the lesion?",
"options": [
"Wet (moist) gangrene",
"Malignant melanoma",
"Infarction with dry gangrene",
"Pinnal hematoma"
],
"correctIndex": 2,
"explanation": "Ear tips have end-arterial supply, so frostbite, ergot/fescue alkaloids (vasoconstriction), vasculitis and septicemic thrombosis (e.g. Salmonella Dublin in calves) cause ischemic necrosis that dries out (dry gangrene) and sloughs.",
"topic": "Auricular infarction",
"courseReferenceImage": "pathology-course-photos/exam7/L78/infarct-ear.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam7-36",
"difficulty": "photo ID",
"source": "Pathology L78 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-78-04",
"lecture": "78",
"prompt": "A short-coated dog has nodules on the dorsal ear pinnae; histology shows pyogranulomas with acid-fast bacilli. What is it?",
"options": [
"Pemphigus foliaceus",
"Fly-bite dermatitis",
"Cutaneous mast cell tumor",
"Canine leproid granuloma"
],
"correctIndex": 3,
"explanation": "Canine leproid granuloma syndrome is a mycobacterial infection (probably fly-transmitted) of the pinnae in short-coated breeds (Boxers, Dobermans): firm nodules with pyogranulomatous inflammation and few acid-fast bacilli; usually self-limiting.",
"topic": "Canine leproid granuloma",
"courseReferenceImage": "pathology-course-photos/exam7/L78/leproid.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-78-10",
"difficulty": "photo ID",
"source": "Pathology L78 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-78-05",
"lecture": "78",
"prompt": "A young horse has a draining tract at the base of the ear; cut cysts contain tooth-like structures. What is this?",
"options": [
"Dentigerous cyst (temporal teratoma)",
"Guttural pouch empyema",
"Cholesteatoma of the middle ear",
"Squamous cell carcinoma of the ear"
],
"correctIndex": 0,
"explanation": "Dentigerous cysts (temporal teratomas, \"ear teeth\") are congenital, from misplaced tooth germ along the first branchial cleft; they form a cyst with tooth tissue near the ear base that drains through a fistula. Surgery cures it.",
"topic": "Dentigerous cyst",
"courseReferenceImage": "pathology-course-photos/exam7/L78/dentigerous-cysts.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-78-11",
"difficulty": "photo ID",
"source": "Pathology L78 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-78-06",
"lecture": "78",
"prompt": "The tympanic bullae (b) of a pig are filled with yellow exudate. Which agent is common in calves with otitis media?",
"options": [
"Trichophyton verrucosum",
"Mycoplasma bovis",
"Bovine papillomavirus",
"Fusobacterium necrophorum only"
],
"correctIndex": 1,
"explanation": "Otitis media in calves is often caused by Mycoplasma bovis (with head tilt, ear droop, facial nerve paralysis) and in pigs by Streptococcus suis, Pasteurella and Mycoplasma hyorhinis; infection ascends via the auditory tube. Extension can cause otitis interna and meningitis.",
"topic": "Otitis media",
"courseReferenceImage": "pathology-course-photos/exam7/L78/otitis-media.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-78-16",
"difficulty": "photo ID",
"source": "Pathology L78 lecture photo · original Claude question (2026-12-17)"
}
],
"79": [
{
"id": "photo-e7-79-01",
"lecture": "79",
"prompt": "A sectioned globe from a malformed lamb shows one midline orbit containing two partly fused sets of eye structures. What is it?",
"options": [
"Microphthalmia (small globe)",
"Collie eye anomaly",
"Synophthalmia (partial cyclopia)",
"Retinal dysplasia (folds)"
],
"correctIndex": 2,
"explanation": "Cyclopia (one eye) and synophthalmia (two partially fused eyes in one orbit) result from failed separation of the forebrain/eye fields (holoprosencephaly), e.g. Veratrum californicum (cyclopamine) on gestation day 14 in sheep.",
"topic": "Cyclopia/synophthalmia",
"courseReferenceImage": "pathology-course-photos/exam7/L79/cyclopia.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-79-8",
"difficulty": "photo ID",
"source": "Pathology L79 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-79-02",
"lecture": "79",
"prompt": "An orbit contains a very small, malformed globe. What is this congenital defect?",
"options": [
"Anophthalmia",
"Buphthalmos",
"Phthisis bulbi",
"Microphthalmia"
],
"correctIndex": 3,
"explanation": "Microphthalmia = abnormally small globe from developmental failure (inherited, vitamin A deficiency, BVD/teratogens). Anophthalmia = no globe; buphthalmos = enlarged globe from glaucoma; phthisis bulbi = a shrunken, scarred globe after injury.",
"topic": "Microphthalmia",
"courseReferenceImage": "pathology-course-photos/exam7/L79/microphthalmia.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-79-8",
"difficulty": "photo ID",
"source": "Pathology L79 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-79-03",
"lecture": "79",
"prompt": "In this globe, tumor tissue fills the iridocorneal angle. How does it cause glaucoma?",
"options": [
"It blocks aqueous outflow at the angle",
"It overproduces aqueous humor",
"It pushes the lens out of place",
"It invades the optic nerve directly"
],
"correctIndex": 0,
"explanation": "Secondary glaucoma results from obstruction of aqueous outflow at the iridocorneal angle (tumors such as lymphoma/melanoma, inflammation, lens luxation, synechiae, hyphema). Raised pressure damages retinal ganglion cells and the optic nerve (cupping).",
"topic": "Secondary glaucoma",
"courseReferenceImage": "pathology-course-photos/exam7/L79/glaucoma-lymphoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-79-12",
"difficulty": "photo ID",
"source": "Pathology L79 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-79-04",
"lecture": "79",
"prompt": "A dog's lower eyelid rolls inward so that hairs rub the cornea. What corneal lesion often follows?",
"options": [
"Diabetic cataract",
"Ulcerative keratitis",
"Anterior lens luxation",
"Retinal detachment"
],
"correctIndex": 1,
"explanation": "Entropion (inward rolling of the eyelid; Shar-Pei, Chow Chow, lambs) causes trichiasis, irritation, epiphora and corneal ulceration/keratitis. Ectropion (outward rolling) exposes the conjunctiva, causing conjunctivitis.",
"topic": "Entropion",
"courseReferenceImage": "pathology-course-photos/exam7/L79/entropion.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-79-14",
"difficulty": "photo ID",
"source": "Pathology L79 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-79-05",
"lecture": "79",
"prompt": "A dog's lower lids droop outward, exposing red conjunctiva. Which problem is most likely?",
"options": [
"Corneal ulcer from lashes rubbing",
"Glaucoma",
"Chronic exposure conjunctivitis",
"Uveitis from immune disease"
],
"correctIndex": 2,
"explanation": "Ectropion (eversion of the lid margin; Bloodhounds, St Bernards) exposes the conjunctiva, leading to chronic conjunctivitis and discharge. Entropion turns lashes onto the cornea, causing ulcers.",
"topic": "Ectropion",
"courseReferenceImage": "pathology-course-photos/exam7/L79/ectropion.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-79-15",
"difficulty": "photo ID",
"source": "Pathology L79 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-79-06",
"lecture": "79",
"prompt": "A cat has a raised white-pink plaque on the lateral cornea. Cytology shows eosinophils and mast cells. What is the diagnosis?",
"options": [
"Corneal sequestrum (black)",
"Fungal keratitis (hyphae)",
"Squamous cell carcinoma",
"Eosinophilic keratitis"
],
"correctIndex": 3,
"explanation": "Feline eosinophilic keratitis forms proliferative white-pink plaques, often lateral, with eosinophils and mast cells on cytology; FeHV-1 is linked. A corneal sequestrum is a dark brown-black plaque of necrotic stroma.",
"topic": "Eosinophilic keratitis",
"courseReferenceImage": "pathology-course-photos/exam7/L79/eos-keratitis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-79-24",
"difficulty": "photo ID",
"source": "Pathology L79 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-79-07",
"lecture": "79",
"prompt": "A horse's deep corneal ulcer has fungal hyphae in the stroma on histology. Why are horses predisposed?",
"options": [
"Fungi enter after injury, helped by drugs",
"Horses produce no tear film",
"Horses have no corneal epithelium",
"Fungi spread to the cornea from blood"
],
"correctIndex": 0,
"explanation": "Equine keratomycosis (Aspergillus, Fusarium) follows corneal trauma with environmental fungi; topical antibiotics or corticosteroids favor it. Hyphae often grow deep near Descemet's membrane, causing melting ulcers and stromal abscesses.",
"topic": "Keratomycosis",
"courseReferenceImage": "pathology-course-photos/exam7/L79/keratomycosis-hyphae.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-79-25",
"difficulty": "photo ID",
"source": "Pathology L79 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-79-08",
"lecture": "79",
"prompt": "A dog's cornea has a deep ulcer with surrounding edema and vascularization. Which layer, if exposed, signals imminent rupture?",
"options": [
"The corneal epithelium",
"Descemet's membrane",
"The anterior stroma",
"The bulbar conjunctiva"
],
"correctIndex": 1,
"explanation": "Corneal ulcers may be superficial (epithelium), stromal, or reach Descemet's membrane (descemetocele) — which does not stain with fluorescein and can rupture, causing iris prolapse. Melting ulcers involve proteases from bacteria (Pseudomonas) and neutrophils.",
"topic": "Corneal ulcer",
"courseReferenceImage": "pathology-course-photos/exam7/L79/ulcer-dog-2.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-79-26",
"difficulty": "photo ID",
"source": "Pathology L79 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-79-09",
"lecture": "79",
"prompt": "An Akita has bilateral uveitis and depigmentation of the nose, lips and eyelids. What is the mechanism?",
"options": [
"Bacterial infection of the uvea",
"Lens protein leakage",
"Immune attack on melanocytes (VKH-like)",
"Hypertension"
],
"correctIndex": 2,
"explanation": "Uveodermatologic (Vogt-Koyanagi-Harada-like) syndrome — Akitas, Samoyeds, Huskies — is a T-cell–mediated attack on melanocytes: granulomatous panuveitis with pigment-laden macrophages, plus depigmentation of skin and hair. It can cause blindness from glaucoma and retinal detachment.",
"topic": "Uveodermatologic syndrome",
"courseReferenceImage": "pathology-course-photos/exam7/L79/vkh-dog.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-79-31",
"difficulty": "photo ID",
"source": "Pathology L79 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-79-10",
"lecture": "79",
"prompt": "A Cairn Terrier has dark pigment spreading over the sclera and in the iris. Which complication is the main risk?",
"options": [
"Highly malignant with early lung spread",
"Always secondary to oral melanoma",
"Caused by FeLV infection in dogs",
"Mostly benign; metastasis is uncommon"
],
"correctIndex": 3,
"explanation": "Ocular melanosis (pigmentary glaucoma) of Cairn Terriers: melanin-laden cells infiltrate the uvea, sclera and drainage angle, causing secondary glaucoma; it is inherited and not a malignant tumor.",
"topic": "Ocular melanosis",
"courseReferenceImage": "pathology-course-photos/exam7/L79/melanosis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-79-34",
"difficulty": "photo ID",
"source": "Pathology L79 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-79-11",
"lecture": "79",
"prompt": "A dog's globe has a pigmented mass in the iris/ciliary body. What is the usual behavior of canine anterior uveal melanocytic tumors?",
"options": [
"Mostly benign melanocytomas; rarely metastasize",
"Highly malignant with early lung spread",
"Always secondary to oral melanoma",
"Usually caused by FeLV"
],
"correctIndex": 0,
"explanation": "In dogs, anterior uveal melanocytic tumors are mostly benign melanocytomas that cause problems locally (glaucoma, hyphema); metastasis is uncommon. In cats, diffuse iris melanoma is malignant and can metastasize.",
"topic": "Uveal melanoma",
"courseReferenceImage": "pathology-course-photos/exam7/L79/uveal-melanoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-79-36",
"difficulty": "photo ID",
"source": "Pathology L79 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-79-12",
"lecture": "79",
"prompt": "A terrier's lens has moved out of its normal position. Why is anterior luxation an emergency?",
"options": [
"It always causes immediate retinal detachment",
"It blocks aqueous outflow, causing acute glaucoma",
"It causes uveitis only",
"It is painless and harmless"
],
"correctIndex": 1,
"explanation": "Primary lens luxation (terriers; ADAMTS17 mutation) results from weak zonules; an anteriorly luxated lens blocks the pupil and drainage angle, causing acute painful glaucoma and corneal edema. Secondary luxation follows glaucoma, uveitis or trauma.",
"topic": "Lens luxation",
"courseReferenceImage": "pathology-course-photos/exam7/L79/lens-luxation.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-79-39",
"difficulty": "photo ID",
"source": "Pathology L79 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-79-13",
"lecture": "79",
"prompt": "A diabetic dog developed bilateral white cataracts within weeks. What is the mechanism?",
"options": [
"Lens protein leaks out of the capsule",
"UV damage to the lens epithelium",
"Sorbitol accumulation draws water into the lens",
"Autoimmune attack on the lens"
],
"correctIndex": 2,
"explanation": "In diabetes, high glucose in the lens is converted by aldose reductase to sorbitol, which cannot diffuse out; it draws water in, swelling and disrupting lens fibers (rapid, bilateral cataracts). Lens-induced uveitis can follow.",
"topic": "Diabetic cataract",
"courseReferenceImage": "pathology-course-photos/exam7/L79/diabetic-cataract.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "exam7-40",
"difficulty": "photo ID",
"source": "Pathology L79 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e7-79-14",
"lecture": "79",
"prompt": "An old cat with chronic kidney disease went suddenly blind; the retinal arterioles show fibrinoid necrosis, with hemorrhage and edema. What is the cause?",
"options": [
"Taurine deficiency",
"Enrofloxacin toxicity",
"Progressive retinal atrophy",
"Systemic hypertension"
],
"correctIndex": 3,
"explanation": "Systemic hypertension (cats with CKD or hyperthyroidism; dogs with kidney or adrenal disease) damages retinal arterioles (fibrinoid necrosis, hyalinization), causing hemorrhage, edema and retinal detachment — a common cause of sudden blindness in old cats.",
"topic": "Hypertensive retinopathy",
"courseReferenceImage": "pathology-course-photos/exam7/L79/hypertensive-retina.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "pathx-79-42",
"difficulty": "photo ID",
"source": "Pathology L79 lecture photo · original Claude question (2026-12-17)"
}
]
};
function apply(){
 const L=window.VPQ_PATH_LECTURE_LEARN||{};let n=0;
 for(const [lec,list] of Object.entries(QS)){
  const lesson=L[lec]||L[+lec];
  // Exam 1–2 lectures have no lecture-learn page, so these go in the MCQ center's extra registry.
  const X=window.VPQ_PATH_EXTRA_MCQ=window.VPQ_PATH_EXTRA_MCQ||{};
  const holder=(lesson&&Array.isArray(lesson.sections))?lesson.sections:(X[lec]=X[lec]||[]);
  let sec=holder.find(s=>s.id==='lecture-photo-id');
  if(!sec){sec={id:'lecture-photo-id',title:'Photo ID (lecture photos)',sourceDetail:'Lecture photos; original practice questions',practiceQuestions:[]};holder.push(sec)}
  const have=new Set(sec.practiceQuestions.map(q=>q.id));
  for(const q of list)if(!have.has(q.id)){sec.practiceQuestions.push(Object.assign({},q));n++}
 }
 return n;
}
window.VPQ_PATH_EXAM7_PHOTO_QUESTIONS={questions:QS,apply,count:Object.values(QS).reduce((a,l)=>a+l.length,0)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else setTimeout(apply,0);
window.addEventListener('load',apply);
})();
