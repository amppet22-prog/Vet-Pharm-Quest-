/* Fictional HP values reward reasoning, not comparative clinical potency. */
(function(root){
'use strict';
const drugs=[
['penicillin','Penicillin','wall','PBP / peptidoglycan cross-linking',30],
['amino','Aminoglycoside','ribosome','30S ribosomal subunit',25],
['tetra','Tetracycline','ribosome','30S ribosomal subunit',20],
['fluoro','Fluoroquinolone','dna','DNA gyrase / topoisomerase IV',35],
['sulfa','Sulfonamide','folate','Dihydropteroate synthase',15],
['trim','Trimethoprim','folate','Dihydrofolate reductase',15],
['ampho','Amphotericin B','membrane','Fungal ergosterol',30],
['local','Local anesthetic','channel','Voltage-gated sodium channels',25],
['nsaid','NSAID','cox','Cyclooxygenase',20],
['insulin','Insulin','insulin','Insulin receptor',30],
['iso','Isoxazoline','chloride','Arthropod ligand-gated chloride channels',25],
['furo','Furosemide','nkcc','Na-K-2Cl cotransporter',25]
,["macro","Macrolide","ribosome","50S ribosomal subunit",25],
["clinda","Clindamycin","ribosome","50S ribosomal subunit",25],
["azole","Azole antifungal","sterol","Fungal lanosterol 14-alpha-demethylase",25],
["nalox","Naloxone","opioid","Opioid receptors",30],
["atipa","Atipamezole","adrenergic","Alpha-2 adrenergic receptors",25],
["atrop","Atropine","muscarinic","Muscarinic acetylcholine receptors",25],
["prali","Pralidoxime","ache","Acetylcholinesterase",30],
["meth","Methimazole","thyroid","Thyroid peroxidase",25],
["calc","Calcitriol","nuclear","Vitamin D receptor",25],
["pimo","Pimobendan","inotropy","PDE3 and cardiac troponin C",30],
["sild","Sildenafil","pde5","Phosphodiesterase 5",25],
["spiro","Spironolactone","nuclear","Mineralocorticoid receptor",25],
["ome","Omeprazole","proton","Gastric H+/K+ ATPase",25],
["maro","Maropitant","nk1","Neurokinin-1 receptor",25],
["ondan","Ondansetron","serotonin","5-HT3 receptor",25],
["midaz","Midazolam","gaba","GABA-A receptor benzodiazepine site",30],
["levet","Levetiracetam","sv2a","Synaptic vesicle protein SV2A",25],
["terb","Terbutaline","adrenergic","Beta-2 adrenergic receptors",25],
["pred","Prednisolone","nuclear","Glucocorticoid receptor",25],
["nac","N-acetylcysteine","glutathione","Glutathione precursor pathway",25]
].map(([id,name,effect,target,hp])=>({id,name,effect,target,hp}));
const targets=[...new Set(drugs.map(d=>d.target))];
const scenarios=[
{id:'rod',boss:'BB01',title:'Susceptible growing bacterial rod',clue:'An illustrative Gram-positive rod has laboratory-confirmed susceptibility to the listed antibacterial agents. Match a drug to its direct target.',allowed:['penicillin','amino','tetra','fluoro','sulfa','trim'],resistant:[],options:['penicillin','amino','tetra','fluoro','sulfa','trim','ampho']},
{id:'mr',boss:'BB04',title:'Methicillin-resistant staphylococcus',clue:'mecA-positive isolate; conventional penicillin is ineffective. For this fictional isolate, tetracycline and trimethoprim susceptibility is confirmed. Select a drug and its target.',allowed:['tetra','trim'],resistant:['penicillin'],options:['penicillin','tetra','trim','ampho']},
{id:'fungus',boss:'BB05',title:'Susceptible fungal membrane',clue:'A fungal isolate is susceptible to amphotericin B. Choose the relevant drug and direct binding target.',allowed:['ampho'],resistant:[],options:['ampho','penicillin','fluoro','sulfa']},
{id:'pain',boss:'PF01',title:'Interrupt nociceptive conduction',clue:'A local anesthetic is selected for a teaching example of nerve conduction blockade. Match its direct target.',allowed:['local'],resistant:[],options:['local','nsaid','insulin','furo']},
{id:'inflam',boss:'PF02',title:'Reduce prostanoid synthesis',clue:'Identify the drug class that directly inhibits cyclooxygenase in this mechanism exercise.',allowed:['nsaid'],resistant:[],options:['nsaid','local','insulin','furo']},
{id:'glucose',boss:'PF03',title:'Restore insulin signaling',clue:'Identify the hormone and receptor involved in insulin-responsive glucose uptake.',allowed:['insulin'],resistant:[],options:['insulin','nsaid','local','furo']},
{id:'tick',boss:'BB08',title:'Arthropod neural signaling',clue:'Identify an isoxazoline target. This is a mechanism exercise, not a product or species recommendation.',allowed:['iso'],resistant:[],options:['iso','local','penicillin','ampho']},
{id:'cardiac',boss:'PF04',title:'Loop diuretic mechanism',clue:'Identify the drug and transporter responsible for loop diuretic action in the thick ascending limb.',allowed:['furo'],resistant:[],options:['furo','insulin','nsaid','local']}
];
for(const [id,boss,title,difficulty,clue,allowed,options,contraindications] of [["anaerobe","BB01","Anaerobic infection","Advanced","A fictional anaerobic isolate is susceptible to clindamycin. Oxygen-dependent uptake is inadequate for aminoglycosides.",["clinda"],["amino","clinda","fluoro","tetra"],{"amino":"Energy-dependent aminoglycoside uptake is impaired under anaerobic conditions."}],["fungal-azole","BB05","Fungal sterol synthesis","Applied","Identify the agent that inhibits fungal ergosterol synthesis, rather than binding existing ergosterol.",["azole"],["azole","ampho","macro","penicillin"],{}],["opioid-reversal","PF01","Opioid respiratory depression","Applied","The simulated patient requires direct opioid receptor antagonism while respiratory support is provided.",["nalox"],["nalox","atipa","midaz","local"],{}],["alpha-reversal","PF01","Selective alpha-2 reversal","Applied","Reverse dexmedetomidine receptor effects without directly antagonizing opioid receptors.",["atipa"],["nalox","atipa","atrop","midaz"],{}],["op-two","PF10","Organophosphate mechanism sequence","Advanced","The simulated patient has excessive muscarinic signaling and inhibited acetylcholinesterase. Early oxime treatment is appropriate. Identify both distinct targets.",["atrop","prali"],["atrop","prali","atipa","midaz"],{}],["thyroid-tpo","PF07","Thyroid hormone synthesis","Basic","Identify the enzyme targeted by methimazole in thyroid hormone synthesis.",["meth"],["meth","pred","calc","insulin"],{}],["calcium-vdr","PF08","Active vitamin D signaling","Applied","A simulated patient with hypoparathyroidism needs active vitamin D receptor signaling to support calcium absorption.",["calc"],["calc","pred","meth","spiro"],{}],["pimo","PF04","Inodilator mechanism","Applied","Identify the agent combining PDE3 inhibition and cardiac calcium sensitization.",["pimo"],["pimo","sild","spiro","furo"],{}],["pulm-pde","PF04","Pulmonary vascular signaling","Applied","Identify the PDE5 inhibitor that increases cGMP signaling.",["sild"],["sild","pimo","spiro","furo"],{}],["aldosterone","PF04","Aldosterone antagonism","Basic","Identify the potassium-sparing diuretic that antagonizes the mineralocorticoid receptor.",["spiro"],["spiro","furo","pimo","sild"],{}],["gastric-pump","PP03","Gastric acid secretion","Basic","Identify direct inhibition of the gastric proton pump.",["ome"],["ome","maro","ondan","atrop"],{}],["emesis-nk","PP03","Substance P signaling","Applied","Identify the antiemetic that antagonizes NK1 receptors.",["maro"],["ome","maro","ondan","atrop"],{}],["emesis-5ht","PP03","Serotonergic emesis","Applied","Identify the antiemetic that antagonizes 5-HT3 receptors.",["ondan"],["ome","maro","ondan","atrop"],{}],["seizure","PF05","Rapid GABA modulation","Applied","Identify a benzodiazepine acting at GABA-A receptors in a simulated acute seizure.",["midaz"],["midaz","levet","atipa","nalox"],{}],["sv2a","PF05","Vesicular neurotransmission","Basic","Identify the anticonvulsant that binds SV2A.",["levet"],["midaz","levet","atipa","nalox"],{}],["airway","PP09","Bronchial smooth muscle","Applied","Identify the beta-2 agonist used for bronchodilation.",["terb"],["terb","atipa","atrop","pimo"],{}],["steroid-risk","PF02","Recent corticosteroid exposure","Advanced","A patient has recently received a systemic glucocorticoid. An NSAID is unsafe in this fictional encounter. Identify a local anesthetic mechanism for an otherwise appropriate regional analgesia plan.",["local"],["local","nsaid","pred","nalox"],{"nsaid":"Concurrent or closely sequential glucocorticoid and NSAID exposure increases gastrointestinal ulceration risk; reassess timing and alternatives."}],["acetaminophen","PF10","Reactive metabolite detoxification","Advanced","A cat with acetaminophen toxicity needs an antidote that supports glutathione availability.",["nac"],["nac","nalox","atipa","pred"],{}],["steroid-gene","PF02","Inflammatory gene regulation","Applied","Identify the agent acting through intracellular glucocorticoid receptors to alter inflammatory transcription.",["pred"],["pred","nsaid","local","spiro"],{}]])scenarios.push({id,boss,title,difficulty,clue,allowed,options,resistant:[],contraindications});
const legacyTiers={rod:'Applied',mr:'Advanced',fungus:'Basic',pain:'Basic',inflam:'Basic',glucose:'Basic',tick:'Applied',cardiac:'Basic'};for(const s of scenarios)s.difficulty=s.difficulty||legacyTiers[s.id]||'Applied';
function resolve(s,drugId,target){const d=drugs.find(d=>d.id===drugId);if(!d||!s.options.includes(drugId)||!targets.includes(target))return null;if(d.target!==target)return {damage:0,status:'Wrong target',why:'The selected drug acts at '+d.target+'.',effect:null};if(s.resistant.includes(drugId))return {damage:0,status:'Resistance blocked attack',why:'This scenario specifies resistance. A correct target does not guarantee susceptibility.',effect:null};if(s.contraindications?.[drugId])return {damage:0,status:'Clinical safety block',why:s.contraindications[drugId],effect:null};if(!s.allowed.includes(drugId))return {damage:0,status:'Not appropriate for this scenario',why:'This drug does not match the stated mechanism or susceptibility.',effect:null};return {damage:d.hp,status:'Mechanism matched',why:'Correct drug and target for this teaching scenario. This is a mechanism exercise, not a dosing or treatment protocol.',effect:d.effect}}
root.VPQMechanismBattles=Object.freeze({drugs,targets,scenarios,resolve});
})(typeof globalThis==='object'?globalThis:this);
