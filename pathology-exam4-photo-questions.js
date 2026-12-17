/* Exam 4 (L42–49) photo questions for atlas topics that had no photo question yet (Phase 3 of the pathology coverage plan).
   Part 1: L42–45 (endocrine, hemolymphatic). Adds to the "Photo ID (lecture photos)" section of each lecture in the MCQ center. */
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
