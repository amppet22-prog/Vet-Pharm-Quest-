/* Exam 2 photo questions for atlas topics that had no photo question yet (Phase 3 of the pathology coverage plan).
   L23–30 (inflammation patterns, neoplasia). Adds to the "Photo ID (lecture photos)" section of each lecture in the MCQ center (VPQ_PATH_LECTURE_LEARN). */
(function(){'use strict';
const QS={
"23": [
{
"id": "photo-e2-23-01",
"lecture": "23",
"prompt": "Lungs from a cow have firm, pale, gritty nodules with dry cheesy centers. Which agent and lesion?",
"options": [
"Mannheimia: fibrinous bronchopneumonia",
"Lungworm: interstitial pneumonia",
"Trueperella: abscesses with liquid pus",
"Mycobacterium bovis: caseating granulomas"
],
"correctIndex": 3,
"explanation": "Bovine tuberculosis (Mycobacterium bovis, reportable and zoonotic) forms granulomas with central caseous necrosis that often mineralizes (gritty), surrounded by epithelioid macrophages, Langhans giant cells and a fibrous capsule. Acid-fast stain shows the bacilli.",
"topic": "Tuberculosis",
"courseReferenceImage": "pathology-course-photos/exam2/L23/bovine-tb-lung.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-L23-02",
"difficulty": "photo ID",
"source": "Pathology L23 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-23-02",
"lecture": "23",
"prompt": "A goat liver has many pale, raised, round nodules scattered through it. What is the most fitting morphologic description?",
"options": [
"Multifocal granulomatous hepatitis",
"Diffuse hepatic lipidosis",
"Nodular regeneration (cirrhosis)",
"Single hepatic abscess"
],
"correctIndex": 0,
"explanation": "Multiple pale nodules throughout an organ suggest granulomas (or abscesses, or metastases); histology tells them apart. In goats, caseous granulomas with laminated mineralization suggest mycobacteria or Corynebacterium pseudotuberculosis; parasites (migrating larvae, cysticerci) are also on the list.",
"topic": "Granulomas (gross)",
"courseReferenceImage": "pathology-course-photos/exam2/L23/goat-liver-granulomas.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-L23-02",
"difficulty": "photo ID",
"source": "Pathology L23 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-23-03",
"lecture": "23",
"prompt": "A section of the goat liver nodule shows a central mineralized, necrotic core with concentric layers and a rim of macrophages and fibrous tissue. What is it?",
"options": [
"Abscess with a neutrophil core",
"Caseous granuloma (laminated, mineralized)",
"Infarct with coagulation necrosis",
"Hepatic neoplasm"
],
"correctIndex": 1,
"explanation": "Granulomas are organized aggregates of epithelioid macrophages (often with multinucleated giant cells), with lymphocytes and a fibrous capsule; caseous centres commonly mineralize. Laminated (\"onion-skin\") layers are typical of C. pseudotuberculosis in small ruminants.",
"topic": "Granuloma histology",
"courseReferenceImage": "pathology-course-photos/exam2/L23/goat-granuloma-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-L23-02",
"difficulty": "photo ID",
"source": "Pathology L23 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-23-04",
"lecture": "23",
"prompt": "A dog kidney has a focal aggregate of macrophages, lymphocytes and eosinophils around a parasite remnant. Which feature points to a parasitic cause?",
"options": [
"Neutrophils with bacterial colonies",
"Plasma cells with Russell bodies",
"Eosinophils around larvae or their remnants",
"Mineral with no inflammation"
],
"correctIndex": 2,
"explanation": "Granulomas with many eosinophils suggest parasites (e.g. migrating Toxocara larvae in dog kidney, liver and eye — visceral larva migrans). Fungal granulomas show organisms with GMS/PAS; bacterial ones often have neutrophils (pyogranulomas).",
"topic": "Parasitic granuloma",
"courseReferenceImage": "pathology-course-photos/exam2/L23/parasitic-granuloma-kidney.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-L23-02",
"difficulty": "photo ID",
"source": "Pathology L23 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-23-05",
"lecture": "23",
"prompt": "The lamina propria of a dog's small intestine is packed with lymphocytes and plasma cells; villi are blunted. What kind of inflammation is this?",
"options": [
"Acute suppurative enteritis",
"Granulomatous enteritis",
"Eosinophilic enteritis",
"Chronic lymphoplasmacytic enteritis"
],
"correctIndex": 3,
"explanation": "Inflammation is named by the dominant cell type: neutrophils (suppurative/acute), lymphocytes and plasma cells (lymphoplasmacytic/chronic, often immune-mediated like IBD), macrophages (granulomatous), eosinophils (parasites, allergy). Blunted villi reduce absorption.",
"topic": "Lymphoplasmacytic inflammation",
"courseReferenceImage": "pathology-course-photos/exam2/L23/lp-enteritis-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-L23-07",
"difficulty": "photo ID",
"source": "Pathology L23 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-23-06",
"lecture": "23",
"prompt": "A Gomori methenamine silver (GMS) stain shows many black structures in a granuloma. What are they?",
"options": [
"Fungal organisms",
"Mycobacteria",
"Collagen fibers",
"Calcium deposits"
],
"correctIndex": 0,
"explanation": "GMS (silver) stains fungal cell walls black (also Pneumocystis); PAS stains fungi magenta. Acid-fast stains (Ziehl-Neelsen) demonstrate mycobacteria; von Kossa shows calcium black; Masson trichrome shows collagen blue.",
"topic": "Special stains",
"courseReferenceImage": "pathology-course-photos/exam2/L23/gms-fungi.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-L23-02",
"difficulty": "photo ID",
"source": "Pathology L23 lecture photo · original Claude question (2026-12-17)"
}
],
"25": [
{
"id": "photo-e2-25-01",
"lecture": "25",
"prompt": "In this skin section, neoplastic epithelial cells have broken through the basement membrane (arrow). Which step of carcinogenesis does invasion mark?",
"options": [
"Initiation (DNA damage only)",
"Progression to malignancy (carcinoma)",
"Promotion (a benign papilloma)",
"Spontaneous regression"
],
"correctIndex": 1,
"explanation": "Multistep carcinogenesis: initiation (irreversible DNA mutation), promotion (proliferation of initiated cells, e.g. papilloma, reversible) and progression (more mutations, invasion and metastasis). Breaching the basement membrane defines invasive carcinoma.",
"topic": "Carcinogenesis",
"courseReferenceImage": "pathology-course-photos/exam2/L25/progression-scc.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-L25c1",
"difficulty": "photo ID",
"source": "Pathology L25 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-25-02",
"lecture": "25",
"prompt": "These neoplastic cells are bizarre, multinucleated and vary greatly in size and shape. What is the term, and what does it suggest?",
"options": [
"Hyperplasia: benign, more cells",
"Metaplasia: one adult cell type replaced",
"Anaplasia: lack of differentiation, malignancy",
"Dysplasia: always regresses"
],
"correctIndex": 2,
"explanation": "Anaplasia = loss of differentiation; features include pleomorphism, anisocytosis, anisokaryosis, large nucleoli, multinucleated tumor giant cells and abnormal mitoses. It is a hallmark of malignancy.",
"topic": "Anaplasia",
"courseReferenceImage": "pathology-course-photos/exam2/L25/anaplasia.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-L25c2",
"difficulty": "photo ID",
"source": "Pathology L25 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-25-03",
"lecture": "25",
"prompt": "Pleomorphic spindle cells surround pink, homogeneous matrix, with a large multinucleated cell. Which matrix defines this tumor?",
"options": [
"Cartilage matrix (chondrosarcoma)",
"Collagen only (fibrosarcoma)",
"Amyloid (plasma cell tumor)",
"Osteoid made by tumor cells (osteosarcoma)"
],
"correctIndex": 3,
"explanation": "Osteosarcoma is diagnosed when malignant mesenchymal cells produce osteoid (pink, homogeneous, lace-like). It is the most common primary bone tumor in large-breed dogs (metaphysis of long bones: \"away from the elbow, toward the knee\"), with early lung metastasis.",
"topic": "Osteosarcoma histology",
"courseReferenceImage": "pathology-course-photos/exam2/L25/osteosarcoma-giant-cell.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-L25c2",
"difficulty": "photo ID",
"source": "Pathology L25 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-25-04",
"lecture": "25",
"prompt": "Tumor cells are brown with Iba-1 immunohistochemistry. What does a positive IHC result tell you?",
"options": [
"Which protein the cells make, so their origin",
"Whether the tumor is benign or malignant",
"Whether the tumor has already metastasized",
"Whether bacteria are inside the cells"
],
"correctIndex": 0,
"explanation": "IHC uses antibodies to detect proteins and identify cell lineage: cytokeratin (epithelial), vimentin (mesenchymal), CD3 (T cells), CD20/PAX5 (B cells), Iba-1/CD18 (histiocytes), melan-A (melanocytes), chromogranin (neuroendocrine). It does not tell benign from malignant.",
"topic": "Immunohistochemistry",
"courseReferenceImage": "pathology-course-photos/exam2/L25/iba1-ihc.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-L25c2",
"difficulty": "photo ID",
"source": "Pathology L25 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-25-05",
"lecture": "25",
"prompt": "A 1-year-old dog has a small, red, hairless, dome-shaped \"button\" mass on the ear. What is the usual outcome?",
"options": [
"Rapid metastasis to the lungs",
"Spontaneous regression as T cells destroy it",
"Progression to histiocytic sarcoma",
"Malignant transformation into melanoma"
],
"correctIndex": 1,
"explanation": "Canine cutaneous histiocytoma (Langerhans cell origin) is common in young dogs on the head, ears and limbs; most regress within weeks to months as CD8+ T lymphocytes infiltrate from the base — an example of effective tumor immunity.",
"topic": "Cutaneous histiocytoma",
"courseReferenceImage": "pathology-course-photos/exam2/L25/histiocytoma-gross.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-L25c3",
"difficulty": "photo ID",
"source": "Pathology L25 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-25-06",
"lecture": "25",
"prompt": "An aspirate of a young dog's skin nodule shows discrete round cells with pale cytoplasm and no granules, plus some small lymphocytes. Which tumor fits?",
"options": [
"Mast cell tumor",
"Plasmacytoma",
"Histiocytoma",
"Melanoma"
],
"correctIndex": 2,
"explanation": "Round cell tumors exfoliate as individual cells: histiocytoma (pale cytoplasm, young dogs), mast cell tumor (purple granules), lymphoma, plasmacytoma (eccentric nucleus, perinuclear clear zone), transmissible venereal tumor (vacuoles). Melanoma is usually spindle/epithelioid with pigment.",
"topic": "Round cell tumors",
"courseReferenceImage": "pathology-course-photos/exam2/L25/histiocytoma-cytology.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-L25c3",
"difficulty": "photo ID",
"source": "Pathology L25 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-25-07",
"lecture": "25",
"prompt": "A dermal round-cell tumor is heavily infiltrated by eosinophils. Which tumor is classically accompanied by eosinophils?",
"options": [
"Histiocytoma",
"Lymphoma",
"Basal cell tumor",
"Mast cell tumor"
],
"correctIndex": 3,
"explanation": "Mast cell tumors release mediators (eotaxin, histamine, heparin) that attract eosinophils and cause local edema, erythema and bleeding (Darier sign) and gastric ulcers. Grading (Patnaik/Kiupel) predicts behavior.",
"topic": "Mast cell tumor",
"courseReferenceImage": "pathology-course-photos/exam2/L25/mct-eosinophils.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-L25c3",
"difficulty": "photo ID",
"source": "Pathology L25 lecture photo · original Claude question (2026-12-17)"
}
],
"26": [
{
"id": "photo-e2-26-01",
"lecture": "26",
"prompt": "An old horse has a smooth mass on a stalk in the colon. What is the term for a benign epithelial mass that projects from a mucosal surface?",
"options": [
"Polyp (adenoma)",
"Carcinoma (invasive)",
"Squamous papilloma",
"Leiomyoma (wall)"
],
"correctIndex": 0,
"explanation": "A polyp is a mass projecting from a mucosal surface, often pedunculated; adenomatous polyps are benign glandular tumors. Papillomas arise from squamous epithelium (skin, esophagus, rumen). Leiomyomas arise in the muscular wall.",
"topic": "Polyp",
"courseReferenceImage": "pathology-course-photos/exam2/L26/colon-polyp-horse.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-004",
"difficulty": "photo ID",
"source": "Pathology L26 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-26-02",
"lecture": "26",
"prompt": "A bull has rough, frond-like masses on the rumen and esophageal mucosa. What are they and what causes them?",
"options": [
"Squamous cell carcinomas from bracken fern alone",
"Fibropapillomas from bovine papillomavirus",
"Normal ruminal papillae",
"Adenomas of the ruminal glands"
],
"correctIndex": 1,
"explanation": "Bovine papillomaviruses cause papillomas/fibropapillomas of the skin and upper GI tract (esophagus, rumen). In cattle eating bracken fern, papillomas can progress to squamous cell carcinoma (co-carcinogen).",
"topic": "Papilloma",
"courseReferenceImage": "pathology-course-photos/exam2/L26/rumen-papilloma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-004",
"difficulty": "photo ID",
"source": "Pathology L26 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-26-03",
"lecture": "26",
"prompt": "A dog's stomach wall is thick, firm and ulcerated in the lesser curvature/pyloric region. What is the most likely tumor?",
"options": [
"Gastric leiomyoma",
"Hypertrophic pyloric stenosis",
"Gastric adenocarcinoma (scirrhous)",
"Gastric polyp"
],
"correctIndex": 2,
"explanation": "Gastric adenocarcinoma (old dogs, Belgian Shepherds, Chow Chows) infiltrates and thickens the wall with dense scirrhous (desmoplastic) stroma, often ulcerating along the lesser curvature; signet ring cells may be present. Metastasis to lymph nodes and liver is common.",
"topic": "Gastric adenocarcinoma",
"courseReferenceImage": "pathology-course-photos/exam2/L26/gastric-adenocarcinoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-007",
"difficulty": "photo ID",
"source": "Pathology L26 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-26-04",
"lecture": "26",
"prompt": "A dog has a large, pale, bulging mass at one pole of the kidney. What separates a carcinoma from an adenoma?",
"options": [
"The color of the cut surface",
"Whether it contains blood",
"The species that is affected",
"Invasion and metastasis"
],
"correctIndex": 3,
"explanation": "Benign vs malignant: adenomas are small, well-circumscribed and non-invasive; carcinomas are large, invasive, often necrotic/hemorrhagic, with anaplasia and metastasis. Renal carcinomas in dogs can cause paraneoplastic polycythemia (erythropoietin).",
"topic": "Renal carcinoma",
"courseReferenceImage": "pathology-course-photos/exam2/L26/renal-adenocarcinoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-007",
"difficulty": "photo ID",
"source": "Pathology L26 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-26-05",
"lecture": "26",
"prompt": "An old intact female dog has an ulcerated mammary mass. Which factor most reduces this risk?",
"options": [
"Spaying before the first or second heat",
"A high-protein diet throughout life",
"Monthly heartworm prevention",
"Routine core vaccinations"
],
"correctIndex": 0,
"explanation": "About half of canine mammary tumors are malignant (carcinomas). Early ovariohysterectomy greatly reduces risk (hormone-dependent). In cats, most mammary tumors are aggressive carcinomas.",
"topic": "Mammary carcinoma",
"courseReferenceImage": "pathology-course-photos/exam2/L26/mammary-carcinoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-007",
"difficulty": "photo ID",
"source": "Pathology L26 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-26-06",
"lecture": "26",
"prompt": "An older cat has a solitary, raised, round, hairless, pigmented dermal mass. What is the likely tumor and behavior?",
"options": [
"Melanoma: metastasizes early",
"Basal cell tumor: benign, cured by excision",
"Mast cell tumor: releases histamine",
"Squamous cell carcinoma: invades bone"
],
"correctIndex": 1,
"explanation": "Basal cell tumors (and trichoblastomas) are common, usually benign skin tumors of older dogs and cats; they are firm, solitary, often pigmented or cystic. Basal cell carcinoma in cats is low-grade.",
"topic": "Basal cell tumor",
"courseReferenceImage": "pathology-course-photos/exam2/L26/basal-cell-tumour.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-L26c2",
"difficulty": "photo ID",
"source": "Pathology L26 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-26-07",
"lecture": "26",
"prompt": "The dermis contains islands and cords of small, uniform, dark basaloid cells with peripheral palisading. Which tumor fits?",
"options": [
"Squamous cell carcinoma",
"Sebaceous adenoma",
"Basal cell tumor",
"Mast cell tumor"
],
"correctIndex": 2,
"explanation": "Basal cell tumors consist of islands, cords and ribbons of small basophilic epithelial cells with scant cytoplasm and peripheral palisading. SCC shows keratin pearls; sebaceous adenomas have lipid-laden vacuolated cells.",
"topic": "Basal cell tumor histology",
"courseReferenceImage": "pathology-course-photos/exam2/L26/basal-cell-carcinoma-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-L26c2",
"difficulty": "photo ID",
"source": "Pathology L26 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-26-08",
"lecture": "26",
"prompt": "A small, well-circumscribed, pale nodule is in the renal cortex of an old dog. What is the most likely diagnosis?",
"options": [
"Renal adenoma (benign)",
"Renal carcinoma with metastasis",
"Renal infarct",
"Renal abscess"
],
"correctIndex": 0,
"explanation": "Renal adenomas are small, sharply demarcated, non-invasive epithelial tumors, often incidental. Malignant carcinomas are larger, invasive and may metastasize. An infarct is wedge-shaped with its base on the capsule.",
"topic": "Benign epithelial tumor",
"courseReferenceImage": "pathology-course-photos/exam2/L26/renal-adenoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-007",
"difficulty": "photo ID",
"source": "Pathology L26 lecture photo · original Claude question (2026-12-17)"
}
],
"27": [
{
"id": "photo-e2-27-01",
"lecture": "27",
"prompt": "A well-demarcated, firm, white, bulging mass arises from the wall of a tubular organ. Which feature suggests it is benign?",
"options": [
"Necrosis and hemorrhage throughout the mass",
"Satellite nodules in the nearby tissue",
"Metastatic nodules in the lungs",
"Sharp borders, expansile growth, no invasion"
],
"correctIndex": 3,
"explanation": "Benign mesenchymal tumors (e.g. leiomyoma — whorled, tan-white, firm) grow expansively with clear borders and often a capsule. Malignant tumors (leiomyosarcoma) are larger, invasive, necrotic and hemorrhagic, with satellite nodules and metastasis.",
"topic": "Leiomyoma (gross)",
"courseReferenceImage": "pathology-course-photos/exam2/L27/leiomyoma-cut.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-009",
"difficulty": "photo ID",
"source": "Pathology L27 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-27-02",
"lecture": "27",
"prompt": "Interweaving fascicles of atypical spindle cells show frequent mitoses. Which general class of tumor is this?",
"options": [
"Sarcoma (malignant mesenchymal tumor)",
"Carcinoma (malignant epithelial tumor)",
"Round cell tumor",
"Benign adenoma"
],
"correctIndex": 0,
"explanation": "Sarcomas are malignant mesenchymal tumors made of spindle cells in streams/fascicles that exfoliate poorly on cytology; they spread mainly by blood. Carcinomas form nests, cords or glands of epithelial cells and often spread by lymphatics.",
"topic": "Sarcoma histology",
"courseReferenceImage": "pathology-course-photos/exam2/L27/leiomyosarcoma-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-009",
"difficulty": "photo ID",
"source": "Pathology L27 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-27-03",
"lecture": "27",
"prompt": "A dog has a firm, non-painful mass on the limb that recurred after \"shelling out\". Why did it recur?",
"options": [
"It was a lipoma that came back",
"Microscopic fingers invade beyond the pseudocapsule",
"Sarcomas regress and regrow naturally",
"Surgery spread bacteria into the wound"
],
"correctIndex": 1,
"explanation": "Soft tissue sarcomas (e.g. perivascular wall tumors, fibrosarcoma, peripheral nerve sheath tumors) have a compressed-tissue pseudocapsule with tumor extensions beyond it, so marginal excision leaves cells behind; wide margins are needed. Metastasis is uncommon for low grades.",
"topic": "Soft tissue sarcoma",
"courseReferenceImage": "pathology-course-photos/exam2/L27/sts-dog-1.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-013",
"difficulty": "photo ID",
"source": "Pathology L27 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-27-04",
"lecture": "27",
"prompt": "A soft tissue sarcoma has pleomorphic cells, many mitoses (arrows) and areas of necrosis. Which grade is it?",
"options": [
"Grade 1 (low grade)",
"Benign (no grade)",
"Grade 3 (high grade)",
"Stage 0 (in situ)"
],
"correctIndex": 2,
"explanation": "Soft tissue sarcoma grade is based on differentiation, mitotic count and percent necrosis; grade 3 has the highest risk of recurrence and metastasis. Grading describes the tumor histology; staging (TNM) describes spread in the patient.",
"topic": "Tumor grading",
"courseReferenceImage": "pathology-course-photos/exam2/L27/sts-grade3.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-013",
"difficulty": "photo ID",
"source": "Pathology L27 lecture photo · original Claude question (2026-12-17)"
}
],
"29": [
{
"id": "photo-e2-29-01",
"lecture": "29",
"prompt": "Uniform polygonal cells form nests and packets separated by thin fibrovascular septa. Which tumor type does this pattern suggest?",
"options": [
"Sarcoma (spindle cell fascicles)",
"Squamous cell carcinoma (keratin)",
"Lymphoma (sheets of round cells)",
"Neuroendocrine tumor (packets/nests)"
],
"correctIndex": 3,
"explanation": "Neuroendocrine tumors form packets (nests) of cells separated by fine fibrovascular stroma, with granular cytoplasm and uniform nuclei; malignancy is hard to judge histologically, so behavior (invasion, metastasis) decides. Confirm with chromogranin A or synaptophysin IHC.",
"topic": "Neuroendocrine tumor",
"courseReferenceImage": "pathology-course-photos/exam2/L29/neuroendocrine-packets.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-021",
"difficulty": "photo ID",
"source": "Pathology L29 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-29-02",
"lecture": "29",
"prompt": "Tumor cells stain diffusely brown with chromogranin A. What does this confirm?",
"options": [
"Neuroendocrine origin",
"Epithelial origin of a carcinoma",
"Lymphoid origin",
"Melanocytic origin"
],
"correctIndex": 0,
"explanation": "Chromogranin A and synaptophysin are markers of neuroendocrine secretory granules (pheochromocytoma, insulinoma, carcinoid, chemodectoma, thyroid C-cell tumors). Cytokeratin marks epithelium; CD3/CD20 lymphocytes; melan-A melanocytes.",
"topic": "Chromogranin IHC",
"courseReferenceImage": "pathology-course-photos/exam2/L29/chromogranin-ihc.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-021",
"difficulty": "photo ID",
"source": "Pathology L29 lecture photo · original Claude question (2026-12-17)"
}
],
"30": [
{
"id": "photo-e2-30-01",
"lecture": "30",
"prompt": "A horse with a large colonic smooth-muscle tumor has low blood glucose and no insulinoma. What is the paraneoplastic mechanism?",
"options": [
"Tumor PTHrP (humoral hypercalcemia)",
"Tumor IGF-II (non-islet cell tumor hypoglycemia)",
"Tumor ADH (inappropriate ADH secretion)",
"Destruction of the pancreatic islets"
],
"correctIndex": 1,
"explanation": "Non-islet cell tumor hypoglycemia is caused by tumor secretion of insulin-like growth factor II (large mesenchymal tumors like leiomyomas/leiomyosarcomas, hepatocellular tumors). PTHrP causes hypercalcemia (lymphoma, anal sac adenocarcinoma).",
"topic": "Paraneoplastic hypoglycemia",
"courseReferenceImage": "pathology-course-photos/exam2/L30/colonic-leiomyoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-029",
"difficulty": "photo ID",
"source": "Pathology L30 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-30-02",
"lecture": "30",
"prompt": "A dog with episodic weakness and seizures has a pancreatic nodule made of packets of islet cells. Which lab pattern fits?",
"options": [
"High glucose with low insulin",
"High calcium with low phosphorus",
"Low glucose with inappropriately high insulin",
"Low sodium with high potassium"
],
"correctIndex": 2,
"explanation": "Insulinomas (beta-cell tumors) secrete insulin despite hypoglycemia: signs worsen with fasting or exercise. Most canine insulinomas are malignant (metastasize to liver and lymph nodes) even if small.",
"topic": "Insulinoma",
"courseReferenceImage": "pathology-course-photos/exam2/L30/insulinoma-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-029",
"difficulty": "photo ID",
"source": "Pathology L30 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e2-30-03",
"lecture": "30",
"prompt": "An old cat with weight loss despite a good appetite has an enlarged, nodular thyroid lobe. What is the usual lesion?",
"options": [
"Nonfunctional thyroid carcinoma",
"Lymphocytic (immune) thyroiditis",
"Goiter from iodine deficiency",
"Functional adenoma / adenomatous hyperplasia"
],
"correctIndex": 3,
"explanation": "Feline hyperthyroidism is usually caused by functional thyroid adenomas or adenomatous hyperplasia (often bilateral), producing excess T4. In dogs, palpable thyroid masses are usually nonfunctional carcinomas.",
"topic": "Functional thyroid tumor",
"courseReferenceImage": "pathology-course-photos/exam2/L30/thyroid-adenoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "found-exam2-neoplasia-L30c1",
"difficulty": "photo ID",
"source": "Pathology L30 lecture photo · original Claude question (2026-12-17)"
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
window.VPQ_PATH_EXAM2_PHOTO_QUESTIONS={questions:QS,apply,count:Object.values(QS).reduce((a,l)=>a+l.length,0)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else setTimeout(apply,0);
window.addEventListener('load',apply);
})();
