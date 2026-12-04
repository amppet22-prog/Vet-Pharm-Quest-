# Supplemental pathology case intake — owner requested
Status: staging specification, not implemented or deployed. Existing A–E course reconciliation remains priority. Do not change shared case files concurrently with active Work/automation. Supplemental items are not automatically final-exam eligible; label External source / Supplemental case. Filter by system and species; neutral titles, progressive evidence, no diagnosis in title, initial captions, alt text or visible source URL. Reveal source and diagnosis after appropriate answer. Preserve original IDs and images. Use local assets only where license/permission supports public redistribution; otherwise source links after reveal. Verify image decoding and zoom in browser. Distinguish source facts from simulated teaching additions.

| ID | System | Species | Neutral title | Instructor-only interpretation | Source / media |
|---|---|---|---|---|---|
| SUP-REN-01 | Urinary | Cat | Case 01 — 6-month-old female cat | Renal oxalosis, suspected ethylene glycol toxicity, not confirmed exposure | https://www.awanuivets.co.nz/all-that-glitters-is-not-gold/ Fig 1 |
| SUP-REN-02 | Urinary | Sandhill crane | Case 02 — Sandhill crane | Calcium oxalate deposition; etiology uncertain | https://healthywildlife.ca/calcium-oxalate-crystals-in-the-kidneys/ Fig 1; raccoon Fig 2 comparison |
| SUP-REN-03 | Urinary | Cat | Case 03 — Feline necropsy | Calcium oxalate nephrolithiasis with CKD | https://www.researchgate.net/figure/Sagitally-sectioned-kidney-from-a-cat-with-calcium-oxalate-nephrolithiasis-and-chronic_fig1_315733133 |
| SUP-REN-04 | Urinary | Cat | Case 04 — Feline specimen | Bilateral renal fusion | https://vanat.ahc.umn.edu/vetAnomal/sysUG/UG17.html |
| SUP-REN-05 | Urinary | Cat | Case 05 — Domestic cat | Hydronephrosis | https://researcherslinks.com/articles/diagnostic-and-anatomical-studies-on-unilateral-hydronephrosis-in-domestic-cats-nx1913 |
| SUP-REN-06 | Urinary | Chicken | Case 06 — Juvenile chickens | Avian nephritis with urate deposition; ANV identified in subset | https://www.researchgate.net/figure/Swollen-pale-enlarged-kidneys-showing-prominent-tubular-pattern-The-ureters-on-both_fig2_7167227 |
| SUP-REP-01 | Reproductive | Horse | Case 07 — 17-year-old Thoroughbred mare | Hemoabdomen attributed to uterine artery rupture | Baker, Periparturient Hemorrhage in a Mare, TVN Winter 2022, uploaded PDF figs 2–4 |
| SUP-REP-02 | Reproductive | Sheep | Case 08 — Ovine flock investigation | Chlamydia abortus, suppurative necrotizing placentitis | Caspe et al. 2025 doi:10.1016/j.smallrumres.2025.107632 CC BY, figs 1–5; experimental specimens, not individual clinical case |
| SUP-REP-03 | Reproductive | Cattle | Case 09 — Bovine perinate | Distinguish infection, exposure, causality and dystocia | Mee et al. 2021 doi:10.3390/ani11041033 CC BY; Borel et al. 2014 doi:10.1016/j.tvjl.2014.03.015; review-based simulation |
| SUP-END-01 | Endocrine | Dog | Case 10 — Senior Pit Bull | Neuroendocrine neoplasm; insulinoma requires clinical correlation | Viesselmann 2016 dvm360 uploaded PDF figs 3–4 are from a different dog, mark comparison images |
| SUP-SKIN-01 | Integumentary | Dog | Case 11 — Canine patient | Demodicosis; evaluate age, extent, secondary infection | Koch 2017 TVP uploaded PDF figs 1–6; review-based simulation |

## Staged authoring
REN-01: six-month-old female kitten, lethargy/vomiting/abdominal pain, household cluster; urea >50 (6.6–12.6 mmol/L), creatinine 992 (67–150 µmol/L), phosphate >5.81 (1.07–2.22 mmol/L), USG 1.012. Ask localization of azotemia; then reveal tubular necrosis and birefringent sheaves; ask likely diagnosis and why crystals alone do not confirm exposure. Compare ischemic AKI, other causes of oxalosis, obstruction.
REN-02: necropsy of crane; reveal intratubular broken-glass-like crystals; ask lesion, potential etiologies and limits of attribution. Do not assign confirmed poisoning.
REN-03: gross small irregular kidney with multiple pelvic stones; compare chronic renal scarring, hydronephrosis and nephrocalcinosis; stone composition from source, not inferred by gross appearance alone.
REN-04: present anatomy image without labels before asking structural anomaly; distinguish fusion from unilateral agenesis or ectopia; no invented clinical history.
REN-05: reveal enlarged renal pelvis and loss of parenchyma on imaging; compare cystic disease, renal mass and pyelonephritis; investigate obstruction, do not imply every case had calculi.
REN-06: young flock, diarrhea and mortality; reveal pale swollen kidneys and urate-filled ureters; distinguish uricosis from calcium oxalate nephrosis; original study found ANV in 5/10 by nested PCR.
REP-01: 17-year-old multiparous Thoroughbred, postpartum colic, pale tacky membranes, prolonged CRT; reveal free swirling abdominal fluid and frank blood on abdominocentesis; compare uterine tear, GI colic and hemorrhage; trend PCV/TP with source intervals and interpret likely arterial rupture.
REP-02: simulation based on experimental study; reveal gross placenta then histology with suppurative necrosis, vasculitis/thrombosis; compare toxoplasmosis, Coxiella and other abortifacients; reveal etiologic evidence separately.
REP-03: review-based simulated investigation, distinguish pathogen detection from causation; examine fetus and placenta, herd/dam history; use actual source figure as attributed comparison only.
END-01: pancreatic aspirate, naked nuclei and indistinct borders; ask cellular origin, then limitations of cytology; insulinoma versus other neuroendocrine tumors requires clinical/lab correlation. Do not fabricate actual patient's glucose or insulin.
SKIN-01: simulated dog with alopecia, erythema, scaling; compare dermatophytosis, bacterial folliculitis and demodicosis; reveal scraping image; evaluate secondary infection and adult-onset underlying disease. Avoid dated therapy recommendations without current audit.

## Normals atlas
Add as category inside Specimen Cabinet (not a new room). Organize by system/species, gross/histology/diagram, link to abnormal comparison after study. Start reproductive: diffuse (horse/pig), cotyledonary (ruminants), zonary (dog/cat), discoid (primates/many rodents). Uploaded four-panel schematic is a normal structural comparison, license/source pending. Uploaded Caspe figure 1 is infected ewe placenta, NOT normal; retain as abnormal annotated anatomy reference. Use source-confirmed healthy gross/histology before labeling any tissue normal. Uploaded placenta PDF is supplemental, not professor lecture; verify terminology before release.

## Release gate
- [ ] Reconcile IDs with existing case bank and avoid duplicate cases
- [ ] Implement staged cases and supplemental filters without altering final scope
- [ ] Verify image licenses, source captions and local assets; flag unavailable permissions
- [ ] Add Normals category and verified normal placenta examples
- [ ] Test cases, reveal boundaries, image zoom and load in browser
- [ ] Verify deployment before marking complete

## Owner clarification — signalment-first and atlas reuse
Student-facing titles must use case number and verified signalment/species or specimen context only; no diagnosis, lesion, organ dysfunction, test interpretation or chief complaint in title. Do not invent age/sex/breed. Keep system/species filters for targeted practice; hide system labels in mixed-system mode until reveal. Present complaint/history inside the case, then staged evidence. Keep diagnosis-bearing source titles, captions, filenames displayed to users, and atlas links behind reveal. Use each suitable pathology photograph either as a staged case image or as an additional image on an existing matching atlas entry (both when useful, with shared asset references and credit). Do not create redundant atlas entries merely to add a photograph. Flag uncertain diagnoses and permissions; preserve existing images. Normal examples require verified healthy tissue; infected placenta anatomy panel is not normal. Main A–E work stays first priority.
