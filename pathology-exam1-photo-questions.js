/* Exam 1 photo questions for atlas topics that had no photo question yet (Phase 3 of the pathology coverage plan).
   L2–15 (cell injury, necrosis, adaptation, pigments, circulation). Adds to the "Photo ID (lecture photos)" section of each lecture in the MCQ center (VPQ_PATH_LECTURE_LEARN). */
(function(){'use strict';
const QS={
"2": [
{
"id": "photo-e1-2-01",
"lecture": "2",
"prompt": "These cells have deeply basophilic cytoplasm and an eccentric nucleus. Which organelle fills their cytoplasm and causes the blue color?",
"options": [
"Smooth endoplasmic reticulum",
"Lysosomes",
"Rough endoplasmic reticulum",
"Mitochondria"
],
"correctIndex": 2,
"explanation": "Plasma cells are antibody factories: abundant rough ER (ribosome-studded, RNA-rich) makes the cytoplasm basophilic, with a perinuclear clear Golgi zone. Smooth ER handles lipid/steroid synthesis and drug detoxification (it proliferates in hepatocytes after phenobarbital).",
"topic": "Cell organelles",
"courseReferenceImage": "pathology-course-photos/exam1/L2/plasma-cells-rer.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-core-2-rer-vs-ser-vs-golgi-vs-lysosome",
"difficulty": "photo ID",
"source": "Pathology L2 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-2-02",
"lecture": "2",
"prompt": "The epidermis shows swollen, pale keratinocytes with arrows marking inclusions. What type of change is this, and what usually causes it?",
"options": [
"Hydropic change from hypoxia only",
"Fatty change from a high-fat diet",
"Apoptosis from radiation injury",
"Ballooning degeneration (viral)"
],
"correctIndex": 3,
"explanation": "Ballooning degeneration is severe intracellular edema of keratinocytes, classically caused by viruses (poxviruses, herpesviruses, vesicular disease viruses); the cells can rupture to form vesicles. Look for viral inclusion bodies, as here.",
"topic": "Ballooning degeneration",
"courseReferenceImage": "pathology-course-photos/exam1/L2/ballooning-keratinocytes.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-core-2-ballooning-degeneration-vs-cytotoxic-edema",
"difficulty": "photo ID",
"source": "Pathology L2 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-2-03",
"lecture": "2",
"prompt": "In the brain, astrocytes (arrows) are swollen with clear cytoplasm while the vessels are intact. What type of edema is this?",
"options": [
"Cytotoxic edema (cell swelling, Na/K pump failure)",
"Vasogenic edema (leaky blood–brain barrier)",
"Interstitial edema (hydrocephalus)",
"Lymphedema (blocked lymphatics)"
],
"correctIndex": 0,
"explanation": "Cytotoxic edema = fluid inside cells: hypoxia or toxins deplete ATP, the Na+/K+-ATPase fails, sodium and water enter, and astrocytes and neurons swell. Vasogenic edema is fluid outside cells from a damaged blood–brain barrier.",
"topic": "Cytotoxic edema",
"courseReferenceImage": "pathology-course-photos/exam1/L2/cytotoxic-edema-brain.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-core-2-ballooning-degeneration-vs-cytotoxic-edema",
"difficulty": "photo ID",
"source": "Pathology L2 lecture photo · original Claude question (2026-12-17)"
}
],
"3": [
{
"id": "photo-e1-3-01",
"lecture": "3",
"prompt": "Compared with the normal liver, the left liver is swollen with rounded edges and is pale. What does this most likely represent?",
"options": [
"Fibrosis (irreversible scarring)",
"Acute cell swelling (reversible injury)",
"Atrophy from disuse",
"Postmortem autolysis"
],
"correctIndex": 1,
"explanation": "Acute cell swelling (hydropic degeneration) is the earliest, reversible sign of cell injury: ATP loss → Na/K pump failure → water enters cells. Grossly the organ is swollen, pale, heavy, with rounded edges and bulging cut surface.",
"topic": "Reversible cell injury",
"courseReferenceImage": "pathology-course-photos/exam1/L3/swollen-liver.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-core-3-cellular-adaptation-vs-reversible-vs-irreversible-injury",
"difficulty": "photo ID",
"source": "Pathology L3 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-3-02",
"lecture": "3",
"prompt": "Hepatocytes around the central vein (C) are swollen with pale, clear, finely vacuolated cytoplasm. Which change is this?",
"options": [
"Lipidosis (fatty change)",
"Glycogen accumulation in diabetes",
"Hydropic degeneration (cell swelling)",
"Coagulation necrosis"
],
"correctIndex": 2,
"explanation": "Hydropic degeneration shows enlarged cells with pale, wispy cytoplasm; nuclei remain central. Lipidosis gives distinct round, clear vacuoles that push the nucleus aside. Glycogen (steroid hepatopathy) gives feathery clearing too, so history matters.",
"topic": "Hydropic degeneration",
"courseReferenceImage": "pathology-course-photos/exam1/L3/hydropic-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-core-3-cellular-adaptation-vs-reversible-vs-irreversible-injury",
"difficulty": "photo ID",
"source": "Pathology L3 lecture photo · original Claude question (2026-12-17)"
}
],
"4": [
{
"id": "photo-e1-4-01",
"lecture": "4",
"prompt": "A carcass found several days after death has soft, discolored, gas-filled tissues. Why does this limit the necropsy?",
"options": [
"It always proves the animal was poisoned",
"It shows that the animal had sepsis",
"Autolysis only affects the skin",
"Autolysis can mask or mimic antemortem lesions"
],
"correctIndex": 3,
"explanation": "Autolysis (self-digestion by the cell's own enzymes after death) and putrefaction (bacteria) progress quickly in warm conditions, in large or fat animals, and in the GI tract, making antemortem lesions hard to see. Postmortem changes have no inflammatory reaction.",
"topic": "Autolysis",
"courseReferenceImage": "pathology-course-photos/exam1/L4/advanced-autolysis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-core-4-autolysis",
"difficulty": "photo ID",
"source": "Pathology L4 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-4-02",
"lecture": "4",
"prompt": "In the intestine, villus tips slough off and nuclei fade, but there is no inflammation. What is this?",
"options": [
"Postmortem autolysis",
"Acute necrotizing enteritis",
"Parvoviral crypt necrosis",
"Coagulation necrosis from ischemia"
],
"correctIndex": 0,
"explanation": "Intestinal epithelium autolyzes first (villus tips slough within minutes to hours after death). The key feature separating autolysis from necrosis is the absence of a host inflammatory response or hemorrhage.",
"topic": "Autolysis histology",
"courseReferenceImage": "pathology-course-photos/exam1/L4/autolysis-histo-gi.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-core-4-autolysis",
"difficulty": "photo ID",
"source": "Pathology L4 lecture photo · original Claude question (2026-12-17)"
}
],
"5": [
{
"id": "photo-e1-5-01",
"lecture": "5",
"prompt": "A cavity in an organ is filled with thick, creamy white-yellow pus. What type of necrosis produced it?",
"options": [
"Coagulation necrosis (infarct)",
"Liquefactive necrosis (bacterial abscess)",
"Caseous necrosis (tuberculosis)",
"Fat necrosis (pancreatitis)"
],
"correctIndex": 1,
"explanation": "Liquefactive necrosis occurs when neutrophil enzymes digest tissue (bacterial abscess) or in the CNS (low connective tissue, high lipid). Caseous necrosis is dry, crumbly and cheesy, typical of mycobacteria and Corynebacterium pseudotuberculosis.",
"topic": "Liquefactive necrosis",
"courseReferenceImage": "pathology-course-photos/exam1/L5/liquefactive-abscess.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found5-03",
"difficulty": "photo ID",
"source": "Pathology L5 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-5-02",
"lecture": "5",
"prompt": "This section of brain shows a pale area of tissue loss with empty spaces. Why does dead CNS tissue liquefy?",
"options": [
"Bacteria are always present in the brain",
"The brain has no blood supply",
"Lots of lipid and enzymes, little connective tissue",
"It is fixed differently from other tissues"
],
"correctIndex": 2,
"explanation": "In the CNS, necrosis is liquefactive (malacia): high lipid content and lytic enzymes, with little collagen framework, cause softening; macrophages (gitter cells) clear debris and a cavity forms. Polioencephalomalacia affects grey matter; leukoencephalomalacia white matter.",
"topic": "Malacia",
"courseReferenceImage": "pathology-course-photos/exam1/L5/malacia-brain-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found5-03",
"difficulty": "photo ID",
"source": "Pathology L5 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-5-03",
"lecture": "5",
"prompt": "The wall of a small artery is replaced by bright pink, smudgy material. What is this change and what does it signal?",
"options": [
"Coagulation necrosis (infarct)",
"Caseous necrosis (tuberculosis)",
"Fat necrosis (pancreatitis)",
"Liquefactive necrosis (abscess)"
],
"correctIndex": 3,
"explanation": "Fibrinoid necrosis: plasma proteins including fibrin leak into a damaged vessel wall, making it bright eosinophilic and smudgy. It indicates immune-mediated or infectious vasculitis (e.g. edema disease, MCF, erysipelas) or severe hypertension.",
"topic": "Fibrinoid necrosis",
"courseReferenceImage": "pathology-course-photos/exam1/L5/fibrinoid-vessel.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found5-04",
"difficulty": "photo ID",
"source": "Pathology L5 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-5-04",
"lecture": "5",
"prompt": "A ewe's udder half is dark, moist, foul-smelling and necrotic. What is this change?",
"options": [
"Wet gangrene (necrosis + putrefactive bacteria)",
"Dry gangrene (mummified, no bacteria)",
"Gas gangrene (clostridial myositis)",
"Caseous necrosis"
],
"correctIndex": 0,
"explanation": "Wet gangrene = coagulation necrosis secondary invaded by putrefactive bacteria (moist, dark, foul) — e.g. gangrenous mastitis (Staph aureus, Mannheimia), aspiration pneumonia. Dry gangrene is ischemic necrosis that dries out (ergot, frostbite, fescue).",
"topic": "Gangrene",
"courseReferenceImage": "pathology-course-photos/exam1/L5/wet-gangrene-udder.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found5-06",
"difficulty": "photo ID",
"source": "Pathology L5 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-5-05",
"lecture": "5",
"prompt": "A cow's thigh muscle is dark red-black, dry and crepitant with bubbles. Which organism type is responsible?",
"options": [
"Dry gangrene (mummified tissue)",
"Wet gangrene (necrosis + putrefaction)",
"Gas gangrene (clostridial myositis)",
"Caseous necrosis (mycobacteria)"
],
"correctIndex": 1,
"explanation": "Gas gangrene is necrosis with gas from anaerobic Clostridium spp.: blackleg (C. chauvoei, endogenous spores in muscle) and malignant edema (C. septicum, wounds). The muscle is dark, dry, crepitant, smelling like rancid butter.",
"topic": "Gas gangrene",
"courseReferenceImage": "pathology-course-photos/exam1/L5/practice-black-muscle.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found5-07",
"difficulty": "photo ID",
"source": "Pathology L5 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-5-06",
"lecture": "5",
"prompt": "A single keratinocyte (center) is shrunken, intensely pink and has a condensed nucleus, with no surrounding inflammation. What is this?",
"options": [
"Necrosis of a single cell with pus",
"A viral inclusion body",
"An apoptotic cell (programmed cell death)",
"A mitotic figure"
],
"correctIndex": 2,
"explanation": "Apoptosis: single cells shrink, cytoplasm becomes hypereosinophilic, chromatin condenses and fragments into apoptotic bodies that are phagocytosed with no inflammation. Necrosis affects groups of cells, causes swelling and triggers inflammation.",
"topic": "Apoptosis",
"courseReferenceImage": "pathology-course-photos/exam1/L5/apoptotic-body.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found5-12",
"difficulty": "photo ID",
"source": "Pathology L5 lecture photo · original Claude question (2026-12-17)"
}
],
"6": [
{
"id": "photo-e1-6-01",
"lecture": "6",
"prompt": "Some muscle fibers are small and angular next to normal-sized fibers. What is the change?",
"options": [
"Hypertrophy of the myofibers",
"Hyperplasia of the myofibers",
"Postmortem contraction bands",
"Myofiber atrophy (e.g. denervation)"
],
"correctIndex": 3,
"explanation": "Atrophy is shrinkage of a cell or organ that had reached normal size. Small angular fibers in groups suggest denervation atrophy; disuse, malnutrition, decreased blood supply, loss of hormones and pressure are other causes. Autophagy and lipofuscin accompany it.",
"topic": "Muscle atrophy",
"courseReferenceImage": "pathology-course-photos/exam1/L6/muscle-atrophy-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-6-007",
"difficulty": "photo ID",
"source": "Pathology L6 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-6-02",
"lecture": "6",
"prompt": "A muscle from a limb that has not been used is thin and pale. What is the term for this decrease in size of a tissue that was once normal?",
"options": [
"Atrophy",
"Hypoplasia",
"Aplasia",
"Agenesis"
],
"correctIndex": 0,
"explanation": "Atrophy = reduced size after normal growth (disuse, denervation, ischemia, malnutrition, pressure, endocrine loss). Hypoplasia = organ never reached normal size; aplasia/agenesis = organ failed to develop.",
"topic": "Atrophy (gross)",
"courseReferenceImage": "pathology-course-photos/exam1/L6/muscle-atrophy.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-6-008",
"difficulty": "photo ID",
"source": "Pathology L6 lecture photo · original Claude question (2026-12-17)"
}
],
"7": [
{
"id": "photo-e1-7-01",
"lecture": "7",
"prompt": "In a horse with chronic cough, Alcian blue stains abundant mucus-producing goblet cells in the small airways. What adaptation is this?",
"options": [
"Squamous metaplasia from vitamin A loss",
"Goblet cell (mucous) metaplasia and hyperplasia",
"Dysplasia of the respiratory epithelium",
"Bronchiolar atrophy"
],
"correctIndex": 1,
"explanation": "In equine asthma (heaves) chronic irritation causes goblet cell hyperplasia and metaplasia in bronchioles (where goblet cells are normally sparse), producing mucus plugs. Metaplasia is reversible replacement of one adult cell type by another.",
"topic": "Mucous metaplasia",
"courseReferenceImage": "pathology-course-photos/exam1/L7/equine-airway-metaplasia.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-7-013",
"difficulty": "photo ID",
"source": "Pathology L7 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-7-02",
"lecture": "7",
"prompt": "In a Dachshund with sudden paralysis, mineralized disc material protrudes into the spinal canal. Which degenerative change in the disc predisposes to this?",
"options": [
"Fibrous atrophy of the annulus only",
"Neoplasia of the disc",
"Chondroid metaplasia of the nucleus pulposus",
"Fat infiltration of the disc"
],
"correctIndex": 2,
"explanation": "In chondrodystrophic breeds the gelatinous nucleus pulposus undergoes early chondroid metaplasia and mineralization, then extrudes through the annulus (Hansen type I) and compresses the cord. Non-chondrodystrophic dogs get fibroid metaplasia with protrusion (type II).",
"topic": "Chondroid metaplasia (IVDD)",
"courseReferenceImage": "pathology-course-photos/exam1/L7/herniated-disc.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-7-014",
"difficulty": "photo ID",
"source": "Pathology L7 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-7-03",
"lecture": "7",
"prompt": "An organ is replaced by a multinodular, variably colored mass. What separates neoplasia from hyperplasia?",
"options": [
"Growth stops once the stimulus is removed",
"Growth only ever affects one cell type",
"Growth never forms a visible mass",
"Growth continues after the stimulus is gone"
],
"correctIndex": 3,
"explanation": "Neoplasia is autonomous, uncoordinated, excessive growth that persists after the stimulus stops. Hyperplasia is a controlled increase in cell numbers in response to a stimulus and regresses when it is removed.",
"topic": "Neoplasia",
"courseReferenceImage": "pathology-course-photos/exam1/L7/neoplasm-gross.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-7-016",
"difficulty": "photo ID",
"source": "Pathology L7 lecture photo · original Claude question (2026-12-17)"
}
],
"8": [
{
"id": "photo-e1-8-01",
"lecture": "8",
"prompt": "Lungs from a slaughtered calf have irregular black patches with no swelling or inflammation. What is this most likely?",
"options": [
"Congenital melanosis (incidental)",
"Melanoma metastases",
"Anthracosis from smoke",
"Hemorrhage with hemosiderin"
],
"correctIndex": 0,
"explanation": "Congenital melanosis = melanin deposits in organs (lungs, meninges, aorta) of animals with pigmented skin, especially calves and pigs; it has no clinical significance. Melanomas form masses; anthracosis appears in lymph nodes and lungs of city animals as fine black dots.",
"topic": "Melanosis",
"courseReferenceImage": "pathology-course-photos/exam1/L8/melanosis-organ.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-8-022",
"difficulty": "photo ID",
"source": "Pathology L8 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-8-02",
"lecture": "8",
"prompt": "The meninges on the ventral brain of a black-faced sheep are speckled black. What is the significance?",
"options": [
"Melanoma requiring euthanasia",
"Incidental melanosis, no significance",
"Old hemorrhage from head trauma",
"Fungal meningitis with hyphae"
],
"correctIndex": 1,
"explanation": "Melanosis of the leptomeninges is common in black-faced sheep and dark-skinned cattle and is incidental. Distinguish it from old hemorrhage (brown, hemosiderin) and fungal infection (dark hyphae with inflammation).",
"topic": "Meningeal melanosis",
"courseReferenceImage": "pathology-course-photos/exam1/L8/melanosis-meninges.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-8-022",
"difficulty": "photo ID",
"source": "Pathology L8 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-8-03",
"lecture": "8",
"prompt": "This alligator is completely white with pink/light eyes. What is the defect?",
"options": [
"Leucism: reduced pigment in all cell types",
"Vitiligo: immune loss of melanocytes",
"Albinism: absent melanin from a tyrosinase defect",
"Congenital melanosis"
],
"correctIndex": 2,
"explanation": "Albinism is an inherited lack of melanin production (tyrosinase deficiency), so skin and eyes are unpigmented (pink/red eyes). Leucism is reduced pigment with normal (dark) eyes. Vitiligo is acquired immune-mediated destruction of melanocytes.",
"topic": "Albinism",
"courseReferenceImage": "pathology-course-photos/exam1/L8/albino-alligator.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-8-023",
"difficulty": "photo ID",
"source": "Pathology L8 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-8-04",
"lecture": "8",
"prompt": "A dog with chronic malabsorption has diffusely brown intestinal smooth muscle. Which pigment and deficiency explain this?",
"options": [
"Hemosiderin from old hemorrhage",
"Melanin from congenital melanosis",
"Bilirubin from hemolytic anemia",
"Ceroid lipofuscin (vitamin E deficiency)"
],
"correctIndex": 3,
"explanation": "\"Brown dog gut\": lipofuscin/ceroid accumulates in intestinal smooth muscle when vitamin E is deficient (often from fat malabsorption), from lipid peroxidation of membranes. Lipofuscin is the \"wear and tear\" pigment of aging cells.",
"topic": "Ceroid (brown dog gut)",
"courseReferenceImage": "pathology-course-photos/exam1/L8/brown-gut-ceroid.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-8-025",
"difficulty": "photo ID",
"source": "Pathology L8 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-8-05",
"lecture": "8",
"prompt": "A cell in this section has a round, well-defined body in its nucleus with a clear halo. What do such bodies usually indicate?",
"options": [
"Viral infection (viral protein)",
"A postmortem change",
"Lead poisoning, always",
"Normal nuclear activity"
],
"correctIndex": 0,
"explanation": "Viral inclusion bodies are aggregates of viral proteins/particles: intranuclear for most DNA viruses (herpes, adeno, parvo) and cytoplasmic for most RNA viruses (rabies, distemper — which also has intranuclear ones) and poxviruses. Lead causes acid-fast intranuclear inclusions in renal tubules.",
"topic": "Inclusion bodies",
"courseReferenceImage": "pathology-course-photos/exam1/L8/viral-inclusions.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-8-026",
"difficulty": "photo ID",
"source": "Pathology L8 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-8-06",
"lecture": "8",
"prompt": "Renal tubular cells have many pink cytoplasmic globules (arrows). What do they show?",
"options": [
"Fat droplets from lipidosis",
"Reabsorbed protein (proteinuria)",
"Glycogen from diabetes mellitus",
"Viral inclusion bodies"
],
"correctIndex": 1,
"explanation": "Hyaline (protein resorption) droplets form when tubular cells reabsorb excess protein that has leaked across damaged glomeruli (proteinuria). They are eosinophilic, homogeneous, cytoplasmic droplets. Hyaline casts are protein inside tubule lumens.",
"topic": "Protein resorption droplets",
"courseReferenceImage": "pathology-course-photos/exam1/L8/protein-droplets.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-8-027",
"difficulty": "photo ID",
"source": "Pathology L8 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-8-07",
"lecture": "8",
"prompt": "A liver is enlarged, pale, firm, waxy and friable. Which extracellular protein deposit fits best?",
"options": [
"Glycogen (storage)",
"Fat (hepatic lipidosis)",
"Amyloid (beta-pleated sheets)",
"Collagen (fibrosis)"
],
"correctIndex": 2,
"explanation": "Amyloid is misfolded protein in beta-pleated sheets deposited extracellularly: AA amyloid with chronic inflammation (reactive), AL from plasma-cell tumors. Affected organs are enlarged, pale, waxy and firm. Congo red stain confirms it.",
"topic": "Amyloidosis",
"courseReferenceImage": "pathology-course-photos/exam1/L8/amyloid-liver.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-8-028",
"difficulty": "photo ID",
"source": "Pathology L8 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-8-08",
"lecture": "8",
"prompt": "A Congo red-stained section viewed under polarized light shows apple-green birefringence. What deposit does this confirm?",
"options": [
"Collagen",
"Fibrin",
"Calcium",
"Amyloid"
],
"correctIndex": 3,
"explanation": "Congo red stains amyloid orange-red; under polarized light it shows apple-green birefringence because of its beta-pleated sheet structure. Permanganate pretreatment separates AA (sensitive) from AL amyloid.",
"topic": "Congo red birefringence",
"courseReferenceImage": "pathology-course-photos/exam1/L8/amyloid-polarized.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-8-028",
"difficulty": "photo ID",
"source": "Pathology L8 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-8-09",
"lecture": "8",
"prompt": "In a dog with kidney failure, the intercostal pleura and other normal tissues have gritty white streaks. What type of mineralization is this?",
"options": [
"Metastatic: high blood Ca × P in normal tissue",
"Dystrophic: in dead tissue with normal Ca",
"Calcinosis circumscripta",
"Gout from uric acid"
],
"correctIndex": 0,
"explanation": "Metastatic mineralization occurs in healthy tissue when the calcium × phosphate product is high: renal failure (classic: intercostal pleura, stomach, lung, kidney), vitamin D toxicity (cestrum, jasmine, rodenticides), hypercalcemia of malignancy. Dystrophic mineralization occurs in necrotic tissue with normal blood calcium.",
"topic": "Metastatic mineralization",
"courseReferenceImage": "pathology-course-photos/exam1/L8/metastatic-mineral-gross.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-8-030",
"difficulty": "photo ID",
"source": "Pathology L8 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-8-10",
"lecture": "8",
"prompt": "A dog with Cushing's disease has firm, white, gritty plaques in thin skin on its back. What type of mineralization is this?",
"options": [
"Metastatic mineralization from renal failure",
"Calcinosis cutis (dystrophic, glucocorticoid excess)",
"Gout tophi",
"Fungal infection with crusts"
],
"correctIndex": 1,
"explanation": "Calcinosis cutis is mineral deposition in the dermis (collagen and adnexa), most often with hyperadrenocorticism or glucocorticoid therapy; it is generally considered dystrophic in damaged collagen. Lesions may ulcerate and cause inflammation.",
"topic": "Calcinosis cutis",
"courseReferenceImage": "pathology-course-photos/exam1/L8/calcinosis-cutis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-8-031",
"difficulty": "photo ID",
"source": "Pathology L8 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-8-11",
"lecture": "8",
"prompt": "A section shows many empty, needle-shaped spaces among macrophages. Why are they empty?",
"options": [
"They were air bubbles in the tissue",
"They were blood vessels that collapsed",
"Cholesterol crystals dissolve during processing",
"They are a cutting artifact only"
],
"correctIndex": 2,
"explanation": "Cholesterol clefts are spaces left after alcohol and xylene dissolve cholesterol crystals during processing. They form in old hemorrhage and necrosis and in cholesterol granulomas (e.g. equine choroid plexus), surrounded by macrophages and giant cells.",
"topic": "Cholesterol clefts",
"courseReferenceImage": "pathology-course-photos/exam1/L8/cholesterol-clefts.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-8-034",
"difficulty": "photo ID",
"source": "Pathology L8 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-8-12",
"lecture": "8",
"prompt": "A horse fed on green pasture has bright yellow body fat but normal mucous membranes. What is the cause?",
"options": [
"Jaundice from liver failure",
"Steatitis from vitamin E deficiency",
"Hemolysis from red maple",
"Carotenoid pigment from the diet (normal)"
],
"correctIndex": 3,
"explanation": "Carotenoid pigments (from green plants) color fat yellow in horses, Jersey/Guernsey cattle and older animals; it is not a lesion. In jaundice, all tissues (intima of vessels, sclera, mucous membranes) are yellow, not just fat.",
"topic": "Carotenoid pigment",
"courseReferenceImage": "pathology-course-photos/exam1/L8/carotenoid-fat.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-8-035",
"difficulty": "photo ID",
"source": "Pathology L8 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-8-13",
"lecture": "8",
"prompt": "Renal tubules contain homogeneous, glassy pink material in their lumens. What does this show?",
"options": [
"Hyaline casts (protein leaked through glomeruli)",
"Amyloid deposited in the interstitium",
"Mineral deposits from nephrocalcinosis",
"Serum that entered tubules after death"
],
"correctIndex": 0,
"explanation": "Hyaline casts are protein precipitated in tubule lumens, indicating proteinuria (glomerular leak). \"Hyaline\" just describes homogeneous, glassy, eosinophilic material and can be intracellular (droplets) or extracellular (casts, vessel walls).",
"topic": "Hyaline casts",
"courseReferenceImage": "pathology-course-photos/exam1/L8/hyaline-casts.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-8-040",
"difficulty": "photo ID",
"source": "Pathology L8 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-8-14",
"lecture": "8",
"prompt": "Macrophages are filled with golden-brown granules that stain blue with Prussian blue. What is the pigment?",
"options": [
"Hematoidin (iron-free bilirubin crystals)",
"Hemosiderin (iron from broken-down hemoglobin)",
"Lipofuscin (wear-and-tear)",
"Melanin"
],
"correctIndex": 1,
"explanation": "Hemosiderin is iron-containing pigment that forms within macrophages a few days after hemorrhage (siderophages) and in hemolysis; it is Prussian blue positive. Hematoidin is iron-free, yellow-orange crystals that form in hypoxic areas of old hemorrhage.",
"topic": "Hemosiderin",
"courseReferenceImage": "pathology-course-photos/exam1/L8/hemosiderin-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-8-042",
"difficulty": "photo ID",
"source": "Pathology L8 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-8-15",
"lecture": "8",
"prompt": "Bright yellow-orange crystals lie in an old hemorrhage. They are negative with Prussian blue. What are they?",
"options": [
"Hemosiderin (iron-containing)",
"Melanin (from melanocytes)",
"Hematoidin (iron-free)",
"Formalin pigment (artifact)"
],
"correctIndex": 2,
"explanation": "Hematoidin is iron-free, chemically identical to bilirubin, and forms golden-yellow crystals in hypoxic centres of old hemorrhages. Hemosiderin contains iron (Prussian blue positive). Formalin (acid hematin) pigment is a brown-black artifact in bloody tissues fixed in acidic formalin.",
"topic": "Hematoidin",
"courseReferenceImage": "pathology-course-photos/exam1/L8/hematoidin-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-8-044",
"difficulty": "photo ID",
"source": "Pathology L8 lecture photo · original Claude question (2026-12-17)"
}
],
"9": [
{
"id": "photo-e1-9-01",
"lecture": "9",
"prompt": "Describe the distribution of these dark red-purple skin lesions in a pig.",
"options": [
"Focal (single lesion)",
"Diffuse (whole organ)",
"Segmental (one segment)",
"Multifocal to coalescing"
],
"correctIndex": 3,
"explanation": "Gross description: focal (one), multifocal (several, separate), multifocal to coalescing (separate lesions merging, as here), locally extensive (one large area), diffuse (whole organ), segmental (a portion of a tubular organ), miliary (many tiny foci). Red-purple skin lesions in pigs suggest vasculitis/septicemia (erysipelas, classical swine fever, Salmonella).",
"topic": "Lesion distribution",
"courseReferenceImage": "pathology-course-photos/exam1/L9/practice-pig-skin.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-9-049",
"difficulty": "photo ID",
"source": "Pathology L9 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-9-02",
"lecture": "9",
"prompt": "How should you describe this lesion in a gross description?",
"options": [
"Single large, round, bulging mass with hemorrhage",
"Diffuse enlargement with a uniform cut surface",
"Multiple pinpoint white foci (miliary)",
"Segmental dark red discoloration"
],
"correctIndex": 0,
"explanation": "A good gross description covers number, location, distribution, size, shape, color, consistency, contour and cut surface — objective words, no diagnosis. A large, cavitated hemorrhagic splenic mass in a dog has differentials of hemangiosarcoma and hematoma/nodular hyperplasia.",
"topic": "Gross description",
"courseReferenceImage": "pathology-course-photos/exam1/L9/practice-spleen.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-9-051",
"difficulty": "photo ID",
"source": "Pathology L9 lecture photo · original Claude question (2026-12-17)"
}
],
"10": [
{
"id": "photo-e1-10-01",
"lecture": "10",
"prompt": "A dog has sudden swelling of the face and eyelids after a bee sting. Which mechanism of edema is this?",
"options": [
"Increased hydrostatic pressure (heart failure)",
"Increased vascular permeability (type I hypersensitivity)",
"Decreased oncotic pressure (low albumin)",
"Lymphatic obstruction (tumor)"
],
"correctIndex": 1,
"explanation": "Angioedema results from histamine and other mediators released by mast cells (IgE-mediated type I hypersensitivity) increasing vascular permeability, so protein-rich fluid leaks into the face. The four mechanisms of edema: permeability, hydrostatic pressure, oncotic pressure, lymphatic drainage.",
"topic": "Angioedema",
"courseReferenceImage": "pathology-course-photos/exam1/L10/facial-edema-dachshund.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-10-002",
"difficulty": "photo ID",
"source": "Pathology L10 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-10-02",
"lecture": "10",
"prompt": "A dog's cornea is diffusely blue-white and cloudy. What causes this \"blue eye\"?",
"options": [
"Melanin deposits within the stroma",
"A cataract of the lens behind it",
"Endothelial damage lets water into the stroma",
"Lipid deposits in the corneal stroma"
],
"correctIndex": 2,
"explanation": "The corneal endothelium pumps water out of the stroma; when damaged (canine adenovirus-1 immune complex uveitis — \"blue eye\", glaucoma, endothelial dystrophy), the stroma swells and loses its regular collagen spacing, so it becomes opaque blue-white.",
"topic": "Corneal edema",
"courseReferenceImage": "pathology-course-photos/exam1/L10/corneal-edema.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-10-002",
"difficulty": "photo ID",
"source": "Pathology L10 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-10-03",
"lecture": "10",
"prompt": "The abdomen of this animal contains clear, watery fluid. Which mechanisms usually cause such a transudate?",
"options": [
"Bacterial (septic) peritonitis",
"A ruptured urinary bladder",
"Leakage of chyle from lymphatics",
"Low oncotic or high portal pressure"
],
"correctIndex": 3,
"explanation": "Ascites as a transudate (clear, low protein, low cells) arises from hypoalbuminemia (liver failure, protein-losing nephropathy/enteropathy) or increased hydrostatic pressure (portal hypertension, right heart failure). Exudates are cloudy and protein- and cell-rich from inflammation.",
"topic": "Ascites",
"courseReferenceImage": "pathology-course-photos/exam1/L10/ascites-abdomen.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-10-004",
"difficulty": "photo ID",
"source": "Pathology L10 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-10-04",
"lecture": "10",
"prompt": "A thin yellow, gel-like layer coats the heart within the pericardial sac. What kind of fluid is it?",
"options": [
"Exudate (protein-rich, fibrin)",
"Transudate (low protein)",
"Normal pericardial fluid",
"Chylous effusion (lymph)"
],
"correctIndex": 0,
"explanation": "Fibrin in a cavity indicates an exudate: inflammation increased vascular permeability so large proteins (fibrinogen) leaked and polymerized. Exudates are cloudy, high in protein and cells (often with fibrin); transudates are clear and low in protein and cells.",
"topic": "Fibrinous exudate",
"courseReferenceImage": "pathology-course-photos/exam1/L10/exudate-fibrin.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-10-006",
"difficulty": "photo ID",
"source": "Pathology L10 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-10-05",
"lecture": "10",
"prompt": "A segment of gut mucosa is bright red with many dilated vessels in a dog with acute enteritis. Which process is this?",
"options": [
"Passive congestion (impaired venous outflow)",
"Active hyperemia (increased arterial inflow)",
"Hemorrhage from a coagulopathy",
"Postmortem hypostasis"
],
"correctIndex": 1,
"explanation": "Hyperemia is an active process — arterioles dilate (inflammation, exercise) — so tissue is bright red and warm. Congestion is passive: reduced venous outflow (heart failure, torsion) makes tissue dark red-blue (cyanotic) and cool. Hypostasis is gravitational pooling after death.",
"topic": "Hyperemia vs congestion",
"courseReferenceImage": "pathology-course-photos/exam1/L10/hyperemia-mucosa.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-10-007",
"difficulty": "photo ID",
"source": "Pathology L10 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-10-06",
"lecture": "10",
"prompt": "Intestinal loops are dark red-purple and swollen after a twist of the mesentery. What is the main process?",
"options": [
"Active hyperemia from inflammation",
"A normal postmortem change",
"Passive congestion (blocked venous outflow)",
"Anemia with pale tissues"
],
"correctIndex": 2,
"explanation": "When veins are compressed (torsion, volvulus, incarceration) blood cannot leave but arterial blood keeps entering, so the tissue becomes dark red, edematous and eventually infarcted (venous infarction). This is passive congestion.",
"topic": "Passive congestion",
"courseReferenceImage": "pathology-course-photos/exam1/L10/congested-intestine.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-10-007",
"difficulty": "photo ID",
"source": "Pathology L10 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-10-07",
"lecture": "10",
"prompt": "Alveoli are filled with homogeneous pale pink fluid. What is this?",
"options": [
"Bronchopneumonia",
"Emphysema",
"Atelectasis",
"Pulmonary edema"
],
"correctIndex": 3,
"explanation": "Pulmonary edema = fluid in alveoli: protein-rich (pink) from permeability (toxins, ARDS, shock) or protein-poor from hydrostatic pressure (left heart failure). Grossly lungs are heavy, wet, and froth oozes from airways. Bronchopneumonia has neutrophils in airways.",
"topic": "Pulmonary edema",
"courseReferenceImage": "pathology-course-photos/exam1/L10/pulmonary-edema-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-10-008",
"difficulty": "photo ID",
"source": "Pathology L10 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-10-08",
"lecture": "10",
"prompt": "A cow has yellow, gelatinous, wet subcutaneous tissue. What does this pattern of edema suggest?",
"options": [
"High-protein fluid (often inflammation)",
"Normal fat with carotenoid pigment",
"A lipid storage disease",
"Postmortem bile imbibition"
],
"correctIndex": 0,
"explanation": "Gelatinous yellow edema has a high protein (fibrinogen) content; it occurs with inflammation (e.g. malignant edema, blackleg, anthrax, Clostridium sordellii) and in serous atrophy of fat (cachexia), where fat is replaced by gelatinous fluid.",
"topic": "Gelatinous edema",
"courseReferenceImage": "pathology-course-photos/exam1/L10/gelatinous-edema-practice.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-10-004",
"difficulty": "photo ID",
"source": "Pathology L10 lecture photo · original Claude question (2026-12-17)"
}
],
"11": [
{
"id": "photo-e1-11-01",
"lecture": "11",
"prompt": "A dog has pinpoint red spots on its gums but no swelling. What type of hemostatic defect causes this pattern?",
"options": [
"Secondary hemostasis (clotting factors)",
"Primary hemostasis (platelets or vessels)",
"Fibrinolysis",
"Lymphatic obstruction"
],
"correctIndex": 1,
"explanation": "Petechiae (1–2 mm) and small ecchymoses on mucosae and skin point to platelet problems (thrombocytopenia, thrombocytopathia, von Willebrand disease) or vascular damage. Coagulation factor deficiencies (rodenticides, hemophilia) cause large hematomas and cavity bleeding.",
"topic": "Petechiae",
"courseReferenceImage": "pathology-course-photos/exam1/L11/petechiae-gum.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-11-009",
"difficulty": "photo ID",
"source": "Pathology L11 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-11-02",
"lecture": "11",
"prompt": "Ventral skin has multiple red-purple blotches 1–2 cm across. What is the term?",
"options": [
"Petechiae",
"Hematoma",
"Ecchymoses",
"Suffusive hemorrhage"
],
"correctIndex": 2,
"explanation": "Hemorrhage by size: petechiae (pinpoint, 1–2 mm), ecchymoses (up to 2–3 cm blotches), suffusive (larger confluent areas), hematoma (localized pool of blood forming a mass). Petechiae and ecchymoses indicate primary hemostasis defects or vasculitis.",
"topic": "Ecchymoses",
"courseReferenceImage": "pathology-course-photos/exam1/L11/ecchymoses-skin.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-11-009",
"difficulty": "photo ID",
"source": "Pathology L11 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-11-03",
"lecture": "11",
"prompt": "A scanning electron micrograph shows a red cell trapped in a meshwork of fibers. Which step forms this meshwork?",
"options": [
"Platelets adhere to vWF",
"Plasmin breaks down the clot",
"Endothelium releases prostacyclin",
"Thrombin converts fibrinogen to fibrin"
],
"correctIndex": 3,
"explanation": "Secondary hemostasis: the coagulation cascade generates thrombin, which cleaves fibrinogen to fibrin monomers that polymerize (and are cross-linked by factor XIII) into a mesh that stabilizes the platelet plug. Plasmin does the opposite (fibrinolysis).",
"topic": "Fibrin",
"courseReferenceImage": "pathology-course-photos/exam1/L11/fibrin-mesh.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-11-010",
"difficulty": "photo ID",
"source": "Pathology L11 lecture photo · original Claude question (2026-12-17)"
}
],
"13": [
{
"id": "photo-e1-13-01",
"lecture": "13",
"prompt": "Streaky, brush-like hemorrhages are on a serosal surface at necropsy. How should you interpret them?",
"options": [
"Often agonal or terminal; interpret in context",
"Always a specific bacterial disease",
"Always caused by anticoagulant rodenticide",
"Proof that the animal suffered trauma"
],
"correctIndex": 0,
"explanation": "Paintbrush (agonal) hemorrhages on serosa and endocardium are common in animals that died with hypoxia, struggling or septicemia and are nonspecific. Interpret them with history and other lesions.",
"topic": "Paintbrush hemorrhage",
"courseReferenceImage": "pathology-course-photos/exam1/L13/paintbrush-hemorrhage.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-13-015",
"difficulty": "photo ID",
"source": "Pathology L13 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-13-02",
"lecture": "13",
"prompt": "Large, confluent dark red areas of hemorrhage cover this heart. What term fits?",
"options": [
"Petechiae (pinpoint)",
"Suffusive hemorrhage",
"Hematoma (mass)",
"Active hyperemia"
],
"correctIndex": 1,
"explanation": "Suffusive hemorrhages are larger and confluent than ecchymoses, typical of septicemia, toxemia or coagulopathy (e.g. epicardial suffusive hemorrhages in acute septicemia or after euthanasia/agonal events).",
"topic": "Suffusive hemorrhage",
"courseReferenceImage": "pathology-course-photos/exam1/L13/suffusive-hemorrhage.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-13-015",
"difficulty": "photo ID",
"source": "Pathology L13 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-13-03",
"lecture": "13",
"prompt": "The thoracic cavity of a dog contains clotted blood. Which cause should you consider first in a dog with no trauma?",
"options": [
"Thrombocytopenia alone",
"Hepatic lipidosis",
"Anticoagulant rodenticide",
"Pyothorax (septic)"
],
"correctIndex": 2,
"explanation": "Large cavity hemorrhages (hemothorax, hemoabdomen, hemarthrosis) indicate secondary hemostasis defects, classically anticoagulant rodenticide (inhibits vitamin K epoxide reductase → factors II, VII, IX, X fall). Other causes: ruptured tumor (hemangiosarcoma), trauma.",
"topic": "Hemothorax",
"courseReferenceImage": "pathology-course-photos/exam1/L13/hemothorax.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-13-015",
"difficulty": "photo ID",
"source": "Pathology L13 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-13-04",
"lecture": "13",
"prompt": "The pericardial sac is full of blood. What is the immediate cause of death?",
"options": [
"Pulmonary edema from left heart failure",
"Anemia from blood loss",
"Hypocalcemia",
"Cardiac tamponade (heart cannot fill)"
],
"correctIndex": 3,
"explanation": "Hemopericardium compresses the heart (tamponade), preventing diastolic filling; small volumes can be fatal if acute. Causes: right atrial hemangiosarcoma (dogs), atrial or aortic rupture (horses, pigs with copper deficiency), coagulopathy.",
"topic": "Hemopericardium",
"courseReferenceImage": "pathology-course-photos/exam1/L13/hemopericardium.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-13-016",
"difficulty": "photo ID",
"source": "Pathology L13 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-13-05",
"lecture": "13",
"prompt": "A vessel contains an old thrombus invaded by fibroblasts with new small vascular channels. What is this outcome?",
"options": [
"Organization and recanalization",
"Propagation",
"Embolization",
"Dissolution by fibrinolysis"
],
"correctIndex": 0,
"explanation": "Thrombus fates: dissolution (fibrinolysis), propagation (grows), embolization (breaks off), and organization — ingrowth of granulation tissue, endothelium and smooth muscle, sometimes creating new channels that partially restore flow (recanalization).",
"topic": "Thrombus organization",
"courseReferenceImage": "pathology-course-photos/exam1/L13/recanalized-thrombus.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-13-018",
"difficulty": "photo ID",
"source": "Pathology L13 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-13-06",
"lecture": "13",
"prompt": "A pale, dry, friable mass (arrow) is firmly attached to the wall of a large artery. How do you tell it from a postmortem clot?",
"options": [
"Shiny, rubbery, unattached \"chicken fat\"",
"Attached, dull, dry, friable with lines of Zahn",
"Smooth and conforms to the vessel without attachment",
"Easily slides out with no wall damage"
],
"correctIndex": 1,
"explanation": "Antemortem thrombi are attached to the wall, dull, dry, granular, friable and often laminated (lines of Zahn). Postmortem clots are shiny, rubbery, unattached and layered as \"currant jelly\" (red) and \"chicken fat\" (yellow plasma).",
"topic": "Arterial thrombus",
"courseReferenceImage": "pathology-course-photos/exam1/L13/arterial-thrombus.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-deep-13-008",
"difficulty": "photo ID",
"source": "Pathology L13 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-13-07",
"lecture": "13",
"prompt": "A long, dark red cast lies within a vein. Why are venous thrombi red rather than pale?",
"options": [
"Arterial pressure removes the platelets",
"They always contain bacteria",
"Slow flow traps many red cells in the fibrin",
"They are made of fat"
],
"correctIndex": 2,
"explanation": "In slow-flowing veins, thrombi trap many red cells and form red (stasis) thrombi that are only loosely attached and easily embolize. Fast arterial flow forms pale thrombi rich in platelets and fibrin.",
"topic": "Venous thrombus",
"courseReferenceImage": "pathology-course-photos/exam1/L13/venous-thrombus.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-deep-13-009",
"difficulty": "photo ID",
"source": "Pathology L13 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-13-08",
"lecture": "13",
"prompt": "A pig heart has a large, friable, cauliflower-like mass on a valve. Which organisms are classic in pigs?",
"options": [
"Mycoplasma hyopneumoniae",
"Lawsonia intracellularis",
"Brachyspira hyodysenteriae",
"Erysipelothrix and Streptococcus suis"
],
"correctIndex": 3,
"explanation": "Vegetative valvular endocarditis forms septic thrombi (fibrin, platelets, bacteria) on valves; in pigs Erysipelothrix and Streptococcus suis, in cattle Trueperella pyogenes (right AV valve), in dogs Staph/Strep (mitral/aortic). Septic emboli cause infarcts in kidney, lungs, joints.",
"topic": "Valvular endocarditis",
"courseReferenceImage": "pathology-course-photos/exam1/L13/vegetative-endocarditis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-deep-13-010",
"difficulty": "photo ID",
"source": "Pathology L13 lecture photo · original Claude question (2026-12-17)"
}
],
"14": [
{
"id": "photo-e1-14-01",
"lecture": "14",
"prompt": "A thrombus fills a branch of the pulmonary artery with hemorrhage around it. Which condition in a dog commonly predisposes to this?",
"options": [
"Hyperadrenocorticism or protein-losing nephropathy",
"Hypothyroidism without any other disease",
"Central diabetes insipidus",
"Hypoadrenocorticism (Addison's)"
],
"correctIndex": 0,
"explanation": "Pulmonary thromboembolism in dogs is linked with hypercoagulable states: Cushing's disease, protein-losing nephropathy (loss of antithrombin), immune-mediated hemolytic anemia, sepsis, neoplasia, heartworm. Signs are sudden dyspnea.",
"topic": "Pulmonary thromboembolism",
"courseReferenceImage": "pathology-course-photos/exam1/L14/pulmonary-thromboembolism.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-14-019",
"difficulty": "photo ID",
"source": "Pathology L14 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-14-02",
"lecture": "14",
"prompt": "A cat's heart has a thrombus in an enlarged left atrium (arrow). Where does it most often embolize?",
"options": [
"Pulmonary arteries",
"Aortic trifurcation (saddle)",
"Coronary arteries only",
"Portal vein of the liver"
],
"correctIndex": 1,
"explanation": "In cats with cardiomyopathy (dilated left atrium, blood stasis), thrombi form in the left atrium/auricle and embolize to the aortic trifurcation, causing acute hind limb paralysis with cold, pulseless legs (feline aortic thromboembolism).",
"topic": "Cardiac thrombi",
"courseReferenceImage": "pathology-course-photos/exam1/L14/heart-thrombi.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-14-019",
"difficulty": "photo ID",
"source": "Pathology L14 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-14-03",
"lecture": "14",
"prompt": "Lung capillaries contain clear, round globules. In which situation is this most common?",
"options": [
"After an insect sting (anaphylaxis)",
"In vitamin E deficiency",
"After long-bone fractures or surgery",
"In heartworm disease"
],
"correctIndex": 2,
"explanation": "Fat emboli come from bone marrow after fractures or surgery, or from fatty liver; globules are dissolved during processing, leaving clear spaces (special fat stains need frozen sections). Fibrocartilaginous emboli from the disc cause spinal cord infarction.",
"topic": "Fat embolism",
"courseReferenceImage": "pathology-course-photos/exam1/L14/fat-embolism-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-deep-14-012",
"difficulty": "photo ID",
"source": "Pathology L14 lecture photo · original Claude question (2026-12-17)"
}
],
"15": [
{
"id": "photo-e1-15-01",
"lecture": "15",
"prompt": "A rabbit aorta has thickened, white, rough intima with mineralization. Which term describes this hardening?",
"options": [
"Atherosclerosis",
"Arteritis",
"Aneurysm",
"Arteriosclerosis"
],
"correctIndex": 3,
"explanation": "Arteriosclerosis = thickening and hardening of arteries with fibrosis and mineralization (age, vitamin D toxicosis, renal failure, Johne's in cattle). Atherosclerosis is a subtype with lipid plaques, uncommon in animals except hypothyroid dogs and pigs/birds.",
"topic": "Arteriosclerosis",
"courseReferenceImage": "pathology-course-photos/exam1/L15/arteriosclerosis-rabbit-aorta.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-15-026",
"difficulty": "photo ID",
"source": "Pathology L15 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-15-02",
"lecture": "15",
"prompt": "A dog has thickened, yellow-white coronary arteries (arrows) and very high cholesterol. Which endocrine disease is classic?",
"options": [
"Hypothyroidism",
"Hyperthyroidism",
"Hypoadrenocorticism",
"Hyperparathyroidism"
],
"correctIndex": 0,
"explanation": "Atherosclerosis is rare in domestic animals; it occurs in dogs with hypothyroidism (or diabetes) causing severe hypercholesterolemia. Lipid-laden foamy macrophages accumulate in the arterial intima and media, narrowing vessels (coronaries, brain, kidneys).",
"topic": "Atherosclerosis",
"courseReferenceImage": "pathology-course-photos/exam1/L15/atherosclerosis-heart.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-15-026",
"difficulty": "photo ID",
"source": "Pathology L15 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-15-03",
"lecture": "15",
"prompt": "A dark bulge (arrows) at the base of the aorta is blood tracking within the wall. What is it?",
"options": [
"True aneurysm with all layers intact",
"Dissecting aneurysm (blood within the media)",
"Arterial thrombus attached to the wall",
"Hemangiosarcoma of the heart base"
],
"correctIndex": 1,
"explanation": "A dissecting aneurysm forms when blood enters a tear in the intima and splits the media; it can rupture into the pericardium (tamponade). Associated with copper deficiency (pigs), aortic medial degeneration, lathyrism, hypertension. A true aneurysm involves all wall layers.",
"topic": "Dissecting aneurysm",
"courseReferenceImage": "pathology-course-photos/exam1/L15/dissecting-aneurysm.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-15-027",
"difficulty": "photo ID",
"source": "Pathology L15 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-15-04",
"lecture": "15",
"prompt": "A horse's cranial mesenteric artery is thickened with a thrombus containing small worms. Which parasite?",
"options": [
"Parascaris equorum",
"Anoplocephala perfoliata",
"Strongylus vulgaris larvae",
"Dirofilaria immitis"
],
"correctIndex": 2,
"explanation": "Strongylus vulgaris L4 larvae migrate in the cranial mesenteric artery, causing arteritis and thrombosis; emboli can cause intestinal infarction (thromboembolic colic). Modern deworming has made it uncommon.",
"topic": "Verminous arteritis",
"courseReferenceImage": "pathology-course-photos/exam1/L15/cranial-mesenteric-arteritis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-visual-15-030",
"difficulty": "photo ID",
"source": "Pathology L15 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-15-05",
"lecture": "15",
"prompt": "Mesenteric arteries are tortuous, thickened and red (arrows). What is the process?",
"options": [
"Angioedema from an allergy",
"Hypoproteinemic edema",
"Edema from heart failure",
"Lymphedema (abnormal lymphatics)"
],
"correctIndex": 3,
"explanation": "Polyarteritis = inflammation of many arteries (often immune-mediated, e.g. juvenile polyarteritis of Beagles \"Beagle pain syndrome\", or viral as in malignant catarrhal fever, equine viral arteritis). Vessel walls show fibrinoid necrosis with inflammatory cells.",
"topic": "Polyarteritis",
"courseReferenceImage": "pathology-course-photos/exam1/L15/polyarteritis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-deep-15-018",
"difficulty": "photo ID",
"source": "Pathology L15 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-15-06",
"lecture": "15",
"prompt": "A calf has swelling of the distal limbs from birth. What type of edema is this?",
"options": [
"Lymph rich in chylomicrons",
"Pus with bacteria (pyothorax)",
"Blood from a ruptured vessel",
"Transudate from heart failure"
],
"correctIndex": 0,
"explanation": "Congenital (hereditary) lymphedema results from hypoplastic or aplastic lymphatics/lymph nodes (Ayrshire cattle, some dog breeds), producing pitting edema of the limbs from birth. Acquired lymphedema: tumors, surgery, inflammation blocking lymphatics.",
"topic": "Lymphedema",
"courseReferenceImage": "pathology-course-photos/exam1/L15/lymphedema.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-deep-15-019",
"difficulty": "photo ID",
"source": "Pathology L15 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-15-07",
"lecture": "15",
"prompt": "Milky pink fluid was drained from a cat's chest. What does the fluid contain?",
"options": [
"Pus with bacteria",
"Lymph rich in chylomicrons (from the thoracic duct)",
"Blood from a ruptured vessel",
"A modified transudate from heart failure"
],
"correctIndex": 1,
"explanation": "Chylous effusion is lymph with chylomicrons (triglycerides higher in fluid than serum), from thoracic duct leakage or obstruction (trauma, cardiomyopathy, mediastinal tumor, idiopathic). It looks milky; treatment may include thoracic duct ligation.",
"topic": "Chylothorax",
"courseReferenceImage": "pathology-course-photos/exam1/L15/chyle.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-deep-15-020",
"difficulty": "photo ID",
"source": "Pathology L15 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e1-15-08",
"lecture": "15",
"prompt": "A horse's hind limb is swollen with corded lymphatic vessels (arrows) and draining nodules. What is the process?",
"options": [
"Lymphangiectasia (dilated lacteals)",
"Arteritis",
"Lymphangitis (inflammation of lymphatics)",
"Thrombophlebitis"
],
"correctIndex": 2,
"explanation": "Lymphangitis in horses causes limb swelling, corded lymphatics and ulcerated nodules; causes include Corynebacterium pseudotuberculosis (ulcerative lymphangitis), Sporothrix, and glanders (Burkholderia mallei — reportable \"farcy\").",
"topic": "Lymphangitis",
"courseReferenceImage": "pathology-course-photos/exam1/L15/lymphangitis-horse.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-deep-15-021",
"difficulty": "photo ID",
"source": "Pathology L15 lecture photo · original Claude question (2026-12-17)"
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
window.VPQ_PATH_EXAM1_PHOTO_QUESTIONS={questions:QS,apply,count:Object.values(QS).reduce((a,l)=>a+l.length,0)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else setTimeout(apply,0);
window.addEventListener('load',apply);
})();
