# Parasitology curriculum inventory and quality plan
Status: Phase 1 lecture-title/objective mapping complete for available opening slides; detailed organism census, exam boundaries and image mapping incomplete. 2026-12-05.
Owner direction: NAVLE, clinical understanding, long-term retention; same layout as Clinical Pathology exam units. Preserve existing parasite IDs and all progress. No faculty names in new UI.

## Source map
CVM 713 original PDFs, opening slides 1–3 inspected unless noted. Combined decks retain combined range until individual boundaries verified. L1 objectives also on slide 16. L42 source missing; L34–35 slide 2 confirms intended hemococcidia block. L43 bonus. L21 slide 2 calls arthropod/cestode material Exam 3; L34–35 slide 2 calls protozoa Exam 6. L1 slide 6 describes five exams and cumulative final. Exam objectives documents overlap (one L1–10, another starts L8); do not hard-code exam boundaries until reconciled. Use lecture blocks initially.

| Lecture | Topic | Initial coverage work |
|---|---|---|
|1|Principles of parasitism|Host roles, infection vs disease, epidemiology|
|2|Canine/feline hookworms|Existing Ancylostoma/Uncinaria profiles; audit species and images|
|3|Canine/feline ascarids|Existing Toxocara/Toxascaris/Baylisascaris|
|4|Whipworms and Capillaria|Correct Trichuris vulpis L3 mapping; distinguish bipolar-plug eggs|
|5|Strongyloides stercoralis|Existing profile; autoinfection and diagnostic larvae|
|6|Ollulanus, Physaloptera, Spirocerca|Existing profiles; compare gastric/esophageal disease|
|7|Dog/cat treatment and control|Current CAPC guidance; pseudo-Addison differential|
|8|Equine large/small strongyles|Existing S. vulgaris/cyathostomins; census other species|
|9|Equine ascarids, pinworms, stomach worms|Parascaris, Oxyuris present; S. westeri and Draschia/Habronema gaps|
|10|Equine treatment/control|Current AAEP, resistance and FECRT|
|11–12|Production animal GI nematodes|Ostertagia, Haemonchus, Trichostrongylus, Cooperia; verify L12 split|
|13|Swine GI nematodes|Ascaris suum, Trichuris suis, Oesophagostomum dentatum, Stephanurus dentatus, Trichinella spiralis; last absent in inspected profile modules|
|14|Poultry GI parasites|Ascaridia, Heterakis, Capillaria, Syngamus, spirurids; Histomonas connection|
|15|Respiratory nematodes|Full organism census and images needed|
|16|Canine heartworm biology/prevention|Dirofilaria immitis; AHS current guidance|
|17|Canine heartworm diagnosis/treatment|AHS current guidance|
|18|Canine heartworm treatment options|AHS current guidance; avoid obsolete protocol advice|
|19|Feline heartworm|HARD, species-specific diagnostic limitations|
|20|Urinary/ocular/skin/CNS nematodes|Capillaria, Dioctophyme renale, Thelazia, Dracunculus, Parelaphostrongylus tenuis, Halicephalobus gingivalis; verify spelling/synonyms|
|21|Arthropod overview|Metamorphosis, biological/mechanical vectors|
|22|Ticks|Species census, identification, vector associations|
|23|Mites|Mesostigmatid, astigmatid, prostigmatid; skin scrapings|
|24|Fleas and lice|Flea stages, chewing/sucking lice and host specificity|
|25–26|Diptera|Mosquitoes, midges, biting/nonbiting flies, flesh/bot flies|
|27–29|Cyclophyllidian tapeworms|Species census, intermediate hosts, larval stages|
|30|Aquatic-cycle tapeworms and trematode overview|Diphyllobothrium, Spirometra; nomenclature check|
|31–32|Trematodes|Fasciola, Paramphistomum, Nanophyetus, Paragonimus, Dicrocoelium, Platynosomum, Heterobilharzia; existing Alaria profile verify source|
|33|Acanthocephala|Thorny-headed worms; include distinct atlas category|
|34–35|Flagellate protozoa|Giardia, Tritrichomonas, Trichomonas, Trypanosoma cruzi, Leishmania|
|36–37|Intestinal coccidia|Cryptosporidium, Eimeria, Cystoisospora; host/species census|
|38–39|Toxoplasma gondii|Existing profile; host and stage comparisons|
|40|Neospora caninum and Sarcocystis neurona|Abortion, neurologic disease, EPM|
|41–42|Hepatozoon, Babesia, Cytauxzoon|L41 available; L42 missing; reuse verified blood parasite images; distinguish ingestion of infected tick for Hepatozoon from tick bite transmission, verify species-specific details|
|43|Bonus protozoa review|Cumulative comparison|

## Existing infrastructure
46 profiles counted in pathogen-microscope-atlas.js (17), livestock-avian-parasites.js (17), microscopy-photo-expansion.js (1), parasitology-lecture-supplement.js (11). These are records, not full lecture coverage. Preserve stable IDs. Existing practical lab: ten decision questions plus McMaster, micrometer, FECRT and method exercises. Use clinpath-exam1-unit.js as visual/behavior template, shared mastery and typed answer requirements. No parallel photo catalog. No changes to Supabase.
## Sources
Original lecture decks and objectives; Georgis 10th ed uploaded 490-page PDF (lectures may cite 11th edition; do not conflate pagination); diagnostic procedures manual, fecal labs, egg count exercise, student parasite spreadsheet and visual guides. NC State veterinary parasitology as linked reference; CAPC, AAEP, AHS, WormX, CDC DPDx, FDA and peer-reviewed literature for current guidance. Cite dated verification for clinical updates and distinguish lecture/textbook from updates. No copying graded questions. Do not publish copyrighted photos without documented applicable permission.
## Photo workflow and acceptance
Current catalog snapshot: 3811 records; 24 broad keyword matches including unrelated findings. Candidates include Babesia/Cytauxzoon blood images, heartworm radiographs, EPM and cerebrospinal nematodiasis specimens; verify actual images and original metadata first. Never assume labels or permissions from filenames. Search canonical catalog before extracting. Extract original embedded images where available, preserve scale bars and context, record source slide/figure, stage, species, specimen, magnification if known, attribution and permissions; deduplicate and register canonical paths and usedIn associations only once verified. Keep restricted images local. If raw bytes inaccessible, try duplicate authorized source; document gaps. Do not generate simulated diagnostic photos as authentic specimens.
Per organism: scientific name/synonyms, host roles, location, infective/diagnostic stages, morphology, pathogenesis, signs, diagnosis and limitations, clinical management, zoonosis, source pointers, photo status, existing profile/questions/cases, lesson/atlas/mastery associations. Per lesson: learn normal/biology -> mechanism -> verified visuals -> patient -> 5 quick checks -> skill practice -> cases. Include comparison tables and original life-cycle diagrams. No false completion claims. Stable reward IDs, existing editors, accessible fonts, stars/missed/resume, plausible distractors and detailed rationales. Test navigation and real rendering before release.
## Next
Complete full-slide organism census and image mapping in batches, beginning L1–10. Confirm exam labels, not required for initial lecture-block development. Build course hub and units after mapping; add photos alongside lessons. Preserve concurrent pathology changes. This document is not a finished curriculum or live feature.
