/* Exam 4 (L42–49) photo questions for atlas topics that had no photo question yet (Phase 3 of the pathology coverage plan).
   Part 1: L42–45 (endocrine, hemolymphatic); part 2: L46–49 (muscle, bone, joints). Adds to the "Photo ID (lecture photos)" section of each lecture in the MCQ center. */
(function(){'use strict';
const QS={
"42": [
{
"id": "photo-e4-42-01",
"lecture": "42",
"prompt": "A dog has weakness, vomiting, bradycardia, hyponatremia and hyperkalemia. Both adrenal glands are tiny with very thin cortices (arrows). What is the most likely diagnosis?",
"options": [
"Primary hypoadrenocorticism (Addison's disease)",
"Pituitary-dependent hyperadrenocorticism",
"Functional adrenocortical adenoma",
"Pheochromocytoma"
],
"correctIndex": 0,
"explanation": "Bilateral cortical atrophy with low sodium and high potassium = primary hypoadrenocorticism: loss of both glucocorticoids and mineralocorticoids, most often from immune-mediated (lymphoplasmacytic) adrenalitis. Iatrogenic steroid withdrawal also causes cortical atrophy but spares the zona glomerulosa, so electrolytes stay normal.",
"topic": "Adrenal cortical atrophy",
"courseReferenceImage": "pathology-course-photos/exam4/L42/atrophic-adrenals.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l42-section-1",
"difficulty": "photo ID",
"source": "Pathology L42 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-42-02",
"lecture": "42",
"prompt": "An old Poodle has PU/PD, a pot belly and bilateral alopecia. BOTH adrenal cortices are uniformly thickened (arrow). Where is the primary lesion most likely?",
"options": [
"One adrenal cortex (functional adenoma)",
"Pituitary (corticotroph adenoma)",
"Adrenal medulla",
"Hypothalamus (inflammation)"
],
"correctIndex": 1,
"explanation": "Bilateral cortical hyperplasia means both glands are being driven by excess ACTH: pituitary-dependent hyperadrenocorticism (~80–85% of canine Cushing's), usually a corticotroph adenoma. A functional adrenal tumor makes cortisol on its own, so ACTH falls and the OPPOSITE adrenal atrophies.",
"topic": "Pituitary-dependent Cushing's",
"courseReferenceImage": "pathology-course-photos/exam4/L42/bilateral-hyperplasia.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l42-section-2",
"difficulty": "photo ID",
"source": "Pathology L42 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-42-03",
"lecture": "42",
"prompt": "An older cat has neck ventroflexion and plantigrade stance, with hypokalemia and hypertension. Which adrenal lesion fits best?",
"options": [
"Pheochromocytoma of the adrenal medulla",
"Cortisol-secreting adenoma (zona fasciculata)",
"Aldosterone-secreting tumor (zona glomerulosa)",
"Lymphocytic adrenalitis with atrophy"
],
"correctIndex": 2,
"explanation": "Primary hyperaldosteronism (Conn's syndrome) in cats: an aldosterone-producing tumor or hyperplasia of the zona glomerulosa causes potassium loss (hypokalemic polymyopathy → ventroflexion, plantigrade stance) and sodium retention (hypertension, retinal detachment).",
"topic": "Feline hyperaldosteronism",
"courseReferenceImage": "pathology-course-photos/exam4/L42/cat-ventroflexion.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l42-section-2",
"difficulty": "photo ID",
"source": "Pathology L42 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-42-04",
"lecture": "42",
"prompt": "An old dog has a single, yellow, lobulated, encapsulated nodule in one adrenal; the other adrenal's cortex is thin. Which statement is correct?",
"options": [
"ACTH-driven hyperplasia; both adrenal cortices should be equally enlarged",
"Pheochromocytoma; the yellow color comes from stored catecholamines",
"A metastasis from elsewhere; the thin opposite gland is unrelated",
"Functional cortical adenoma; its cortisol suppresses ACTH, so the other cortex atrophies"
],
"correctIndex": 3,
"explanation": "A single, well-circumscribed, encapsulated yellow (lipid-rich) cortical nodule = adrenocortical adenoma. If functional, its cortisol feeds back to suppress pituitary ACTH, so the contralateral cortex atrophies. Carcinomas are larger, invasive and may enter the caudal vena cava; pheochromocytomas are in the medulla and red-brown.",
"topic": "Adrenocortical adenoma",
"courseReferenceImage": "pathology-course-photos/exam4/L42/adenoma-1.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l42-section-3",
"difficulty": "photo ID",
"source": "Pathology L42 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-42-05",
"lecture": "42",
"prompt": "In this cut adrenal gland the dark central zone is expanded relative to the cortex, without a discrete encapsulated mass. Which change is shown?",
"options": [
"Adrenal medullary hyperplasia",
"Adrenocortical adenoma",
"Waterhouse–Friderichsen hemorrhage",
"Cortical atrophy"
],
"correctIndex": 0,
"explanation": "Diffuse or nodular expansion of the medulla without a discrete mass = medullary hyperplasia (e.g. in bulls, related to dietary factors, and as a precursor to pheochromocytoma). An adenoma is a cortical, encapsulated nodule; Waterhouse–Friderichsen is cortical hemorrhage in septicemia.",
"topic": "Adrenal medullary hyperplasia",
"courseReferenceImage": "pathology-course-photos/exam4/L42/medullary-hyperplasia.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l42-section-6",
"difficulty": "photo ID",
"source": "Pathology L42 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-42-06",
"lecture": "42",
"prompt": "An older cat has insulin-resistant diabetes, a large body and a broad face, and weight GAIN despite diabetes. Which pituitary tumor is most likely?",
"options": [
"Corticotroph adenoma (excess ACTH)",
"Somatotroph adenoma (excess growth hormone)",
"Gonadotroph adenoma (excess FSH/LH)",
"Chromophobe adenoma of the pars nervosa"
],
"correctIndex": 1,
"explanation": "Acromegaly in cats = a somatotroph (GH-secreting) adenoma. GH antagonizes insulin (diabetes that is hard to control) and IGF-1 drives growth of soft tissue and bone (broad face, large paws, prognathism, organomegaly). In dogs, acromegaly is usually from progesterone-induced mammary GH.",
"topic": "Acromegaly",
"courseReferenceImage": "pathology-course-photos/exam4/L42/acromegaly-cat.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l42-section-10",
"difficulty": "photo ID",
"source": "Pathology L42 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-42-07",
"lecture": "42",
"prompt": "A horse with blindness and depression has a large pituitary mass (a) compressing the overlying brain; histology shows sheets of uniform adenoma cells. Apart from hormones, what causes these neurologic signs?",
"options": [
"Metastasis of the tumor to the cerebral cortex",
"Hypoglycemia from tumor insulin secretion",
"Compression of the hypothalamus and optic chiasm",
"Meningitis spreading from the necrotic tumor"
],
"correctIndex": 2,
"explanation": "Large pituitary adenomas — including non-functional or gonadotroph types — grow dorsally out of the sella and compress the hypothalamus and optic chiasm, causing blindness, depression, behavior change and diabetes insipidus. Pituitary adenomas rarely metastasize.",
"topic": "Pituitary mass effect",
"courseReferenceImage": "pathology-course-photos/exam4/L42/gonadotroph-adenoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l42-section-11",
"difficulty": "photo ID",
"source": "Pathology L42 lecture photo · original Claude question (2026-12-17)"
}
],
"43": [
{
"id": "photo-e4-43-01",
"lecture": "43",
"prompt": "A middle-aged dog is lethargic and overweight with bilateral alopecia; the thyroid shows lymphocytes and plasma cells destroying follicles (f). What is the most common cause of canine hypothyroidism shown here?",
"options": [
"Iodine-deficient hyperplastic goiter",
"Thyroid follicular carcinoma",
"Secondary hypothyroidism from a pituitary tumor",
"Lymphocytic (autoimmune) thyroiditis"
],
"correctIndex": 3,
"explanation": "About half of canine primary hypothyroidism is lymphocytic (autoimmune) thyroiditis: antibodies to thyroglobulin and T-cell attack destroy follicles; the other half is idiopathic follicular atrophy with fat replacement. Goiter occurs mostly in neonates with iodine problems; carcinoma is a mass; secondary hypothyroidism is rare.",
"topic": "Lymphocytic thyroiditis",
"courseReferenceImage": "pathology-course-photos/exam4/L43/thyroiditis-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l43-section-1",
"difficulty": "photo ID",
"source": "Pathology L43 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-43-02",
"lecture": "43",
"prompt": "A hypothyroid dog's thyroid shows small, sparse follicles replaced by fat and connective tissue, with NO inflammation. What is the diagnosis?",
"options": [
"Idiopathic follicular atrophy",
"Lymphocytic thyroiditis",
"Hyperplastic goiter",
"C-cell hyperplasia"
],
"correctIndex": 0,
"explanation": "Idiopathic follicular atrophy is the other major cause of canine primary hypothyroidism: follicles disappear and are replaced by fat, without the lymphocytic infiltrate of thyroiditis (it may be end-stage thyroiditis). Goiter shows crowded hyperplastic follicles; C-cell hyperplasia shows nests of pale cells between follicles.",
"topic": "Idiopathic follicular atrophy",
"courseReferenceImage": "pathology-course-photos/exam4/L43/follicular-atrophy-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l43-section-2",
"difficulty": "photo ID",
"source": "Pathology L43 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-43-03",
"lecture": "43",
"prompt": "An old cat with weight loss, polyphagia and tachycardia has one thyroid lobe enlarged (arrow) compared with the other (arrowhead). What is the most common lesion?",
"options": [
"Follicular carcinoma with metastasis",
"Adenomatous hyperplasia or follicular adenoma",
"Lymphocytic (autoimmune) thyroiditis",
"C-cell (medullary) carcinoma"
],
"correctIndex": 1,
"explanation": "Feline hyperthyroidism is usually caused by functional adenomatous hyperplasia or follicular adenoma (often one lobe larger, frequently bilateral); carcinoma is rare (<5%) in cats. In DOGS a palpable thyroid mass is more often a non-functional carcinoma.",
"topic": "Feline hyperthyroidism",
"courseReferenceImage": "pathology-course-photos/exam4/L43/nodular-hyperplasia-cat.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l43-section-4",
"difficulty": "photo ID",
"source": "Pathology L43 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-43-04",
"lecture": "43",
"prompt": "A thyroid lobe has a small, discrete, encapsulated brown nodule. In a dog, which feature would most strongly suggest carcinoma instead?",
"options": [
"A thin, complete fibrous capsule around the nodule",
"Colloid-containing follicles inside the nodule",
"A large, invasive, hemorrhagic mass fixed to nearby tissues",
"A single small nodule in only one lobe"
],
"correctIndex": 2,
"explanation": "Adenomas are small, well-circumscribed and encapsulated. Canine thyroid carcinomas are usually large, invasive and hemorrhagic, fixed to the trachea/esophagus, and invade veins (pulmonary metastasis). Colloid and follicles can be present in both.",
"topic": "Thyroid adenoma vs carcinoma",
"courseReferenceImage": "pathology-course-photos/exam4/L43/follicular-adenoma-3.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l43-section-5",
"difficulty": "photo ID",
"source": "Pathology L43 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-43-05",
"lecture": "43",
"prompt": "A dog has a mass at the heart base that histologically forms colloid-filled follicles. What is the explanation?",
"options": [
"Chemodectoma (aortic body tumor) of the heart base",
"Metastatic hemangiosarcoma from the spleen",
"Thymoma extending from the cranial mediastinum",
"Ectopic thyroid tissue (or ectopic carcinoma) from embryonic descent"
],
"correctIndex": 3,
"explanation": "Thyroid tissue descends from the base of the tongue along the path of the developing heart, so ectopic thyroid can lie anywhere from the tongue to the heart base; it can become hyperplastic or neoplastic. A chemodectoma is also a heart-base mass but forms neuroendocrine nests/packets, not colloid follicles.",
"topic": "Ectopic thyroid",
"courseReferenceImage": "pathology-course-photos/exam4/L43/ectopic-thyroid-heart.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l43-section-7",
"difficulty": "photo ID",
"source": "Pathology L43 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-43-06",
"lecture": "43",
"prompt": "An old bull has a firm swelling in the neck; the thyroid contains an expansile pale mass of cells that are positive for calcitonin. What is the tumor?",
"options": [
"C-cell (medullary) thyroid tumor",
"Follicular adenoma of the thyroid",
"Parathyroid chief cell adenoma",
"Chemodectoma (carotid body)"
],
"correctIndex": 0,
"explanation": "C-cell (parafollicular) tumors are common in old bulls (linked to high dietary calcium stimulating C cells) and secrete calcitonin. They are pale, expansile and confirmed by calcitonin IHC. Follicular tumors make colloid; parathyroid adenomas make PTH and cause hypercalcemia.",
"topic": "C-cell tumor",
"courseReferenceImage": "pathology-course-photos/exam4/L43/ccell-bull.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l43-section-8",
"difficulty": "photo ID",
"source": "Pathology L43 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-43-07",
"lecture": "43",
"prompt": "In a dog with chronic kidney disease, ALL parathyroid glands are enlarged with hyperplastic chief cells. Which statement is correct?",
"options": [
"One gland has become an autonomous adenoma (primary disease)",
"Low calcium and high phosphorus from kidney failure stimulate every gland",
"A tumor elsewhere is secreting PTH-related peptide",
"Excess vitamin D is directly stimulating the chief cells"
],
"correctIndex": 1,
"explanation": "When ALL parathyroids are enlarged, they are responding to a stimulus: secondary hyperparathyroidism (renal: phosphate retention and low calcitriol; nutritional: low calcium/high phosphorus diet). One enlarged gland with the others atrophic = primary adenoma. PTHrP and vitamin D excess SUPPRESS the parathyroids (atrophy).",
"topic": "Secondary hyperparathyroidism",
"courseReferenceImage": "pathology-course-photos/exam4/L43/parathyroid-hyperplasia.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l43-section-10",
"difficulty": "photo ID",
"source": "Pathology L43 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-43-08",
"lecture": "43",
"prompt": "An old Keeshond has persistent hypercalcemia with high-normal PTH and calcium oxalate uroliths. At surgery a single discrete pale nodule (a) is found in the neck. What is it?",
"options": [
"Thyroid follicular adenoma (hyperthyroidism)",
"Hyperplasia from renal secondary disease",
"Parathyroid adenoma (primary hyperparathyroidism)",
"Ectopic thyroid tissue in the neck"
],
"correctIndex": 2,
"explanation": "Primary hyperparathyroidism = an autonomous parathyroid adenoma (Keeshonds predisposed) secreting PTH despite hypercalcemia; the other glands atrophy. Consequences: hypercalcemia, calcium uroliths, PU/PD. Renal secondary hyperparathyroidism enlarges ALL glands with normal-low calcium.",
"topic": "Primary hyperparathyroidism",
"courseReferenceImage": "pathology-course-photos/exam4/L43/parathyroid-adenoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l43-section-11",
"difficulty": "photo ID",
"source": "Pathology L43 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-43-09",
"lecture": "43",
"prompt": "A dog has marked hypercalcemia, LOW PTH and generalized lymphadenopathy; the node aspirate is shown. What mechanism explains the hypercalcemia?",
"options": [
"Autonomous parathyroid chief cell adenoma",
"Renal secondary hyperparathyroidism",
"Hypervitaminosis D from rodenticide",
"Tumor secretion of PTH-related peptide"
],
"correctIndex": 3,
"explanation": "Lymphoma and apocrine gland anal sac adenocarcinoma secrete PTHrP, which acts like PTH on bone and kidney, raising calcium while the parathyroids are suppressed (low PTH, atrophic glands). Tissues may show metastatic mineralization (kidney, lung, stomach).",
"topic": "Hypercalcemia of malignancy",
"courseReferenceImage": "pathology-course-photos/exam4/L43/lymphoma-cytology.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l43-section-12",
"difficulty": "photo ID",
"source": "Pathology L43 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-43-10",
"lecture": "43",
"prompt": "A pale tumor (arrows) arises next to the anal sacs (a) of an old female dog with hypercalcemia. Where does it usually metastasize first?",
"options": [
"Sublumbar (iliac) lymph nodes",
"Lungs before any lymph node",
"Liver before any lymph node",
"Bone marrow of the vertebrae"
],
"correctIndex": 0,
"explanation": "Apocrine gland anal sac adenocarcinoma often metastasizes early to the sublumbar/iliac lymph nodes (which can be larger than the primary) and causes humoral hypercalcemia via PTHrP. Always do a rectal exam and abdominal imaging in a hypercalcemic dog.",
"topic": "AGASACA",
"courseReferenceImage": "pathology-course-photos/exam4/L43/agasaca-cut.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l43-section-13",
"difficulty": "photo ID",
"source": "Pathology L43 lecture photo · original Claude question (2026-12-17)"
}
],
"44": [
{
"id": "photo-e4-44-01",
"lecture": "44",
"prompt": "A horse has multiple cutaneous and nodal masses. Histology shows scattered large B cells (top) among many small T cells (bottom, IHC). Which lymphoma is most common in horses?",
"options": [
"Diffuse large B-cell lymphoma",
"T-cell-rich large B-cell lymphoma",
"T-zone lymphoma",
"Mycosis fungoides"
],
"correctIndex": 1,
"explanation": "T-cell-rich large B-cell lymphoma (TCRLBCL) is the most common equine lymphoma: few neoplastic large B cells hidden among many reactive small T cells, often in skin, nodes and other organs. In dogs, DLBCL is the most common subtype.",
"topic": "Equine TCRLBCL",
"courseReferenceImage": "pathology-course-photos/exam4/L44/equine-tcrlbcl.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l44-section-1",
"difficulty": "photo ID",
"source": "Pathology L44 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-44-02",
"lecture": "44",
"prompt": "A dog has generalized lymphadenopathy and hypercalcemia; the node aspirate shows intermediate-to-large cells with irregular, indented/cleaved nuclei (arrows). Which immunophenotype and behavior are typical?",
"options": [
"B-cell (DLBCL); usually indolent with long survival",
"T-zone lymphoma; indolent, small cells",
"T-cell (PTCL-NOS); aggressive, worse prognosis than B-cell",
"Plasma cell tumor; usually benign and solitary"
],
"correctIndex": 2,
"explanation": "Peripheral T-cell lymphoma, not otherwise specified, is aggressive with a worse response to chemotherapy than DLBCL and is often associated with hypercalcemia. T-zone lymphoma is a T-cell lymphoma too, but small cells and indolent.",
"topic": "PTCL-NOS",
"courseReferenceImage": "pathology-course-photos/exam4/L44/ptcl-cytology.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l44-section-4",
"difficulty": "photo ID",
"source": "Pathology L44 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-44-03",
"lecture": "44",
"prompt": "An old Golden Retriever has a single enlarged submandibular node but is otherwise well. Cytology shows small cells with pale cytoplasm in \"hand-mirror\" shapes. What lymphoma is this?",
"options": [
"Diffuse large B-cell lymphoma",
"Peripheral T-cell lymphoma, NOS",
"Lymphoblastic leukemia",
"T-zone lymphoma (indolent)"
],
"correctIndex": 3,
"explanation": "T-zone lymphoma is an indolent small-cell T-cell lymphoma, common in Golden Retrievers: neoplastic T cells expand the paracortex and push follicles to the edge (CD3+, often CD45−). Animals may live years. DLBCL and PTCL are large-cell and aggressive.",
"topic": "T-zone lymphoma",
"courseReferenceImage": "pathology-course-photos/exam4/L44/tzl-cytology.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l44-section-5",
"difficulty": "photo ID",
"source": "Pathology L44 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-44-04",
"lecture": "44",
"prompt": "A dog has a splenic nodule found on ultrasound. Histology shows expanded pale marginal zones around the follicles. Which lymphoma is this, and how does it behave?",
"options": [
"Marginal zone lymphoma; indolent, often cured by splenectomy",
"Hemangiosarcoma; highly metastatic through the blood",
"Histiocytic sarcoma; aggressive and multinodular",
"Nodular hyperplasia; benign, non-neoplastic nodules"
],
"correctIndex": 0,
"explanation": "Splenic marginal zone lymphoma is an indolent B-cell lymphoma that expands the pale marginal zones; splenectomy is often curative. Nodular hyperplasia is a common benign look-alike (mixed lymphoid and hematopoietic nodules) — histology separates them.",
"topic": "Marginal zone lymphoma",
"courseReferenceImage": "pathology-course-photos/exam4/L44/mzl-spleen-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l44-section-6",
"difficulty": "photo ID",
"source": "Pathology L44 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-44-05",
"lecture": "44",
"prompt": "A 2-year-old cat with dyspnea and pleural effusion has a large pale mass in the cranial mediastinum. Which virus is classically associated?",
"options": [
"Feline immunodeficiency virus",
"Feline leukemia virus",
"Feline coronavirus",
"Feline herpesvirus 1"
],
"correctIndex": 1,
"explanation": "Mediastinal (thymic) T-cell lymphoma in young cats is the classic FeLV-associated form. Vaccination has made it less common; today older FeLV-negative cats mostly get alimentary lymphoma.",
"topic": "Mediastinal lymphoma in cats",
"courseReferenceImage": "pathology-course-photos/exam4/L44/felv-thymic.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l44-section-7",
"difficulty": "photo ID",
"source": "Pathology L44 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-44-06",
"lecture": "44",
"prompt": "An old cat with chronic weight loss and diffusely thickened bowel has small lymphocytes invading the villus epithelium. Which diagnosis is most likely, and what is its main differential?",
"options": [
"Large-cell B-cell lymphoma; vs adenocarcinoma",
"Mast cell tumor; vs eosinophilic enteritis",
"Small-cell T-cell lymphoma; main differential is IBD",
"Plasmacytoma; vs Johne's-like enteritis"
],
"correctIndex": 2,
"explanation": "Small-cell (low-grade) alimentary T-cell lymphoma is the most common feline lymphoma; epitheliotropism (small T cells in nests in the epithelium) is a key feature. It is hard to tell from lymphoplasmacytic IBD; clonality (PARR) and IHC help. It is indolent compared with large-cell lymphoma.",
"topic": "Small-cell GI lymphoma",
"courseReferenceImage": "pathology-course-photos/exam4/L44/epitheliotropism.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l44-section-8",
"difficulty": "photo ID",
"source": "Pathology L44 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-44-07",
"lecture": "44",
"prompt": "A cat has focal, transmural white masses in the intestine; histology shows large neoplastic cells through the whole wall. How does this differ from small-cell GI lymphoma?",
"options": [
"It is diffuse, mucosal, epitheliotropic and slow",
"It always arises from plasma cells in the mucosa",
"It never spreads to the mesenteric lymph nodes",
"It forms masses, is high grade and progresses fast"
],
"correctIndex": 3,
"explanation": "Large-cell (high-grade) GI lymphoma forms focal, transmural masses, can perforate or obstruct, and has a short survival. Small-cell lymphoma is diffuse, mucosal, epitheliotropic and slow.",
"topic": "Large-cell GI lymphoma",
"courseReferenceImage": "pathology-course-photos/exam4/L44/cat-gi-lymphoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l44-section-9",
"difficulty": "photo ID",
"source": "Pathology L44 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-44-08",
"lecture": "44",
"prompt": "A dog has many large, abnormal nucleated cells (arrows) circulating in the blood, plus cytopenias. What does \"leukemia\" mean?",
"options": [
"A marrow-origin hematopoietic neoplasm seen in the blood",
"Any lymphoma that has spread to the lymph nodes",
"A bacterial infection with very high neutrophils",
"A reactive rise in normal mature lymphocytes"
],
"correctIndex": 0,
"explanation": "Leukemia is a neoplasm of hematopoietic cells that starts in the bone marrow and usually appears in the blood; marrow crowding causes cytopenias (anemia, neutropenia, thrombocytopenia). Lymphoma starts in lymphoid tissue but can become leukemic (stage V). Reactive lymphocytosis/neutrophilia is non-neoplastic.",
"topic": "Leukemia",
"courseReferenceImage": "pathology-course-photos/exam4/L44/leukemia-blood.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l44-section-12",
"difficulty": "photo ID",
"source": "Pathology L44 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-44-09",
"lecture": "44",
"prompt": "Red-brown tumor tissue replaces the vertebral marrow with bone lysis. The aspirate shows plasma cells. Which laboratory finding is classic?",
"options": [
"Polyclonal gammopathy from chronic infection",
"Monoclonal gammopathy with Bence Jones proteinuria",
"Low globulins (hypogammaglobulinemia)",
"Low ionized calcium (hypocalcemia)"
],
"correctIndex": 1,
"explanation": "Multiple myeloma: malignant plasma cells in the marrow produce one immunoglobulin (monoclonal spike) and light chains (Bence Jones proteinuria), causing lytic bone lesions, hypercalcemia, hyperviscosity and cytopenias. Polyclonal gammopathy is the reactive pattern of chronic infection.",
"topic": "Multiple myeloma",
"courseReferenceImage": "pathology-course-photos/exam4/L44/myeloma-bone.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l44-section-13",
"difficulty": "photo ID",
"source": "Pathology L44 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-44-10",
"lecture": "44",
"prompt": "An old dog with megaesophagus and weakness has a lobulated cranial mediastinal mass containing neoplastic epithelial cells and many small lymphocytes. Which paraneoplastic syndrome is linked?",
"options": [
"Hypercalcemia from PTHrP only",
"Hypoglycemia",
"Myasthenia gravis",
"Feminization"
],
"correctIndex": 2,
"explanation": "Thymomas (epithelial tumors with many non-neoplastic lymphocytes) are linked to immune paraneoplastic syndromes: myasthenia gravis (megaesophagus) in dogs and exfoliative dermatitis in cats; hypercalcemia occurs occasionally. Mediastinal lymphoma has sheets of neoplastic lymphocytes without epithelial cells.",
"topic": "Thymoma",
"courseReferenceImage": "pathology-course-photos/exam4/L44/thymoma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l44-section-14",
"difficulty": "photo ID",
"source": "Pathology L44 lecture photo · original Claude question (2026-12-17)"
}
],
"45": [
{
"id": "photo-e4-45-01",
"lecture": "45",
"prompt": "At necropsy of a healthy sheep, many small dark red-brown nodules lie along vessels in the fat. What are they?",
"options": [
"Metastatic hemangiosarcoma",
"Hemorrhagic lymphadenitis",
"Sarcocysts",
"Hemal nodes — normal in ruminants"
],
"correctIndex": 3,
"explanation": "Hemal nodes are normal lymphoid nodules with blood-filled sinuses, common in ruminants. They are not hemorrhage, metastases or infection — recognizing normal variation prevents misdiagnosis.",
"topic": "Hemal nodes",
"courseReferenceImage": "pathology-course-photos/exam4/L45/hemal-nodes.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l45-section-0",
"difficulty": "photo ID",
"source": "Pathology L45 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-45-02",
"lecture": "45",
"prompt": "A lymph node draining an infected foot is enlarged, taut, wet and red-mottled on cut surface. What is the best interpretation?",
"options": [
"Acute lymphadenitis (reactive, draining infection)",
"Lymphoma (homogeneous, effaced node)",
"Hemal node (normal in ruminants)",
"Chronic granulomatous lymphadenitis"
],
"correctIndex": 0,
"explanation": "An acutely draining node becomes swollen, hyperemic and edematous with neutrophils and sometimes hemorrhage: acute lymphadenitis. Lymphoma makes nodes homogeneous, white, bulging and effaced; chronic granulomatous lymphadenitis is firm, pale, sometimes caseous.",
"topic": "Acute lymphadenitis",
"courseReferenceImage": "pathology-course-photos/exam4/L45/acute-lymphadenitis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l45-section-2",
"difficulty": "photo ID",
"source": "Pathology L45 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-45-03",
"lecture": "45",
"prompt": "A finishing pig has a swelling at the jaw/neck (jowl). Which bacterium is the classic cause of jowl abscesses in swine?",
"options": [
"Streptococcus suis",
"Streptococcus porcinus",
"Trueperella pyogenes",
"Mycobacterium avium"
],
"correctIndex": 1,
"explanation": "Jowl abscesses (cervical lymphadenitis) in pigs are classically caused by Streptococcus porcinus, entering through the oral/pharyngeal mucosa and abscessing the mandibular nodes; they cause carcass trimming at slaughter. S. suis causes meningitis, arthritis and septicemia; M. avium causes granulomatous lymphadenitis.",
"topic": "Jowl abscess",
"courseReferenceImage": "pathology-course-photos/exam4/L45/jowl-abscess.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l45-section-4",
"difficulty": "photo ID",
"source": "Pathology L45 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-45-04",
"lecture": "45",
"prompt": "A 3-month-old foal had chronic pneumonia and diarrhea; mesenteric and colonic nodes are enlarged and effaced by yellow-white pyogranulomatous material. Which agent is most likely?",
"options": [
"Streptococcus equi subsp. equi",
"Corynebacterium pseudotuberculosis",
"Rhodococcus equi",
"Lawsonia intracellularis"
],
"correctIndex": 2,
"explanation": "Rhodococcus equi (VapA-positive strains) causes pyogranulomatous bronchopneumonia in foals 1–6 months old, plus ulcerative colitis/typhlitis and abscessing mesenteric and colonic lymphadenitis. Strangles affects head/neck nodes; Lawsonia causes proliferative enteropathy in weanlings.",
"topic": "Rhodococcus equi",
"courseReferenceImage": "pathology-course-photos/exam4/L45/requi-node-cut.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l45-section-6",
"difficulty": "photo ID",
"source": "Pathology L45 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-45-05",
"lecture": "45",
"prompt": "A cow's lymph node contains multiple yellow caseous foci with gritty mineral. Which agent is the reportable concern?",
"options": [
"Corynebacterium pseudotuberculosis",
"Trueperella pyogenes",
"Actinobacillus lignieresii",
"Mycobacterium bovis"
],
"correctIndex": 3,
"explanation": "Caseous, mineralized granulomas in bovine lymph nodes (and lung) suggest tuberculosis (M. bovis): reportable and zoonotic. C. pseudotuberculosis causes caseous lymphadenitis in sheep and goats (layered pus, little mineral); T. pyogenes causes suppurative abscesses.",
"topic": "Tuberculous lymphadenitis",
"courseReferenceImage": "pathology-course-photos/exam4/L45/tb-node.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l45-section-8",
"difficulty": "photo ID",
"source": "Pathology L45 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-45-06",
"lecture": "45",
"prompt": "A cat's enlarged lymph node shows many yeasts surrounded by wide clear halos (arrows). Which organism is it?",
"options": [
"Cryptococcus",
"Histoplasma",
"Blastomyces",
"Coccidioides"
],
"correctIndex": 0,
"explanation": "Cryptococcus has a thick polysaccharide capsule that appears as a clear halo; it is the most common systemic fungus in cats (nasal and nodal disease). Histoplasma forms tiny yeasts inside macrophages; Blastomyces has broad-based budding and a thick wall; Coccidioides forms large spherules with endospores.",
"topic": "Fungal lymphadenitis",
"courseReferenceImage": "pathology-course-photos/exam4/L45/crypto-node.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l45-section-8",
"difficulty": "photo ID",
"source": "Pathology L45 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-45-07",
"lecture": "45",
"prompt": "At necropsy a dog euthanized with barbiturate has a diffusely enlarged, soft, dark, blood-filled spleen that oozes blood on cut. What is the best interpretation?",
"options": [
"Lymphoma infiltrating the red pulp",
"Congestive splenomegaly (barbiturate, torsion)",
"Splenic amyloidosis (waxy, firm)",
"Extramedullary hematopoiesis (firm)"
],
"correctIndex": 1,
"explanation": "Soft, dark, bloody enlargement = congestion: barbiturates relax splenic smooth muscle, and splenic torsion or right heart failure also cause it. Infiltrative causes (lymphoma, amyloid, EMH, histiocytic sarcoma) make a firm, \"meaty\" spleen.",
"topic": "Congestive splenomegaly",
"courseReferenceImage": "pathology-course-photos/exam4/L45/congested-spleen.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l45-section-9",
"difficulty": "photo ID",
"source": "Pathology L45 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-45-08",
"lecture": "45",
"prompt": "An old German Shepherd collapsed with hemoabdomen. The spleen has large, dark red, friable, bloody masses. Which other organ should you check for a primary or metastasis?",
"options": [
"Left ventricular wall",
"Thyroid gland lobes",
"Right atrium (auricle)",
"Urinary bladder wall"
],
"correctIndex": 2,
"explanation": "Hemangiosarcoma most often arises in the spleen, right atrium/auricle, liver and skin, and spreads early by blood. Always check the right atrium and liver. Splenic hematomas and nodular hyperplasia can look similar grossly, so histology of the whole mass is needed.",
"topic": "Splenic hemangiosarcoma",
"courseReferenceImage": "pathology-course-photos/exam4/L45/hsa-spleen.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l45-section-11",
"difficulty": "photo ID",
"source": "Pathology L45 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-45-09",
"lecture": "45",
"prompt": "An old dog has a single nodule bulging from the spleen, found incidentally. On cut it is soft and mottled red and white; histology shows lymphoid and hematopoietic cells. What is it?",
"options": [
"Hemangiosarcoma",
"Marginal zone lymphoma",
"Splenic infarct",
"Nodular hyperplasia (benign)"
],
"correctIndex": 3,
"explanation": "Splenic nodular hyperplasia is very common in old dogs: lymphoid and/or complex (hematopoietic) nodules bulging from the surface. It is benign but can be large; histology separates it from hemangiosarcoma, hematoma and lymphoma.",
"topic": "Splenic nodular hyperplasia",
"courseReferenceImage": "pathology-course-photos/exam4/L45/nodular-hyperplasia.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l45-section-12",
"difficulty": "photo ID",
"source": "Pathology L45 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-45-10",
"lecture": "45",
"prompt": "A dog's spleen has well-demarcated wedge-shaped areas at the margin. Which group of conditions should you look for?",
"options": [
"Hypercoagulable states, splenic torsion or vasculitis",
"Bacterial endocarditis in horses only",
"Primary splenic tumors and nothing else",
"Normal postmortem change, no cause needed"
],
"correctIndex": 0,
"explanation": "Splenic infarcts form when arterial/venous flow is blocked. In dogs, marginal infarcts suggest hypercoagulable states (IMHA, hyperadrenocorticism, protein-losing disease, neoplasia), torsion or vasculitis. In pigs, marginal splenic infarcts are classic for classical swine fever.",
"topic": "Splenic infarcts",
"courseReferenceImage": "pathology-course-photos/exam4/L45/splenic-infarct.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l45-section-13",
"difficulty": "photo ID",
"source": "Pathology L45 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-45-11",
"lecture": "45",
"prompt": "A Bernese Mountain Dog has a spleen riddled with white nodules and similar masses in the lung and nodes. Which neoplasm is most likely?",
"options": [
"Cutaneous histiocytoma",
"Histiocytic sarcoma",
"Splenic nodular hyperplasia",
"Hemangiosarcoma"
],
"correctIndex": 1,
"explanation": "Histiocytic sarcoma (malignant dendritic cell/macrophage tumor) is over-represented in Bernese Mountain Dogs, flat-coated retrievers and Rottweilers; it forms multinodular white masses in spleen, lung, nodes and periarticular tissue, and is aggressive. The hemophagocytic form makes a diffusely enlarged spleen with anemia.",
"topic": "Histiocytic sarcoma",
"courseReferenceImage": "pathology-course-photos/exam4/L45/histiocytic-sarcoma-spleen.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l45-section-15",
"difficulty": "photo ID",
"source": "Pathology L45 lecture photo · original Claude question (2026-12-17)"
}
],
"46": [
{
"id": "photo-e4-46-01",
"lecture": "46",
"prompt": "A whippet is far more heavily muscled than its littermate (right), with no disease. What is the cause?",
"options": [
"Anabolic steroid administration",
"Hypothyroid myopathy with swelling",
"Myostatin mutation (inherited hypertrophy)",
"Pseudohypertrophy of muscular dystrophy"
],
"correctIndex": 2,
"explanation": "\"Bully\" whippets and Belgian Blue/Piedmontese \"double-muscled\" cattle carry loss-of-function myostatin mutations; myostatin normally limits muscle growth, so muscles hypertrophy (and in cattle there is also hyperplasia). It is not a disease lesion, although calving difficulty occurs in cattle.",
"topic": "Myostatin hypertrophy",
"courseReferenceImage": "pathology-course-photos/exam4/L46/hypertrophy-dogs.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l46-section-4",
"difficulty": "photo ID",
"source": "Pathology L46 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-46-02",
"lecture": "46",
"prompt": "A horse recovering from a long anesthesia on its side cannot rise; the down-side triceps has a pale, demarcated area of dead muscle. What caused it?",
"options": [
"Vitamin E/selenium deficiency myopathy",
"Clostridial myositis from injection",
"Ionophore toxicity from contaminated feed",
"Compression ischemia (post-anesthetic myopathy)"
],
"correctIndex": 3,
"explanation": "Prolonged recumbency compresses muscle within its fascial compartment, so pressure exceeds capillary perfusion and the muscle infarcts (post-anesthetic myopathy, downer cows). It is locally extensive on the dependent side, unlike multifocal nutritional or toxic myopathies.",
"topic": "Ischemic myopathy",
"courseReferenceImage": "pathology-course-photos/exam4/L46/ischemic-myopathy.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l46-section-5",
"difficulty": "photo ID",
"source": "Pathology L46 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-46-03",
"lecture": "46",
"prompt": "A lamb died suddenly; the opened heart has pale white streaks in the myocardium. Which deficiency is classic?",
"options": [
"Vitamin E/selenium",
"Copper and cobalt",
"Thiamine (B1)",
"Vitamin D3"
],
"correctIndex": 0,
"explanation": "Vitamin E/selenium deficiency (white muscle disease) causes oxidative myonecrosis with mineralization (pale, chalky streaks) in heart and skeletal muscle of young ruminants and foals. Cardiac lesions cause sudden death; skeletal lesions cause stiffness and recumbency.",
"topic": "Nutritional myopathy (heart)",
"courseReferenceImage": "pathology-course-photos/exam4/L46/vite-heart.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l46-section-6",
"difficulty": "photo ID",
"source": "Pathology L46 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-46-04",
"lecture": "46",
"prompt": "Horses fed a cattle ration develop sudden death and heart failure; muscles have pale streaks and histology shows necrotic fibers. Which toxin is most likely?",
"options": [
"Gossypol (cottonseed)",
"Ionophores (monensin)",
"Cantharidin (beetles)",
"Selenium excess"
],
"correctIndex": 1,
"explanation": "Ionophores (monensin, lasalocid) are feed additives for cattle and poultry; horses are extremely sensitive. They disrupt ion gradients, causing myocardial and skeletal myonecrosis and later fibrosis. Gossypol also causes cardiomyopathy (pigs, calves); cantharidin causes GI/urinary erosions.",
"topic": "Ionophore toxicosis",
"courseReferenceImage": "pathology-course-photos/exam4/L46/ionophore-muscle.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l46-section-7",
"difficulty": "photo ID",
"source": "Pathology L46 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-46-05",
"lecture": "46",
"prompt": "Urine samples collected over time from a captured wild animal darken from yellow to dark brown. What is darkening the urine?",
"options": [
"Bilirubin from acute liver failure",
"Hemoglobin from immune hemolysis",
"Myoglobin from muscle necrosis",
"Porphyrins from lead poisoning"
],
"correctIndex": 2,
"explanation": "Capture (exertional) myopathy: stress and extreme exertion cause lactic acidosis, hyperthermia and widespread rhabdomyolysis; released myoglobin colors urine dark brown and damages renal tubules (myoglobinuric nephrosis). Equine exertional rhabdomyolysis is the same process.",
"topic": "Capture/exertional myopathy",
"courseReferenceImage": "pathology-course-photos/exam4/L46/capture-myopathy.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l46-section-8",
"difficulty": "photo ID",
"source": "Pathology L46 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-46-06",
"lecture": "46",
"prompt": "A cyst full of tiny organisms sits inside a myofiber with NO inflammation around it, found at slaughter. What is the best interpretation?",
"options": [
"Trichinella — zoonotic and reportable",
"Toxoplasma — acute myositis",
"Neospora — causes abortion",
"Sarcocystis — usually incidental"
],
"correctIndex": 3,
"explanation": "Sarcocysts are common incidental findings in herbivore muscle (intermediate hosts; carnivores are definitive hosts). Without inflammation they cause no disease; degenerating cysts can trigger eosinophilic myositis. Trichinella larvae are coiled within a nurse cell; Toxoplasma/Neospora cause myositis with necrosis.",
"topic": "Sarcocysts",
"courseReferenceImage": "pathology-course-photos/exam4/L46/sarcocyst.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l46-section-9",
"difficulty": "photo ID",
"source": "Pathology L46 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-46-07",
"lecture": "46",
"prompt": "A dog has generalized weakness, muscle pain and high CK; biopsy shows lymphocytes surrounding and invading myofibers. What is the diagnosis?",
"options": [
"Immune-mediated polymyositis",
"X-linked muscular dystrophy",
"Denervation atrophy (grouped)",
"Nutritional (vitamin E) myopathy"
],
"correctIndex": 0,
"explanation": "Lymphocytes surrounding and invading muscle fibers = immune-mediated myositis (polymyositis; masticatory muscle myositis if limited to 2M fibers). Rule out infections (Toxoplasma, Neospora) and paraneoplastic causes (thymoma, lymphoma). Dystrophy shows cycles of necrosis and regeneration without lymphocytic attack.",
"topic": "Immune-mediated myositis",
"courseReferenceImage": "pathology-course-photos/exam4/L46/immune-myositis-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l46-section-10",
"difficulty": "photo ID",
"source": "Pathology L46 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-46-08",
"lecture": "46",
"prompt": "A dog has rapidly ascending flaccid paralysis but normal sensation; at necropsy no muscle or nerve lesion is found. An engorged tick is found on the neck. What is the mechanism?",
"options": [
"Borrelia from the tick inflames the nerve roots",
"Salivary neurotoxin blocks acetylcholine release",
"Tick-borne anemia starves muscle of oxygen",
"Antibodies against acetylcholine receptors"
],
"correctIndex": 1,
"explanation": "Tick paralysis (Dermacentor, Ixodes holocyclus) is a neurotoxin that impairs acetylcholine release, causing flaccid paralysis with no gross or histologic lesion. Removing the tick usually leads to rapid recovery (except I. holocyclus). Differentials: botulism, coonhound paralysis, myasthenia gravis.",
"topic": "Tick paralysis",
"courseReferenceImage": "pathology-course-photos/exam4/L46/tick.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l46-section-13",
"difficulty": "photo ID",
"source": "Pathology L46 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-46-09",
"lecture": "46",
"prompt": "A young dog has a pink, fleshy mass on the tongue; neoplastic cells are desmin and myoglobin positive with some cross-striations. What is it?",
"options": [
"Squamous cell carcinoma",
"Granular cell tumor",
"Rhabdomyosarcoma",
"Oral papilloma"
],
"correctIndex": 2,
"explanation": "Rhabdomyosarcoma is a malignant skeletal muscle tumor, often in young animals (tongue, larynx, bladder in young large-breed dogs as botryoid type); IHC: desmin, myoglobin, myogenin. Laryngeal rhabdomyoma is the benign counterpart in dogs.",
"topic": "Rhabdomyosarcoma",
"courseReferenceImage": "pathology-course-photos/exam4/L46/rhabdo-tongue.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l46-section-14",
"difficulty": "photo ID",
"source": "Pathology L46 lecture photo · original Claude question (2026-12-17)"
}
],
"47": [
{
"id": "photo-e4-47-01",
"lecture": "47",
"prompt": "A cow had an injection 2 days ago and now has a hot, crepitant swelling; muscle is dark red-black, hemorrhagic and gassy. Which disease, as opposed to blackleg?",
"options": [
"Blackleg (endogenous spores in young cattle)",
"Black disease (C. novyi in liver)",
"Enterotoxemia (C. perfringens type D)",
"Malignant edema (wound-associated clostridial myositis)"
],
"correctIndex": 3,
"explanation": "Malignant edema follows contamination of a wound or injection site by Clostridium septicum, C. chauvoei, C. sordellii, C. novyi or C. perfringens: spreading necrotizing, emphysematous cellulitis and myositis. Blackleg (C. chauvoei) arises from latent spores in muscle without a wound, typically in young well-grown cattle.",
"topic": "Malignant edema",
"courseReferenceImage": "pathology-course-photos/exam4/L47/malignant-edema.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l47-section-0",
"difficulty": "photo ID",
"source": "Pathology L47 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-47-02",
"lecture": "47",
"prompt": "A 2-week-old foal cannot nurse and is recumbent; the tongue, masseter and limb muscles are pale and chalky. Which deficiency fits?",
"options": [
"Vitamin E/selenium deficiency",
"Copper deficiency (swayback)",
"Thiamine deficiency (PEM)",
"Iodine deficiency (goiter)"
],
"correctIndex": 0,
"explanation": "Equine nutritional myodegeneration (white muscle disease) in foals from selenium-deficient areas: myonecrosis with mineralization of skeletal (including tongue and masticatory, causing dysphagia) and cardiac muscle. Steatitis can accompany it.",
"topic": "Nutritional myopathy in foals",
"courseReferenceImage": "pathology-course-photos/exam4/L47/foal-vite.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l47-section-4",
"difficulty": "photo ID",
"source": "Pathology L47 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-47-03",
"lecture": "47",
"prompt": "A horse that survived the acute illness after eating poultry feed later develops heart failure; the myocardium is pale and mottled with fibrosis. What was the toxin?",
"options": [
"White snakeroot (tremetone)",
"Monensin (ionophore)",
"Yew (taxine)",
"Oleander (cardiac glycosides)"
],
"correctIndex": 1,
"explanation": "Horses are ~10x more sensitive to monensin than cattle. Acute myocardial necrosis causes sudden death; survivors develop myocardial fibrosis and later heart failure or poor performance. Yew and oleander cause sudden cardiac death without the subacute fibrosis pattern; snakeroot causes myonecrosis too but is a plant.",
"topic": "Equine ionophore toxicosis",
"courseReferenceImage": "pathology-course-photos/exam4/L47/ionophore-horse.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l47-section-5",
"difficulty": "photo ID",
"source": "Pathology L47 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-47-04",
"lecture": "47",
"prompt": "A heavily muscled Quarter Horse has episodes of muscle fasciculation and weakness after eating alfalfa; muscles look normal at necropsy. What is the defect?",
"options": [
"Glycogen storage disease (PSSM)",
"Selenium deficiency myopathy",
"Sodium channel mutation (HYPP)",
"RYR1 mutation (malignant hyperthermia)"
],
"correctIndex": 2,
"explanation": "HYPP is an autosomal dominant sodium channel (SCN4A) mutation traced to the stallion \"Impressive\"; high-potassium feeds (alfalfa) trigger episodes of fasciculation, weakness and collapse, with no gross lesion. PSSM is a glycogen storage myopathy with exertional rhabdomyolysis.",
"topic": "HYPP",
"courseReferenceImage": "pathology-course-photos/exam4/L47/hypp-muscles.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l47-section-6",
"difficulty": "photo ID",
"source": "Pathology L47 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-47-05",
"lecture": "47",
"prompt": "A cow has a large, fluctuant swelling on the hindlimb that drains thick pus. Which bacterium is the most common cause of abscesses in cattle?",
"options": [
"Clostridium chauvoei",
"Mycobacterium bovis",
"Actinomyces bovis",
"Trueperella pyogenes"
],
"correctIndex": 3,
"explanation": "Trueperella (formerly Arcanobacterium) pyogenes is the classic pyogenic bacterium of ruminants: abscesses, liver abscesses (with Fusobacterium), mastitis, endometritis, septic arthritis. C. chauvoei causes blackleg; Actinomyces bovis causes lumpy jaw (bone).",
"topic": "Trueperella abscess",
"courseReferenceImage": "pathology-course-photos/exam4/L47/trueperella-cow.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l47-section-9",
"difficulty": "photo ID",
"source": "Pathology L47 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-47-06",
"lecture": "47",
"prompt": "A cow drools and cannot prehend; the tongue is hard and swollen, and the cut surface shows many pale pyogranulomas. Which agent is it, and how does it differ from lumpy jaw?",
"options": [
"A. lignieresii (soft tissue); lumpy jaw is bone (A. bovis)",
"A. bovis (tongue); lumpy jaw is soft tissue",
"F. necrophorum (tongue); lumpy jaw is bone",
"M. bovis (tongue); lumpy jaw is skin"
],
"correctIndex": 0,
"explanation": "Wooden tongue = Actinobacillus lignieresii (gram-negative), pyogranulomatous glossitis with sulfur granules, entering through mucosal wounds. Lumpy jaw = Actinomyces bovis (gram-positive), pyogranulomatous osteomyelitis of the mandible/maxilla. \"Actinobacillus = soft tissue, Actinomyces = bone.\"",
"topic": "Wooden tongue",
"courseReferenceImage": "pathology-course-photos/exam4/L47/wooden-tongue.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l47-section-10",
"difficulty": "photo ID",
"source": "Pathology L47 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-47-07",
"lecture": "47",
"prompt": "A goat falls over stiff when startled and recovers within seconds; there are no gross muscle lesions. What is the defect?",
"options": [
"Sodium channel mutation (HYPP)",
"Chloride channel mutation (myotonia congenita)",
"Acetylcholine receptor antibodies (myasthenia gravis)",
"Ryanodine receptor mutation (malignant hyperthermia)"
],
"correctIndex": 1,
"explanation": "\"Fainting\" (myotonic) goats inherit a muscle chloride channel (CLCN1) defect: muscle membranes stay excitable, so contraction persists (myotonia) after a startle; consciousness is normal. Muscles may be hypertrophied but have no specific lesion.",
"topic": "Myotonia congenita",
"courseReferenceImage": "pathology-course-photos/exam4/L47/fainting-goat.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l47-section-12",
"difficulty": "photo ID",
"source": "Pathology L47 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-47-08",
"lecture": "47",
"prompt": "A pig died during transport with hyperthermia and rigidity; its muscle is pale, soft and wet (exudative). What is the underlying defect?",
"options": [
"Vitamin E/selenium deficiency",
"SCN4A sodium channel mutation",
"RYR1 mutation (malignant hyperthermia)",
"Clostridial myositis from transport"
],
"correctIndex": 2,
"explanation": "Porcine stress syndrome/malignant hyperthermia: a RYR1 (halothane gene) mutation releases too much calcium in muscle under stress or halothane, causing rigidity, hyperthermia, lactic acidosis and death. Post-mortem acidification at high temperature gives pale, soft, exudative (PSE) pork.",
"topic": "Porcine stress syndrome",
"courseReferenceImage": "pathology-course-photos/exam4/L47/pss-muscle.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l47-section-14",
"difficulty": "photo ID",
"source": "Pathology L47 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-47-09",
"lecture": "47",
"prompt": "A young male Golden Retriever has progressive weakness, stiff gait and very high CK; muscles show repeated necrosis and regeneration with fibrosis. Which protein is missing?",
"options": [
"Myostatin",
"Acetylcholine receptor",
"Ryanodine receptor",
"Dystrophin"
],
"correctIndex": 3,
"explanation": "Golden Retriever muscular dystrophy is X-linked (males), caused by absent dystrophin, which anchors the muscle membrane; fibers tear with contraction, causing cycles of necrosis/regeneration, mineralization and fibrosis — the canine model of Duchenne dystrophy.",
"topic": "Muscular dystrophy",
"courseReferenceImage": "pathology-course-photos/exam4/L47/dmd-dog.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l47-section-15",
"difficulty": "photo ID",
"source": "Pathology L47 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-47-10",
"lecture": "47",
"prompt": "An older cat with chronic kidney disease has neck ventroflexion and muscle weakness; muscles look normal grossly. Which blood finding explains this?",
"options": [
"Low potassium",
"High calcium",
"Low glucose",
"High sodium"
],
"correctIndex": 0,
"explanation": "Hypokalemic polymyopathy in cats (from renal potassium loss in CKD, low-K diets, or hyperaldosteronism) causes generalized weakness with classic neck ventroflexion and high CK, usually without gross lesions. It responds to potassium supplementation.",
"topic": "Hypokalemic polymyopathy",
"courseReferenceImage": "pathology-course-photos/exam4/L47/hypokalemia-cat.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l47-section-17",
"difficulty": "photo ID",
"source": "Pathology L47 lecture photo · original Claude question (2026-12-17)"
}
],
"48": [
{
"id": "photo-e4-48-01",
"lecture": "48",
"prompt": "A joint surface shows an area where cartilage is lost and red subchondral bone is exposed (h). What is this stage of degenerative joint disease?",
"options": [
"Normal, intact articular cartilage",
"Ulceration exposing subchondral bone",
"Osteochondritis dissecans cartilage flap",
"Fibrinous arthritis with exudate"
],
"correctIndex": 1,
"explanation": "DJD progresses from fibrillation (roughened cartilage) to erosion and full-thickness ulceration exposing subchondral bone; with continued use the bone becomes polished (eburnation). Osteophytes and villous synovial hyperplasia follow. OCD is a cartilage flap in a young animal; fibrinous arthritis has fibrin exudate.",
"topic": "Degenerative joint disease",
"courseReferenceImage": "pathology-course-photos/exam4/L48/cartilage-ulcer.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l48-section-3",
"difficulty": "photo ID",
"source": "Pathology L48 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-48-02",
"lecture": "48",
"prompt": "A calf born with brachygnathia has long bones with NO marrow cavity — filled with dense bone. Which cell has failed?",
"options": [
"Osteoblasts (failure of bone formation)",
"Chondrocytes (failure of growth plate)",
"Osteoclasts (failure of bone resorption)",
"Fibroblasts (failure of collagen)"
],
"correctIndex": 2,
"explanation": "Osteopetrosis is failure of osteoclastic resorption, so primary spongiosa is not remodeled and the medullary cavity fills with bone; bones are dense but brittle, and marrow space is lost (anemia). Inherited in Angus calves; BVDV infection in utero can cause a similar lesion.",
"topic": "Osteopetrosis",
"courseReferenceImage": "pathology-course-photos/exam4/L48/osteopetrosis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l48-section-4",
"difficulty": "photo ID",
"source": "Pathology L48 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-48-03",
"lecture": "48",
"prompt": "A young puppy has multiple fractures with minimal trauma; the long bones are thin and fragile, and teeth are pink/translucent. What is the defect?",
"options": [
"Vitamin D deficiency (rickets)",
"Osteoclast failure (osteopetrosis)",
"Excess PTH (fibrous osteodystrophy)",
"Type I collagen defect (osteogenesis imperfecta)"
],
"correctIndex": 3,
"explanation": "Osteogenesis imperfecta is an inherited defect in type I collagen (COL1A1/COL1A2), the main matrix of bone, dentin, tendon and sclera: thin, fragile bones that fracture easily, plus dentinogenesis imperfecta (pink teeth). Rickets is a mineralization defect with wide physes.",
"topic": "Osteogenesis imperfecta",
"courseReferenceImage": "pathology-course-photos/exam4/L48/osteogenesis-imperfecta.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l48-section-5",
"difficulty": "photo ID",
"source": "Pathology L48 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-48-04",
"lecture": "48",
"prompt": "A Suffolk lamb has abnormally long, angular, bent limbs and a twisted spine. What is the condition?",
"options": [
"Inherited chondrodysplasia (spider lamb)",
"Lupine-induced arthrogryposis",
"Rickets (vitamin D deficiency)",
"Copper deficiency (swayback)"
],
"correctIndex": 0,
"explanation": "Spider lamb syndrome is an inherited chondrodysplasia (FGFR3 mutation) in black-faced breeds (Suffolk, Hampshire): long, angular limbs, spinal deformity and flattened sternebrae from abnormal growth cartilage. Arthrogryposis gives fixed flexed joints.",
"topic": "Spider lamb",
"courseReferenceImage": "pathology-course-photos/exam4/L48/spider-lamb.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l48-section-6",
"difficulty": "photo ID",
"source": "Pathology L48 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-48-05",
"lecture": "48",
"prompt": "In a young pig, a focus of necrotic cartilage (arrowheads) lies deep in the epiphyseal cartilage, invisible grossly. Which earliest stage of osteochondrosis is this?",
"options": [
"Osteochondrosis manifesta",
"Osteochondrosis latens",
"Osteochondritis dissecans",
"Degenerative joint disease"
],
"correctIndex": 1,
"explanation": "Osteochondrosis starts with ischemic necrosis of growth cartilage when its blood supply fails: latens = microscopic focus only; manifesta = visible delay of ossification (retained cartilage); dissecans = a cleft reaches the surface and forms a flap (joint mouse).",
"topic": "Osteochondrosis latens",
"courseReferenceImage": "pathology-course-photos/exam4/L48/oc-latens-histo.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l48-section-7",
"difficulty": "photo ID",
"source": "Pathology L48 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-48-06",
"lecture": "48",
"prompt": "A young, fast-growing Thoroughbred has symmetric hindlimb ataxia worse than forelimb; cervical vertebrae are malformed and narrow the canal. What is the diagnosis?",
"options": [
"Equine protozoal myeloencephalitis",
"Equine degenerative myeloencephalopathy",
"Cervical vertebral stenotic myelopathy (wobbler)",
"Equine herpesvirus myeloencephalopathy"
],
"correctIndex": 2,
"explanation": "Wobbler syndrome: malformation, malarticulation and stenosis of cervical vertebrae compress the spinal cord (focal myelomalacia at the site). Seen in young fast-growing horses (developmental orthopedic disease) and large dogs (Great Dane, Doberman). EPM is asymmetric; EDM is diffuse degeneration without compression.",
"topic": "Wobbler syndrome",
"courseReferenceImage": "pathology-course-photos/exam4/L48/wobbler-vertebrae.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l48-section-10",
"difficulty": "photo ID",
"source": "Pathology L48 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-48-07",
"lecture": "48",
"prompt": "A dog has warm, swollen distal limbs; the bones have rough, palisading periosteal new bone along the diaphyses. Where should you look for the cause?",
"options": [
"The pituitary (growth hormone tumor)",
"The parathyroids (chief cell adenoma)",
"The kidneys (chronic renal failure)",
"The thorax (lung tumor or other mass)"
],
"correctIndex": 3,
"explanation": "Hypertrophic osteopathy is periosteal new bone on the distal limbs secondary to a thoracic (or sometimes abdominal) mass — lung tumors, metastases, abscesses, Spirocerca. It resolves if the mass is removed. Hypertrophic OsteoDYSTROPHY is a different, metaphyseal disease of young large-breed dogs.",
"topic": "Hypertrophic osteopathy",
"courseReferenceImage": "pathology-course-photos/exam4/L48/hypertrophic-osteopathy.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l48-section-11",
"difficulty": "photo ID",
"source": "Pathology L48 lecture photo · original Claude question (2026-12-17)"
}
],
"49": [
{
"id": "photo-e4-49-01",
"lecture": "49",
"prompt": "An old, poorly fed ewe has vertebrae with thin cortices and sparse, thin trabeculae, but the bone that remains is normally mineralized. What is this?",
"options": [
"Osteoporosis (reduced bone mass, normal mineralization)",
"Osteomalacia (poorly mineralized osteoid)",
"Osteopetrosis (excess bone)",
"Fibrous osteodystrophy (bone replaced by fibrous tissue)"
],
"correctIndex": 0,
"explanation": "Osteoporosis/osteopenia = less bone of normal composition (starvation, protein deficiency, disuse, aging, copper deficiency, glucocorticoids). Osteomalacia/rickets = inadequate mineralization; fibrous osteodystrophy = PTH-driven resorption with fibrous replacement.",
"topic": "Osteoporosis",
"courseReferenceImage": "pathology-course-photos/exam4/L49/osteoporosis-vertebra.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-0",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-02",
"lecture": "49",
"prompt": "A lamb with tail docking wounds develops hind-limb paresis; a vertebral body contains a necrotic, purulent focus compressing the cord. How did bacteria most likely reach the bone?",
"options": [
"Direct spread from the intestine",
"Hematogenous spread (bacteremia) to the vertebral body",
"Ascending along the spinal nerves",
"Penetration from the skin over the spine"
],
"correctIndex": 1,
"explanation": "Vertebral osteomyelitis in young animals is usually hematogenous (from navel ill, tail docking, castration or other bacteremia; often Trueperella pyogenes in ruminants). Bacteria lodge in the slow-flowing vascular loops of the vertebral body; the abscess can compress the spinal cord.",
"topic": "Vertebral osteomyelitis",
"courseReferenceImage": "pathology-course-photos/exam4/L49/vertebral-osteomyelitis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-3",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-03",
"lecture": "49",
"prompt": "An old dog has a firm, nodular mass on the skull; on cut section it is multilobulated and gritty. What is the tumor?",
"options": [
"Osteosarcoma of the skull",
"Craniomandibular osteopathy",
"Multilobular tumor of bone",
"Osteoma (benign, smooth)"
],
"correctIndex": 2,
"explanation": "Multilobular tumor of bone arises on flat bones of the skull (calvaria, zygomatic arch) of older medium-large dogs; it is lobulated with cartilage and bone matrix, grows slowly and invades locally; it may metastasize to lungs late. CMO is a non-neoplastic proliferation in young terriers.",
"topic": "Multilobular tumor of bone",
"courseReferenceImage": "pathology-course-photos/exam4/L49/mlo-skull.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-7",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-04",
"lecture": "49",
"prompt": "A dog with chronic unilateral nasal discharge has a lobulated, glistening mass filling the nasal cavity. Histology shows neoplastic cartilage. Which mesenchymal nasal tumor is most common?",
"options": [
"Osteosarcoma",
"Fibrosarcoma",
"Hemangiosarcoma",
"Chondrosarcoma"
],
"correctIndex": 3,
"explanation": "Chondrosarcoma is the most common mesenchymal tumor of the canine nasal cavity (carcinoma is the most common overall). It is locally destructive, recurs, and metastasizes late. Chondrosarcomas also arise on flat bones (ribs, pelvis) and in sheep.",
"topic": "Nasal chondrosarcoma",
"courseReferenceImage": "pathology-course-photos/exam4/L49/chondrosarcoma-nasal.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-8",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-05",
"lecture": "49",
"prompt": "A young horse has a firm, well-demarcated, expansile mass of the rostral mandible. Which benign tumor is typical here?",
"options": [
"Ossifying fibroma",
"Osteosarcoma",
"Squamous cell carcinoma",
"Ameloblastoma"
],
"correctIndex": 0,
"explanation": "Ossifying fibroma is a benign fibro-osseous tumor of the rostral mandible of young horses: fibrous stroma with spicules of woven bone rimmed by osteoblasts. It is expansile but well circumscribed, unlike osteosarcoma or SCC.",
"topic": "Ossifying fibroma",
"courseReferenceImage": "pathology-course-photos/exam4/L49/ossifying-fibroma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-9",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-06",
"lecture": "49",
"prompt": "A calf with an infected navel has a swollen, hot joint containing thick pus with synovial proliferation and eroded cartilage. What is the most likely route of infection?",
"options": [
"Inherited joint malformation of calves",
"Hematogenous from the umbilicus (joint ill)",
"Immune-mediated (type III) polyarthritis",
"Degenerative joint disease from overuse"
],
"correctIndex": 1,
"explanation": "Septic (suppurative) polyarthritis in neonates usually comes from bacteremia after omphalitis or failure of passive transfer (\"joint ill\"): Trueperella, E. coli, Streptococcus, Erysipelothrix in pigs. Pus and cartilage erosion distinguish it from non-infectious arthritis.",
"topic": "Suppurative arthritis",
"courseReferenceImage": "pathology-course-photos/exam4/L49/suppurative-arthritis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-12",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-07",
"lecture": "49",
"prompt": "An old bull has bony spurs bridging the ventral margins of several lumbar vertebrae. What is this lesion?",
"options": [
"Discospondylitis",
"Vertebral osteomyelitis",
"Ankylosing spondylosis",
"Multiple myeloma"
],
"correctIndex": 2,
"explanation": "Spondylosis deformans/ankylosing spondylosis: degenerative osteophytes form at the ventral and lateral margins of vertebral bodies and can fuse them (common in old bulls and dogs). It is usually non-inflammatory and often incidental, though fractures of bridges or nerve impingement can cause pain.",
"topic": "Spondylosis",
"courseReferenceImage": "pathology-course-photos/exam4/L49/ankylosing-spondylosis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-15",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-08",
"lecture": "49",
"prompt": "A 5-month-old West Highland White Terrier has painful jaws and can barely open its mouth; there is thick, irregular periosteal bone on the mandible and tympanic bullae. What is it?",
"options": [
"Multilobular tumor of bone",
"Renal secondary hyperparathyroidism",
"Masticatory muscle myositis",
"Craniomandibular osteopathy"
],
"correctIndex": 3,
"explanation": "Craniomandibular osteopathy is a bilateral, symmetric, self-limiting proliferation of periosteal bone on the mandible and skull of young terriers (Westie, Scottie, Cairn), often regressing after growth stops. Rubber jaw (renal hyperparathyroidism) makes bones soft and fibrous instead.",
"topic": "Craniomandibular osteopathy",
"courseReferenceImage": "pathology-course-photos/exam4/L49/cmo-skull.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-16",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-09",
"lecture": "49",
"prompt": "A 9-month-old German Shepherd has shifting-leg lameness and pain on long-bone palpation. Bones show increased densities in the medullary cavity (arrows). What is the diagnosis?",
"options": [
"Panosteitis",
"Hypertrophic osteodystrophy",
"Osteosarcoma",
"Hypertrophic osteopathy"
],
"correctIndex": 0,
"explanation": "Panosteitis (\"growing pains\") in young large-breed dogs: fat in the medullary cavity is replaced by fibrous tissue and woven bone, giving patchy medullary density; lameness shifts between legs and resolves with age. HOD affects metaphyses; HO affects periosteum; osteosarcoma is destructive and in older dogs.",
"topic": "Panosteitis",
"courseReferenceImage": "pathology-course-photos/exam4/L49/panosteitis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-18",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-10",
"lecture": "49",
"prompt": "A small-breed dog under 1 year old has progressive hindlimb lameness; one femoral head is collapsed and misshapen (right) compared with normal. What is the mechanism?",
"options": [
"Hip dysplasia from joint laxity",
"Ischemic necrosis of the femoral head",
"Septic arthritis of the hip",
"Osteosarcoma of the proximal femur"
],
"correctIndex": 1,
"explanation": "Legg–Calvé–Perthes disease: loss of blood supply to the femoral capital epiphysis in young toy/small breeds causes osteonecrosis, collapse and deformity, then DJD. Hip dysplasia is a large-breed laxity disorder with a shallow acetabulum and secondary DJD.",
"topic": "Legg–Calvé–Perthes",
"courseReferenceImage": "pathology-course-photos/exam4/L49/lcp-femoral-head.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-20",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-11",
"lecture": "49",
"prompt": "In this bone, a fragment of dead bone is separated from living bone by a zone of granulation tissue/pus. What is the fragment called, and what surrounds it if new bone forms around it?",
"options": [
"Involucrum; sequestrum",
"Osteophyte; enthesophyte",
"Sequestrum; involucrum",
"Callus; cloaca"
],
"correctIndex": 2,
"explanation": "A sequestrum is avascular dead bone separated from viable bone (common after trauma or osteomyelitis); new reactive bone that forms around it is the involucrum, and a draining channel through it is a cloaca. Sequestra must usually be removed for healing.",
"topic": "Sequestrum",
"courseReferenceImage": "pathology-course-photos/exam4/L49/sequestrum.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-21",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-12",
"lecture": "49",
"prompt": "A newborn calf has fixed, contracted, twisted limbs. Which group of causes should you consider?",
"options": [
"Vitamin E/selenium deficiency after birth",
"Septic arthritis acquired after birth",
"Rickets from vitamin D deficiency",
"In utero viruses, teratogenic plants or genetics"
],
"correctIndex": 3,
"explanation": "Arthrogryposis (congenital joint contracture) results from reduced fetal movement — often from fetal neuromuscular damage by in utero viruses (Akabane, Cache Valley, Schmallenberg, bluetongue), teratogenic plants (lupine alkaloids — \"crooked calf\"), or inherited defects. It is present at birth.",
"topic": "Arthrogryposis",
"courseReferenceImage": "pathology-course-photos/exam4/L49/arthrogryposis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-22",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-13",
"lecture": "49",
"prompt": "A horse on a diet of grain and oxalate-rich grass has bilateral swelling of the facial bones. Which mechanism?",
"options": [
"Nutritional secondary hyperparathyroidism",
"Primary hyperparathyroidism (adenoma)",
"Vitamin A toxicity (hyperostosis)",
"Osteosarcoma of the maxilla"
],
"correctIndex": 0,
"explanation": "Bighead: diets high in phosphorus (grain, bran) or oxalates (tropical grasses binding calcium) lower calcium absorption, so PTH rises and bone is resorbed and replaced by fibrous tissue, especially the facial bones (fibrous osteodystrophy). The dog equivalent is rubber jaw from renal disease.",
"topic": "Bighead (fibrous osteodystrophy)",
"courseReferenceImage": "pathology-course-photos/exam4/L49/bighead-horse.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-23",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-14",
"lecture": "49",
"prompt": "A young dog has a bony projection near a long-bone metaphysis with a cap of hyaline cartilage. What is the lesion, and when does it usually stop growing?",
"options": [
"Osteosarcoma; keeps growing and metastasizes",
"Osteochondroma; stops at skeletal maturity",
"Enthesophyte; grows with joint instability",
"Fracture callus; stops after healing"
],
"correctIndex": 1,
"explanation": "Osteochondroma (cartilaginous exostosis) is a developmental bony projection capped by cartilage that grows by endochondral ossification in young animals and stops at skeletal maturity (in cats, osteochondromatosis is linked to FeLV and keeps growing in adults). Malignant transformation is rare.",
"topic": "Osteochondroma",
"courseReferenceImage": "pathology-course-photos/exam4/L49/osteochondroma.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-25",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-15",
"lecture": "49",
"prompt": "A 6-week-old pig had fever and lameness; joints, pleura, pericardium and peritoneum are covered in yellow fibrin, and there is meningitis. Which agent is most likely?",
"options": [
"Erysipelothrix rhusiopathiae",
"Mycoplasma hyorhinis only",
"Glaesserella (Haemophilus) parasuis",
"Streptococcus suis only"
],
"correctIndex": 2,
"explanation": "Glässer's disease (G. parasuis): fibrinous polyserositis, polyarthritis and meningitis in nursery pigs after stress or weaning. Mycoplasma hyorhinis and S. suis can cause similar serositis/arthritis (important differentials); erysipelas causes arthritis with diamond skin lesions and endocarditis.",
"topic": "Glässer's disease",
"courseReferenceImage": "pathology-course-photos/exam4/L49/fibrinous-arthritis.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-33",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-16",
"lecture": "49",
"prompt": "Dairy calves with pneumonia also have swollen carpi; the joints contain fibrinous-caseous exudate. Which agent links the pneumonia and arthritis?",
"options": [
"Mannheimia haemolytica",
"Histophilus somni only",
"Trueperella pyogenes only",
"Mycoplasma bovis"
],
"correctIndex": 3,
"explanation": "Mycoplasma bovis causes chronic caseonecrotic bronchopneumonia, arthritis (fibrinous to caseous), otitis media and mastitis in calves; it responds poorly to many antibiotics (no cell wall). Mannheimia causes fibrinous bronchopneumonia without arthritis.",
"topic": "Mycoplasma bovis arthritis",
"courseReferenceImage": "pathology-course-photos/exam4/L49/mycoplasma-bovis-joint.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-34",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-17",
"lecture": "49",
"prompt": "An adult goat has enlarged carpi (\"big knee\") and poor condition; the synovium is villous with \"rice grain\" fibrin bodies. Which virus?",
"options": [
"Caprine arthritis-encephalitis virus",
"Bluetongue virus (orbivirus)",
"Mycoplasma mycoides subsp. capri",
"Chlamydia pecorum (polyarthritis)"
],
"correctIndex": 0,
"explanation": "CAE (small ruminant lentivirus) causes chronic lymphoplasmacytic arthritis and carpal hygroma in adult goats, leukoencephalomyelitis in kids, interstitial pneumonia and indurative mastitis (\"hard udder\"). Spread mainly via colostrum and milk.",
"topic": "CAE arthritis",
"courseReferenceImage": "pathology-course-photos/exam4/L49/cae-big-knee.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-35",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-18",
"lecture": "49",
"prompt": "A toy-breed dog has intermittent skipping lameness; the distal femur shows a shallow trochlear groove. What is the likely condition?",
"options": [
"Cranial cruciate ligament rupture",
"Medial patellar luxation",
"Osteochondritis dissecans of the stifle",
"Legg–Calvé–Perthes disease"
],
"correctIndex": 1,
"explanation": "Medial patellar luxation in small/toy breeds is associated with a shallow trochlear groove and limb malalignment; the patella slides out of the groove causing skipping lameness and secondary DJD. Lateral luxation is more common in large breeds.",
"topic": "Patellar luxation",
"courseReferenceImage": "pathology-course-photos/exam4/L49/luxating-patella.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-39",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-19",
"lecture": "49",
"prompt": "A large-breed dog's femoral head is flattened and eroded with osteophytes at its margins. What is the underlying disorder?",
"options": [
"Legg–Calvé–Perthes disease",
"Septic arthritis of the hip",
"Hip dysplasia with secondary DJD",
"Osteosarcoma of the femoral head"
],
"correctIndex": 2,
"explanation": "Canine hip dysplasia is a polygenic developmental laxity of the coxofemoral joint (with environmental factors like rapid growth); subluxation leads to abnormal wear, a shallow acetabulum, flattened femoral head, cartilage erosion and osteophytes (secondary DJD).",
"topic": "Hip dysplasia",
"courseReferenceImage": "pathology-course-photos/exam4/L49/hip-dysplasia.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-40",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-20",
"lecture": "49",
"prompt": "A dog in the southern US that ate a Gulf Coast tick has fever, muscle pain and long bones with rough periosteal new bone. Which agent?",
"options": [
"Ehrlichia canis",
"Babesia gibsoni",
"Leishmania infantum",
"Hepatozoon americanum"
],
"correctIndex": 3,
"explanation": "American canine hepatozoonosis is acquired by ingesting the Gulf Coast tick (Amblyomma maculatum): pyogranulomatous myositis around cysts in muscle, extreme neutrophilia, and periosteal proliferation of long bones. Ehrlichia and Babesia are blood-borne by tick bite without this bone lesion.",
"topic": "Hepatozoon americanum",
"courseReferenceImage": "pathology-course-photos/exam4/L49/hepatozoonosis-periosteal.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-41",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
},
{
"id": "photo-e4-49-21",
"lecture": "49",
"prompt": "A newborn piglet has swollen, thick forelimbs; long bones have thickened periosteal bone with edema. What is the condition?",
"options": [
"Congenital cortical hyperostosis",
"Rickets (vitamin D deficiency)",
"Osteopetrosis (osteoclast failure)",
"Septic polyarthritis (joint ill)"
],
"correctIndex": 0,
"explanation": "Congenital cortical hyperostosis (\"thick legs\") is an inherited disease of newborn pigs with periosteal new bone and subcutaneous edema of the forelimbs; piglets often die or are crushed. Rickets and osteopetrosis affect growth plates and marrow, not periosteum.",
"topic": "Congenital cortical hyperostosis",
"courseReferenceImage": "pathology-course-photos/exam4/L49/thick-legs-piglet.jpg",
"figureCaption": "Lecture photo — the caption is shown after you answer.",
"verifiedImage": true,
"needsFigure": true,
"atlasCard": "vpq-path-l49-section-44",
"difficulty": "photo ID",
"source": "Pathology L49 lecture photo · original Claude question (2026-12-17)"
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
window.VPQ_PATH_EXAM4_PHOTO_QUESTIONS={questions:QS,apply,count:Object.values(QS).reduce((a,l)=>a+l.length,0)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else setTimeout(apply,0);
window.addEventListener('load',apply);
})();
