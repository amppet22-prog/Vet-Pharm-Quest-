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
function resolve(s,drugId,target){const d=drugs.find(d=>d.id===drugId);if(!d||!s.options.includes(drugId)||!targets.includes(target))return null;if(d.target!==target)return {damage:0,status:'Wrong target',why:'The selected drug acts at '+d.target+'.',effect:null};if(s.resistant.includes(drugId))return {damage:0,status:'Resistance blocked attack',why:'This scenario specifies resistance. A correct target does not guarantee susceptibility.',effect:null};if(!s.allowed.includes(drugId))return {damage:0,status:'Not appropriate for this scenario',why:'This drug does not match the stated mechanism or susceptibility.',effect:null};return {damage:d.hp,status:'Mechanism matched',why:'Correct drug and target for this teaching scenario.',effect:d.effect}}
root.VPQMechanismBattles=Object.freeze({drugs,targets,scenarios,resolve});
})(typeof globalThis==='object'?globalThis:this);
