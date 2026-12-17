/* Phase 4: lecture photos for Necropsy Differential cases that still had no image (Dec 2026 re-check).
   Each photo is a course/atlas photo of the SAME lesion or disease (not this simulated patient); captions say so where the species differs.
   Captions stay hidden until the comparison phase; histology/cytology stay hidden until the next clue.
   Merges into VPQ_NECROPSY_DIFFERENTIAL_IMAGES without replacing existing images or links. */
(function(){
const ADD={
"n31-renal-infarct": [
{
"url": "pathology-course-photos/exam3/L31/acute-infarct-red.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L31/acute-infarct-red.jpg",
"caption": "Acute renal infarct — swollen, dark red wedge with its base at the capsule.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L31 lecture PDF · slide/page 35",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam3/L31/acute-infarct-pale.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L31/acute-infarct-pale.jpg",
"caption": "Subacute renal infarcts — pale wedges with a red hyperemic rim (arrows).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L31 lecture PDF · slide/page 35",
"type": "gross",
"lecturePhoto": true
}
],
"n32-ethylene-glycol": [
{
"url": "pathology-course-photos/exam3/L32/eg-kidneys.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L32/eg-kidneys.jpg",
"caption": "Ethylene glycol — slightly swollen, pale kidneys.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L32 lecture PDF · slide/page 34",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam3/L32/eg-cut.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L32/eg-cut.jpg",
"caption": "Ethylene glycol — pale yellow radial streaks (crystals) at the corticomedullary junction.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L32 lecture PDF · slide/page 34",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam3/L32/oxalate-polarized.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L32/oxalate-polarized.jpg",
"caption": "Polarized light — birefringent calcium oxalate crystals in tubules.",
"prompt": "Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L32 lecture PDF · slide/page 35",
"type": "histology",
"lecturePhoto": true
}
],
"n33-pyelonephritis": [
{
"url": "pathology-course-photos/exam3/L33/pyelo-acute.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L33/pyelo-acute.jpg",
"caption": "Acute pyelonephritis — pus in the pelvis with red-grey radial streaks in the medulla.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L33 lecture PDF · slide/page 8",
"type": "gross",
"lecturePhoto": true
}
],
"n33-cat-fip": [
{
"url": "pathology-course-photos/exam3/L33/fip-kidney.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L33/fip-kidney.jpg",
"caption": "FIP — multiple irregular, pale grey, bulging subcapsular cortical foci (pyogranulomas).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L33 lecture PDF · slide/page 18",
"type": "gross",
"lecturePhoto": true
}
],
"n70-axonotmesis": [
{
"url": "pathology-course-photos/exam7/L67/wallerian.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L67/wallerian.jpg",
"caption": "Wallerian degeneration — axonal spheroids and digestion chambers distal to the injury (arrows).",
"prompt": "Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L67 lecture PDF · slide/page 28",
"type": "histology",
"lecturePhoto": true
}
],
"exam7-navle-i3": [
{
"url": "pathology-course-photos/exam1/L6/cerebellar-hypoplasia.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam1/L6/cerebellar-hypoplasia.jpg",
"caption": "Cerebellar hypoplasia — small cerebellum (bottom) vs normal (top). Lecture photo; same lesion, not necessarily a calf.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L6 lecture PDF · slide/page 14",
"type": "gross",
"lecturePhoto": true
}
],
"exam7-navle-s7": [
{
"url": "pathology-course-photos/exam7/L73/demodex-mite.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/demodex-mite.jpg",
"caption": "Demodex mite (cigar-shaped) on a deep skin scraping.",
"prompt": "Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L73 lecture PDF · slide/page 5",
"type": "cytology",
"lecturePhoto": true
}
],
"practice5-pulmonary-hemosiderosis": [
{
"url": "pathology-course-photos/exam5/L56/chronic-congestion.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L56/chronic-congestion.jpg",
"caption": "Chronic pulmonary congestion — patchy red-brown lung; inset: hemosiderin-laden \"heart failure cells\".",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L56 lecture PDF · slide/page 12",
"type": "gross",
"lecturePhoto": true
}
],
"s73-zinc-type2": [
{
"url": "pathology-course-photos/exam7/L73/zinc-dog.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/zinc-dog.jpg",
"caption": "Zinc-responsive dermatosis — crusting around the eyes (lecture photo shows the periocular pattern; the case puppy has the diet-related form).",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L73 lecture PDF · slide/page 35",
"type": "clinical",
"lecturePhoto": true
}
],
"s74-em": [
{
"url": "pathology-course-photos/exam2/L18/erythema-multiforme.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam2/L18/erythema-multiforme.jpg",
"caption": "Erythema multiforme — multifocal to coalescing red target lesions (dog).",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L18 lecture PDF · slide/page 39",
"type": "clinical",
"lecturePhoto": true
}
],
"supp-path-10": [
{
"url": "pathology-course-photos/exam2/L29/insulinoma-gross.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam2/L29/insulinoma-gross.jpg",
"caption": "Insulinoma — small pancreatic nodules on slices.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L29 lecture PDF · slide/page 10",
"type": "gross",
"lecturePhoto": true
}
],
"published-ct-9437-boxer-sertoli": [
{
"url": "pathology-course-photos/exam7/L75/sertoli-cystic.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L75/sertoli-cystic.jpg",
"caption": "Sertoli cell tumor — white, firm, lobulated testicular mass with a cystic area.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L75 lecture PDF · slide/page 24",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L75/sertoli-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L75/sertoli-histo.jpg",
"caption": "Sertoli cell tumor — elongated cells palisading along fibrous septa.",
"prompt": "Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L75 lecture PDF · slide/page 26",
"type": "histology",
"lecturePhoto": true
}
],
"r75-seminoma": [
{
"url": "pathology-course-photos/exam7/L75/seminoma-bulge.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L75/seminoma-bulge.jpg",
"caption": "Seminoma — soft, white-gray tissue bulging on cut (outlined).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L75 lecture PDF · slide/page 25",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L75/seminoma-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L75/seminoma-histo.jpg",
"caption": "Seminoma — sheets of large round germ cells.",
"prompt": "Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L75 lecture PDF · slide/page 26",
"type": "histology",
"lecturePhoto": true
}
],
"newx-sheep-copper": [
{
"url": "pathology-course-photos/exam3/L39/sheep-copper-carcass.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L39/sheep-copper-carcass.jpg",
"caption": "Chronic copper toxicosis (sheep) — icteric carcass, orange liver, gunmetal-black kidneys.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L39 lecture PDF · slide/page 29",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam3/L32/copper-sheep-tract.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L32/copper-sheep-tract.jpg",
"caption": "Sheep urinary tract — dark kidneys and port-wine (hemoglobinuric) urine.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L32 lecture PDF · slide/page 24",
"type": "gross",
"lecturePhoto": true
}
],
"newx-camelid-lipidosis": [
{
"url": "pathology-course-photos/exam3/L39/lipidosis-liver.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L39/lipidosis-liver.jpg",
"caption": "Diffuse hepatic lipidosis — pale yellow, swollen liver with rounded edges (lecture photo, not a camelid).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L39 lecture PDF · slide/page 21",
"type": "gross",
"lecturePhoto": true
}
],
"n69-lead": [
{
"url": "pathology-course-photos/exam3/L32/lead-inclusions.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L32/lead-inclusions.jpg",
"caption": "Lead toxicosis — acid-fast intranuclear inclusions in renal tubular epithelium (arrow).",
"prompt": "Describe what you see at the cellular level before choosing a diagnosis.",
"credit": "L32 lecture PDF · slide/page 29",
"type": "histology",
"lecturePhoto": true
}
],
"s73-pruritus": [
{
"url": "pathology-course-photos/exam7/L73/demodex-cat.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/demodex-cat.jpg",
"caption": "Feline demodicosis — symmetric, self-induced (overgrooming) alopecia.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L73 lecture PDF · slide/page 6",
"type": "clinical",
"lecturePhoto": true
}
]
};
const I=window.VPQ_NECROPSY_DIFFERENTIAL_IMAGES=window.VPQ_NECROPSY_DIFFERENTIAL_IMAGES||{};
for(const id of Object.keys(ADD)){
  const d=I[id]||(I[id]={images:[],links:[]});d.images=d.images||[];
  for(const p of ADD[id])if(!d.images.some(x=>(x.url||x.file)===p.url))d.images.push(p);
}
window.VPQ_NECROPSY_CASE_LEFTOVER_PHOTOS={count:Object.keys(ADD).length,ids:Object.keys(ADD)};
})();
