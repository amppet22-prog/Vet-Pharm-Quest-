/* Lecture photos for Necropsy Differential cases that had no image.
   Each photo is a course/atlas photo of the SAME disease (not this simulated patient).
   Captions stay hidden until the comparison phase; histology/cytology stay hidden until the next clue.
   Merges into VPQ_NECROPSY_DIFFERENTIAL_IMAGES without replacing existing images or links. */
(function(){
const ADD={
"n68-feedlot": [
{
"url": "pathology-course-photos/exam7/L68/ext-12.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/ext-12.jpg",
"caption": "Histophilus somni, SHEEP — severely congested meningeal vessels (brain, dorsal view).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Headley SA, Pereira AHT, Balbo LC, et al. Histophilus somni-associated syndromes in sheep from Southern Brazil. Braz J Microbiol 2018;49(3):591–600, Fig. 1 (panel shown unaltered). License: CC BY-NC-ND 4.0 (unaltered panel; non-commercial use only). https://pmc.ncbi.nlm.nih.gov/articles/PMC6066786/",
"type": "gross",
"lecturePhoto": true
}
],
"n70-flaccid": [
{
"url": "pathology-course-photos/exam7/L70/botulism-tongue.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L70/botulism-tongue.jpg",
"caption": "Botulism — flaccid tongue.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L70 lecture PDF · slide/page 18",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L70/botulism-sling.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L70/botulism-sling.jpg",
"caption": "Recumbent horse in a sling.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L70 lecture PDF · slide/page 18",
"type": "clinical",
"lecturePhoto": true
}
],
"r77-abortion": [
{
"url": "necropsy-photos/cases/l77-s41_2-case-crop.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/necropsy-photos/cases/l77-s41_2-case-crop.jpg",
"caption": "Chlamydia: cotyledons AND intercotyledonary.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L77 lecture PDF · catch-up deck (figure legend cropped off)",
"type": "gross",
"lecturePhoto": true
}
],
"ear79-bulla": [
{
"url": "pathology-course-photos/exam7/L78/tympanokeratoma.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L78/tympanokeratoma.jpg",
"caption": "",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Pathology L78 lecture slides (course photo)",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L78/ext-07.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L78/ext-07.jpg",
"caption": "Tympanokeratoma histology — cyst lined by keratinized stratified squamous epithelium and filled with keratin (H&E).",
"prompt": "What is the key microscopic change?",
"credit": "Veterinary Dermatology article on canine tympanokeratoma (doi:10.1111/vde.13321). License: Used with permission reported by the site owner (not an open license; do not reuse outside VPQ). https://onlinelibrary.wiley.com/doi/full/10.1111/vde.13321",
"type": "histology",
"lecturePhoto": true
}
],
"r77-campy": [
{
"url": "necropsy-photos/cases/l77-s38_1-case-crop.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/necropsy-photos/cases/l77-s38_1-case-crop.jpg",
"caption": "Campylobacter — target lesions in the fetal liver.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L77 lecture PDF · catch-up deck (figure legend cropped off)",
"type": "gross",
"lecturePhoto": true
}
],
"r77-ehv": [
{
"url": "pathology-course-photos/exam7/L76/ehv-lung.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L76/ehv-lung.jpg",
"caption": "EHV-1 abortion — fetal lung and liver.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L76 lecture PDF · slide/page 34",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L76/ehv-fetus.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L76/ehv-fetus.jpg",
"caption": "Aborted foal: edema, yellow fluid.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L76 lecture PDF · slide/page 34",
"type": "gross",
"lecturePhoto": true
}
],
"r75-prostate": [
{
"url": "pathology-course-photos/exam7/L75/prostatic-carcinoma.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L75/prostatic-carcinoma.jpg",
"caption": "Prostatic carcinoma — irregular, asymmetric.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L75 lecture PDF · slide/page 31",
"type": "gross",
"lecturePhoto": true
}
],
"r76-mastitis": [
{
"url": "pathology-course-photos/exam7/L76/coliform-mastitis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L76/coliform-mastitis.jpg",
"caption": "Coliform mastitis — sharply demarcated dead gland.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Lecture 76 · slide 40 (original practice question) · L76 lecture PDF · slide/page 40",
"type": "gross",
"lecturePhoto": true
}
],
"r76-ovarian-epithelial": [
{
"url": "pathology-course-photos/exam7/L76/cystadenocarcinoma.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L76/cystadenocarcinoma.jpg",
"caption": "Papillary, cauliflower-like ovarian epithelial tumor.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L76 lecture PDF · slide/page 51",
"type": "gross",
"lecturePhoto": true
}
],
"r77-coxiella": [
{
"url": "pathology-course-photos/exam7/L77/l77-s42_1.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L77/l77-s42_1.jpg",
"caption": "Q fever: thick, leathery intercotyledonary placenta.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "76 and 77 Catch-Up slide deck · slide/page 42",
"type": "gross",
"lecturePhoto": true
}
],
"r77-trich": [
{
"url": "pathology-course-photos/exam7/L77/l77-s47_1.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L77/l77-s47_1.jpg",
"caption": "Tritrichomonas foetus organisms.",
"prompt": "Identify the organism or cell type.",
"credit": "76 and 77 Catch-Up slide deck · slide/page 47",
"type": "cytology",
"lecturePhoto": true
}
],
"s71-photosense": [
{
"url": "pathology-course-photos/exam7/L71/photo-type3-muzzle.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L71/photo-type3-muzzle.jpg",
"caption": "Hepatogenous photosensitization — lesions on white skin.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L71 lecture PDF · slide/page 26",
"type": "clinical",
"lecturePhoto": true
}
],
"s73-habronema": [
{
"url": "pathology-course-photos/exam7/L73/ext-01.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/ext-01.jpg",
"caption": "Cutaneous habronemiasis, horse — ulcerated, granulating, bleeding wound (“summer sore”).",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "Davis-Thompson Foundation Arkive (formerly Noah’s Arkive), F09328 “SKIN HABRONEMIASIS”, submitted by SAUNDERS (Virginia-Maryland CVM). License: CC BY-SA 4.0. https://slides.davisthompsonfoundation.org/arkive",
"type": "clinical",
"lecturePhoto": true
}
],
"s71-cushing": [
{
"url": "pathology-course-photos/exam7/L71/cushing-skin.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L71/cushing-skin.jpg",
"caption": "Cushing's — thin skin, truncal alopecia, comedones.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L71 lecture PDF · slide/page 31",
"type": "clinical",
"lecturePhoto": true
}
],
"s72-sheep-pox": [
{
"url": "pathology-course-photos/exam7/L72/sheeppox-panel.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/sheeppox-panel.jpg",
"caption": "Sheeppox — papules on sparsely wooled skin (A–C) and lung nodules (D).",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 7",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L72/sheeppox-lung.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/sheeppox-lung.jpg",
"caption": "Sheeppox — multifocal pulmonary nodules.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L72 lecture PDF · slide/page 7",
"type": "gross",
"lecturePhoto": true
}
],
"s72-fowlpox": [
{
"url": "pathology-course-photos/exam7/L72/fowlpox-dry.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/fowlpox-dry.jpg",
"caption": "Fowlpox — dry form: crusted nodules on featherless skin.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 10",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L72/fowlpox-wet.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/fowlpox-wet.jpg",
"caption": "Fowlpox — wet (diphtheritic) form in the trachea (arrows).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L72 lecture PDF · slide/page 10",
"type": "gross",
"lecturePhoto": true
}
],
"s73-sarcoptes": [
{
"url": "pathology-course-photos/exam7/L73/sarcoptes-dog.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/sarcoptes-dog.jpg",
"caption": "Sarcoptic mange — dog.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L73 lecture PDF · slide/page 8",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L73/sarcoptes-mite.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/sarcoptes-mite.jpg",
"caption": "Sarcoptes scabiei.",
"prompt": "Identify the organism or cell type.",
"credit": "L73 lecture PDF · slide/page 8",
"type": "cytology",
"lecturePhoto": true
}
],
"s74-dle": [
{
"url": "pathology-course-photos/exam7/L74/dle-nose.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L74/dle-nose.jpg",
"caption": "Discoid lupus — depigmented, eroded nasal planum.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L74 lecture PDF · slide/page 19",
"type": "clinical",
"lecturePhoto": true
}
],
"s73-demodex-cati": [
{
"url": "pathology-course-photos/exam7/L73/demodex-cat.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/demodex-cat.jpg",
"caption": "Feline demodicosis — symmetric alopecia.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L73 lecture PDF · slide/page 6",
"type": "clinical",
"lecturePhoto": true
}
],
"s73-chorioptes": [
{
"url": "pathology-course-photos/exam7/L73/chorioptes-cattle.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/chorioptes-cattle.jpg",
"caption": "Chorioptic mange — tail head of a cow.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L73 lecture PDF · slide/page 12",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L73/chorioptes-mite.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/chorioptes-mite.jpg",
"caption": "Chorioptes bovis.",
"prompt": "Identify the organism or cell type.",
"credit": "L73 lecture PDF · slide/page 12",
"type": "cytology",
"lecturePhoto": true
}
],
"s73-psoroptes": [
{
"url": "pathology-course-photos/exam7/L73/psoroptes-rabbit.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/psoroptes-rabbit.jpg",
"caption": "Psoroptes cuniculi — crusted rabbit ears.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L73 lecture PDF · slide/page 11",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L73/psoroptes-mite.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/psoroptes-mite.jpg",
"caption": "Psoroptes mite.",
"prompt": "Identify the organism or cell type.",
"credit": "L73 lecture PDF · slide/page 11",
"type": "cytology",
"lecturePhoto": true
}
],
"s73-cheyletiella": [
{
"url": "pathology-course-photos/exam7/L73/cheyletiella.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/cheyletiella.jpg",
"caption": "\"Walking dandruff\" along the back.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L73 lecture PDF · slide/page 13",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L73/cheyletiella-mite.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/cheyletiella-mite.jpg",
"caption": "Cheyletiella mite.",
"prompt": "Identify the organism or cell type.",
"credit": "L73 lecture PDF · slide/page 13",
"type": "cytology",
"lecturePhoto": true
}
],
"s73-sporothrix": [
{
"url": "pathology-course-photos/exam7/L73/sporothrix-cat.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/sporothrix-cat.jpg",
"caption": "Sporotrichosis in a cat — ulcerated nasal lesion.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L73 lecture PDF · slide/page 30",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L73/sporothrix-cyto.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/sporothrix-cyto.jpg",
"caption": "Many yeasts in macrophages (cat).",
"prompt": "Identify the organism or cell type.",
"credit": "L73 lecture PDF · slide/page 30",
"type": "cytology",
"lecturePhoto": true
}
],
"s73-zinc": [
{
"url": "pathology-course-photos/exam7/L73/zinc-dog.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/zinc-dog.jpg",
"caption": "Zinc-responsive dermatosis — crusts around the eyes.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L73 lecture PDF · slide/page 35",
"type": "clinical",
"lecturePhoto": true
}
],
"s74-pemphigoid": [
{
"url": "pathology-course-photos/exam7/L74/bp-dog.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L74/bp-dog.jpg",
"caption": "Bullous pemphigoid — ventral erosions.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L74 lecture PDF · slide/page 15",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L74/bullous-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L74/bullous-histo.jpg",
"caption": "",
"prompt": "What is the key microscopic change?",
"credit": "Pathology L74 lecture slides (course photo)",
"type": "histology",
"lecturePhoto": true
}
],
"s74-flea": [
{
"url": "pathology-course-photos/exam7/L74/fad-cat.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L74/fad-cat.jpg",
"caption": "Flea allergy dermatitis — cat.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L74 lecture PDF · slide/page 32",
"type": "clinical",
"lecturePhoto": true
}
],
"s74-culicoides": [
{
"url": "pathology-course-photos/exam7/L74/culicoides-tail.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L74/culicoides-tail.jpg",
"caption": "Culicoides hypersensitivity — rubbed tail head.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L74 lecture PDF · slide/page 31",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L74/culicoides-mane.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L74/culicoides-mane.jpg",
"caption": "Mane base lesions.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L74 lecture PDF · slide/page 31",
"type": "clinical",
"lecturePhoto": true
}
],
"s74-mosquito": [
{
"url": "pathology-course-photos/exam7/L74/mosquito-bite.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L74/mosquito-bite.jpg",
"caption": "Mosquito bite hypersensitivity — nasal bridge.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L74 lecture PDF · slide/page 40",
"type": "clinical",
"lecturePhoto": true
}
],
"n69-hydro": [
{
"url": "pathology-course-photos/exam7/L69/ext-06.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L69/ext-06.jpg",
"caption": "Hydrocephalus, dog — markedly dilated lateral ventricles with a thinned cerebral mantle (age not stated).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Davis-Thompson Foundation Arkive (formerly Noah’s Arkive), F00214 “BRAIN HYDROCEPHALUS”, submitted by GROSS (University of Florida). License: CC BY-SA 4.0. https://slides.davisthompsonfoundation.org/arkive",
"type": "gross",
"lecturePhoto": true
}
],
"n69-salt": [
{
"url": "pathology-course-photos/exam7/L69/salt-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L69/salt-histo.jpg",
"caption": "Pig salt poisoning — eosinophils in perivascular spaces.",
"prompt": "What is the key microscopic change?",
"credit": "L69 lecture PDF · slide/page 29 · Lecture 69, CNS developmental, neoplastic and toxic conditions, slide 29.",
"type": "histology",
"lecturePhoto": true
}
],
"n70-dysautonomia": [
{
"url": "pathology-course-photos/exam7/L70/ext-01.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L70/ext-01.jpg",
"caption": "Dysautonomia — dilated esophagus and colon at necropsy; gross lesions are minimal without further dissection (record keyword: feline dysautonomia).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Davis-Thompson Foundation Arkive (formerly Noah’s Arkive), F37411 “Esophageal dilatation and colonic dilatation”, submitted by KING (Cornell University). License: CC BY-SA 4.0. https://slides.davisthompsonfoundation.org/arkive",
"type": "gross",
"lecturePhoto": true
}
],
"n70-larynx": [
{
"url": "pathology-course-photos/exam7/L70/larynx-hemiplegia.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L70/larynx-hemiplegia.jpg",
"caption": "Laryngeal hemiplegia — atrophied dorsal cricoarytenoid muscle.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L70 lecture PDF · slide/page 26",
"type": "gross",
"lecturePhoto": true
}
],
"e78-melting": [
{
"url": "pathology-course-photos/exam7/L79/melting-ulcer.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L79/melting-ulcer.jpg",
"caption": "Melting ulcer — gelatinous green cornea.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L79 lecture PDF · slide/page 37",
"type": "clinical",
"lecturePhoto": true
}
],
"e78-eru": [
{
"url": "pathology-course-photos/exam7/L79/eru-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L79/eru-histo.jpg",
"caption": "ERU — lymphoplasmacytic uveitis.",
"prompt": "What is the key microscopic change?",
"credit": "L79 lecture PDF · slide/page 41",
"type": "histology",
"lecturePhoto": true
}
],
"ear79-hematoma": [
{
"url": "pathology-course-photos/exam7/L78/hematoma-pig.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L78/hematoma-pig.jpg",
"caption": "Acute auricular hematoma — swollen, drooping pig ear.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L78 lecture PDF · slide/page 10",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L78/hematoma-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L78/hematoma-histo.jpg",
"caption": "Blood-filled space inside split cartilage.",
"prompt": "What is the key microscopic change?",
"credit": "L78 lecture PDF · slide/page 10",
"type": "histology",
"lecturePhoto": true
}
],
"s71-catfrag": [
{
"url": "pathology-course-photos/exam7/L71/feline-skin-fragility.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L71/feline-skin-fragility.jpg",
"caption": "Feline acquired skin fragility — skin tears with handling.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L71 lecture PDF · slide/page 32",
"type": "clinical",
"lecturePhoto": true
}
],
"s71-digital": [
{
"url": "pathology-course-photos/exam7/L71/digital-dermatitis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L71/digital-dermatitis.jpg",
"caption": "Papillomatous digital dermatitis — red, granular plaque at the heel.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L71 lecture PDF · slide/page 41",
"type": "clinical",
"lecturePhoto": true
}
],
"s72-lumpy": [
{
"url": "pathology-course-photos/exam7/L72/capripox-1.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/capripox-1.jpg",
"caption": "Capripox lesions.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 6",
"type": "clinical",
"lecturePhoto": true
}
],
"s72-bps": [
{
"url": "pathology-course-photos/exam7/L72/bps-muzzle.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/bps-muzzle.jpg",
"caption": "Bovine papular stomatitis — red erosions on the muzzle and lips.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 12",
"type": "clinical",
"lecturePhoto": true
}
],
"s72-seneca": [
{
"url": "pathology-course-photos/exam7/L72/senecavirus-snout.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/senecavirus-snout.jpg",
"caption": "Senecavirus A — vesicles/erosions on the snout.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 21",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L72/senecavirus-foot.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/senecavirus-foot.jpg",
"caption": "Coronary band lesions.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 21",
"type": "clinical",
"lecturePhoto": true
}
],
"s72-pdns": [
{
"url": "pathology-course-photos/exam7/L72/pdns.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/pdns.jpg",
"caption": "PDNS — red-purple papules and patches.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 45",
"type": "clinical",
"lecturePhoto": true
}
],
"s73-notoedres": [
{
"url": "pathology-course-photos/exam7/L73/notoedres-cat.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/notoedres-cat.jpg",
"caption": "Notoedric mange — crusted ear margins and face.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L73 lecture PDF · slide/page 9",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L73/notoedres-mite.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/notoedres-mite.jpg",
"caption": "Notoedres cati.",
"prompt": "Identify the organism or cell type.",
"credit": "L73 lecture PDF · slide/page 9",
"type": "cytology",
"lecturePhoto": true
}
],
"s74-atopy": [
{
"url": "pathology-course-photos/exam7/L74/atopic-dog.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L74/atopic-dog.jpg",
"caption": "Atopic dog — symmetric alopecia, lichenification, hyperpigmentation.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L74 lecture PDF · slide/page 24",
"type": "clinical",
"lecturePhoto": true
}
],
"s71-pillowfoot": [
{
"url": "pathology-course-photos/exam7/L71/pillow-foot.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L71/pillow-foot.jpg",
"caption": "\"Pillow foot\" — soft, swollen pad with white striae.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L71 lecture PDF · slide/page 40",
"type": "clinical",
"lecturePhoto": true
}
],
"s71-xanthoma": [
{
"url": "pathology-course-photos/exam7/L71/xanthoma.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L71/xanthoma.jpg",
"caption": "Xanthoma in a bird — yellow plaque.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L71 lecture PDF · slide/page 27",
"type": "clinical",
"lecturePhoto": true
}
],
"s72-fhvskin": [
{
"url": "pathology-course-photos/exam7/L72/fhv-face.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/fhv-face.jpg",
"caption": "FHV-1 ulcerative dermatitis — nasal planum and face.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 19",
"type": "clinical",
"lecturePhoto": true
}
],
"s72-grooming": [
{
"url": "pathology-course-photos/exam7/L72/post-grooming.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/post-grooming.jpg",
"caption": "Post-grooming furunculosis along the dorsum.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 33",
"type": "clinical",
"lecturePhoto": true
}
],
"s73-onchocerca": [
{
"url": "pathology-course-photos/exam7/L73/onchocerca-face.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/onchocerca-face.jpg",
"caption": "Onchocerca dermatitis — face/forehead.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L73 lecture PDF · slide/page 22",
"type": "clinical",
"lecturePhoto": true
}
],
"s73-cpl": [
{
"url": "pathology-course-photos/exam7/L73/lymphedema.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/lymphedema.jpg",
"caption": "Chronic progressive lymphedema — thick, folded lower limbs.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L73 lecture PDF · slide/page 39",
"type": "clinical",
"lecturePhoto": true
}
],
"s74-vkh": [
{
"url": "pathology-course-photos/exam7/L74/vkh-akita.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L74/vkh-akita.jpg",
"caption": "Uveodermatologic syndrome — Akita with depigmented nose and lips.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L74 lecture PDF · slide/page 21",
"type": "clinical",
"lecturePhoto": true
}
],
"s74-nodular-renal": [
{
"url": "pathology-course-photos/exam7/L74/dermatofibrosis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L74/dermatofibrosis.jpg",
"caption": "Dermatofibromas with renal cystadenocarcinoma.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L74 lecture PDF · slide/page 46",
"type": "clinical",
"lecturePhoto": true
}
],
"r76-feline-hyperplasia": [
{
"url": "pathology-course-photos/exam7/L76/fah-cat.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L76/fah-cat.jpg",
"caption": "Feline fibroadenomatous hyperplasia — dramatic mammary enlargement.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L76 lecture PDF · slide/page 18",
"type": "clinical",
"lecturePhoto": true
}
],
"r77-brucella-bovine": [
{
"url": "pathology-course-photos/exam7/L77/l77-s32_1.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L77/l77-s32_1.jpg",
"caption": "Brucella placentitis — intercotyledonary and cotyledonary.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "76 and 77 Catch-Up slide deck · slide/page 32",
"type": "gross",
"lecturePhoto": true
}
],
"e78-glaucoma": [
{
"url": "pathology-course-photos/exam7/L79/glaucoma-dog.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L79/glaucoma-dog.jpg",
"caption": "Glaucoma — cloudy, enlarged eyes.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L79 lecture PDF · slide/page 20",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L79/cupping.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L79/cupping.jpg",
"caption": "Optic nerve head cupping.",
"prompt": "What is the key microscopic change?",
"credit": "L79 lecture PDF · slide/page 21",
"type": "histology",
"lecturePhoto": true
}
],
"e78-ibk": [
{
"url": "pathology-course-photos/exam7/L79/ibk-calf.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L79/ibk-calf.jpg",
"caption": "Calf with pinkeye.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L79 lecture PDF · slide/page 33",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L79/ibk.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L79/ibk.jpg",
"caption": "IBK — central corneal ulcer with opacity.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L79 lecture PDF · slide/page 33",
"type": "clinical",
"lecturePhoto": true
}
],
"ear79-ceruminous": [
{
"url": "pathology-course-photos/exam7/L78/ceruminous-gross.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L78/ceruminous-gross.jpg",
"caption": "Ceruminous gland adenocarcinoma invading through cartilage.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L78 lecture PDF · slide/page 16",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L78/ceruminous-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L78/ceruminous-histo.jpg",
"caption": "Neoplastic glands.",
"prompt": "What is the key microscopic change?",
"credit": "L78 lecture PDF · slide/page 16",
"type": "histology",
"lecturePhoto": true
}
],
"r75-leydig": [
{
"url": "pathology-course-photos/exam7/L75/leydig-yellow.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L75/leydig-yellow.jpg",
"caption": "Leydig cell tumor.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L75 lecture PDF · slide/page 23",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L75/leydig-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L75/leydig-histo.jpg",
"caption": "Leydig cell tumor — vacuolated cells.",
"prompt": "What is the key microscopic change?",
"credit": "L75 lecture PDF · slide/page 26",
"type": "histology",
"lecturePhoto": true
}
],
"r75-bph": [
{
"url": "pathology-course-photos/exam7/L75/bph.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L75/bph.jpg",
"caption": "Normal (N) vs hyperplastic (A) prostate — symmetric enlargement.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L75 lecture PDF · slide/page 30",
"type": "gross",
"lecturePhoto": true
}
],
"r75-bcanis": [
{
"url": "pathology-course-photos/exam7/L75/dog-epididymitis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L75/dog-epididymitis.jpg",
"caption": "Canine epididymitis.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L75 lecture PDF · slide/page 21",
"type": "gross",
"lecturePhoto": true
}
],
"r76-metritis": [
{
"url": "pathology-course-photos/exam7/L76/metritis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L76/metritis.jpg",
"caption": "Metritis — fetid dark uterine contents.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L76 lecture PDF · slide/page 21",
"type": "gross",
"lecturePhoto": true
}
],
"r76-mycoplasma-mastitis": [
{
"url": "pathology-course-photos/exam7/L76/myco-udder.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L76/myco-udder.jpg",
"caption": "Mycoplasma mastitis — swollen udder.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L76 lecture PDF · slide/page 42",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L76/myco-milk.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L76/myco-milk.jpg",
"caption": "Milk separates into flakes and clear fluid.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L76 lecture PDF · slide/page 42",
"type": "clinical",
"lecturePhoto": true
}
],
"r77-hydrallantois": [
{
"url": "pathology-course-photos/exam7/L77/l77-s21_2.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L77/l77-s21_2.jpg",
"caption": "Cow with a distended abdomen.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "76 and 77 Catch-Up slide deck · slide/page 21",
"type": "clinical",
"lecturePhoto": true
}
],
"r77-lepto": [
{
"url": "pathology-course-photos/exam7/L77/l77-s39_1.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L77/l77-s39_1.jpg",
"caption": "Leptospirosis — aborted fetus.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "76 and 77 Catch-Up slide deck · slide/page 39",
"type": "gross",
"lecturePhoto": true
}
],
"e78-kcs": [
{
"url": "pathology-course-photos/exam7/L79/kcs.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L79/kcs.jpg",
"caption": "KCS — dull, vascularized, scarred cornea.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L79 lecture PDF · slide/page 32",
"type": "clinical",
"lecturePhoto": true
}
],
"e78-phacoclastic": [
{
"url": "pathology-course-photos/exam7/L79/phaco-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L79/phaco-histo.jpg",
"caption": "Phacoclastic: ruptured lens filled with inflammation.",
"prompt": "What is the key microscopic change?",
"credit": "L79 lecture PDF · slide/page 43",
"type": "histology",
"lecturePhoto": true
}
],
"n68-distemper": [
{
"url": "pathology-course-photos/exam7/L68/ext-16.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/ext-16.jpg",
"caption": "Canine distemper — eosinophilic INTRANUCLEAR inclusion (arrow) in a cerebellar astrocyte.",
"prompt": "What is the key microscopic change?",
"credit": "Brazilian Journal of Veterinary Pathology — “Naturally occurring systemic canine distemper virus infection” case report (bjvp.org.br article 37). License: Used with permission reported by the site owner (not an open license; do not reuse outside VPQ). https://bjvp.org.br/bjvp/article/view/37/35",
"type": "histology",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L68/ext-13.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/ext-13.jpg",
"caption": "Canine distemper, pup — digital (footpad) hyperkeratosis: “hard pad.”",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "Brazilian Journal of Veterinary Pathology — “Naturally occurring systemic canine distemper virus infection” case report (bjvp.org.br article 37). License: Used with permission reported by the site owner (not an open license; do not reuse outside VPQ). https://bjvp.org.br/bjvp/article/view/37/35",
"type": "clinical",
"lecturePhoto": true
}
],
"n68-fip": [
{
"url": "pathology-course-photos/exam7/L68/ext-11.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/ext-11.jpg",
"caption": "FIP, cat — hydrocephalus: dilated lateral ventricles in transverse brain slices.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Davis-Thompson Foundation Arkive (formerly Noah’s Arkive), F01347 “BRAIN HYDROCEPHALUS FIP”, submitted by MOORE (Angell Memorial Animal Hospital). License: CC BY-SA 4.0. https://slides.davisthompsonfoundation.org/arkive",
"type": "gross",
"lecturePhoto": true
}
],
"n68-rabies": [
{
"url": "pathology-course-photos/exam7/L68/ext-02.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/ext-02.jpg",
"caption": "Rabies — Negri bodies in a large neuron (human brain, shown for comparison; same lesion in animals).",
"prompt": "What is the key microscopic change?",
"credit": "Davis-Thompson Foundation Arkive (formerly Noah’s Arkive), F00582 “BRAIN RABIES-NEGRI BODIES PHOTOMICROGRAPH”, submitted by LEATHERS (Washington State University). License: CC BY-SA 4.0. https://slides.davisthompsonfoundation.org/arkive",
"type": "histology",
"lecturePhoto": true
}
],
"n69-bromethalin": [
{
"url": "pathology-course-photos/exam7/L69/ext-02.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L69/ext-02.jpg",
"caption": "Bromethalin toxicosis, cat — diffuse white-matter vacuolation (intramyelinic edema, H&E).",
"prompt": "What is the key microscopic change?",
"credit": "Davis-Thompson Foundation Arkive (formerly Noah’s Arkive), F28533 “HISTO BROMETHALIN TOXICOSIS INTRA MYELINIC EDEMA”, submitted by HOWERTH (The University of Georgia). License: CC BY-SA 4.0. https://slides.davisthompsonfoundation.org/arkive",
"type": "histology",
"lecturePhoto": true
}
],
"n70-polyneuritis": [
{
"url": "pathology-course-photos/exam7/L70/cauda-equina.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L70/cauda-equina.jpg",
"caption": "Polyneuritis equi — tan thickening of the sacral/coccygeal nerves.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L70 lecture PDF · slide/page 27",
"type": "gross",
"lecturePhoto": true
}
],
"n69-oligo": [
{
"url": "pathology-course-photos/exam7/L69/ext-08.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L69/ext-08.jpg",
"caption": "Oligodendroglioma, dog — gelatinous, hemorrhagic mass beside a lateral ventricle (transverse section).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Davis-Thompson Foundation Arkive (formerly Noah’s Arkive), F08073 “BRAIN OLIGODENDROGLIOMA”, submitted by METRO (The Ohio State University). License: CC BY-SA 4.0. https://slides.davisthompsonfoundation.org/arkive",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L69/ext-09.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L69/ext-09.jpg",
"caption": "Oligodendroglioma, dog — pink-red, soft periventricular mass (transverse section).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Davis-Thompson Foundation Arkive (formerly Noah’s Arkive), F10888 “BRAIN OLIGODENDROGLIOMA”, submitted by KNOLL (Tufts University). License: CC BY-SA 4.0. https://slides.davisthompsonfoundation.org/arkive",
"type": "gross",
"lecturePhoto": true
}
],
"n68-meningitis": [
{
"url": "pathology-course-photos/exam7/L67/meningitis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L67/meningitis.jpg",
"caption": "",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Pathology L67 lecture slides (course photo)",
"type": "gross",
"lecturePhoto": true
}
],
"n68-wnv": [
{
"url": "pathology-course-photos/exam7/L68/wnv-cord.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/wnv-cord.jpg",
"caption": "West Nile virus — hemorrhage in spinal cord gray matter.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Lecture 68 · slide(s) 20–21;34 (original practice question) · L68 lecture PDF · slide/page 20",
"type": "gross",
"lecturePhoto": true
}
],
"n68-ehv-neuro": [
{
"url": "pathology-course-photos/exam7/L68/ehv1-gross.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/ehv1-gross.jpg",
"caption": "EHV-1 — focal hemorrhage/necrosis in the spinal cord (arrow).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L68 lecture PDF · slide/page 21",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L68/ehv1-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/ehv1-histo.jpg",
"caption": "EHV-1 vasculitis with thrombosis.",
"prompt": "What is the key microscopic change?",
"credit": "Lecture 68 · slide(s) 18–21 (original practice question) · L68 lecture PDF · slide/page 21",
"type": "histology",
"lecturePhoto": true
}
],
"n68-cae": [
{
"url": "pathology-course-photos/exam7/L68/cae-gross.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/cae-gross.jpg",
"caption": "CAE — tan/pink focus in the white matter (arrow).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Lecture 68 · slide(s) 23 (original practice question) · L68 lecture PDF · slide/page 23",
"type": "gross",
"lecturePhoto": true
}
],
"n68-crypto": [
{
"url": "pathology-course-photos/exam7/L68/ext-07.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/ext-07.jpg",
"caption": "Cryptococcosis, cat — sagittal head: gelatinous granulomatous tissue filling the nasal cavity next to the cribriform plate and brain.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Davis-Thompson Foundation Arkive (formerly Noah’s Arkive), F01329 “HEAD CRYPTOCOCCOSIS”, submitted by METRO (The Ohio State University). License: CC BY-SA 4.0. https://slides.davisthompsonfoundation.org/arkive",
"type": "gross",
"lecturePhoto": true
}
],
"n68-epm": [
{
"url": "pathology-course-photos/exam7/L68/ext-21.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/ext-21.jpg",
"caption": "EPM, horse — spinal cord with multifocal hemorrhage and discoloration (A, longitudinal; B, cross-sections).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Dubey JP, Lindsay DS, Saville WJA, et al. A review of Sarcocystis neurona and equine protozoal myeloencephalitis (EPM). Vet Parasitol 2001;95:89–131. License: Used with permission reported by the site owner (not an open license; do not reuse outside VPQ). https://www.researchgate.net/publication/12108600_A_review_of_Sarcocystis_neurona_and_equine_protozoal_myeloencephalitis_EPM",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L68/ext-04.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/ext-04.jpg",
"caption": "EPM, horse — Sarcocystis neurona schizonts in a neuron (spinal cord, H&E).",
"prompt": "What is the key microscopic change?",
"credit": "Davis-Thompson Foundation Arkive (formerly Noah’s Arkive), F33069 “schizonts of Sarcocystis neurona (equine protozoal myeloencephalitis)(HE)”, submitted by RAQUEL RECH (The University of Georgia). License: CC BY-SA 4.0. https://slides.davisthompsonfoundation.org/arkive",
"type": "histology",
"lecturePhoto": true
}
],
"n68-nme": [
{
"url": "pathology-course-photos/exam7/L68/ext-06.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/ext-06.jpg",
"caption": "NME, Pug — cut cerebrum: cortical necrosis/softening with loss of the gray–white boundary.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Davis-Thompson Foundation Arkive (formerly Noah’s Arkive), F62778 “NECROTIZING AND NON-SUPPURATIVE MENINGOENCEPHALITIS (PUG ENCEPHALITIS)”, submitted by ILLANES (Atlantic Veterinary College). License: CC BY-SA 4.0. https://slides.davisthompsonfoundation.org/arkive",
"type": "gross",
"lecturePhoto": true
}
],
"published-kujur-2005-gsd-sertoli": [
{
"url": "pathology-course-photos/exam7/L75/sertoli-cystic.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L75/sertoli-cystic.jpg",
"caption": "Sertoli cell tumor.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L75 lecture PDF · slide/page 24",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L75/sertoli-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L75/sertoli-histo.jpg",
"caption": "Sertoli cell tumor — elongated cells.",
"prompt": "What is the key microscopic change?",
"credit": "L75 lecture PDF · slide/page 26",
"type": "histology",
"lecturePhoto": true
}
],
"published-togni-2015-fox-terrier-leydig": [
{
"url": "pathology-course-photos/exam7/L75/leydig-red.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L75/leydig-red.jpg",
"caption": "Leydig cell tumors — soft yellow nodules (circled).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L75 lecture PDF · slide/page 23",
"type": "gross",
"lecturePhoto": true
}
],
"n69-meningioma": [
{
"url": "pathology-course-photos/exam7/L79/meningioma.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L79/meningioma.jpg",
"caption": "Orbital meningioma — large white mass behind a normal globe.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L79 lecture PDF · slide/page 56",
"type": "gross",
"lecturePhoto": true
}
],
"n69-hepatic-enceph": [
{
"url": "pathology-course-photos/exam7/L69/hepatic-enceph-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L69/hepatic-enceph-histo.jpg",
"caption": "Alzheimer type II astrocytes (arrows).",
"prompt": "What is the key microscopic change?",
"credit": "L69 lecture PDF · slide/page 26",
"type": "histology",
"lecturePhoto": true
}
],
"n70-grass-sickness": [
{
"url": "pathology-course-photos/exam7/L70/grass-sickness-ghost.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L70/grass-sickness-ghost.jpg",
"caption": "\"Ghost neurons\" in autonomic ganglia (arrows).",
"prompt": "What is the key microscopic change?",
"credit": "L70 lecture PDF · slide/page 25",
"type": "histology",
"lecturePhoto": true
}
],
"n70-schwannoma": [
{
"url": "pathology-course-photos/exam7/L70/schwannoma-gross.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L70/schwannoma-gross.jpg",
"caption": "Schwannoma — tan-gray nodular thickening along nerve roots (arrows).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L70 lecture PDF · slide/page 22",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L70/spinal-schwannoma.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L70/spinal-schwannoma.jpg",
"caption": "Spinal nerve schwannoma — thickened tan-brown roots.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L70 lecture PDF · slide/page 23",
"type": "gross",
"lecturePhoto": true
}
],
"n69-hydranencephaly": [
{
"url": "pathology-course-photos/exam7/L69/hydranencephaly.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L69/hydranencephaly.jpg",
"caption": "Hydranencephaly — cerebral hemispheres replaced by a CSF-filled membranous sac.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L69 lecture PDF · slide/page 9",
"type": "gross",
"lecturePhoto": true
}
],
"n69-cholesterol-granuloma": [
{
"url": "pathology-course-photos/exam7/L69/cholesteatoma.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L69/cholesteatoma.jpg",
"caption": "Cholesteatoma in the lateral ventricle choroid plexus (arrow).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L69 lecture PDF · slide/page 56",
"type": "gross",
"lecturePhoto": true
}
],
"n70-coyotillo": [
{
"url": "pathology-course-photos/exam7/L70/coyotillo-plant.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L70/coyotillo-plant.jpg",
"caption": "Coyotillo (Karwinskia) — fruit seeds contain karwinol A.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L70 lecture PDF · slide/page 15",
"type": "clinical",
"lecturePhoto": true
}
],
"n70-riboflavin": [
{
"url": "pathology-course-photos/exam7/L70/curled-toe-chick.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L70/curled-toe-chick.jpg",
"caption": "\"Curled-toe paralysis\" in a riboflavin-deficient chick.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L70 lecture PDF · slide/page 16",
"type": "clinical",
"lecturePhoto": true
}
],
"n70-sensory-pointer": [
{
"url": "pathology-course-photos/exam7/L70/pointer-paw.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L70/pointer-paw.jpg",
"caption": "Self-mutilated paw in a pointer with sensory neuropathy.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L70 lecture PDF · slide/page 29",
"type": "clinical",
"lecturePhoto": true
}
],
"n69-metastatic-hsa": [
{
"url": "pathology-course-photos/exam7/L69/metastatic-hsa.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L69/metastatic-hsa.jpg",
"caption": "Metastatic hemangiosarcoma — many dark red foci, especially at the gray–white junction.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L69 lecture PDF · slide/page 24",
"type": "gross",
"lecturePhoto": true
}
],
"n69-medulloblastoma": [
{
"url": "pathology-course-photos/exam7/L69/medulloblastoma.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L69/medulloblastoma.jpg",
"caption": "Medulloblastoma in the cerebellum.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L69 lecture PDF · slide/page 51",
"type": "gross",
"lecturePhoto": true
}
],
"n69-postanesthetic": [
{
"url": "pathology-course-photos/exam7/L69/postanesthetic-cord.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L69/postanesthetic-cord.jpg",
"caption": "Postanesthetic myelopathy — hemorrhage in spinal cord gray matter.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L69 lecture PDF · slide/page 47",
"type": "gross",
"lecturePhoto": true
}
],
"s71-feline-acne": [
{
"url": "pathology-course-photos/exam7/L71/feline-acne.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L71/feline-acne.jpg",
"caption": "Feline chin acne — comedones and crusts.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L71 lecture PDF · slide/page 24",
"type": "clinical",
"lecturePhoto": true
}
],
"s71-hypothyroid": [
{
"url": "pathology-course-photos/exam7/L71/hypothyroid-tail.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L71/hypothyroid-tail.jpg",
"caption": "\"Rat tail\" — frictional alopecia.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L71 lecture PDF · slide/page 37",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L71/hypothyroid-alopecia.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L71/hypothyroid-alopecia.jpg",
"caption": "Endocrine alopecia — bilaterally symmetric, non-pruritic.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L71 lecture PDF · slide/page 37",
"type": "clinical",
"lecturePhoto": true
}
],
"s72-collarettes": [
{
"url": "pathology-course-photos/exam7/L72/pyoderma.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/pyoderma.jpg",
"caption": "Superficial pyoderma.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 26",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L72/collarette.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/collarette.jpg",
"caption": "Epidermal collarette.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 28",
"type": "clinical",
"lecturePhoto": true
}
],
"s72-thrush": [
{
"url": "pathology-course-photos/exam7/L72/thrush.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/thrush.jpg",
"caption": "Thrush — black, soft, ragged frog.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 43",
"type": "clinical",
"lecturePhoto": true
}
],
"s73-stephanofilaria": [
{
"url": "pathology-course-photos/exam7/L73/stephanofilaria.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/stephanofilaria.jpg",
"caption": "Stephanofilaria — ventral midline lesion.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L73 lecture PDF · slide/page 23",
"type": "clinical",
"lecturePhoto": true
}
],
"s73-pastern": [
{
"url": "pathology-course-photos/exam7/L73/pastern-dermatitis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/pastern-dermatitis.jpg",
"caption": "Pastern dermatitis — crusted, thickened pastern.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L73 lecture PDF · slide/page 38",
"type": "clinical",
"lecturePhoto": true
}
],
"s74-eosinophilic-face": [
{
"url": "pathology-course-photos/exam7/L74/eos-furunculosis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L74/eos-furunculosis.jpg",
"caption": "Eosinophilic furunculosis — ulcerated dorsal muzzle.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L74 lecture PDF · slide/page 37",
"type": "clinical",
"lecturePhoto": true
}
],
"n32-amyloid": [
{
"url": "pathology-course-photos/exam3/L32/amyloid-medullary-cat.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L32/amyloid-medullary-cat.jpg",
"caption": "Cat — medullary amyloidosis (arrows); the right kidney is large and pale.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L32 lecture PDF · slide/page 17",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam3/L32/amyloid-congo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L32/amyloid-congo.jpg",
"caption": "Congo red (left) and polarized light (right) — apple-green birefringence.",
"prompt": "What is the key microscopic change?",
"credit": "L32 lecture PDF · slide/page 17",
"type": "histology",
"lecturePhoto": true
}
],
"n32-hemoglobin": [
{
"url": "pathology-course-photos/exam3/L32/copper-sheep-tract.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L32/copper-sheep-tract.jpg",
"caption": "Sheep urinary tract — dark kidneys and port-wine urine.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L32 lecture PDF · slide/page 24",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam3/L32/gunmetal-kidney.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L32/gunmetal-kidney.jpg",
"caption": "\"Gunmetal\" kidney — diffusely blue-black cortex.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L32 lecture PDF · slide/page 24",
"type": "gross",
"lecturePhoto": true
}
],
"n34-bracken": [
{
"url": "pathology-course-photos/exam3/L34/bracken-bladder.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L34/bracken-bladder.jpg",
"caption": "Bladder — hemorrhage and proliferative, tumour-like mucosal masses.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L34 lecture PDF · slide/page 26",
"type": "gross",
"lecturePhoto": true
}
],
"n35-uremia": [
{
"url": "pathology-course-photos/exam3/L35/end-stage-kidneys.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L35/end-stage-kidneys.jpg",
"caption": "End-stage kidneys — small, pale, pitted, irregular surfaces.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L35 lecture PDF · slide/page 13",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam3/L35/uremic-stomatitis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L35/uremic-stomatitis.jpg",
"caption": "Uremic glossitis — ulcers on the underside of the tongue (top); horse with yellow tartar along the gums (bottom).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L35 lecture PDF · slide/page 18",
"type": "gross",
"lecturePhoto": true
}
],
"n35-neonatal-calf": [
{
"url": "pathology-course-photos/exam3/L35/calf-kidney-case.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L35/calf-kidney-case.jpg",
"caption": "1-month-old calf (suspected FPT) — lobulated kidney with many tiny pale foci on the surface.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L35 lecture PDF · slide/page 32",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam3/L35/calf-glomerulus-bacteria.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L35/calf-glomerulus-bacteria.jpg",
"caption": "Histology — glomerular capillaries distended by bacterial colonies and neutrophils.",
"prompt": "What is the key microscopic change?",
"credit": "L35 lecture PDF · slide/page 41",
"type": "histology",
"lecturePhoto": true
}
],
"n38-cat-cholangitis": [
{
"url": "pathology-course-photos/exam3/L38/suppurative-cholangitis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L38/suppurative-cholangitis.jpg",
"caption": "Inflammation centred on a bile duct (arrowhead).",
"prompt": "What is the key microscopic change?",
"credit": "L38 lecture PDF · slide/page 30",
"type": "histology",
"lecturePhoto": true
}
],
"n39-iron-pigment": [
{
"url": "pathology-course-photos/exam3/L39/hemosiderosis-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L39/hemosiderosis-histo.jpg",
"caption": "Hemosiderin in Kupffer cells/hepatocytes without injury.",
"prompt": "What is the key microscopic change?",
"credit": "L39 lecture PDF · slide/page 16",
"type": "histology",
"lecturePhoto": true
}
],
"n39-oxidative-toxin": [
{
"url": "pathology-course-photos/exam3/L39/microcystin-liver.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L39/microcystin-liver.jpg",
"caption": "Microcystin toxicosis — red, swollen, hemorrhagic liver.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L39 lecture PDF · slide/page 8",
"type": "gross",
"lecturePhoto": true
}
],
"n40-vascular-nodule": [
{
"url": "pathology-course-photos/exam3/L40/metastatic-hsa.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L40/metastatic-hsa.jpg",
"caption": "Dog — metastatic hemangiosarcoma: multifocal dark red-brown masses.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L40 lecture PDF · slide/page 14",
"type": "gross",
"lecturePhoto": true
}
],
"n40-biliary-tumor": [
{
"url": "pathology-course-photos/exam3/L40/cholangiocarcinoma.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L40/cholangiocarcinoma.jpg",
"caption": "Cholangiocarcinoma — multiple firm, pale, umbilicated nodules throughout the liver.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L40 lecture PDF · slide/page 11",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam3/L40/cholangiocarcinoma-cut.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L40/cholangiocarcinoma-cut.jpg",
"caption": "Cut liver — firm white nodules with central depression.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L40 lecture PDF · slide/page 11",
"type": "gross",
"lecturePhoto": true
}
],
"n41-acute": [
{
"url": "pathology-course-photos/exam3/L41/necrotizing-pancreatitis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L41/necrotizing-pancreatitis.jpg",
"caption": "Acute necrotizing pancreatitis — dark red, hemorrhagic pancreas with chalky fat necrosis.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L41 lecture PDF · slide/page 27",
"type": "gross",
"lecturePhoto": true
}
],
"n41-chronic": [
{
"url": "pathology-course-photos/exam3/L41/chronic-pancreatitis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L41/chronic-pancreatitis.jpg",
"caption": "Chronic pancreatitis — shrunken, firm, nodular pancreas with fibrous adhesions.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L41 lecture PDF · slide/page 28",
"type": "gross",
"lecturePhoto": true
}
],
"n41-juvenile": [
{
"url": "pathology-course-photos/exam3/L41/jpa.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L41/jpa.jpg",
"caption": "Juvenile pancreatic atrophy — thin, translucent, lacy pancreas in the mesentery (arrows).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L41 lecture PDF · slide/page 32",
"type": "gross",
"lecturePhoto": true
}
],
"n41-nodules": [
{
"url": "pathology-course-photos/exam3/L41/nodular-hyperplasia-3.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L41/nodular-hyperplasia-3.jpg",
"caption": "Pancreas with multiple nodules (duodenum D, pancreas P).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L41 lecture PDF · slide/page 34",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam3/L41/nodular-hyperplasia-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L41/nodular-hyperplasia-histo.jpg",
"caption": "Histology — multiple unencapsulated nodules of acinar cells.",
"prompt": "What is the key microscopic change?",
"credit": "L41 lecture PDF · slide/page 33",
"type": "histology",
"lecturePhoto": true
}
],
"n41-carcinoma": [
{
"url": "pathology-course-photos/exam3/L41/pancreatic-carcinoma.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L41/pancreatic-carcinoma.jpg",
"caption": "Pancreatic carcinoma — firm, grey-yellow, invasive mass.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L41 lecture PDF · slide/page 36",
"type": "gross",
"lecturePhoto": true
}
],
"n41-insulinoma": [
{
"url": "pathology-course-photos/exam3/L41/insulinoma-surgery.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L41/insulinoma-surgery.jpg",
"caption": "Insulinoma — small nodule in the pancreas at surgery (arrows).",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L41 lecture PDF · slide/page 45",
"type": "clinical",
"lecturePhoto": true
}
],
"exam4-42-case1": [
{
"url": "pathology-course-photos/exam4/L42/pheo-2.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L42/pheo-2.jpg",
"caption": "Large dark mass replacing the adrenal next to the kidney.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L42 lecture PDF · slide/page 20",
"type": "gross",
"lecturePhoto": true
}
],
"exam4-43-case1": [
{
"url": "pathology-course-photos/exam4/L43/thyroid-carcinoma-3.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L43/thyroid-carcinoma-3.jpg",
"caption": "Large, invasive, hemorrhagic neck mass.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L43 lecture PDF · slide/page 15",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam4/L43/thyroid-carcinoma-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L43/thyroid-carcinoma-histo.jpg",
"caption": "Histology — solid sheets of neoplastic follicular cells.",
"prompt": "What is the key microscopic change?",
"credit": "L43 lecture PDF · slide/page 15",
"type": "histology",
"lecturePhoto": true
}
],
"exam4-44-case1": [
{
"url": "pathology-course-photos/exam4/L44/lymphoma-node-nodular.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L44/lymphoma-node-nodular.jpg",
"caption": "Lymphoma — enlarged node effaced by bulging, soft white tissue.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L44 lecture PDF · slide/page 7",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam4/L44/dlbcl-cytology.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L44/dlbcl-cytology.jpg",
"caption": "DLBCL cytology — sheets of large cells with prominent nucleoli and blue cytoplasm.",
"prompt": "Identify the organism or cell type.",
"credit": "L44 lecture PDF · slide/page 18",
"type": "cytology",
"lecturePhoto": true
}
],
"exam4-45-case1": [
{
"url": "pathology-course-photos/exam4/L45/cla-lamellated.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L45/cla-lamellated.jpg",
"caption": "Caseous lymphadenitis — inspissated pus in concentric \"onion\" layers.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L45 lecture PDF · slide/page 16",
"type": "gross",
"lecturePhoto": true
}
],
"exam4-46-case1": [
{
"url": "pathology-course-photos/exam4/L46/necrosis-streaks.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L46/necrosis-streaks.jpg",
"caption": "Myonecrosis — pale, chalky white streaks (arrows) in a muscle belly.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L46 lecture PDF · slide/page 12",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam4/L46/nuclear-rowing.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L46/nuclear-rowing.jpg",
"caption": "Regenerating fibre — nuclei lined up in a row (arrow).",
"prompt": "What is the key microscopic change?",
"credit": "L46 lecture PDF · slide/page 13",
"type": "histology",
"lecturePhoto": true
}
],
"exam4-47-case1": [
{
"url": "pathology-course-photos/exam4/L47/blackleg-1.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L47/blackleg-1.jpg",
"caption": "Blackleg — dark red-black, dry, gassy muscle.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L47 lecture PDF · slide/page 14",
"type": "gross",
"lecturePhoto": true
}
],
"exam4-48-case1": [
{
"url": "pathology-course-photos/exam4/L48/ocd-flap.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L48/ocd-flap.jpg",
"caption": "OCD — cartilage flap (arrow) on the femoral condyle/trochlea.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L48 lecture PDF · slide/page 39",
"type": "gross",
"lecturePhoto": true
}
],
"exam4-49-case1": [
{
"url": "pathology-course-photos/exam4/L49/lumpy-jaw-mandible.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L49/lumpy-jaw-mandible.jpg",
"caption": "Lumpy jaw — mandible with honeycombed, destroyed and proliferated bone.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L49 lecture PDF · slide/page 12",
"type": "gross",
"lecturePhoto": true
}
],
"n49-fod": [
{
"url": "pathology-course-photos/exam4/L49/fod-skull.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L49/fod-skull.jpg",
"caption": "Fibrous osteodystrophy — thickened facial bones.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L49 lecture PDF · slide/page 8",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam4/L49/rubber-jaw-dog.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L49/rubber-jaw-dog.jpg",
"caption": "\"Rubber jaw\" — thickened, pliable maxilla and mandible (renal secondary hyperparathyroidism, dog).",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L49 lecture PDF · slide/page 8",
"type": "clinical",
"lecturePhoto": true
}
],
"n49-disco": [
{
"url": "pathology-course-photos/exam4/L49/discospondylitis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L49/discospondylitis.jpg",
"caption": "Discospondylitis — disc destroyed by soft grey-yellow exudate; adjacent endplates eroded.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L49 lecture PDF · slide/page 13",
"type": "gross",
"lecturePhoto": true
}
],
"n49-joint-tumor": [
{
"url": "pathology-course-photos/exam4/L49/synovial-myxoma.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L49/synovial-myxoma.jpg",
"caption": "Synovial myxoma — many soft, translucent nodules lining the synovium.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L49 lecture PDF · slide/page 26",
"type": "gross",
"lecturePhoto": true
}
],
"n49-synovitis": [
{
"url": "pathology-course-photos/exam4/L49/djd-eburnation.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L49/djd-eburnation.jpg",
"caption": "DJD — cartilage ulceration and eburnation with osteophytes.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L49 lecture PDF · slide/page 35",
"type": "gross",
"lecturePhoto": true
}
],
"n49-ivdd": [
{
"url": "pathology-course-photos/exam4/L49/disc-herniation.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L49/disc-herniation.jpg",
"caption": "Disc extrusion — material in the canal compressing the cord.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L49 lecture PDF · slide/page 38",
"type": "gross",
"lecturePhoto": true
}
],
"n49-hod": [
{
"url": "pathology-course-photos/exam4/L49/hod.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L49/hod.jpg",
"caption": "Hypertrophic osteodystrophy — (A) radiograph with a lucent metaphyseal band; (B) gross pale band (arrows) in the distal radial metaphysis.",
"prompt": "What does the imaging show?",
"credit": "L49 lecture PDF · slide/page 42",
"type": "imaging",
"lecturePhoto": true
}
],
"n49-osteosarcoma": [
{
"url": "pathology-course-photos/exam4/L49/osteosarcoma.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L49/osteosarcoma.jpg",
"caption": "Osteosarcoma — distal radius; destructive mass replacing the metaphysis.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L49 lecture PDF · slide/page 22",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam4/L49/osteosarcoma-cut.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L49/osteosarcoma-cut.jpg",
"caption": "Cut osteosarcoma — hemorrhagic, gritty tumour bone breaking through the cortex.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L49 lecture PDF · slide/page 22",
"type": "gross",
"lecturePhoto": true
}
],
"practice5-calf-hsomni": [
{
"url": "pathology-course-photos/exam5/L57/histophilus-lungs.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L57/histophilus-lungs.jpg",
"caption": "Histophilus somni — bilateral cranioventral consolidation.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Lecture 57 · slide(s) 38–40 (original practice question) · L57 lecture PDF · slide/page 39",
"type": "gross",
"lecturePhoto": true
}
],
"practice5-fungalnodules": [
{
"url": "pathology-course-photos/exam5/L57/granulomatous-1.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L57/granulomatous-1.jpg",
"caption": "Granulomatous pneumonia — (A) firm nodular lung; (B) cut caseous granulomas.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L57 lecture PDF · slide/page 23",
"type": "gross",
"lecturePhoto": true
}
],
"practice5-horse-septicemboli": [
{
"url": "pathology-course-photos/exam5/L57/embolic-1.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L57/embolic-1.jpg",
"caption": "Embolic pneumonia — many small red foci scattered in all lobes.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Lecture 56 · slide 19 (original practice question) · Lecture 56 · slide 19 (original practice question) · Jeopardy visual reasoning variant; existing course figure · L57 lecture PDF · slide/page 20",
"type": "gross",
"lecturePhoto": true
}
],
"practice5-dog-aspiration": [
{
"url": "pathology-course-photos/exam5/L57/aspiration-1.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L57/aspiration-1.jpg",
"caption": "Aspiration pneumonia — dark, necrotic, foul areas; inset: foreign material in alveoli.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L57 lecture PDF · slide/page 14",
"type": "gross",
"lecturePhoto": true
}
],
"practice5-canine-atelectasis": [
{
"url": "pathology-course-photos/exam5/L56/atelectasis-lobe.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L56/atelectasis-lobe.jpg",
"caption": "Collapsed, dark red lobe.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L56 lecture PDF · slide/page 23",
"type": "gross",
"lecturePhoto": true
}
],
"practice5-caninemiliary": [
{
"url": "pathology-course-photos/exam5/L57/tb-2.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L57/tb-2.jpg",
"caption": "Granulomatous pneumonia with nodules throughout the lung.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L57 lecture PDF · slide/page 41",
"type": "gross",
"lecturePhoto": true
}
],
"gi6-practice-stomach-ulcers": [
{
"url": "pathology-course-photos/exam6/L61/practice-canine-stomach.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L61/practice-canine-stomach.jpg",
"caption": "",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "GI practice packet, case 1, pages 3–4. · Packet credits the Davis-Thompson Foundation, Mississippi State University College of Veterinary Medicine pathologists, and selected case reports. Individual image contributor unspecified.",
"type": "gross",
"lecturePhoto": true
}
],
"gi6-practice-haemonchus": [
{
"url": "pathology-course-photos/exam6/L65/haemonchus-abomasum.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L65/haemonchus-abomasum.jpg",
"caption": "Abomasum — many red-and-white worms on fluid contents.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L65 lecture PDF · slide/page 41",
"type": "gross",
"lecturePhoto": true
}
],
"gi6-practice-bovine-abomasal-lymphoma": [
{
"url": "pathology-course-photos/exam6/L66/lymphoma-cut-wall.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L66/lymphoma-cut-wall.jpg",
"caption": "Cut section — thick, homogeneous white wall (*).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L66 lecture PDF · slide/page 26",
"type": "gross",
"lecturePhoto": true
}
],
"gi6-66-intussusception-vitality": [
{
"url": "pathology-course-photos/exam6/L66/intussusception.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L66/intussusception.jpg",
"caption": "Intussusception — one segment telescoped into the next, swollen and discoloured.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L66 lecture PDF · slide/page 11",
"type": "gross",
"lecturePhoto": true
}
],
"gi6-64-canine-foamy-macrophage-colitis": [
{
"url": "pathology-course-photos/exam6/L64/boxer-colitis-endoscopy.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L64/boxer-colitis-endoscopy.jpg",
"caption": "Endoscopy — raised erosive to ulcerative nodules in the colon.",
"prompt": "What does the imaging show?",
"credit": "L64 lecture PDF · slide/page 8",
"type": "imaging",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam6/L64/boxer-colitis-macrophages.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L64/boxer-colitis-macrophages.jpg",
"caption": "Histology — sheets of large macrophages with abundant foamy pink cytoplasm.",
"prompt": "What is the key microscopic change?",
"credit": "L64 lecture PDF · slide/page 8",
"type": "histology",
"lecturePhoto": true
}
],
"gi6-l62-postweaning-edema": [
{
"url": "pathology-course-photos/exam6/L62/edema-disease-stomach.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L62/edema-disease-stomach.jpg",
"caption": "Edema in the gastric submucosa and mesentery.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L62 lecture PDF · slide/page 17",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam6/L62/edema-disease-eyelid.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L62/edema-disease-eyelid.jpg",
"caption": "Swollen eyelids/forehead in an affected pig.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L62 lecture PDF · slide/page 17",
"type": "clinical",
"lecturePhoto": true
}
],
"gi6-l62-pig-corrugated-ileum": [
{
"url": "pathology-course-photos/exam6/L62/lawsonia-pig-ileum.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L62/lawsonia-pig-ileum.jpg",
"caption": "Proliferative enteropathy — thickened, corrugated ileal mucosa.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L62 lecture PDF · slide/page 33",
"type": "gross",
"lecturePhoto": true
}
],
"gi6-l63-neonatal-pig-villus-loss": [
{
"url": "pathology-course-photos/exam6/L63/tge-thin-intestine.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L63/tge-thin-intestine.jpg",
"caption": "Thin, transparent, fluid-filled small intestine.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L63 lecture PDF · slide/page 15",
"type": "gross",
"lecturePhoto": true
}
],
"gi6-l65-equine-arterial-colic": [
{
"url": "pathology-course-photos/exam6/L65/svulgaris-artery.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L65/svulgaris-artery.jpg",
"caption": "Cranial mesenteric artery opened — verminous arteritis with thrombus (labelled specimen).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L65 lecture PDF · slide/page 34",
"type": "gross",
"lecturePhoto": true
}
],
"gi6-l66-pyloric-rugal-loss": [
{
"url": "pathology-course-photos/exam6/L66/gastric-adenocarcinoma.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L66/gastric-adenocarcinoma.jpg",
"caption": "Gastric adenocarcinoma — firm, thickened wall with loss of rugae and central ulceration.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L66 lecture PDF · slide/page 27",
"type": "gross",
"lecturePhoto": true
}
],
"gi6-l66-small-bowel-stenosis": [
{
"url": "pathology-course-photos/exam6/L66/intestinal-adenocarcinoma-stenotic.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L66/intestinal-adenocarcinoma-stenotic.jpg",
"caption": "Intestinal adenocarcinoma — firm, circumferential, gray-white stenotic segment.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L66 lecture PDF · slide/page 29",
"type": "gross",
"lecturePhoto": true
}
],
"gi6-l59-cat-ventral-tongue-mass": [
{
"url": "pathology-course-photos/exam6/L59/scc-cat-tongue.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L59/scc-cat-tongue.jpg",
"caption": "Feline oral SCC — ulcerated mass on the ventral tongue near the frenulum.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L59 lecture PDF · slide/page 20",
"type": "gross",
"lecturePhoto": true
}
],
"gi6-l60-bovine-firm-tongue": [
{
"url": "pathology-course-photos/exam6/L60/wooden-tongue-cow.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L60/wooden-tongue-cow.jpg",
"caption": "Wooden tongue — cow with a firm, swollen, protruding tongue.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L60 lecture PDF · slide/page 14",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam6/L60/wooden-tongue-cut.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L60/wooden-tongue-cut.jpg",
"caption": "Cut tongue — many small pale pyogranulomas (arrows) scattered through the muscle.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Lecture 60 · slide 13 (original practice question) · Lecture 60 · slide 13 (original practice question) · Jeopardy visual reasoning variant; existing course figure · L60 lecture PDF · slide/page 13",
"type": "gross",
"lecturePhoto": true
}
],
"gi6-l61-canine-twisted-stomach": [
{
"url": "pathology-course-photos/exam6/L61/gdv-gross.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L61/gdv-gross.jpg",
"caption": "GDV — massively distended, dark red-black congested stomach.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L61 lecture PDF · slide/page 19",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam6/L61/gdv-rad.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam6/L61/gdv-rad.jpg",
"caption": "Radiograph — gas-filled, compartmentalized stomach.",
"prompt": "What does the imaging show?",
"credit": "L61 lecture PDF · slide/page 19",
"type": "imaging",
"lecturePhoto": true
}
],
"practice5-hcm": [
{
"url": "pathology-course-photos/exam5/L51/hcm-cut.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L51/hcm-cut.jpg",
"caption": "HCM — thick left ventricular wall and septum, small lumen.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L51 lecture PDF · slide/page 12",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam5/L51/hcm-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L51/hcm-histo.jpg",
"caption": "Histology — hypertrophied, disorganized myocytes (myofiber disarray).",
"prompt": "What is the key microscopic change?",
"credit": "L51 lecture PDF · slide/page 12",
"type": "histology",
"lecturePhoto": true
}
],
"practice5-cardiac-fibrin": [
{
"url": "pathology-course-photos/exam5/L52/fibrinous-pericarditis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L52/fibrinous-pericarditis.jpg",
"caption": "Fibrinous pericarditis — yellow-white fibrin strands on a red epicardium.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L52 lecture PDF · slide/page 29",
"type": "gross",
"lecturePhoto": true
}
],
"practice5-cavalier-valve": [
{
"url": "pathology-course-photos/exam5/L51/endocardiosis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L51/endocardiosis.jpg",
"caption": "Myxomatous degeneration — smooth, white, nodular thickening of the mitral leaflets.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L51 lecture PDF · slide/page 35",
"type": "gross",
"lecturePhoto": true
}
],
"practice5-pfo": [
{
"url": "pathology-course-photos/exam5/L52/pfo-probe.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L52/pfo-probe.jpg",
"caption": "Patent foramen ovale — probe passed from the right atrium to the left atrium.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L52 lecture PDF · slide/page 8",
"type": "gross",
"lecturePhoto": true
}
],
"practice5-pda": [
{
"url": "pathology-course-photos/exam5/L51/pda.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L51/pda.jpg",
"caption": "PDA — open ductus between the aorta and pulmonary artery.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L51 lecture PDF · slide/page 19",
"type": "gross",
"lecturePhoto": true
}
],
"practice5-cattle-hardware": [
{
"url": "pathology-course-photos/exam5/L52/trp-pericarditis.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L52/trp-pericarditis.jpg",
"caption": "Traumatic reticulopericarditis — thick, shaggy fibrinous exudate filling the pericardium.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L52 lecture PDF · slide/page 30",
"type": "gross",
"lecturePhoto": true
}
],
"practice5-bovine-heart-lymphoma": [
{
"url": "pathology-course-photos/exam5/L52/lymphoma-cow-epicardium.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L52/lymphoma-cow-epicardium.jpg",
"caption": "Bovine lymphoma — pale tan infiltrates in the heart.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L52 lecture PDF · slide/page 26",
"type": "gross",
"lecturePhoto": true
}
],
"exam7-navle-n1": [
{
"url": "pathology-course-photos/exam7/L68/listeria-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/listeria-histo.jpg",
"caption": "Listeriosis — brainstem microabscesses.",
"prompt": "What is the key microscopic change?",
"credit": "Lecture 68 · slide(s) 10–13 (original practice question) · Lecture 68 · slide(s) 10–13 (original practice question) · Jeopardy visual reasoning variant; existing course figure · L68 lecture PDF · slide/page 10",
"type": "histology",
"lecturePhoto": true
}
],
"exam7-navle-n6": [
{
"url": "pathology-course-photos/exam7/L68/ext-05.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/ext-05.jpg",
"caption": "NME (“pug encephalitis”), 15-month-old Pug — swollen cerebrum, dorsal view.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Davis-Thompson Foundation Arkive (formerly Noah’s Arkive), F62777 “NECROTIZING AND NON-SUPPURATIVE MENINGOENCEPHALITIS (PUG ENCEPHALITIS)”, submitted by ILLANES (Atlantic Veterinary College). License: CC BY-SA 4.0. https://slides.davisthompsonfoundation.org/arkive",
"type": "gross",
"lecturePhoto": true
}
],
"exam7-navle-s1": [
{
"url": "pathology-course-photos/exam7/L71/cushing-skin.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L71/cushing-skin.jpg",
"caption": "Cushing's — thin skin, truncal alopecia, comedones.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L71 lecture PDF · slide/page 31",
"type": "clinical",
"lecturePhoto": true
}
],
"exam7-navle-s3": [
{
"url": "pathology-course-photos/exam7/L72/orf.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/orf.jpg",
"caption": "Orf — thick proliferative crusts at the lips.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 11",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L72/orf-2.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/orf-2.jpg",
"caption": "Orf — muzzle and lips.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 11",
"type": "clinical",
"lecturePhoto": true
}
],
"exam7-navle-s5": [
{
"url": "pathology-course-photos/exam7/L72/rain-rot.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/rain-rot.jpg",
"caption": "Rain rot — tufted crusts along the dorsum.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 36",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L72/dermatophilus-cyto.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/dermatophilus-cyto.jpg",
"caption": "\"Railroad tracks\" — Dermatophilus on cytology.",
"prompt": "Identify the organism or cell type.",
"credit": "L72 lecture PDF · slide/page 37",
"type": "cytology",
"lecturePhoto": true
}
],
"exam7-navle-s8": [
{
"url": "pathology-course-photos/exam7/L74/pf-face.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L74/pf-face.jpg",
"caption": "Pemphigus foliaceus — symmetric crusting of face and ears.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L74 lecture PDF · slide/page 11",
"type": "clinical",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L74/pf-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L74/pf-histo.jpg",
"caption": "Subcorneal pustule with acantholytic cells; basement membrane intact.",
"prompt": "What is the key microscopic change?",
"credit": "L74 lecture PDF · slide/page 11",
"type": "histology",
"lecturePhoto": true
}
],
"exam7-navle-m1": [
{
"url": "pathology-course-photos/exam7/L75/sertoli-bilateral.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L75/sertoli-bilateral.jpg",
"caption": "White, firm tumor (fibrous).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L75 lecture PDF · slide/page 24",
"type": "gross",
"lecturePhoto": true
}
],
"exam7-navle-m3": [
{
"url": "pathology-course-photos/exam7/L75/bph.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L75/bph.jpg",
"caption": "Normal (N) vs hyperplastic (A) prostate — symmetric enlargement.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L75 lecture PDF · slide/page 30",
"type": "gross",
"lecturePhoto": true
}
],
"exam7-navle-f1": [
{
"url": "pathology-course-photos/exam7/L76/ceh.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L76/ceh.jpg",
"caption": "Cystic endometrial hyperplasia.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L76 lecture PDF · slide/page 17",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam7/L76/pyometra-dog.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L76/pyometra-dog.jpg",
"caption": "Dog pyometra.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L76 lecture PDF · slide/page 23",
"type": "gross",
"lecturePhoto": true
}
],
"exam7-navle-f3": [
{
"url": "pathology-course-photos/exam7/L76/ehv-lung.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L76/ehv-lung.jpg",
"caption": "EHV-1 abortion — fetal lung and liver.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L76 lecture PDF · slide/page 34",
"type": "gross",
"lecturePhoto": true
}
],
"exam7-navle-f5": [
{
"url": "pathology-course-photos/exam7/L76/fah-cat.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L76/fah-cat.jpg",
"caption": "Feline fibroadenomatous hyperplasia — dramatic mammary enlargement.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L76 lecture PDF · slide/page 18",
"type": "clinical",
"lecturePhoto": true
}
],
"exam7-navle-e1": [
{
"url": "pathology-course-photos/exam7/L79/ibk-calf.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L79/ibk-calf.jpg",
"caption": "Calf with pinkeye.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L79 lecture PDF · slide/page 33",
"type": "clinical",
"lecturePhoto": true
}
],
"exam7-navle-e3": [
{
"url": "pathology-course-photos/exam7/L79/eru-histo.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L79/eru-histo.jpg",
"caption": "ERU — lymphoplasmacytic uveitis.",
"prompt": "What is the key microscopic change?",
"credit": "L79 lecture PDF · slide/page 41",
"type": "histology",
"lecturePhoto": true
}
],
"exam7-navle-e4": [
{
"url": "pathology-course-photos/exam7/L79/fdim.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L79/fdim.jpg",
"caption": "Feline diffuse iris melanoma — patchy dark iris.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L79 lecture PDF · slide/page 46",
"type": "clinical",
"lecturePhoto": true
}
],
"exam7-navle-a1": [
{
"url": "pathology-course-photos/exam7/L78/polyp.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L78/polyp.jpg",
"caption": "CT and gross: polyp in the middle ear/nasopharynx (circled).",
"prompt": "What does the imaging show?",
"credit": "L78 lecture PDF · slide/page 21",
"type": "imaging",
"lecturePhoto": true
}
],
"exam7-navle-i1": [
{
"url": "pathology-course-photos/exam7/L68/ext-16.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/ext-16.jpg",
"caption": "Canine distemper — eosinophilic INTRANUCLEAR inclusion (arrow) in a cerebellar astrocyte.",
"prompt": "What is the key microscopic change?",
"credit": "Brazilian Journal of Veterinary Pathology — “Naturally occurring systemic canine distemper virus infection” case report (bjvp.org.br article 37). License: Used with permission reported by the site owner (not an open license; do not reuse outside VPQ). https://bjvp.org.br/bjvp/article/view/37/35",
"type": "histology",
"lecturePhoto": true
}
],
"exam7-navle-i2": [
{
"url": "pathology-course-photos/exam7/L68/cae-gross.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L68/cae-gross.jpg",
"caption": "CAE — tan/pink focus in the white matter (arrow).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Lecture 68 · slide(s) 23 (original practice question) · L68 lecture PDF · slide/page 23",
"type": "gross",
"lecturePhoto": true
}
],
"newx-horse-ppid": [
{
"url": "pathology-course-photos/exam4/L42/ppid-pituitary.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L42/ppid-pituitary.jpg",
"caption": "PPID — enlarged pituitary; pale pars intermedia adenoma (pn = pars nervosa, pa = pars anterior).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L42 lecture PDF · slide/page 38",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam4/L42/ppid-topline.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L42/ppid-topline.jpg",
"caption": "Loss of topline muscle.",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L42 lecture PDF · slide/page 39",
"type": "clinical",
"lecturePhoto": true
}
],
"s72-pseudocowpox": [
{
"url": "pathology-course-photos/exam7/L72/milkers-nodules.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L72/milkers-nodules.jpg",
"caption": "Milker's nodules on human hands (pseudocowpox).",
"prompt": "What do you see in this animal? Describe it before committing.",
"credit": "L72 lecture PDF · slide/page 12",
"type": "clinical",
"lecturePhoto": true
}
],
"practice5-bull-valve": [
{
"url": "pathology-course-photos/exam5/L51/vve.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L51/vve.jpg",
"caption": "Vegetative valvular endocarditis — large, friable, irregular vegetation on the valve.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L51 lecture PDF · slide/page 33",
"type": "gross",
"lecturePhoto": true
}
],
"practice5-bovine-sweetpotato": [
{
"url": "pathology-course-photos/exam5/L57/interstitial-bovine.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L57/interstitial-bovine.jpg",
"caption": "Bovine interstitial pneumonia — pale, puffy, non-collapsed lungs.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L57 lecture PDF · slide/page 42",
"type": "gross",
"lecturePhoto": true
}
],
"n34-urethral-obstruction": [
{
"url": "pathology-course-photos/exam3/L34/obstructed-bladder.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L34/obstructed-bladder.jpg",
"caption": "Obstruction — turgid bladder (top) and hemorrhagic, necrotic mucosa (bottom).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L34 lecture PDF · slide/page 19",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam3/L34/struvite-calculi.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L34/struvite-calculi.jpg",
"caption": "Struvite calculi and sand.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L34 lecture PDF · slide/page 18",
"type": "gross",
"lecturePhoto": true
}
],
"n38-fasciola-compare": [
{
"url": "pathology-course-photos/exam3/L38/fasciola-fluke.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L38/fasciola-fluke.jpg",
"caption": "Adult Fasciola hepatica (leaf-shaped fluke).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L38 lecture PDF · slide/page 27",
"type": "gross",
"lecturePhoto": true
},
{
"url": "pathology-course-photos/exam3/L38/fluke-tracts-chronic.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L38/fluke-tracts-chronic.jpg",
"caption": "Chronic — black-brown pigmented tracts with fibrosis.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L38 lecture PDF · slide/page 28",
"type": "gross",
"lecturePhoto": true
}
],
"n49-pig": [
{
"url": "pathology-course-photos/exam5/L57/glasser.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam5/L57/glasser.jpg",
"caption": "Glässer's disease — yellow fibrin over the pleura, pericardium and peritoneum.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "Lecture 57 · slide(s) 33–34 (original practice question) · L57 lecture PDF · slide/page 34",
"type": "gross",
"lecturePhoto": true
}
],
"n69-cerebellar-hypo": [
{
"url": "pathology-course-photos/exam1/L6/cerebellar-hypoplasia.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam1/L6/cerebellar-hypoplasia.jpg",
"caption": "Cerebellar hypoplasia — small cerebellum (bottom) vs normal (top).",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L6 lecture PDF · slide/page 14",
"type": "gross",
"lecturePhoto": true
}
],
"n68-ivdd": [
{
"url": "pathology-course-photos/exam4/L49/disc-herniation.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L49/disc-herniation.jpg",
"caption": "Disc extrusion — material in the canal compressing the cord.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L49 lecture PDF · slide/page 38",
"type": "gross",
"lecturePhoto": true
}
],
"exam7-navle-n7": [
{
"url": "pathology-course-photos/exam4/L49/disc-herniation.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam4/L49/disc-herniation.jpg",
"caption": "Disc extrusion — material in the canal compressing the cord.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L49 lecture PDF · slide/page 38",
"type": "gross",
"lecturePhoto": true
}
],
"n68-fce": [
{
"url": "pathology-course-photos/exam1/L14/fce-spinal-cord.jpg",
"sourceUrl": "https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam1/L14/fce-spinal-cord.jpg",
"caption": "Fibrocartilaginous embolism — focal malacia of the spinal cord.",
"prompt": "Describe the lesion (color, distribution, texture) before choosing a diagnosis.",
"credit": "L14 lecture PDF · slide/page 16",
"type": "gross",
"lecturePhoto": true
}
]
};
const I=window.VPQ_NECROPSY_DIFFERENTIAL_IMAGES=window.VPQ_NECROPSY_DIFFERENTIAL_IMAGES||{};
for(const id of Object.keys(ADD)){
  const d=I[id]||(I[id]={images:[],links:[]});d.images=d.images||[];
  for(const p of ADD[id])if(!d.images.some(x=>(x.url||x.file)===p.url))d.images.push(p);
}
window.VPQ_NECROPSY_CASE_LECTURE_PHOTOS={count:Object.keys(ADD).length,ids:Object.keys(ADD)};
})();
