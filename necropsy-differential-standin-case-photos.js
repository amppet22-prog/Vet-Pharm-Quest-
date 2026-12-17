/* Stand-in lecture photos for Necropsy Differential cases with no lecture photo of their own disease.
   Each is a GENERAL example of the lesion type (e.g. malacia, axonal degeneration, denervation atrophy) or of the
   cause, and every caption says "General example (not this patient)". Requested by the owner (Dec 2026).
   Captions stay hidden until the comparison phase; histology stays hidden until the next clue.
   Loads after necropsy-differential-supplemental-cases.js, which resets supplemental entries. Merges, never replaces. */
(function(){
const ADD={
"n69-white-matter": [
{
"url": "pathology-course-photos/exam1/L5/malacia-brain-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam1/L5/malacia-brain-histo.jpg",
"caption": "General example (not this patient) — malacia: liquefied CNS tissue leaves pale, empty spaces (wm = white matter). The same process softens cerebral white matter here.",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L5 lecture PDF · slide/page 18 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"n69-centaurea": [
{
"url": "pathology-course-photos/exam1/L5/malacia-brain-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam1/L5/malacia-brain-histo.jpg",
"caption": "General example (not this patient) — malacia: liquefied CNS tissue leaves pale, empty spaces. Here it is bilateral and confined to specific nuclei.",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L5 lecture PDF · slide/page 18 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"exam7-navle-n4": [
{
"url": "pathology-course-photos/exam1/L5/malacia-brain-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam1/L5/malacia-brain-histo.jpg",
"caption": "General example (not this patient) — malacia: liquefied CNS tissue leaves pale, empty spaces. Here it is bilateral and confined to specific nuclei.",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L5 lecture PDF · slide/page 18 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"exam7-navle-n3": [
{
"url": "pathology-course-photos/exam1/L3/red-dead-neurons.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam1/L3/red-dead-neurons.jpg",
"caption": "General example (not this patient) — ischemic \"red dead\" neurons — shrunken, hypereosinophilic, angular (arrows). Laminar cortical necrosis is made of these.",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L3 lecture PDF · slide/page 20 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"n69-selenium-pig": [
{
"url": "pathology-course-photos/exam7/L67/neuronal-necrosis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L67/neuronal-necrosis.jpg",
"caption": "General example (not this patient) — \"red dead\" (necrotic) neurons (arrows). In this case they are in the ventral horns of the spinal cord.",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L67 lecture PDF · slide/page 27 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"n69-edm": [
{
"url": "pathology-course-photos/exam7/L67/wallerian.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L67/wallerian.jpg",
"caption": "General example (not this patient) — axonal spheroids (arrows) — swollen degenerating axons, the hallmark of neuroaxonal dystrophy and axonal degeneration.",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L67 lecture PDF · slide/page 28 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"n69-degenerative-myelo": [
{
"url": "pathology-course-photos/exam7/L67/demyelination.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L67/demyelination.jpg",
"caption": "General example (not this patient) — spinal cord white matter with vacuolated, degenerate tracts (arrows).",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L67 lecture PDF · slide/page 30 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"n69-wobbler": [
{
"url": "pathology-course-photos/exam7/L67/wallerian.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L67/wallerian.jpg",
"caption": "General example (not this patient) — axonal degeneration with spheroids (arrows) — what chronic compression does to white-matter tracts.",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L67 lecture PDF · slide/page 28 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"n69-copper-deficiency": [
{
"url": "pathology-course-photos/exam7/L67/demyelination.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L67/demyelination.jpg",
"caption": "General example (not this patient) — spinal cord white matter with vacuolated, poorly myelinated tracts (arrows).",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L67 lecture PDF · slide/page 30 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"n69-emnd": [
{
"url": "pathology-course-photos/exam4/L46/atrophy-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L46/atrophy-histo.jpg",
"caption": "General example (not this patient) — denervation atrophy — small, angular muscle fibers (arrow) among normal fibers.",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L46 lecture PDF · slide/page 14 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"n70-acute-polyrad": [
{
"url": "pathology-course-photos/exam7/L67/wallerian.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L67/wallerian.jpg",
"caption": "General example (not this patient) — axonal degeneration with spheroids (arrows), as seen in damaged nerve roots.",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L67 lecture PDF · slide/page 28 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"exam7-navle-n10": [
{
"url": "pathology-course-photos/exam7/L67/wallerian.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L67/wallerian.jpg",
"caption": "General example (not this patient) — axonal degeneration with spheroids (arrows), as seen in damaged nerve roots.",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L67 lecture PDF · slide/page 28 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"n70-salinomycin": [
{
"url": "pathology-course-photos/exam7/L67/wallerian.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L67/wallerian.jpg",
"caption": "General example (not this patient) — primary axonal degeneration with spheroids (arrows).",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L67 lecture PDF · slide/page 28 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"n70-vincristine": [
{
"url": "pathology-course-photos/exam7/L67/wallerian.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L67/wallerian.jpg",
"caption": "General example (not this patient) — distal axonal degeneration with spheroids (arrows).",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L67 lecture PDF · slide/page 28 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"n70-neurotmesis": [
{
"url": "pathology-course-photos/exam7/L67/wallerian.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L67/wallerian.jpg",
"caption": "General example (not this patient) — Wallerian degeneration of the distal nerve segment — axonal spheroids (arrows).",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L67 lecture PDF · slide/page 28 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"n70-vitamin-a": [
{
"url": "pathology-course-photos/exam7/L67/wallerian.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L67/wallerian.jpg",
"caption": "General example (not this patient) — Wallerian degeneration — axonal spheroids (arrows), as in a compressed optic nerve.",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L67 lecture PDF · slide/page 28 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"n69-srma": [
{
"url": "pathology-course-photos/exam2/L18/vasculitis-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam2/L18/vasculitis-histo.jpg",
"caption": "General example (not this patient) — vasculitis — fibrinoid necrosis of the vessel wall with neutrophils.",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L18 lecture PDF · slide/page 30 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"newx-bird-lead": [
{
"url": "pathology-course-photos/exam3/L32/lead-inclusions.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L32/lead-inclusions.jpg",
"caption": "General example (not this patient) — lead toxicosis — acid-fast intranuclear inclusions in renal tubular epithelium (arrow).",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L32 lecture PDF · slide/page 29 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"r77-neospora": [
{
"url": "pathology-course-photos/exam7/L76/bohv-fetus.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L76/bohv-fetus.jpg",
"caption": "General example (not this patient) — an autolyzed aborted bovine fetus. Many infectious abortions look like this, with no specific gross lesion.",
"prompt": "General example photo, not this patient. Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L76 lecture PDF · slide/page 33 · general example, not this patient",
"type": "gross",
"lecturePhoto": true,
"standIn": true
}
],
"r76-feline-mammary-ca": [
{
"url": "pathology-course-photos/exam2/L26/mammary-carcinoma-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam2/L26/mammary-carcinoma-histo.jpg",
"caption": "General example (not this patient) — poorly differentiated mammary adenocarcinoma (dog) — atypical epithelial cells, mitoses.",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L26 lecture PDF · slide/page 40 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"s74-ten": [
{
"url": "pathology-course-photos/exam7/L74/sjs-horse.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L74/sjs-horse.jpg",
"caption": "General example (not this patient) — severe sloughing and necrotizing skin lesions (horse) — the SJS/TEN spectrum.",
"prompt": "General example photo, not this patient. What do you see in this animal? Describe it before committing.",
"credit": "L74 lecture PDF · slide/page 20 · general example, not this patient",
"type": "clinical",
"lecturePhoto": true,
"standIn": true
}
],
"s74-herda": [
{
"url": "pathology-course-photos/exam1/L13/collagen-disorder-dog.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam1/L13/collagen-disorder-dog.jpg",
"caption": "General example (not this patient) — dog with a collagen disorder — fragile skin that tears easily.",
"prompt": "General example photo, not this patient. What do you see in this animal? Describe it before committing.",
"credit": "L13 lecture PDF · slide/page 20 · general example, not this patient",
"type": "clinical",
"lecturePhoto": true,
"standIn": true
}
],
"s71-seasonal-flank": [
{
"url": "pathology-course-photos/exam7/L71/alopecia-dog.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L71/alopecia-dog.jpg",
"caption": "General example (not this patient) — non-inflammatory alopecia (dog).",
"prompt": "General example photo, not this patient. What do you see in this animal? Describe it before committing.",
"credit": "L71 lecture PDF · slide/page 29 · general example, not this patient",
"type": "clinical",
"lecturePhoto": true,
"standIn": true
}
],
"s72-ehv3": [
{
"url": "pathology-course-photos/exam1/L2/ballooning-keratinocytes.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam1/L2/ballooning-keratinocytes.jpg",
"caption": "General example (not this patient) — ballooning degeneration of keratinocytes with viral inclusions (arrows), typical of herpesvirus and other epitheliotropic viruses.",
"prompt": "General example photo, not this patient. Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L2 lecture PDF · slide/page 23 · general example, not this patient",
"type": "histology",
"lecturePhoto": true,
"standIn": true
}
],
"practice5-smoke-trachea": [
{
"url": "pathology-course-photos/exam1/L8/anthracosis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam1/L8/anthracosis.jpg",
"caption": "General example (not this patient) — anthracosis — black inhaled carbon in lung and in macrophages.",
"prompt": "General example photo, not this patient. Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L8 lecture PDF · slide/page 35 · general example, not this patient",
"type": "gross",
"lecturePhoto": true,
"standIn": true
}
],
"newx-guineapig-scurvy": [
{
"url": "pathology-course-photos/exam1/L13/guinea-pig-hemarthrosis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam1/L13/guinea-pig-hemarthrosis.jpg",
"caption": "General example (not this patient) — guinea pig hemarthrosis from vitamin C deficiency.",
"prompt": "General example photo, not this patient. Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L13 lecture PDF · slide/page 18 · general example, not this patient",
"type": "gross",
"lecturePhoto": true,
"standIn": true
}
],
"newx-lizard-bone": [
{
"url": "pathology-course-photos/exam4/L49/rubber-jaw-dog.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L49/rubber-jaw-dog.jpg",
"caption": "General example (not this patient) — \"rubber jaw\" in a dog — fibrous osteodystrophy from secondary hyperparathyroidism (renal cause in this dog).",
"prompt": "General example photo, not this patient. Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L49 lecture PDF · slide/page 8 · general example, not this patient",
"type": "gross",
"lecturePhoto": true,
"standIn": true
},
{
"url": "pathology-course-photos/exam4/L49/fod-skull.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L49/fod-skull.jpg",
"caption": "General example (not this patient) — fibrous osteodystrophy — thickened facial bones.",
"prompt": "General example photo, not this patient. Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L49 lecture PDF · slide/page 8 · general example, not this patient",
"type": "gross",
"lecturePhoto": true,
"standIn": true
}
]
};
const I=window.VPQ_NECROPSY_DIFFERENTIAL_IMAGES=window.VPQ_NECROPSY_DIFFERENTIAL_IMAGES||{};
for(const id of Object.keys(ADD)){
  const d=I[id]||(I[id]={images:[],links:[]});d.images=d.images||[];
  for(const p of ADD[id])if(!d.images.some(x=>(x.url||x.file)===p.url))d.images.push(p);
}
window.VPQ_NECROPSY_CASE_STANDIN_PHOTOS={count:Object.keys(ADD).length,ids:Object.keys(ADD)};
})();
