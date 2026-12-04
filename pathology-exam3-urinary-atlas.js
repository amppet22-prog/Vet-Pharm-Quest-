/* Pathology Exam 3 urinary disease-level atlas. Slide-based descriptions,
   no original professor images copied. Extends Learn and editable condition index. */
(function(){'use strict';const L=window.VPQ_PATH_LECTURE_LEARN||{};
const rows=[
['31','Ischemic tubular necrosis','25–27','Multiple species','Pale swollen renal parenchyma, sometimes radial tubular pattern','Tubular epithelial necrosis; tubulorrhexis possible','Hypoperfusion depletes tubular ATP; damaged basement membranes inhibit regeneration','Toxic tubular necrosis usually preserves basement membranes'],
['31','Nephrotoxic tubular necrosis','25–27','Multiple species','Often swollen/pale kidneys, may lack diagnostic gross change','Tubular epithelial degeneration/necrosis; basement membranes often intact','Filtered toxins concentrate in metabolically active proximal tubules','Ischemic tubulorrhexis, renal infarction'],
['31','Renal infarction — acute','32–36','Multiple species','Swollen wedge-shaped dark-red to pale cortical lesion','Territorial coagulative necrosis with possible hemorrhagic margins','Occluded artery produces a wedge of ischemic parenchymal death','Diffuse cortical petechiae, septic embolic glomerulonephritis'],
['31','Renal infarction — chronic','33–36','Multiple species','Sunken firm white-tan triangular cortical scar','Replacement fibrosis with loss of nephrons','Old infarct contracts as collagen remodels damaged vascular territory','Chronic pyelonephritic scarring'],
['31','Renal cortical hemorrhage','31','Pig, neonatal dog; others','Petechiae/ecchymoses through cortex','Vascular damage, RBC extravasation, potentially tubular necrosis','Septicemia/viremia/DIC or neonatal canine herpesvirus can damage renal vessels','Coagulative infarct, glomerular emboli'],
['31','Glycogenic degeneration of tubules','28','Dog, cat','Usually no distinctive gross lesion','Vacuolated tubular epithelial cytoplasm containing glycogen','Diabetic hyperglycemia promotes epithelial glycogen accumulation, often reversible','Hydropic degeneration and lipid vacuolation'],
['31','Cloisonné kidney','28','Sheep, goat','Distinct iron-associated cortical discoloration','Iron pigment within renal tubular epithelium','Pigment deposition without clinically important renal injury','Hemoglobinuric nephrosis with true tubular injury'],
['32','Immune-complex glomerulonephritis','9–12','Dog, cat, horse, pig, cattle, sheep','Mild renomegaly, pale kidney, pinpoint visible cortical glomeruli','Immune-complex deposition in glomeruli, complement positivity','Persistent antigen/autoimmune stimulation damages filtration barrier and causes proteinuria','Amyloidosis and septic embolic glomerulonephritis'],
['32','Canine Lyme nephritis','13–14','Dog; especially young retrievers','Normal or tan-red kidneys with cortical pinpoints','Glomerulonephritis plus tubular necrosis/regeneration and lymphoplasmacytic interstitial nephritis','Borrelia burgdorferi-associated severe renal immune injury','Other immune-complex glomerulonephritis and leptospirosis'],
['32','Porcine dermatitis and nephropathy syndrome','15','Pig','Enlarged pale cortical kidneys with systemic skin lesions','Vasculitis and glomerular inflammation','Course associates PCV2 infection with porcine glomerulonephritis and dermatitis','Porcine erysipelas, classical/African swine fever'],
['32','Glomerular amyloidosis','16–17','Shar-Pei dog, Abyssinian cat; others','Enlarged pale tan waxy kidneys, firm to touch','Extracellular eosinophilic amyloid; Congo red apple-green birefringence','Misfolded protein deposits impair glomerular filtration and can cause nephrotic syndrome','Immune-complex glomerulonephritis; cats may deposit amyloid medullary'],
['32','Septic embolic glomerulonephritis','18–20','Foal, pig, sheep, goat','Random small raised tan/white foci in cortex','Glomerular bacterial emboli, fibrin and neutrophils','Bacteremia seeds glomerular capillary loops causing microabscesses','White-spotted interstitial kidney; lymphoma'],
['32','Actinobacillus equuli nephritis','19','Neonatal foal','Numerous random pinpoint raised tan cortical foci','Suppurative embolic glomerulitis','Failure of passive transfer predisposes to A. equuli septicemia','Other neonatal bacterial septicemias'],
['32','Porcine erysipelas nephritis','20','Pig','Renal cortical petechiae with embolic glomerular lesions','Septic emboli with fibrin/neutrophils in glomeruli','Erysipelothrix rhusiopathiae bacteremia or endocarditis','Streptococcus suis and Actinobacillus infections'],
['32','Canine herpesvirus nephritis','21','Neonatal puppy','Multifocal cortical petechial/ecchymotic hemorrhages','Acute tubular necrosis, hemorrhage and intranuclear inclusions','Viremia in pups younger than about 3–5 weeks damages renal vessels and epithelium','Neonatal sepsis, DIC'],
['32','Hemoglobinuric nephrosis','23','Multiple species','Red-brown to blue-black cortex and dark urine in severe cases','Hemoglobin pigment casts and tubular necrosis','Severe hemolysis saturates haptoglobin, releasing free hemoglobin into filtrate','Myoglobinuric nephrosis; incidental hemosiderin'],
['32','Chronic copper toxicosis in sheep','24','Sheep','Striking gunmetal-blue/blue-black cortex, red medullary streaks','Hemoglobin casts and tubular injury','Copper stored in liver culminates in hemolytic crisis and pigment nephropathy','Myoglobinuria, benign cloisonné kidney'],
['32','Bacillary hemoglobinuria','25–26','Cattle','Dark red mottled kidney, red urine, large hepatic necrotic lesions','Acute tubular necrosis and hemoglobin casts','Clostridium haemolyticum associated with Fasciola hepatica hepatic injury','Other causes of bovine intravascular hemolysis'],
['32','Myoglobinuric nephrosis','27–28','Horse, greyhound; others','Dark red-brown to blue-black cortex','Intraluminal myoglobin casts and tubular necrosis','Rhabdomyolysis releases myoglobin; expect high creatine kinase','Hemoglobinuric nephrosis; distinguish hematuria'],
['32','Lead-associated renal injury','29','Multiple species','Often little characteristic gross change','Tubular nuclear inclusion bodies may occur','Environmental lead exposure can produce nephrotoxicity','Other heavy metals and nephrotoxic drug injuries'],
['32','Aminoglycoside nephrotoxicity','30','Multiple species','Pale swollen kidneys with acute tubular injury','Proximal tubular epithelial necrosis','Concentration-dependent toxicity worsens with excess dosing or preexisting renal injury','Ischemia, ethylene glycol, other drugs'],
['32','Ochratoxin nephropathy','31','Pig especially','Pale or swollen kidneys in toxic exposure','Renal tubular epithelial injury','Feedborne mycotoxins can damage tubules in monogastric species','Other feedborne nephrotoxins'],
['32','Plant-associated toxic nephrosis','32','Cattle, sheep, pig; varies by plant','Swollen pale kidneys, occasional perirenal edema','Acute tubular necrosis','Pigweed and oak exposure are lecture examples of plant-associated renal toxic injury','Ethylene glycol and nephrotoxic drug exposure'],
['32','Ethylene glycol nephrotoxicity','33–35','Dog, cat; other susceptible animals','Normal to swollen pale kidney','Acute tubular necrosis with intratubular calcium oxalate crystals','Metabolic conversion to acids/oxalate produces tubular injury and acidosis','Other oxalate exposures, ischemia'],
['32','Grape and raisin toxicosis','36','Dog','Kidneys may be swollen or grossly nonspecific','Acute tubular epithelial injury','Ingestion can produce acute renal failure with variable individual susceptibility','Other acute nephrotoxin ingestion'],
['32','Vitamin D toxicosis','37','Multiple species','Mineralization of kidneys and other soft tissues','Metastatic mineral deposition and renal tubule injury','Excess vitamin D increases calcium absorption and soft tissue mineralization','Uremic mineralization and primary hyperparathyroidism'],
['32','Pulpy kidney disease','38','Sheep, goat','Rapid autolysis of kidney may produce soft pulpy organ','Autolytic change; evaluate other lesions and clinical setting','Clostridium perfringens type D enterotoxemia; do not diagnose by postmortem softness alone','Ordinary autolysis, other sudden death causes'],
['33','Hydronephrosis','4–5','Multiple species','Marked renal pelvis dilation with compressed thin cortex','Pressure atrophy of renal parenchyma','Congenital/acquired obstruction prevents normal urinary drainage','Hydroureter, renal cysts'],
['33','Acute pyelonephritis','6–8','Multiple species; females predisposed','Purulent pelvis, red-gray radial medullary streaks','Suppurative pyelitis and tubulointerstitial nephritis','Ascending bacterial reflux from bladder to kidney','Embolic nephritis and papillary necrosis'],
['33','Chronic pyelonephritis','8','Multiple species','Irregular pitted cortical scars with deformed papilla/pelvis','Chronic tubulointerstitial inflammation and fibrosis','Persistent/repeated ascending infection causes permanent tissue remodeling','Chronic infarcts and chronic interstitial nephritis'],
['33','Papillary necrosis','9','Horse, cow, pig; others','Discolored/friable sloughed medullary papillae','Coagulative necrosis of inner medulla and papillary tissue','NSAID exposure with dehydration or hypovolemia impairs medullary perfusion','Pyelonephritis, obstruction'],
['33','Dioctophyma renale infection','10','Dog, cat, fish-eating mammal','Large nematode in pelvis with destroyed renal parenchyma','Hemorrhagic/purulent pyelitis and renal destruction','Giant kidney worm occupies renal pelvis, may obstruct outflow','Hydronephrosis without parasite'],
['33','Stephanurus dentatus infection','10','Pig','Fibrotic perirenal cysts potentially linked to collecting system','Granulation tissue and fibrosis around worms','Migrating pig kidney worm encysts near renal pelvis/ureter','Other perirenal parasitic lesions'],
['33','White-spotted kidney','12','Calf, other ruminants','Multifocal white/tan cortical spots, visible externally','Lymphoplasmacytic interstitial nephritis with variable fibrosis','Subacute/chronic response after hematogenous infection','Acute septic embolic glomerulonephritis, lymphoma'],
['33','Malignant catarrhal fever renal lesions','13','Cattle, other ruminants; occasionally pig','Multifocal pale cortical nodules','Lymphoplasmacytic interstitial nephritis and vasculitis','Gammaherpesvirus-associated multisystemic lymphoid vascular injury','Leptospirosis, white-spotted kidney'],
['33','Leptospiral tubulointerstitial nephritis','14–16','Dog, cattle, horse, pig; multiple species','Pale linear cortical streaks, occasionally subcapsular scars','Acute tubular damage/neutrophils; chronic lymphoplasmacytic infiltration and fibrosis','Urine/waterborne zoonotic spirochetes colonize renal tubules','Ascending pyelonephritis; other interstitial nephritis'],
['33','Granulomatous nephritis','17','Multiple species','Gray-white cortical nodules, sometimes caseous/mineralized','Epithelioid macrophages, giant cells, necrotic center possible','Infections, parasites, fungi and toxic agents can induce granulomatous response','Renal neoplasia, lymphoid inflammation'],
['33','FIP-associated pyogranulomatous nephritis','18','Cat','Firm bulging irregular pale cortical nodules','Vasocentric pyogranulomas with macrophages/lymphocytes/neutrophils','Feline coronavirus-associated vasculitis yields cortical nodules','Renal lymphoma, systemic mycoses'],
['33','Toxocara-associated renal granulomas','19','Dog','Small random gray/white cortical foci','Granulomas with possible migratory larvae','Larval migration induces focal inflammation','Other parasitic granulomas'],
['33','Hairy vetch nephritis','20','Cattle, occasionally horse','Multifocal coalescing cortical granulomas','Mononuclear cells, eosinophils, multinucleated giant cells','Vicia villosa ingestion causes systemic granulomatous syndrome','Infectious granulomatous nephritis'],
['33','Renal adenoma','24','Dog, cat, horse','Small 1–3 cm pale well circumscribed cortical nodule','Well-differentiated renal epithelial proliferation','Benign cortical tumor, usually incidental','Renal carcinoma, metastatic tumor'],
['33','Renal carcinoma','25','Older dog primarily, cat, horse','Large firm pale mass with hemorrhage/necrosis and invasion','Malignant epithelial proliferation','Primary renal carcinoma often metastasizes to lung and nodes','Adenoma, metastatic carcinoma'],
['33','Nephroblastoma','27','Young animal; pig, chicken, dog','Large tan-gray lobulated mass effacing kidney','Embryonal nephric cell population with epithelial/stromal elements','Malignant/embryonal renal tumor arising from metanephric blastema','Renal carcinoma, lymphoma'],
['33','Renal lymphoma','28–29','Cat, cattle','Multiple white-tan bulging renal masses, sometimes bilateral','Neoplastic monomorphic lymphocytes infiltrate parenchyma','Can represent multicentric disease, common feline renal neoplasm','FIP granulomas and metastasis'],
['33','Renal aplasia and hypoplasia','31–32','Multiple species','Missing kidney or abnormally small formed kidney','Absence or reduced normal renal tissue','Failure of initiation versus incomplete organ development','End-stage fibrosis, acquired atrophy'],
['33','Renal dysplasia','33','Young animals','Small irregular malformed kidney','Disorganized immature structures in renal tissue','Abnormal differentiation produces developmental tissue abnormalities','Juvenile chronic nephropathy'],
['33','Polycystic kidney disease','34–35','Persian cat and other breeds/species','Numerous fluid-filled renal cysts','Multiple variably dilated renal epithelial cysts','Inherited disorders alter tubular development','Solitary renal cyst, hydronephrosis'],
['33','Progressive juvenile nephropathy','36','Young animals','Progressive pale pitted contracted kidneys','Fibrosis and tubular loss in juvenile renal disease','Inherited/noninflammatory degeneration progressively destroys renal function','Renal dysplasia and infectious scarring'],
['34','Ectopic ureter','12','Dog, especially predisposed breeds','Ureter opens distal to normal trigone, may be subtle grossly','Congenital abnormal ureter insertion','Bypasses normal continence anatomy, permitting urine dribbling','Sphincter incompetence, patent urachus'],
['34','Patent urachus','13','Foal especially','Patent tract connecting bladder apex to umbilicus','Failure of urachal closure with possible inflammation','Persistent fetal channel permits umbilical urine loss and infection','Urachal abscess, ruptured bladder'],
['34','Urolithiasis','15–19','Multiple species','Urinary stones of varying size/shape and color','Mineral concretions; secondary mucosal erosion possible','Supersaturation, urine pH, diet, genetics and stasis promote precipitation','Urethral plugs, urinary neoplasm'],
['34','Struvite urolithiasis','16–18','Dog, cat','Pale calculi; bladder common','Magnesium ammonium phosphate crystals','Infection-associated in many dogs; alkaline urine favors precipitation','Calcium oxalate, silica'],
['34','Calcium oxalate urolithiasis','18','Dog, cat','Often hard pale calculi','Calcium oxalate mineral in stones','Mineral supersaturation, individual and endocrine factors contribute','Struvite and urate; analysis required'],
['34','Urate urolithiasis','18','Dalmatian dog and other predisposed animals','Variable yellow to brown urinary calculi','Urate mineral in stones','Altered uric acid processing leads to urate excess','Cystine and ammonium biurate'],
['34','Urinary obstruction and hydroureter','19–20','Male cat, male small ruminant, dog','Turgid bladder, swollen upstream ureter, possible hydronephrosis','Pressure-associated hemorrhage, inflammation and renal atrophy','Physical blockage impedes urine flow and creates postrenal azotemia','Urine rupture, neurogenic retention'],
['34','Acute bacterial cystitis','22–23','Multiple species; female predisposition','Hemorrhagic edematous thickened ulcerated bladder mucosa','Neutrophilic infiltrates, bacterial colonies, urothelial loss','Ascending bacterial infection overcomes flushing and urothelial defenses','Sterile feline idiopathic cystitis'],
['34','Chronic follicular cystitis','24','Multiple species','Small raised pale lymphoid follicles in chronic inflamed bladder','Reactive lymphoid follicles in lamina propria','Long-term antigenic stimulation promotes lymphoid hyperplasia','Urothelial neoplasia, polypoid cystitis'],
['34','Chronic polypoid cystitis','24','Dog and other species','Broad-based irregular polypoid mucosal projections','Inflamed hyperplastic urothelium and fibrous stroma','Chronic irritation leads to reactive polypoid proliferation','Urothelial carcinoma'],
['34','Cantharidin toxicosis','25','Horse','Acute hemorrhagic erosive bladder lesions, plus gastrointestinal ulceration','Hemorrhagic cystitis/ulceration','Blister beetles in hay release cantharidin; hypocalcemia/hypomagnesemia may occur','Bacterial cystitis, other ulcerative toxins'],
['34','Bracken fern enzootic hematuria','26','Cattle','Chronic bladder hemorrhage with possible tumors','Variable epithelial or mesenchymal neoplastic lesions','Ptaquiloside-associated carcinogenesis after prolonged fern grazing','Cystitis, urothelial carcinoma of other cause'],
['34','Feline idiopathic cystitis','27','Cat','Nonspecific cystitis; may have no unique gross lesion','Variable non-specific urothelial inflammation','Noninfectious multifactorial FLUTD syndrome; do not assume bacteria','Urolithiasis, bacterial infection, obstruction'],
['34','Urothelial carcinoma','31','Dog especially','Infiltrative multinodular/thickened trigonal bladder mass','Malignant invasive urothelial epithelial cells','Aggressive neoplasm can obstruct urinary outflow and metastasize','Polypoid cystitis, benign papilloma'],
['34','Bladder papilloma','30','Dog and other species','Pedunculated exophytic mucosal projection','Well differentiated urothelial papillary fronds','Benign epithelial proliferation','Invasive urothelial carcinoma'],
['34','Bladder rhabdomyosarcoma','32','Young large-breed dog','Trigonal bladder mass','Malignant skeletal muscle-type tumor','Rare mesenchymal tumor at bladder trigone','Urothelial carcinoma, leiomyosarcoma'],
['35','Prerenal acute renal failure','6–7','Multiple species','Often no primary gross renal lesion early','Hypoperfusion without necessarily established intrinsic injury','Shock/hypovolemia reduces glomerular filtration; prolonged hypoxia may cause necrosis','Intrinsic AKI'],
['35','Intrinsic acute renal failure','6–8','Multiple species','Variable swollen pale kidney or injury-specific lesions','Glomerular or tubular pathology','Direct renal tissue injury prevents filtration and solute regulation','Prerenal azotemia, postrenal obstruction'],
['35','Postrenal acute renal failure','6–9','Multiple species','Distended bladder/ureter or urinary rupture','Secondary urinary pressure injury','Obstruction or leakage prevents urine elimination and produces azotemia','Intrinsic AKI'],
['35','Chronic renal failure and fibrosis','10–13','Multiple species','Small pale firm pitted kidneys, adherent capsule','Fibrosis, glomerulosclerosis and tubular atrophy','Progressive nephron loss produces concentrating defects and reduced EPO','Acute renal failure'],
['35','Renal secondary hyperparathyroidism','11–17','Multiple species','Variable soft tissue/bone consequences of mineral dysregulation','Parathyroid hyperplasia and metastatic mineralization','Reduced calcitriol and phosphate retention stimulate PTH release','Primary hyperparathyroidism'],
['35','Uremic glossitis and stomatitis','18','Horse and other species','Symmetric ventral tongue erosions, necrotic oral ulcers','Ulcerative/necrotizing oral mucosal injury','Salivary urea is converted to caustic ammonia by microbes','Caustic ingestion, infectious stomatitis'],
['35','Uremic hemorrhagic gastritis','19','Dog, cat','Ulcers along rugae with hemorrhage and gritty mineralized gastric wall','Mucosal necrosis with vascular mineralization','Uremic toxins and altered Ca-P balance injure gastric tissue','NSAID ulcers, other causes of gastritis'],
['35','Uremic hemorrhagic colitis','18','Horse, cattle','Ulcerative hemorrhagic colonic mucosa','Mucosal vascular injury with inflammation','Uremic toxins damage endothelium; ammonia may be present','Infectious or ischemic colitis'],
['35','Intercostal uremic mineralization','20','Multiple species','Ladder-like white granular pleural bands over intercostal spaces','Subpleural connective tissue mineral deposition','Chronic Ca-P dysregulation mineralizes soft tissue','Dystrophic mineralization after localized injury'],
['35','Nephrocalcinosis','21','Multiple species','Gritty kidney','Mineral deposits in tubules and Bowmans capsules','Calcium-phosphate disturbance causes renal parenchymal mineral deposition','Other mineralizing nephropathies']
];
for(const [n,title,slides,species,gross,histo,why,mimics] of rows){
const l=L[n];if(!l||l.sections.some(s=>s.title===title))continue;
l.sections.push({title,slides,kind:'disease',group:(n==='31'?'Renal injury and normal variants':n==='32'?'Glomeruli, nephrotoxins and pigment nephrosis':n==='33'?'Pelvis, interstitium, neoplasia and malformations':n==='34'?'Lower urinary tract lesions': 'Renal failure and uremia'),conditionType:/(tox|drug|metal|copper|glycol|grape|cantharidin|bracken|vetch|vitamin)/i.test(title)?'Toxic/injury':/(carcinoma|lymphoma|adenoma|blastoma|papilloma|sarcoma|neoplas)/i.test(title)?'Neoplastic':/(infection|nephritis|cystitis|hemoglobinuria|FIP|herpes|Lyme|erysipelas)/i.test(title)?'Infectious/inflammatory':'Disease/lesion',points:[['Species and signalment',species],['Gross lesion',gross],['Histology',histo],['Pathogenesis — why',why],['Do not confuse with',mimics],['Slide source','Pathology lecture '+n+', slide(s) '+slides]],flashcards:[['What is the classic gross recognition pattern of '+title+'?',gross],['What histologic feature supports '+title+'?',histo],['Why does '+title+' develop?',why],['What is the key differential for '+title+'?',mimics]]});
}
const packetCases = [
  [
    "31",
    "Vascular injury and renal infarction",
    {
      "id": "urinary-packet-1",
      "prompt": "Which description of the renal lesions best fits this canine specimen?",
      "options": [
        "Multifocal to coalescing petechial hemorrhages",
        "Segmental wedge-shaped cortical infarcts",
        "Multifocal depressed fibrous scars",
        "Radial pale streaks extending from the pelvis"
      ],
      "correctIndex": 0,
      "explanation": "Numerous small red foci cover the surface and merge in places. The distribution differs from a wedge-shaped arterial territory or radial inflammation extending from the pelvis. The photograph supports a morphologic diagnosis. Identifying a specific cause requires additional evidence.",
      "source": "Urinary practice packet, case 1, pp. 3–4.",
      "courseReferenceImage": "pathology-course-photos/exam3/L31/urinary-practice-case-1.jpg",
      "figureCaption": "Urinary practice packet, case 1, p. 3. Canine renal surface. Examine the size and distribution of the red foci.",
      "verifiedImage": true,
      "needsFigure": true
    }
  ],
  [
    "32",
    "Hemoglobinuric nephrosis",
    {
      "id": "urinary-packet-2",
      "prompt": "Both kidneys are dark red to black. The goat had a copper-associated hemolytic crisis. Which mechanism links that history to the renal lesion?",
      "options": [
        "Myoglobin filtered after skeletal muscle necrosis",
        "Bilirubin accumulating after biliary obstruction",
        "Hemoglobin filtered after intravascular erythrocyte destruction",
        "Hemosiderin deposition in otherwise intact tubular cells"
      ],
      "correctIndex": 2,
      "explanation": "Intravascular hemolysis releases hemoglobin. Once binding capacity is exceeded, filtered pigment can injure tubular epithelium and form casts. Dark kidneys alone cannot distinguish hemoglobin from myoglobin.",
      "source": "Urinary practice packet, case 2, pp. 5–8.",
      "courseReferenceImage": "pathology-course-photos/exam3/L32/urinary-practice-case-2.jpg",
      "figureCaption": "Urinary practice packet, case 2, p. 5. Paired goat kidneys, including a cut surface. Image credit: Cornell Veterinary Medicine.",
      "verifiedImage": true,
      "needsFigure": true
    }
  ],
  [
    "33",
    "Hydronephrosis",
    {
      "id": "urinary-packet-3",
      "prompt": "Which pairing best explains the difference between these two kidneys?",
      "options": [
        "Multiple renal cysts with intervening normal pelvis",
        "Unilateral pelvic dilation with pressure atrophy of cortex and medulla",
        "Diffuse cortical inflammation with compensatory medullary hypertrophy",
        "Bilateral hypoplasia with preserved cortical thickness"
      ],
      "correctIndex": 1,
      "explanation": "The expanded collecting space is continuous with the pelvis. Sustained pressure compresses and thins cortex and medulla. The other kidney provides a comparison. The specimen does not establish the cause of impaired drainage.",
      "source": "Urinary practice packet, case 3, pp. 9–10.",
      "courseReferenceImage": "pathology-course-photos/exam3/L33/urinary-practice-case-3.jpg",
      "figureCaption": "Urinary practice packet, case 3, p. 9. Paired sections of goat kidneys. Compare the collecting spaces and surrounding parenchyma.",
      "verifiedImage": true,
      "needsFigure": true
    }
  ],
  [
    "33",
    "Polycystic kidney disease",
    {
      "id": "urinary-packet-4",
      "prompt": "Which gross feature most strongly favors polycystic kidney disease in this ovine specimen?",
      "options": [
        "One enlarged central space continuous with the renal pelvis",
        "Multiple pale solid nodules replacing the cortex",
        "Multiple wedge-shaped defects extending inward from the capsule",
        "Numerous separate cavities of varying sizes within the parenchyma"
      ],
      "correctIndex": 3,
      "explanation": "Multiple distinct cavities occupy the renal parenchyma. Hydronephrosis expands the collecting system and compresses surrounding tissue. The photograph supports the cystic pattern but does not establish a mutation or inheritance pattern.",
      "source": "Urinary practice packet, case 4, pp. 11–12.",
      "courseReferenceImage": "pathology-course-photos/exam3/L33/urinary-practice-case-4.jpg",
      "figureCaption": "Urinary practice packet, case 4, p. 11. Ovine kidney in section. Follow the margins of the cavities.",
      "verifiedImage": true,
      "needsFigure": true
    }
  ],
  [
    "33",
    "Renal aplasia and hypoplasia",
    {
      "id": "urinary-packet-6",
      "prompt": "One renal chain is absent from its expected site. Which developmental lesion does the practice key identify?",
      "options": [
        "Renal hypoplasia",
        "Renal aplasia",
        "Renal dysplasia",
        "Acquired renal atrophy"
      ],
      "correctIndex": 1,
      "explanation": "Aplasia describes failure of the renal tissue to develop. Hypoplasia leaves a small formed organ, whereas acquired atrophy affects previously developed tissue. In an unfamiliar specimen, also look for ectopic tissue before concluding that a kidney is absent.",
      "source": "Urinary practice packet, case 6, pp. 15–16.",
      "courseReferenceImage": "pathology-course-photos/exam3/L33/urinary-practice-case-6.jpg",
      "figureCaption": "Urinary practice packet, case 6, p. 15. Avian pelvis viewed at necropsy. Compare the renal fossae on the two sides.",
      "verifiedImage": true,
      "needsFigure": true
    }
  ],
  [
    "33",
    "Acute pyelonephritis",
    {
      "id": "urinary-packet-7",
      "prompt": "The key identifies pyelonephritis in this pig. Which associated changes should be recorded when describing the collecting system?",
      "options": [
        "Renal infarction and cortical scarring",
        "Parenchymal cysts and papillary necrosis",
        "Pelvic dilation and ureteral dilation",
        "Ureteral aplasia and compensatory hypertrophy"
      ],
      "correctIndex": 2,
      "explanation": "The enlarged renal pelvis and ureter are hydronephrosis and hydroureter, respectively. Recording both distinguishes the collecting-system changes from the accompanying inflammation. The figure does not establish a particular obstructing lesion.",
      "source": "Urinary practice packet, case 7, pp. 17–18.",
      "courseReferenceImage": "pathology-course-photos/exam3/L33/urinary-practice-case-7.jpg",
      "figureCaption": "Urinary practice packet, case 7, p. 17. Porcine urinary tract specimen. Follow the ureter to the opened renal pelvis.",
      "verifiedImage": true,
      "needsFigure": true
    }
  ]
];
for(const [lecture,title,question] of packetCases){
 const section=L[lecture]?.sections.find(s=>s.title===title);
 if(!section)continue;
 section.practiceQuestions??=[];
 if(!section.practiceQuestions.some(q=>q.id===question.id))section.practiceQuestions.push(question);
}
window.VPQ_PATH_EXAM3_URINARY_ATLAS_COUNT=rows.length;
})();