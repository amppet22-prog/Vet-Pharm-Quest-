/* Educational overlays: conceptual diagrams, never a claim of clinical efficacy. */
(function(root){
'use strict';
const effects={
 wall:{name:'Cell wall synthesis',detail:'Beta-lactams inhibit PBP-mediated peptidoglycan cross-linking in susceptible growing bacteria.',shape:'<rect x="31" y="15" width="98" height="90" rx="43"/><path d="M74 15l-12 24 23 12-19 23 21 31 M32 43l-14-9 M128 70l15 10"/>'},
 ribosome:{name:'Protein synthesis inhibition',detail:'Ribosomal inhibitors interfere with bacterial translation; the exact step depends on the drug.',shape:'<ellipse cx="80" cy="42" rx="42" ry="24"/><ellipse cx="80" cy="76" rx="31" ry="17"/><path d="M15 60h130 M55 23l50 76 M105 23L55 99"/>'},
 dna:{name:'Topoisomerase inhibition',detail:'Fluoroquinolones inhibit bacterial DNA gyrase and/or topoisomerase IV.',shape:'<path d="M45 12C120 35 40 80 115 108 M115 12C40 35 120 80 45 108 M55 23h50 M62 37h36 M62 83h36 M55 97h50 M35 60h90"/>'},
 membrane:{name:'Membrane disruption',detail:'Amphotericin B binds fungal ergosterol and disrupts membrane function.',shape:'<ellipse cx="80" cy="60" rx="53" ry="43" stroke-dasharray="26 10"/><path d="M80 60h65 M80 60H15 M80 60v48 M80 60V12"/><circle cx="145" cy="60" r="4"/><circle cx="15" cy="60" r="4"/>'},
 folate:{name:'Folate pathway blockade',detail:'Sulfonamides and trimethoprim inhibit distinct steps in microbial folate metabolism.',shape:'<circle cx="30" cy="60" r="15"/><circle cx="80" cy="60" r="15"/><circle cx="130" cy="60" r="15"/><path d="M45 60h20 M95 60h20 M80 20v80"/>'},
 channel:{name:'Ion channel inhibition',detail:'Local anesthetics inhibit voltage-gated sodium channels, interrupting action potential propagation.',shape:'<path d="M8 42h49 M103 42h49 M8 77h49 M103 77h49 M57 36v47 M103 36v47 M64 55l32 16 M96 55L64 71"/><circle cx="80" cy="20" r="8"/>'},
 cox:{name:'Cyclooxygenase inhibition',detail:'NSAIDs inhibit COX enzymes and decrease prostanoid synthesis.',shape:'<circle cx="32" cy="60" r="15"/><rect x="64" y="39" width="32" height="42" rx="8"/><circle cx="128" cy="60" r="15"/><path d="M47 60h17 M96 60h17 M65 30l30 60 M95 30L65 90"/>'},
 entry:{name:'Viral attachment inhibition',detail:'A virus-specific attachment inhibitor can interfere with receptor binding or entry.',shape:'<circle cx="80" cy="25" r="19"/><path d="M8 95h144 M65 95V65l15 14 15-14v30 M65 50l30 15 M95 50L65 65"/>'},
 insulin:{name:'Insulin receptor signaling',detail:'Insulin receptor signaling promotes GLUT4 translocation in responsive muscle and adipose cells.',shape:'<path d="M8 48h144 M60 48V24l20 15 20-15v24 M80 48v26 M80 74l-30 22 M80 74l30 22"/><circle cx="80" cy="13" r="8"/><rect x="35" y="94" width="30" height="16" rx="4"/><rect x="95" y="94" width="30" height="16" rx="4"/>'},
 chloride:{name:'Arthropod chloride channel disruption',detail:'Isoxazolines interfere with arthropod ligand-gated chloride channel signaling.',shape:'<path d="M8 42h49 M103 42h49 M8 77h49 M103 77h49 M57 36v47 M103 36v47 M64 55l32 16 M96 55L64 71"/><circle cx="80" cy="20" r="8"/>'},
 nkcc:{name:'NKCC2 inhibition',detail:'Furosemide inhibits the Na-K-2Cl cotransporter in the thick ascending limb.',shape:'<path d="M8 42h49 M103 42h49 M8 77h49 M103 77h49 M57 36v47 M103 36v47 M64 55l32 16 M96 55L64 71"/><circle cx="64" cy="18" r="6"/><circle cx="80" cy="18" r="6"/><circle cx="96" cy="18" r="6"/>'}
};
const visualGuide={
 wall:['Beta-lactams','Penicillin-binding proteins (PBPs)','Watch the jagged line appear across the outlined bacterial wall. It represents weakened cross-linking, not a drug physically slicing the cell.','Weakened peptidoglycan can compromise wall integrity during growth.'],
 ribosome:['Ribosomal inhibitors','Bacterial ribosome','Watch the cross appear over the two ribosomal subunits and the mRNA strand.','Translation is disrupted; the precise effect depends on the drug.'],
 dna:['Fluoroquinolones','DNA gyrase / topoisomerase IV','Watch the crossing line over the DNA double helix.','DNA replication and chromosome segregation are disrupted.'],
 membrane:['Amphotericin B','Fungal membrane ergosterol','Watch the gaps in the membrane outline and the lines extending outward.','Membrane permeability and function are disrupted.'],
 folate:['Sulfonamides / trimethoprim','Microbial folate synthesis enzymes','Watch the central blockade interrupt the chain of three pathway nodes.','Folate-dependent nucleotide synthesis is impaired.'],
 channel:['Local anesthetics','Voltage-gated sodium channels','Watch the X across the membrane channel.','Sodium conductance and action potential propagation are inhibited.'],
 cox:['NSAIDs','Cyclooxygenase enzymes','Watch the X over the central enzyme in the three-step pathway.','Prostanoid production decreases.'],
 entry:['Virus-specific attachment inhibitors','Viral attachment or entry machinery','Watch the crossed connection between the virus and the host receptor.','Attachment or entry is inhibited when the agent is active against that virus.'],
 insulin:['Insulin','Insulin receptor','Watch the signal branch from the receptor toward the two downstream boxes.','Signaling promotes GLUT4 translocation in responsive muscle and adipose cells.'],
 chloride:['Isoxazolines','Arthropod ligand-gated chloride channels','Watch the cross over the channel opening.','Disrupted inhibitory signaling impairs arthropod neural function.'],
 nkcc:['Furosemide','Na-K-2Cl cotransporter (NKCC2)','Watch the three ion symbols above the crossed transporter.','Sodium chloride reabsorption decreases in the thick ascending limb.']
};
for(const [id,fx] of Object.entries(effects)){const [drug,target,watch,result]=visualGuide[id];Object.assign(fx,{drug,target,watch,result});Object.freeze(fx)}
const questionMap={'arcade-bb01-q02':'wall','arcade-bb05-q01':'membrane','arcade-pf02-q01':'cox','arcade-pf04-q01':'nkcc'};
const targetMap={BB01:'wall',BB02:'entry',BB05:'membrane',BB08:'chloride',PF01:'channel',PF02:'cox',PF03:'insulin',PF04:'nkcc'};
function get(id){return Object.hasOwn(effects,id)?effects[id]:null}
function forQuestion(q,grade){return grade==='best'?get(questionMap[q]):null}
function forTarget(boss,correct){return correct?get(targetMap[boss]):null}
function diagram(effect){return effect?'<svg class="vpqMechanismDiagram" viewBox="0 0 160 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+effect.shape+'</svg>':''}
root.VPQArcadeEffects=Object.freeze({get,forQuestion,forTarget,diagram});
})(typeof globalThis==='object'?globalThis:this);
