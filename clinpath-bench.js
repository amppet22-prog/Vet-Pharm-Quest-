/* Clinical Pathology · Lab bench by machine (owner request, Dec 2026).
 * One page per machine in the lab room. Every page has the same four parts, in the same colors:
 *   📖 Learn it (the existing colorful teaching pages) · 🎯 Practice (station question bank + question sets)
 *   🎮 Games (interactive mini-games) · 🩺 Cases (patients that use this machine).
 * This module only LINKS to existing modules (no content copied, no saves touched). Each link opens the
 * existing game at the right spot; if a module is missing the button simply does nothing.
 * Exams: 1 = RBC/anemia/marrow/proteins · 2 = leukocytes & hemostasis · 3 = renal/liver/UA · 4 = acid–base, electrolytes, endocrine · 5 = cytology.
 */
(function(){'use strict';
let api=null;
const W=()=>window;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tap=sel=>{try{api.body.querySelector(sel)?.click()}catch(e){}};
const backHere=id=>({backLabel:'Lab bench · '+(M[id]?.name||''),onBack:()=>open(id)});
/* link builders */
const TD=k=>()=>W().VPQ_TREATMENT_DIAGNOSTICS?.openSection?.(k);
const RA=v=>()=>W().VPQ_CLINPATH_REPORT_ACADEMY?.open?.(v);
const DM=v=>()=>W().VPQ_DIAGNOSTIC_MASTER?.open?.(v);
const AL=v=>()=>W().VPQ_ADVANCED_LAB?.start?.(v);
const SB=(id,k,mode)=>()=>{W().VPQ_STATION_BANK?.open?.(backHere(id));tap('[data-vpqsb="'+(mode||'run')+'-'+k+'"]')};
const IDL=(id,k)=>()=>{W().VPQ_ID_LAB?.open?.(backHere(id));tap('[data-vpqid="name-'+k+'"]')};
const SM=k=>()=>{W().VPQ_BLOOD_SMEAR_LAB?.menu?.();if(k)tap('[data-smear-quiz="'+k+'"]')};
const AT=g=>()=>{W().VPQ_CLINPATH_VISUAL_ATLAS?.menu?.();if(g)tap('[data-cpv-group="'+g+'"]')};
const IC=c=>()=>W().VPQ_CLINPATH_INTERACTIVE_CASES?.start?.(c);
const SP=k=>()=>W().VPQ_CLINPATH_SPECIES_GUIDE?.open?.(k,'dog');
const UNIT=n=>()=>W()[n]?.open?.({backLabel:'Lab bench',onBack:()=>open()});
const L=(icon,t,d,go,exam)=>({icon,t,d,go,exam});

const M={
 cbc:{icon:'🩸',name:'CBC / Hematology analyzer',color:'#b2384f',exams:'Exams 1–2',what:'Counts and sizes the blood cells: RBC indices, WBC count and differential, platelets — then you confirm on the smear.',
  learn:[L('🩸','CBC: learn, interpret & practice','What each value means and which way it moves.',TD('cbc')),L('📄','Read a CBC report','Erythrogram and anemia, step by step.',RA('cbc')),L('⚪','Read a leukogram','Neutrophils, lymphocytes, stress vs inflammation.',RA('leuko'),2),L('🟣','Platelets','Counts, clumps, MPV.',RA('platelets'),2),L('🐾','Species differences · CBC','What\'s normal for each species.',SP('cbc'))],
  practice:[L('🎓','Exam 1 unit · practice by skill','Indices, artifacts, classify the anemia, marrow.',UNIT('VPQ_CLINPATH_EXAM1_UNIT'),1),L('⚪','Exam 2 unit · read the leukogram','Leukograms, neoplasia, platelets.',UNIT('VPQ_CLINPATH_EXAM2_UNIT'),2),L('⚠️','Station bank · artifacts & pitfalls','15 class questions.',SB('cbc','artifact')),L('🧫','PCV/TS bench','Microhematocrit + refractometer.',DM('pcv'),1)],
  games:[L('🎭','Smear lab · artifact quiz','Real change or artifact?',SM('Artifacts')),L('🧾','Report puzzles','Anemia or artifact? Fluid shift? Early bleed?',RA('practice'))],
  cases:[L('♻️','Anemia and marrow response','Simulation, 3 steps.',IC('sim-erythron-response'),1),L('🐱','Feline platelet clumps','Simulation.',IC('sim-platelet-clumping'),1),L('🔢','Correct the WBC for nRBCs','Dr. Harvey CP13.',IC('cp13-nrbc'),2),L('🐈','Percentages mislead in the cat','CP14.',IC('cp14-cat'),2),L('😬','Stress or inflammation?','Leukogram simulation.',IC('sim-leukogram-trafficking'),2),L('🩸','Dr. Harvey\'s 6 anemia cases','In the Exam 1 unit.',UNIT('VPQ_CLINPATH_EXAM1_UNIT'),1)]},
 smear:{icon:'🔬',name:'Microscope · Hematology',color:'#7d4fb0',exams:'Exams 1–2',what:'Blood smears: RBC shapes and inclusions, parasites, white cells, platelets and artifacts.',
  learn:[L('🔬','Microscope atlas · RBCs','Photos with what they mean.',AT('RBC')),L('⚪','Microscope atlas · WBCs','',AT('WBC'),2),L('🟣','Microscope atlas · platelets','',AT('Platelets'),2),L('🩸','Photo Atlas · blood cell descriptions','Written descriptions + species WBC differences.',()=>W().VPQ_BLOOD_SMEAR_LAB?.reference?.())],
  practice:[L('🔬','Station bank · microscopy','12 smear-ID class questions.',SB('smear','micro')),L('⚪','Exam 2 unit · white cell ID','Slide photos.',UNIT('VPQ_CLINPATH_EXAM2_UNIT'),2),L('🎓','Exam 1 unit · RBC shapes & parasites','Photo practice.',UNIT('VPQ_CLINPATH_EXAM1_UNIT'),1)],
  games:[L('🎯','Identify-It · RBC shapes','42 photos.',IDL('smear','rbcShapes'),1),L('🦠','Identify-It · inclusions & parasites','34 photos.',IDL('smear','rbcInclusions'),1),L('⚪','Identify-It · normal WBCs by species','20 photos.',IDL('smear','wbcNormal'),2),L('🔥','Identify-It · toxic change & left shift','29 photos.',IDL('smear','wbcChanges'),2),L('🟣','Identify-It · platelets','12 photos.',IDL('smear','platelets'),2),L('🧬','Identify-It · leukemia & lymphoma','28 photos.',IDL('smear','neoplasia')),L('🩸','Blood Smear Lab · all quizzes','RBCs, cells, patterns, photos.',SM())],
  cases:[L('🐕','Two dogs, two red-cell patterns','Simulation.',IC('sim-rbc-morphology-compare'),1),L('📸','Identify RBC morphology','Simulation.',IC('sim-rbc-photo'),1)]},
 coag:{icon:'🧲',name:'Coagulation analyzer',color:'#c2410c',exams:'Exam 2',what:'PT, aPTT, fibrinogen, FDP/D-dimer and platelet function — which part of hemostasis is broken?',
  learn:[L('🌈','Cascade & clotting tests','The colorful cascade map.',AL('coag'),2),L('🧬','Coagulation test reference','What each test measures.',DM('coag'),2)],
  practice:[L('🧲','Exam 2 unit · coagulation patterns','Lessons, quick checks, pattern practice.',UNIT('VPQ_CLINPATH_EXAM2_UNIT'),2),L('🩸','Station bank · coagulation','10 class questions (CP17–18).',SB('coag','coag'),2),L('📖','Coag station · learn-first table','Pattern table.',SB('coag','coag','learn'),2)],
  games:[L('🧩','Coagulation workups','5 step-by-step workups.',SB('coag','coagcases'),2)],
  cases:[L('🩺','Dr. Harvey\'s 6 hemostasis cases','In the Exam 2 unit.',UNIT('VPQ_CLINPATH_EXAM2_UNIT'),2),L('🐕','Doberman · consumption of clotting components','Guided case.',IC('doberman-consumption'),2),L('🩸','Deep bleeding · intrinsic pathway','Guided case.',IC('hemophilia-pattern'),2)]},
 gas:{icon:'🫁',name:'Blood gas analyzer',color:'#0f766e',exams:'Exam 4',what:'pH, pCO₂, HCO₃⁻, electrolytes and lactate — the acid–base map.',
  learn:[L('🗺️','Acid–base map','The colorful step-by-step map.',AL('gas'),4),L('📄','Read an acid–base panel','',RA('acid'),4)],
  practice:[L('🧪','Exam 4 unit · acid–base & blood gases','Na/K/Cl, corrected Cl, anion gap, compensation, sample handling.',UNIT('VPQ_CLINPATH_EXAM4_UNIT'),4),L('🫁','Station bank · blood gas','12 class questions.',SB('gas','gas'),4),L('📖','Blood gas · learn-first table','',SB('gas','gas','learn'),4)],
  games:[L('🧮','Corrected chloride calculation lab','',IC('corrected-chloride'),4)],
  cases:[L('🩺','Dr. Parsley\'s 7 acid–base & electrolyte cases','In the Exam 4 unit — real panels.',UNIT('VPQ_CLINPATH_EXAM4_UNIT'),4),L('🐴','Paint filly blood gas','CP32.',IC('cp32-filly'),4),L('🐕','Dog chemistry acid–base','CP32.',IC('cp32-dog'),4),L('💉','Blood gas collection mistake','Simulation.',IC('sim-bloodgas-handling'),4)]},
 chem:{icon:'⚗️',name:'Chemistry analyzer',color:'#2f5f9a',exams:'Exams 3–4 · Final',what:'Kidney, liver, proteins, glucose, electrolytes and calcium.',
  learn:[L('⚗️','Chemistry: learn, interpret & practice','Each analyte and its direction of change.',TD('chem'),3),L('🫘','Renal panel','',RA('renal'),3),L('🦴','Calcium regulation','',RA('calcium'),4),L('📄','Read a chemistry report','',RA('chem'))],
  practice:[L('🫘','Exam 3 unit · liver, pancreas & kidney','12 lessons, practice by skill, 13 cases.',UNIT('VPQ_CLINPATH_EXAM3_UNIT'),3),L('🧾','Final unit · whole-panel practice','Dr. Helmer\'s rules.',UNIT('VPQ_CLINPATH_FINAL_UNIT'),'F'),L('🧪','Guided CBC + chemistry interpretation','6 patients.',()=>W().VPQ_CLINPATH_MULTISTAGE?.home?.())],
  games:[L('🧾','Report puzzles','Fluid shift, hyperkalemia, KBr artifact, liver injury vs function.',RA('practice'))],
  cases:[L('🫘','Azotemia exercise','Lecture 26.',IC('renal-exercise-48'),3),L('💧','Concentrated urine','Lecture 26.',IC('renal-exercise-49'),3),L('➖','Isosthenuria','Lecture 26.',IC('renal-exercise-50'),3),L('🩺','Dr. Parsley\'s & Dr. Swan\'s 13 cases','Reginald, Scout, Creamsicle, Milo, Stella, Marklar, Margarite, Sheba, Opie + lecture cases — real values.',UNIT('VPQ_CLINPATH_EXAM3_UNIT'),3),L('🧾','Dr. Helmer\'s 6 comprehensive cases','Final unit.',UNIT('VPQ_CLINPATH_FINAL_UNIT'),'F')]},
 urine:{icon:'🧪',name:'Urinalysis & sediment',color:'#a16207',exams:'Exam 3',what:'Dipstick, USG and the sediment: cells, casts, crystals and organisms.',
  learn:[L('🧪','Urinalysis interpretation','',AL('urine'),3),L('🔬','Urine sediment atlas','Cells, casts, crystals.',AT('Urine cells'),3)],
  practice:[L('🧪','Exam 3 unit · urinalysis','UA lessons, dipstick practice, sediment photos: what they mean.',UNIT('VPQ_CLINPATH_EXAM3_UNIT'),3),L('🧪','Station bank · urinalysis','12 class questions.',SB('urine','urine'),3),L('📖','UA · learn-first table','',SB('urine','urine','learn'),3)],
  games:[L('🎯','Identify-It · urine cells & organisms','9 photos.',IDL('urine','urineCells'),3),L('🧱','Identify-It · casts','9 photos.',IDL('urine','casts'),3),L('💎','Identify-It · crystals','16 photos.',IDL('urine','crystals'),3)],
  cases:[L('🫘','Dr. Swan\'s renal cases','Marklar, Margarite, Sheba, Opie (L29) — in the Exam 3 unit.',UNIT('VPQ_CLINPATH_EXAM3_UNIT'),3),L('🔴','Red urine and muscle damage','Simulation.',IC('sim-urine-red-discoloration'),3),L('🫘','Sediment and kidney recheck','Simulation.',IC('sim-renal-trend'),3)]},
 endo:{icon:'🦋',name:'Specialty & endocrine assays',color:'#9d174d',exams:'Exam 4',what:'Send-out tests: T4 and thyroid, ACTH stim, LDDST/HDDST, fructosamine and more.',
  learn:[L('📦','Send-out tests: pick a test','Sample, values, graph, meaning.',TD('sendout'),4),L('🧬','ACTH stimulation','',DM('acth'),4),L('🧬','LDDST','',DM('lddst'),4)],
  practice:[L('🧪','Exam 4 unit · endocrine','Adrenal, thyroid, Ca/P, diabetes; LDDS and ACTH-stim graphs.',UNIT('VPQ_CLINPATH_EXAM4_UNIT'),4),L('🦋','Station bank · thyroid (T4)','10 class questions.',SB('endo','thyroid'),4),L('📖','Thyroid · learn-first table','',SB('endo','thyroid','learn'),4)],
  games:[L('📉','Adrenal electrolyte trends','Simulation.',IC('sim-adrenal-trend'),4)],
  cases:[L('🩺','Dr. Swan\'s & Dr. Helmer\'s endocrine cases','Amaryllis, Tinker, Bursley, Jag, Bandit, Ginger, Milton + Cur mix.',UNIT('VPQ_CLINPATH_EXAM4_UNIT'),4),L('🐕','TgAA and falsely normal T4','L34.',IC('thyroid-dog-b'),4),L('🐕','Central disease vs NTIS','L34.',IC('thyroid-dog-d-e'),4),L('🐈','Gray-zone feline T4','L34.',IC('thyroid-cat-c'),4)]},
 cyto:{icon:'🔎',name:'Microscope · Cytology',color:'#4d7c0f',exams:'Exam 5',what:'Aspirates and fluids: inflammation, neoplasia, infectious agents and effusions.',
  learn:[L('🔬','Exam 5 · Cytology unit','Lessons with quick checks.',UNIT('VPQ_CYTOLOGY_UNIT'),5),L('🔬','Microscope atlas','Extra photos (credited).',AT())],
  practice:[L('🎯','Cytology · practice by skill','In the Exam 5 unit.',UNIT('VPQ_CYTOLOGY_UNIT'),5)],
  games:[L('🧬','Identify-It · leukemia & lymphoma','28 photos.',IDL('cyto','neoplasia'))],
  cases:[L('🔬','Dr. Andersson\'s 21 cytology cases','In the Exam 5 unit.',UNIT('VPQ_CYTOLOGY_UNIT'),5)]}
};
const ORDER=['cbc','smear','coag','gas','chem','urine','endo','cyto'];
const PARTS=[['learn','📖 Learn it','#eef5ff','#bcd3f0'],['practice','🎯 Practice','#fff7ec','#f0d6ad'],['games','🎮 Games','#f6f0ff','#d9c9f2'],['cases','🩺 Cases','#eefaf3','#b9e2c9']];
const chip=x=>x===undefined?'':'<span style="font-size:10px;font-weight:800;background:#fff;border:1px solid #cfd8e6;border-radius:6px;padding:0 5px;margin-left:4px;color:#4f6280">'+(x==='F'?'Final':'Exam '+x)+'</span>';

function strip(cur){return '<div style="display:flex;flex-wrap:wrap;gap:5px;margin:0 0 10px">'+ORDER.map(k=>{const m=M[k];return '<button type="button" data-vpqbench="m|'+k+'" style="padding:4px 9px;border-radius:999px;font-size:12px;font-weight:800;'+(k===cur?'background:'+m.color+';color:#fff;border:1px solid '+m.color:'background:#fff;border:1px solid #d6dbe6;color:#344f78')+'">'+m.icon+' '+E(m.name.split(' · ').pop().replace(' analyzer',''))+'</button>'}).join('')+'</div>'}
function open(id){if(!api)return;const m=M[id];
 if(!m)return api.showModal('🔬 Lab bench · pick a machine','<div class="buttonrow" style="margin-bottom:8px"><button type="button" data-cph-nav="hub">← Start Here</button></div><p style="margin:0 0 10px">Every machine has the same four parts: <b>📖 learn it · 🎯 practice · 🎮 games · 🩺 cases</b>.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:8px">'+ORDER.map(k=>tileHtml(k)).join('')+'</div>');
 const body=PARTS.map(([k,t,bg,bd])=>m[k]?.length?'<section style="background:'+bg+';border:1px solid '+bd+';border-radius:14px;padding:10px 12px;margin:0 0 10px"><h3 style="margin:0 0 6px;font-size:15px;color:#24395c">'+t+'</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:6px">'+m[k].map((x,i)=>'<button type="button" data-vpqbench="go|'+id+'|'+k+'|'+i+'" style="text-align:left;padding:8px 10px;background:#fff;border:1px solid '+bd+';border-radius:10px;white-space:normal"><b style="font-size:13px;color:#24395c">'+x.icon+' '+E(x.t)+'</b>'+chip(x.exam)+(x.d?'<small style="display:block;color:#5d6d84;margin-top:2px">'+E(x.d)+'</small>':'')+'</button>').join('')+'</div></section>':'').join('');
 api.showModal(m.icon+' '+m.name,'<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px"><button type="button" data-cph-nav="hub">← Start Here</button><button type="button" data-vpqbench="m|">🔬 All machines</button></div>'+strip(id)+
  '<div style="border-left:5px solid '+m.color+';background:#fff;border-radius:10px;padding:8px 12px;margin:0 0 10px"><b style="color:'+m.color+'">'+E(m.exams)+'</b><p style="margin:2px 0 0">'+E(m.what)+'</p></div>'+body);
 try{api.body.scrollTop=0}catch(e){}}
function tileHtml(k){const m=M[k],n=PARTS.reduce((a,[p])=>a+(m[p]?.length||0),0);return '<button type="button" data-vpqbench="m|'+k+'" style="text-align:left;padding:10px 12px;background:#fff;border:1px solid #d6dbe6;border-left:6px solid '+m.color+';border-radius:12px;white-space:normal;min-height:78px"><b style="display:block;font-size:14px;color:#24395c">'+m.icon+' '+E(m.name)+'</b><small style="display:block;color:'+m.color+';font-weight:800">'+E(m.exams)+' · '+n+' activities</small><small style="display:block;color:#5d6d84">'+E(m.what)+'</small></button>'}
function init(ctx){if(api)return;api=ctx;if(!api?.body)return;
 api.body.addEventListener('click',ev=>{const b=ev.target.closest('[data-vpqbench]');if(!b||!api.body.contains(b))return;const p=b.getAttribute('data-vpqbench').split('|');
  if(p[0]==='m')return open(p[1]);
  if(p[0]==='go'){const x=M[p[1]]?.[p[2]]?.[+p[3]];if(x)x.go()}})}
window.VPQ_CLINPATH_BENCH=Object.freeze({init,open,machines:ORDER,tiles:()=>ORDER.map(tileHtml).join(''),audit:()=>M});
})();
