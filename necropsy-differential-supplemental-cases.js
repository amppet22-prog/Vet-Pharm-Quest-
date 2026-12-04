/* Supplemental external-source cases; separate from lecture bank. */
(function(){'use strict';const b=window.VPQ_NECROPSY_DIFFERENTIAL_CASES;if(!Array.isArray(b?.cases))return;const cases=[
  {
    "id": "supp-path-01",
    "lecture": "32",
    "system": "Urinary",
    "species": "6-month-old female cat",
    "title": "Supplemental case 01 — 6-month-old female cat",
    "history": "Vomiting, lethargy and abdominal pain; four household cats recently died or became ill. Bloodwork: urea >50 mmol/L (RI 6.6–12.6), creatinine 992 µmol/L (67–150), phosphate >5.81 mmol/L (1.07–2.22), USG 1.012.",
    "gross": "Gross findings not reported in the source.",
    "histo": "Severe multifocal subacute tubular necrosis and regeneration; intraluminal birefringent yellow crystals arranged in sheaves.",
    "best": "Renal oxalosis, suspected ethylene glycol toxicosis",
    "morph": "Kidneys: multifocal severe subacute tubular necrosis with intratubular crystalline deposits",
    "mechanism": "Oxalate precipitation injures tubular epithelium; shared exposure is plausible but not confirmed.",
    "tests": "Exposure investigation and toxicology where feasible; crystals alone do not prove ethylene glycol.",
    "ref": "External source / supplemental; not a lecture-derived case. https://www.awanuivets.co.nz/all-that-glitters-is-not-gold/",
    "sourceType": "DDx",
    "supplemental": true,
    "options": [
      {
        "name": "Renal oxalosis, suspected ethylene glycol toxicosis",
        "role": "best",
        "supports": "Best matches the supplied evidence and source interpretation.",
        "against": "Consider the stated limits of confirmation.",
        "hist": "Severe multifocal subacute tubular necrosis and regeneration; intraluminal birefringent yellow crystals arranged in sheaves."
      },
      {
        "name": "Ischemic tubular injury",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Can cause acute azotemia, but does not explain abundant oxalate deposits.",
        "hist": "Can cause acute azotemia, but does not explain abundant oxalate deposits."
      },
      {
        "name": "Ascending bacterial pyelonephritis",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Would expect suppurative pelvic/tubular inflammation.",
        "hist": "Would expect suppurative pelvic/tubular inflammation."
      },
      {
        "name": "Chronic glomerulopathy",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Would expect primary glomerular lesions rather than dominant crystal-associated tubular injury.",
        "hist": "Would expect primary glomerular lesions rather than dominant crystal-associated tubular injury."
      }
    ]
  },
  {
    "id": "supp-path-02",
    "lecture": "32",
    "system": "Urinary",
    "species": "Sandhill crane",
    "title": "Supplemental case 02 — Sandhill crane",
    "history": "A wild crane is submitted for necropsy. The cause of death is not established by the renal finding alone.",
    "gross": "No gross renal lesion specified.",
    "histo": "Broken-glass-like crystals in a renal tubule, with associated inflammatory cells.",
    "best": "Renal calcium oxalate deposition",
    "morph": "Kidney: intratubular crystalline deposition",
    "mechanism": "Oxalate can precipitate within tubules; multiple sources of oxalate are possible.",
    "tests": "Assess lesion burden, exposure history and other necropsy findings.",
    "ref": "External source / supplemental; not a lecture-derived case. https://healthywildlife.ca/calcium-oxalate-crystals-in-the-kidneys/",
    "sourceType": "DDx",
    "supplemental": true,
    "options": [
      {
        "name": "Renal calcium oxalate deposition",
        "role": "best",
        "supports": "Best matches the supplied evidence and source interpretation.",
        "against": "Consider the stated limits of confirmation.",
        "hist": "Broken-glass-like crystals in a renal tubule, with associated inflammatory cells."
      },
      {
        "name": "Urate deposition",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Urate deposits have different morphology and processing characteristics.",
        "hist": "Urate deposits have different morphology and processing characteristics."
      },
      {
        "name": "Renal amyloidosis",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Amyloid is extracellular protein deposition, not angular intratubular crystals.",
        "hist": "Amyloid is extracellular protein deposition, not angular intratubular crystals."
      },
      {
        "name": "Tubular mineralization",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Mineralization can be basophilic but crystal morphology and polarization aid distinction.",
        "hist": "Mineralization can be basophilic but crystal morphology and polarization aid distinction."
      }
    ]
  },
  {
    "id": "supp-path-03",
    "lecture": "34",
    "system": "Urinary",
    "species": "Cat",
    "title": "Supplemental case 03 — Cat",
    "history": "A published renal specimen is examined; clinical history is limited.",
    "gross": "Small irregular kidney with multiple discrete stones in the renal pelvis.",
    "histo": "Histology not supplied with the figure.",
    "best": "Nephrolithiasis with chronic kidney disease",
    "morph": "Kidney: pelvic calculi with reduced irregular renal parenchyma",
    "mechanism": "Calculi and chronic renal disease can coexist; causal direction cannot be inferred from the image.",
    "tests": "Analyze stone composition; assess renal function and obstruction.",
    "ref": "External source / supplemental; not a lecture-derived case. https://www.researchgate.net/figure/Sagitally-sectioned-kidney-from-a-cat-with-calcium-oxalate-nephrolithiasis-and-chronic_fig1_315733133",
    "sourceType": "DDx",
    "supplemental": true,
    "options": [
      {
        "name": "Nephrolithiasis with chronic kidney disease",
        "role": "best",
        "supports": "Best matches the supplied evidence and source interpretation.",
        "against": "Consider the stated limits of confirmation.",
        "hist": "Histology not supplied with the figure."
      },
      {
        "name": "Hydronephrosis without calculi",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Pelvic dilatation alone does not explain discrete stones.",
        "hist": "Pelvic dilatation alone does not explain discrete stones."
      },
      {
        "name": "Diffuse renal mineralization",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Diffuse tissue deposits differ from discrete pelvic calculi.",
        "hist": "Diffuse tissue deposits differ from discrete pelvic calculi."
      },
      {
        "name": "Renal lymphoma",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "An expansile infiltrative mass is not described.",
        "hist": "An expansile infiltrative mass is not described."
      }
    ]
  },
  {
    "id": "supp-path-04",
    "lecture": "31",
    "system": "Urinary",
    "species": "Cat",
    "title": "Supplemental case 04 — Cat",
    "history": "A cadaver specimen is examined. No clinical history is provided.",
    "gross": "Both renal units are joined; sectioning shows a continuous horseshoe-shaped cortex.",
    "histo": "No histology supplied.",
    "best": "Congenital bilateral renal fusion",
    "morph": "Kidneys: congenital fusion",
    "mechanism": "Developmental fusion produces abnormal renal configuration.",
    "tests": "Trace ureters and vascular anatomy; assess function separately.",
    "ref": "External source / supplemental; not a lecture-derived case. https://vanat.ahc.umn.edu/vetAnomal/sysUG/UG17.html",
    "sourceType": "DDx",
    "supplemental": true,
    "options": [
      {
        "name": "Congenital bilateral renal fusion",
        "role": "best",
        "supports": "Best matches the supplied evidence and source interpretation.",
        "against": "Consider the stated limits of confirmation.",
        "hist": "No histology supplied."
      },
      {
        "name": "Unilateral renal agenesis",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Two renal units are present.",
        "hist": "Two renal units are present."
      },
      {
        "name": "Renal ectopia without fusion",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Ectopia alone does not establish fused cortex.",
        "hist": "Ectopia alone does not establish fused cortex."
      },
      {
        "name": "Acquired perirenal adhesion",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "External adhesions do not explain continuity of renal cortex.",
        "hist": "External adhesions do not explain continuity of renal cortex."
      }
    ]
  },
  {
    "id": "supp-path-05",
    "lecture": "33",
    "system": "Urinary",
    "species": "Domestic cat",
    "title": "Supplemental case 05 — Domestic cat",
    "history": "Teaching scenario based on a published feline study. Imaging identifies marked asymmetry of the kidneys.",
    "gross": "One renal pelvis is markedly expanded with loss of surrounding parenchymal architecture.",
    "histo": "Histology not reported for this individual teaching scenario.",
    "best": "Unilateral hydronephrosis",
    "morph": "Kidney: pelvic dilation with parenchymal loss",
    "mechanism": "Impaired urine drainage can increase pressure and cause progressive parenchymal atrophy.",
    "tests": "Trace ureter, assess calculi or other obstruction and contralateral function.",
    "ref": "External source / supplemental; not a lecture-derived case. https://researcherslinks.com/articles/diagnostic-and-anatomical-studies-on-unilateral-hydronephrosis-in-domestic-cats-nx1913",
    "sourceType": "DDx",
    "supplemental": true,
    "options": [
      {
        "name": "Unilateral hydronephrosis",
        "role": "best",
        "supports": "Best matches the supplied evidence and source interpretation.",
        "against": "Consider the stated limits of confirmation.",
        "hist": "Histology not reported for this individual teaching scenario."
      },
      {
        "name": "Polycystic kidney disease",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Multiple separate cysts differ from a centrally expanded pelvis.",
        "hist": "Multiple separate cysts differ from a centrally expanded pelvis."
      },
      {
        "name": "Renal neoplasia",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "An expansile solid mass is not the reported pattern.",
        "hist": "An expansile solid mass is not the reported pattern."
      },
      {
        "name": "Pyelonephritis",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Infection can coexist; pelvic enlargement alone does not establish infection.",
        "hist": "Infection can coexist; pelvic enlargement alone does not establish infection."
      }
    ]
  },
  {
    "id": "supp-path-06",
    "lecture": "32",
    "system": "Urinary",
    "species": "Juvenile chickens",
    "title": "Supplemental case 06 — Juvenile chickens",
    "history": "Young flock with diarrhea, poor growth and increased mortality.",
    "gross": "Pale enlarged kidneys with prominent tubular pattern; both ureters distended with white material.",
    "histo": "Tubular degeneration/necrosis and focal mononuclear interstitial infiltrates; cytoplasmic inclusions in tubular epithelial cells.",
    "best": "Avian nephritis with urate deposition",
    "morph": "Kidneys: acute tubular nephrosis with uricosis",
    "mechanism": "Renal injury impairs urate excretion; avian nephritis virus was detected in a subset of examined birds.",
    "tests": "PCR and lesion correlation; assess other infectious, nutritional and dehydration causes.",
    "ref": "External source / supplemental; not a lecture-derived case. https://www.researchgate.net/figure/Swollen-pale-enlarged-kidneys-showing-prominent-tubular-pattern-The-ureters-on-both_fig2_7167227",
    "sourceType": "DDx",
    "supplemental": true,
    "options": [
      {
        "name": "Avian nephritis with urate deposition",
        "role": "best",
        "supports": "Best matches the supplied evidence and source interpretation.",
        "against": "Consider the stated limits of confirmation.",
        "hist": "Tubular degeneration/necrosis and focal mononuclear interstitial infiltrates; cytoplasmic inclusions in tubular epithelial cells."
      },
      {
        "name": "Calcium oxalate nephrosis",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Oxalate crystals differ from ureteral urates.",
        "hist": "Oxalate crystals differ from ureteral urates."
      },
      {
        "name": "Bacterial septicemia",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Culture and systemic lesions would support bacterial infection.",
        "hist": "Culture and systemic lesions would support bacterial infection."
      },
      {
        "name": "Nutritional or dehydration-associated gout",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Can cause gout but does not explain viral inclusions and positive ANV testing in the source subset.",
        "hist": "Can cause gout but does not explain viral inclusions and positive ANV testing in the source subset."
      }
    ]
  },
  {
    "id": "supp-path-07",
    "lecture": "75",
    "system": "Reproductive",
    "species": "17-year-old multiparous Thoroughbred mare",
    "title": "Supplemental case 07 — 17-year-old multiparous Thoroughbred mare",
    "history": "Shortly after foaling, the mare becomes restless, flank watches and repeatedly rises and lies down. Pale tacky mucosa and prolonged CRT. Bloodwork: PCV falls from 47% to 40% (RI 27–43%), TP from 7.6 to 6.8 g/dL (4.6–6.9).",
    "gross": "Ultrasound reveals swirling heterogeneous abdominal fluid; abdominocentesis retrieves frank blood.",
    "histo": "No tissue histology obtained in this surviving patient.",
    "best": "Periparturient hemoabdomen attributed to uterine artery rupture",
    "morph": "Abdominal cavity: hemoperitoneum",
    "mechanism": "Vascular rupture after parturition can produce acute blood loss and broad ligament hematoma.",
    "tests": "Serial PCV/TP, ultrasound, perfusion monitoring; broad ligament hematoma supports suspected source.",
    "ref": "External source / supplemental; not a lecture-derived case. Baker, Today's Veterinary Nurse, Winter 2022, figures 2–4",
    "sourceType": "DDx",
    "supplemental": true,
    "options": [
      {
        "name": "Periparturient hemoabdomen attributed to uterine artery rupture",
        "role": "best",
        "supports": "Best matches the supplied evidence and source interpretation.",
        "against": "Consider the stated limits of confirmation.",
        "hist": "No tissue histology obtained in this surviving patient."
      },
      {
        "name": "Uterine tear",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Consider after foaling; direct tear evidence is not reported.",
        "hist": "Consider after foaling; direct tear evidence is not reported."
      },
      {
        "name": "Primary gastrointestinal colic",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Does not explain frank abdominal blood as well.",
        "hist": "Does not explain frank abdominal blood as well."
      },
      {
        "name": "Postpartum metritis",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Would expect uterine inflammatory signs rather than primary acute blood loss.",
        "hist": "Would expect uterine inflammatory signs rather than primary acute blood loss."
      }
    ]
  },
  {
    "id": "supp-path-08",
    "lecture": "77",
    "system": "Reproductive",
    "species": "Ewe",
    "title": "Supplemental case 08 — Ewe",
    "history": "Teaching scenario based on experimentally infected ewe placentas; investigate late gestation loss.",
    "gross": "Cotyledons and intervening membranes show discoloration and cream exudate.",
    "histo": "Suppurative necrosis, vasculitis and thrombosis of placental vessels.",
    "best": "Chlamydial placentitis",
    "morph": "Placenta: suppurative necrotizing placentitis with vasculitis and thrombosis",
    "mechanism": "Vascular injury and inflammation impair maternal-fetal exchange.",
    "tests": "Placental PCR and lesion-associated antigen testing; use zoonotic precautions.",
    "ref": "External source / supplemental; not a lecture-derived case. https://doi.org/10.1016/j.smallrumres.2025.107632",
    "sourceType": "DDx",
    "supplemental": true,
    "options": [
      {
        "name": "Chlamydial placentitis",
        "role": "best",
        "supports": "Best matches the supplied evidence and source interpretation.",
        "against": "Consider the stated limits of confirmation.",
        "hist": "Suppurative necrosis, vasculitis and thrombosis of placental vessels."
      },
      {
        "name": "Toxoplasma-associated placentitis",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "May cause cotyledonary necrosis; agent testing differentiates.",
        "hist": "May cause cotyledonary necrosis; agent testing differentiates."
      },
      {
        "name": "Coxiella-associated placentitis",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Can produce overlapping placental lesions; agent-specific testing is needed.",
        "hist": "Can produce overlapping placental lesions; agent-specific testing is needed."
      },
      {
        "name": "Brucella-associated placentitis",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Can cause necrotizing placentitis; laboratory confirmation is essential.",
        "hist": "Can cause necrotizing placentitis; laboratory confirmation is essential."
      }
    ]
  },
  {
    "id": "supp-path-09",
    "lecture": "77",
    "system": "Reproductive",
    "species": "Bovine perinate",
    "title": "Supplemental case 09 — Bovine perinate",
    "history": "Review-based specimen investigation: determine whether infection contributed to perinatal death.",
    "gross": "Extensive fibrinous material coats the pericardium in a published comparison specimen.",
    "histo": "Individual histology is not supplied for this figure.",
    "best": "Fibrinous pericarditis associated with Bacillus licheniformis infection in the source specimen",
    "morph": "Pericardium: extensive fibrinous pericarditis",
    "mechanism": "Fetal infection can induce inflammatory lesions; detecting an organism alone does not establish cause of death.",
    "tests": "Examine fetus and placenta, obtain appropriate cultures and assess competing causes such as dystocia.",
    "ref": "External source / supplemental; not a lecture-derived case. https://doi.org/10.3390/ani11041033",
    "sourceType": "DDx",
    "supplemental": true,
    "options": [
      {
        "name": "Fibrinous pericarditis associated with Bacillus licheniformis infection in the source specimen",
        "role": "best",
        "supports": "Best matches the supplied evidence and source interpretation.",
        "against": "Consider the stated limits of confirmation.",
        "hist": "Individual histology is not supplied for this figure."
      },
      {
        "name": "Dystocia-associated asphyxia",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "May cause death but does not explain fibrinous pericarditis.",
        "hist": "May cause death but does not explain fibrinous pericarditis."
      },
      {
        "name": "Other bacterial fetal infection",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Can cause identical morphology; culture and context separate agents.",
        "hist": "Can cause identical morphology; culture and context separate agents."
      },
      {
        "name": "Incidental microbial contamination",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Inflammatory lesions support true infection rather than contamination alone.",
        "hist": "Inflammatory lesions support true infection rather than contamination alone."
      }
    ]
  },
  {
    "id": "supp-path-10",
    "lecture": "42",
    "system": "Endocrine",
    "species": "Senior Pit Bull",
    "title": "Supplemental case 10 — Senior Pit Bull",
    "history": "Pancreatic aspirate is evaluated. The supplied article discusses neuroendocrine cytology; the illustrated aspirates are from other dogs.",
    "gross": "Pancreatic mass; gross details not supplied.",
    "histo": "Highly cellular aspirate with numerous free round nuclei, stippled chromatin, loose cell clusters and indistinct cytoplasmic borders.",
    "best": "Pancreatic neuroendocrine neoplasm; insulinoma requires clinical correlation",
    "morph": "Pancreas: neuroendocrine neoplasm (cytologic interpretation)",
    "mechanism": "Fragile endocrine cells yield naked nuclei; secretory function is not established by morphology.",
    "tests": "Correlate glucose and insulin, clinical signs, imaging and staging.",
    "ref": "External source / supplemental; not a lecture-derived case. Viesselmann, dvm360, April 8 2016, figures 3–4",
    "sourceType": "DDx",
    "supplemental": true,
    "options": [
      {
        "name": "Pancreatic neuroendocrine neoplasm; insulinoma requires clinical correlation",
        "role": "best",
        "supports": "Best matches the supplied evidence and source interpretation.",
        "against": "Consider the stated limits of confirmation.",
        "hist": "Highly cellular aspirate with numerous free round nuclei, stippled chromatin, loose cell clusters and indistinct cytoplasmic borders."
      },
      {
        "name": "Pancreatic exocrine carcinoma",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Typically different epithelial arrangement and morphology.",
        "hist": "Typically different epithelial arrangement and morphology."
      },
      {
        "name": "Pancreatic inflammation",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Inflammatory populations rather than dominant neuroendocrine cells.",
        "hist": "Inflammatory populations rather than dominant neuroendocrine cells."
      },
      {
        "name": "Other functional pancreatic neuroendocrine tumor",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Cannot reliably separate other neuroendocrine tumors by cytology alone.",
        "hist": "Cannot reliably separate other neuroendocrine tumors by cytology alone."
      }
    ]
  },
  {
    "id": "supp-path-11",
    "lecture": "72",
    "system": "Integumentary",
    "species": "Dog",
    "title": "Supplemental case 11 — Dog",
    "history": "Review-based teaching specimen. A dog has progressive alopecia and erythema with scaling and crusting.",
    "gross": "Multifocal to generalized hair loss and erythematous skin.",
    "histo": "Skin scraping reveals elongated mites with short anterior legs; tissue histology not provided.",
    "best": "Canine demodicosis",
    "morph": "Skin: follicular mite infestation with dermatitis",
    "mechanism": "Proliferation of follicular mites may accompany impaired host immunity and secondary infection.",
    "tests": "Deep skin scrapings, cytology for secondary infection and evaluation for underlying disease when adult onset.",
    "ref": "External source / supplemental; not a lecture-derived case. Koch, Today's Veterinary Practice, Jan/Feb 2017, figures 1–6",
    "sourceType": "DDx",
    "supplemental": true,
    "options": [
      {
        "name": "Canine demodicosis",
        "role": "best",
        "supports": "Best matches the supplied evidence and source interpretation.",
        "against": "Consider the stated limits of confirmation.",
        "hist": "Skin scraping reveals elongated mites with short anterior legs; tissue histology not provided."
      },
      {
        "name": "Dermatophytosis",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Fungal testing distinguishes dermatophytes from mites.",
        "hist": "Fungal testing distinguishes dermatophytes from mites."
      },
      {
        "name": "Bacterial folliculitis",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "May coexist; cytology identifies bacterial inflammation.",
        "hist": "May coexist; cytology identifies bacterial inflammation."
      },
      {
        "name": "Sarcoptic mange",
        "role": "possible",
        "supports": "A relevant alternative for this presentation or lesion.",
        "against": "Different mite morphology and sampling pattern.",
        "hist": "Different mite morphology and sampling pattern."
      }
    ]
  }
];for(const c of cases)if(!b.cases.some(x=>x.id===c.id))b.cases.push(c);const images=window.VPQ_NECROPSY_DIFFERENTIAL_IMAGES;if(images)Object.assign(images,{"supp-path-01":{"images":[],"links":[{"url":"https://www.awanuivets.co.nz/all-that-glitters-is-not-gold/","label":"Original source and figures"}],"note":"External source; image embedding pending reuse verification."},"supp-path-02":{"images":[],"links":[{"url":"https://healthywildlife.ca/calcium-oxalate-crystals-in-the-kidneys/","label":"Original source and figures"}],"note":"External source; image embedding pending reuse verification."},"supp-path-03":{"images":[],"links":[{"url":"https://www.researchgate.net/figure/Sagitally-sectioned-kidney-from-a-cat-with-calcium-oxalate-nephrolithiasis-and-chronic_fig1_315733133","label":"Original source and figures"}],"note":"External source; image embedding pending reuse verification."},"supp-path-04":{"images":[],"links":[{"url":"https://vanat.ahc.umn.edu/vetAnomal/sysUG/UG17.html","label":"Original source and figures"}],"note":"External source; image embedding pending reuse verification."},"supp-path-05":{"images":[],"links":[{"url":"https://researcherslinks.com/articles/diagnostic-and-anatomical-studies-on-unilateral-hydronephrosis-in-domestic-cats-nx1913","label":"Original source and figures"}],"note":"External source; image embedding pending reuse verification."},"supp-path-06":{"images":[],"links":[{"url":"https://www.researchgate.net/figure/Swollen-pale-enlarged-kidneys-showing-prominent-tubular-pattern-The-ureters-on-both_fig2_7167227","label":"Original source and figures"}],"note":"External source; image embedding pending reuse verification."},"supp-path-07":{"images":[],"links":[],"note":"External source; image embedding pending reuse verification."},"supp-path-08":{"images":[],"links":[{"url":"https://doi.org/10.1016/j.smallrumres.2025.107632","label":"Original source and figures"}],"note":"External source; image embedding pending reuse verification."},"supp-path-09":{"images":[],"links":[{"url":"https://doi.org/10.3390/ani11041033","label":"Original source and figures"}],"note":"External source; image embedding pending reuse verification."},"supp-path-10":{"images":[],"links":[],"note":"External source; image embedding pending reuse verification."},"supp-path-11":{"images":[],"links":[],"note":"External source; image embedding pending reuse verification."}});if(images){const additions={"10":[],"11":[{"url":"pathology-course-photos/exam7/L73/demodex-generalized.jpg","type":"clinical","caption":"Comparison of generalized demodicosis; not necessarily the patient in Koch's review.","credit":"Existing Vet Pharm Quest course image; separate comparison specimen","sourceUrl":"https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/demodex-generalized.jpg"},{"url":"pathology-course-photos/exam7/L73/demodex-mite.jpg","type":"histology","caption":"Comparison of mite morphology on microscopy.","credit":"Existing Vet Pharm Quest course image; separate comparison specimen","sourceUrl":"https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam7/L73/demodex-mite.jpg"}],"01":[{"url":"pathology-course-photos/exam3/L32/oxalate-histo.jpg","type":"histology","caption":"Comparison: renal oxalate-associated tubular injury; not the published kitten.","credit":"Existing Vet Pharm Quest course image; separate comparison specimen","sourceUrl":"https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L32/oxalate-histo.jpg"},{"url":"pathology-course-photos/exam3/L32/oxalate-polarized.jpg","type":"histology","caption":"Comparison: polarized crystal material.","credit":"Existing Vet Pharm Quest course image; separate comparison specimen","sourceUrl":"https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L32/oxalate-polarized.jpg"}],"02":[{"url":"pathology-course-photos/exam3/L32/oxalate-histo.jpg","type":"histology","caption":"Cross-case crystal morphology comparison only; not the crane specimen.","credit":"Existing Vet Pharm Quest course image; separate comparison specimen","sourceUrl":"https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L32/oxalate-histo.jpg"}],"03":[{"url":"pathology-course-photos/exam3/L34/oxalate-calculi.jpg","type":"gross","caption":"Comparison of oxalate calculi; not the published feline kidney.","credit":"Existing Vet Pharm Quest course image; separate comparison specimen","sourceUrl":"https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L34/oxalate-calculi.jpg"}],"04":[{"url":"pathology-course-photos/exam3/L33/horseshoe-kidney.jpg","type":"gross","caption":"Comparison of renal fusion; original feline source linked after answer.","credit":"Existing Vet Pharm Quest course image; separate comparison specimen","sourceUrl":"https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L33/horseshoe-kidney.jpg"}],"05":[{"url":"pathology-course-photos/exam3/L33/hydronephrosis.jpg","type":"gross","caption":"Comparison of hydronephrosis; not necessarily a cat from the published study.","credit":"Existing Vet Pharm Quest course image; separate comparison specimen","sourceUrl":"https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam3/L33/hydronephrosis.jpg"}],"06":[{"url":"pathology-course-photos/exam1/L8/visceral-gout-bird.jpg","type":"gross","caption":"Avian urate deposition comparison; not the original flock.","credit":"Existing Vet Pharm Quest course image; separate comparison specimen","sourceUrl":"https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/pathology-course-photos/exam1/L8/visceral-gout-bird.jpg"}],"07":[{"url":"radiology-course-photos/ultrasound/eqx/eq-hemoabdomen.jpg","type":"imaging","caption":"Equine hemoabdomen ultrasound comparison; not the published mare.","credit":"Existing Vet Pharm Quest course image; separate comparison specimen","sourceUrl":"https://github.com/amppet22-prog/Vet-Pharm-Quest-/blob/main/radiology-course-photos/ultrasound/eqx/eq-hemoabdomen.jpg"}],"08":[{"url":"https://ars.els-cdn.com/content/image/1-s2.0-S0921448825002056-gr1_lrg.jpg","type":"gross","caption":"Affected ewe placenta, figure 1, annotated placental anatomy; experimentally infected specimen.","credit":"Caspe et al., Small Ruminant Research 253 (2025), 107632, CC BY 4.0","sourceUrl":"https://doi.org/10.1016/j.smallrumres.2025.107632"}],"09":[{"url":"https://mdpi-res.com/animals/animals-11-01033/article_deploy/html/images/animals-11-01033-g001-550.jpg","type":"gross","caption":"Original figure 1: fibrinous pericarditis in a bovine perinate infected with Bacillus licheniformis.","credit":"Mee, Jawor & Stefaniak, Animals 2021, 11, 1033, CC BY 4.0","sourceUrl":"https://doi.org/10.3390/ani11041033"}]};for(const [n,pics] of Object.entries(additions)){const d=images['supp-path-'+n];if(!d)continue;d.images=pics;d.note=pics.length?'Teaching images are attributed comparisons unless explicitly identified as the original published specimen. External figure links remain available after submission. Image rendering still requires browser verification.':'Original cytology figure not yet embedded; do not substitute histology for cytology.';}}if(images){const d=images;const original=(url,type,caption,credit,sourceUrl)=>({url,type,caption,credit,sourceUrl});d['supp-path-01'].images.unshift(original('https://www.awanuivets.co.nz/wp-content/uploads/2022/05/kidney-tubule-with-crystals-1024x813.png','histology','Original kitten renal histology, figure 1.','Cathy Harvey, Awanui Veterinary, 2022; publisher-hosted reference','https://www.awanuivets.co.nz/all-that-glitters-is-not-gold/'));d['supp-path-02'].images=[original('https://blog.healthywildlife.ca/wp-content/uploads/2020/11/OXALATE1.jpg','histology','Original sandhill crane renal tubule, figure 1.','Canadian Wildlife Health Cooperative, 2020; publisher-hosted reference','https://healthywildlife.ca/calcium-oxalate-crystals-in-the-kidneys/')];d['supp-path-10'].links=[{url:'https://www.dvm360.com/view/insulinoma-senior-pit-bull-clinical-pathology-perspective',label:'Original cytology photographs, figures 3 and 4 (other dogs)'}];d['supp-path-10'].note='Original cytology figures are available at the publisher after submission; inline image URL and reuse permission not verified. No histology substituted.';d['supp-path-07'].links=[{url:'https://todaysveterinarynurse.com/',label:'Publisher of Baker, Periparturient Hemorrhage in a Mare, Winter 2022'}];d['supp-path-01'].note=d['supp-path-02'].note='Original publisher-hosted figure; inline browser load and reuse authorization not independently confirmed.';}})();
