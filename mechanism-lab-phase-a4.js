/* Phase A.4 — Mechanism Lab: dedicated study room and mechanism-first stations. */
window.VPQ_MECHANISM_LAB_A4=function(api){
'use strict';
const {rooms,showModal,changeRoom,doAction}=api;
const art=window.VPQ_SCENERY,stage=document.getElementById('stage');
if(!art||!stage)return null;
const previousArt=art.roomArt.bind(art);
const concepts=[
 {id:'receptor',title:'Receptor agonists vs antagonists',concept:'An agonist activates a receptor to produce a response. A competitive antagonist occupies the receptor without activating it, reducing agonist access. An irreversible or noncompetitive antagonist may reduce the maximum achievable response.',why:'Cells use receptors to convert extracellular signals into controlled physiological responses. Therapeutic activation or blockade changes those signals; the same effect can cause unwanted responses in other tissues.',example:'A beta-1 antagonist can reduce cardiac rate and contractility; watch perfusion, blood pressure, and the patient context.'},
 {id:'beta',title:'Beta-lactams and cell-wall synthesis',concept:'Penicillins and cephalosporins bind penicillin-binding proteins involved in peptidoglycan cross-linking. Susceptible growing bacteria develop weakened cell walls.',why:'Bacteria need structural peptidoglycan to resist osmotic stress. Mammalian cells lack peptidoglycan, providing selective toxicity.',example:'For beta-lactams, unbound time above MIC (fT > MIC) is often a key PK/PD metric. Resistance can involve beta-lactamases, altered targets, or reduced drug access.'},
 {id:'amino',title:'Aminoglycosides and the 30S ribosome',concept:'Aminoglycosides bind the bacterial 30S subunit, disrupting translation and causing misreading of mRNA. Bacterial uptake requires oxygen-dependent energy processes.',why:'Protein synthesis is essential to bacterial survival; oxygen-dependent entry helps explain poor activity against obligate anaerobes.',example:'Peak-to-MIC exposure can be relevant to killing, while renal tubular accumulation and ototoxicity constrain safe use.'},
 {id:'nsaid',title:'COX inhibition and prostaglandins',concept:'NSAIDs inhibit cyclooxygenase pathways, lowering production of prostanoids that contribute to pain, inflammation and fever.',why:'Prostaglandins also help protect the gastrointestinal mucosa and support renal blood flow in vulnerable perfusion states; blocking them can remove useful compensation.',example:'Dehydration, hypovolemia and concurrent medications can increase the risk of NSAID-related injury.'}
];
const atlas=window.VPQ_MECH_ATLAS;
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let currentSection='antibiotics',currentCard='';
function findSection(id){return atlas?.sections?.find(x=>x.id===id)}
function header(){
 return '<div class="vpqAtlasNotice"><b>Target → mechanism → WHY → clinical consequence</b><p>Short veterinary review cards, not treatment instructions. Use species, culture, labels, and the actual patient context before selecting a medication.</p></div>';
}
function menu(){
 const sections=atlas?.sections||[];
 showModal('🔬 Mechanism Lab · Learning Atlas',header()+
 '<div class="vpqAtlasNotice"><b>Start here: What is the Mechanism Lab?</b><p>This is the bridge between memorizing a medication and making a patient decision. Follow <b>1 · Target → 2 · Cell response → 3 · Body compensation → 4 · Benefit and harm → 5 · Clinical application</b>. You do not need to open every board to understand a topic.</p><p><b>Suggested path:</b> Receptors first, then Antibiotic Targets or Drug/Toxin Targets; use Compare to distinguish easily confused mechanisms, then open an Exam 2 interactive pathway to test the explanation.</p></div>'+
 '<div class="vpqMechLessonGrid">'+sections.map(x=>'<button type="button" data-vpqmechsection="'+safe(x.id)+'"><b>'+safe(x.icon)+' '+safe(x.title)+'</b><small>'+safe(x.subtitle)+'</small><small>'+x.cards.length+' focused teaching cards</small></button>').join('')+'</div>'+
 '<p class="tiny">The Lab explains mechanisms. The Student Study Lounge contains arcade games and quizzes; Pharmacy contains the drug reference.</p>'+ '<div class="buttonrow"><button type="button" data-vpqmech-visual="1">🎨 Exam 2 · Visual Anatomy</button> <button type="button" data-vpqmech-exam2="1">⚡ Exam 2 · Interactive Drug Pathways</button></div>'+
 '<div class="buttonrow"><button type="button" data-vpqmechlounge="1">📚 Go to Study Lounge</button><button type="button" data-vpqmechpharmacy="1">💊 Return to Pharmacy</button></div>');
}
function section(id){
 const x=findSection(id);if(!x)return menu();
 currentSection=x.id;currentCard='';
 showModal(x.icon+' '+x.title,header()+'<p>'+safe(x.intro)+'</p>'+
 (x.id==='toxins'?'<div class="buttonrow"><button type="button" data-vpqvp-gallery="Toxicology">🎨 Illustrated Toxicant Pathways</button></div>':x.id==='antibiotics'?'<div class="buttonrow"><button type="button" data-vpqvp-gallery="Antibiotics">📈 Antibiotic & PK/PD diagrams</button></div>':'')+
 '<div class="vpqMechCompare"><h3>⚖️ Choose two topics to compare</h3><p class="tiny">Select two mechanisms to compare targets and clinical relevance without scrolling through every card.</p><div class="vpqMechCompareSelect"><label>First topic<select class="input" id="vpqMechCompareA">'+x.cards.map((c,i)=>'<option value="'+safe(c.id)+'" '+(i===0?'selected':'')+'>'+safe(c.title)+'</option>').join('')+'</select></label><label>Second topic<select class="input" id="vpqMechCompareB">'+x.cards.map((c,i)=>'<option value="'+safe(c.id)+'" '+(i===1?'selected':'')+'>'+safe(c.title)+'</option>').join('')+'</select></label></div><div id="vpqMechComparison"></div></div>'+
 '<div class="vpqAtlasCards">'+x.cards.map((c,i)=>'<button type="button" data-vpqmechcard="'+safe(c.id)+'"><span class="vpqAtlasCardNumber">'+(i+1)+' / '+x.cards.length+'</span><b>'+safe(c.title)+'</b><small>'+safe(c.tag)+'</small></button>').join('')+'</div>'+
 '<div class="buttonrow"><button type="button" data-vpqmechmenu="1">← All Lab boards</button><button type="button" data-vpqmechlounge="1">📚 Study Lounge</button></div>');
}
function lesson(id){
 const x=(atlas?.sections||[]).find(t=>t.cards.some(c=>c.id===id));
 if(!x)return menu();
 const i=x.cards.findIndex(c=>c.id===id),c=x.cards[i];
 currentSection=x.id;currentCard=c.id;
 showModal(x.icon+' '+c.title,'<p class="tiny">'+safe(x.title)+' · Card '+(i+1)+' / '+x.cards.length+' · '+safe(c.tag)+'</p>'+
 '<div class="vpqVPInLab">'+(window.VPQ_VISUAL_PATHWAYS?.preview(({ 'abx-gens':'abx-gens','abx-pkpd':'abx-pkpd','abx-classes':'abx-wall','rec-cox':'pain-cox','tox-ach':'tox-op','tox-rodent':'tox-anticoag','tox-cyanide':'tox-cyanide' })[c.id])||'')+'</div>'+
 '<div class="vpqAtlasDetail"><h3>1. What does it target or do?</h3><p>'+safe(c.mechanism)+'</p></div>'+
 '<details class="vpqAtlasDetail vpqMechExplain"><summary>🧠 WHY is that pathway important?</summary><p>'+safe(c.why)+'</p></details>'+
 '<details class="vpqAtlasDetail vpqMechExplain"><summary>🩺 Clinical-use question: when does this matter?</summary><p>'+safe(c.clinical)+'</p></details>'+
 '<details class="vpqAtlasDetail vpqAtlasCaution vpqMechExplain"><summary>⚠️ Do NOT confuse — reveal comparison</summary><p>'+safe(c.warning)+'</p></details>'+
 '<div class="buttonrow"><button type="button" data-vpqmechprev="1" '+(i===0?'disabled':'')+'>← Previous</button><button type="button" data-vpqmechnext="1" '+(i===x.cards.length-1?'disabled':'')+'>Next →</button></div>'+
 '<div class="buttonrow"><button type="button" data-vpqmechback="1">← '+safe(x.title)+'</button><button type="button" data-vpqmechmenu="1">All Lab boards</button></div>'+
 '<p class="tiny">Sources and course cross-checks: '+(atlas.references||[]).map(r=>'<a href="'+safe(r.url)+'" target="_blank" rel="noopener noreferrer">'+safe(r.label)+'</a>').join(' · ')+'.</p>');
}
function stepCard(delta){
 const x=findSection(currentSection);if(!x)return menu();
 const i=x.cards.findIndex(c=>c.id===currentCard);
 if(i<0)return section(currentSection);
 const next=x.cards[i+delta];if(next)lesson(next.id);
}
function drawing(){
 return '<svg class="vpqMechanismArt" viewBox="0 0 1000 500" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dimensional mechanism teaching lab with receptor board, antibiotic pathway diagrams and workbench">'+
 '<defs><linearGradient id="vpqMechFloor" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d0e4e6"/><stop offset="1" stop-color="#99bbbd"/></linearGradient></defs>'+
 '<rect width="1000" height="500" fill="#aacccf"/><polygon points="0,0 1000,0 932,54 68,54" fill="#f8fff5"/><polygon points="0,0 68,54 68,318 0,390" fill="#87b4bc"/><polygon points="932,54 1000,0 1000,390 932,318" fill="#87b4bc"/><rect x="68" y="54" width="864" height="264" fill="#eaf6f5"/><path d="M68 318H932L1000 500H0Z" fill="url(#vpqMechFloor)"/><path d="M68 318L0 500M932 318L1000 500M260 318L214 500M500 318V500M739 318L789 500M36 420H963M55 363H946" fill="none" stroke="#f8ffff" stroke-width="3" opacity=".65"/>'+
 '<g transform="translate(84 88)"><rect width="337" height="228" rx="13" fill="#fdfdf7" stroke="#7eacae" stroke-width="10"/><text x="168" y="33" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="21" fill="#38687b">RECEPTOR SIGNALING</text>'+
 '<path d="M30 140H310" stroke="#a9d5d0" stroke-width="13"/><path d="M166 140v-48" stroke="#5678ae" stroke-width="12" stroke-linecap="round"/><path d="M135 83q31 -27 62 0" fill="none" stroke="#5678ae" stroke-width="11" stroke-linecap="round"/><circle cx="89" cy="75" r="20" fill="#eba8ab"/><circle cx="244" cy="75" r="19" fill="#f3c675"/><path d="M89 95L124 114M244 95L213 115" stroke="#778ba6" stroke-width="5" stroke-dasharray="8 5"/><path d="M166 149V191" stroke="#74b5ab" stroke-width="8"/><path d="M150 178l16 18l16 -18" fill="none" stroke="#74b5ab" stroke-width="6"/><text x="166" y="216" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="16" fill="#517b86">CELLULAR RESPONSE</text></g>'+
 '<g transform="translate(582 84)"><rect width="322" height="228" rx="12" fill="#fffdf6" stroke="#7eacae" stroke-width="9"/><text x="161" y="32" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="21" fill="#38687b">ANTIBIOTIC TARGETS</text><ellipse cx="97" cy="108" rx="55" ry="44" fill="#c8e4d0" stroke="#68ac96" stroke-width="8"/><ellipse cx="97" cy="108" rx="32" ry="24" fill="#e9f7e6"/><path d="M65 105l23 15l30 -36" fill="none" stroke="#82a6b6" stroke-width="7"/><text x="94" y="170" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="800" fill="#42677a">Cell wall</text><ellipse cx="236" cy="104" rx="48" ry="25" fill="#ac9ad2"/><ellipse cx="237" cy="115" rx="38" ry="20" fill="#e4c0ed"/><path d="M198 109h75" stroke="#8e6aaf" stroke-width="6"/><text x="240" y="170" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="800" fill="#42677a">Ribosome</text><path d="M130 200h66" stroke="#8bb1aa" stroke-width="5"/><path d="M184 191l13 9l-13 9" fill="none" stroke="#8bb1aa" stroke-width="5"/><text x="162" y="222" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#64818c">Drug → target → effect</text></g>'+
 '<g transform="translate(243 328)"><path d="M0 15l68 -30h422l79 31l-69 26H68Z" fill="#ecf6f4" stroke="#78aab1" stroke-width="7"/><path d="M68 42h432v65H68Z" fill="#78abb7" stroke="#5f929d" stroke-width="6"/><path d="M0 15l68 27v65L0 73Z" fill="#6196a5"/><path d="M500 42l69 -26v61l-69 30Z" fill="#6196a5"/><path d="M99 104v63M470 104v63" stroke="#62818a" stroke-width="15"/>'+
 '<path d="M134 -5l28 -28h139l28 28Z" fill="#5d8796"/><rect x="172" y="-85" width="139" height="64" rx="6" fill="#506e80"/><rect x="181" y="-77" width="121" height="49" fill="#b9e5eb"/><text x="242" y="-56" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="900" fill="#52788a">WHY LAB</text><text x="242" y="-40" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#52788a">PATHWAY VIEWER</text>'+
 '<path d="M368 -13h22l-7 -55h-8Z" fill="#c0e6ee" stroke="#699eae" stroke-width="5"/><path d="M361 -70h38" stroke="#76aeba" stroke-width="5"/><circle cx="380" cy="-31" r="8" fill="#82c5c6"/><path d="M416 5h26l-7 -36h-12Z" fill="#e6d2ef" stroke="#9a94b6" stroke-width="4"/><path d="M410 -32h37" stroke="#9a94b6" stroke-width="5"/></g>'+
 // Compact reagents and physiology notes at the far-left boundary. Pure decoration,
 // intentionally outside the central playable WHY LAB and the receptor/antibiotic boards.
 '<g pointer-events="none" aria-label="Mechanism laboratory reference shelf">'+
 '<path d="M28 315h129v11H28Z" fill="#b9d3cc" stroke="#88aea8" stroke-width="3"/>'+
 '<path d="M36 326v79m112-79v79" stroke="#9bbab5" stroke-width="8"/>'+
 '<rect x="42" y="274" width="35" height="39" rx="6" fill="#d6eee9" stroke="#8db7b0" stroke-width="3"/>'+
 '<rect x="85" y="284" width="25" height="29" rx="4" fill="#eddcf1" stroke="#b4a1c9" stroke-width="3"/>'+
 '<rect x="116" y="279" width="27" height="34" rx="4" fill="#e4eef7" stroke="#a7bacb" stroke-width="3"/>'+
 '<path d="M46 284h27M89 291h17M120 285h19" stroke="#fffdf9" stroke-width="3"/>'+
 '<rect x="43" y="346" width="95" height="24" rx="5" fill="#f8f8ed" stroke="#afc8c0" stroke-width="2"/>'+
 '<text x="90" y="361" font-family="Arial" font-size="10" text-anchor="middle" font-weight="900" fill="#668b88">STUDY NOTES</text>'+
 '</g>'+
 '<text x="492" y="32" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="22" fill="#4c7c85">MECHANISM &amp; PHYSIOLOGY LAB</text></svg>';
}
art.roomArt=function(k){return k==='mechanism'?drawing()+'<img class="vpqMechanismApprovedBg" alt="" aria-hidden="true" src="assets/mechanism-physiology-lab-approved.png" onerror="this.remove()"/><img class="vpqMechanismFront" alt="" aria-hidden="true" src="assets/mechanism-physiology-lab-foreground.png" onerror="this.remove()"/>':previousArt(k)};
rooms.mechanism={name:'Mechanism & Physiology Lab',color:'#e6f5f4',banner:'MECHANISM LAB',decor:[],props:[
 {x:22,emoji:'🧬',label:'Receptor Board',action:'vpqMechReceptor',bubble:'Signals & drug actions'},
 {x:45,emoji:'🔬',label:'Why Lab',action:'vpqMechMenu',bubble:'Explore atlas'},
 {x:68,emoji:'☣️',label:'Drug & Toxin Targets',action:'vpqMechToxins',bubble:'Toxic mechanisms'},
 {x:84,emoji:'🦠',label:'Antibiotic Targets',action:'vpqMechAntibiotics',bubble:'Classes & generations'}
]};
rooms.pharmacy.props[1]={x:52,emoji:'🔬',label:'Mechanism Lab Door',action:'vpqMechEnter',bubble:'Enter lab'};
const route=(action)=>{
 if(action==='vpqMechEnter')return changeRoom('mechanism');
 if(action==='vpqMechMenu')return menu();
 if(action==='vpqMechReceptor')return section('receptors');
 if(action==='vpqMechAntibiotics')return section('antibiotics');
 if(action==='vpqMechToxins')return section('toxins');
 return doAction(action);
};
function updateComparison(){
 const root=document.getElementById('modalBody'),a=root?.querySelector('#vpqMechCompareA'),b=root?.querySelector('#vpqMechCompareB'),out=root?.querySelector('#vpqMechComparison');
 if(!a||!b||!out)return;
 const x=findSection(currentSection);if(!x)return;
 const c=x.cards.find(v=>v.id===a.value),d=x.cards.find(v=>v.id===b.value);
 if(!c||!d)return;
 if(c.id===d.id){out.innerHTML='<p class="tiny">Select two different mechanisms for a useful comparison.</p>';return}
 out.innerHTML='<div class="vpqMechCompareGrid">'+[c,d].map(v=>'<section><h4>'+safe(v.title)+'</h4><p><b>Target:</b> '+safe(v.mechanism)+'</p><details><summary>🧠 WHY and clinical use</summary><p>'+safe(v.why)+'</p><p>'+safe(v.clinical)+'</p></details><details><summary>⚠️ What not to confuse</summary><p>'+safe(v.warning)+'</p></details></section>').join('')+'</div>';
}
const vpqMechModalRoot=document.getElementById('modalBody');
vpqMechModalRoot.addEventListener('change',e=>{if(e.target.id==='vpqMechCompareA'||e.target.id==='vpqMechCompareB')updateComparison()});
const vpqMechComparisonWatcher=new MutationObserver(()=>{const out=vpqMechModalRoot.querySelector('#vpqMechComparison');if(out&&!out.dataset.ready){out.dataset.ready='1';updateComparison()}});
vpqMechComparisonWatcher.observe(vpqMechModalRoot,{childList:true,subtree:false});

document.getElementById('modalBody').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.vpqmechVisual!==undefined)return window.VPQ_PHARM_EXAM2_VISUAL_ANATOMY?.home?.();
 if(b.dataset.vpqmechExam2!==undefined)return window.VPQ_PHARM_EXAM2_INTERACTIVE?.menu?.();
 if(b.dataset.vpqmechlesson)return lesson(b.dataset.vpqmechlesson);
 if(b.dataset.vpqmechsection)return section(b.dataset.vpqmechsection);
 if(b.dataset.vpqmechcard)return lesson(b.dataset.vpqmechcard);
 if(b.dataset.vpqmechback!==undefined)return section(currentSection);
 if(b.dataset.vpqmechprev!==undefined)return stepCard(-1);
 if(b.dataset.vpqmechnext!==undefined)return stepCard(1);
 if(b.dataset.vpqmechmenu!==undefined)return menu();
 if(b.dataset.vpqmechlounge!==undefined)return changeRoom('study');
 if(b.dataset.vpqmechpharmacy!==undefined)return changeRoom('pharmacy');
});
function refresh(){
 stage.querySelector('#vpqMechanismHotspots')?.remove();
 if(stage.dataset.room!=='mechanism')return;
 const n=document.createElement('div');n.id='vpqMechanismHotspots';
 n.innerHTML='<button class="vpqMechHot vpqMechReceptor" data-vpqmechgo="vpqMechReceptor" aria-label="Receptor signaling lessons" title="Receptor signaling"><span aria-hidden="true">?</span></button><button class="vpqMechHot vpqMechPath" data-vpqmechgo="vpqMechMenu" aria-label="Why Lab learning atlas" title="Why Lab"><span aria-hidden="true">?</span></button><button class="vpqMechHot vpqMechTox" data-vpqmechgo="vpqMechToxins" aria-label="Drug and toxin targets" title="Drug and toxin targets"><span aria-hidden="true">?</span></button><button class="vpqMechHot vpqMechBacteria" data-vpqmechgo="vpqMechAntibiotics" aria-label="Antibiotic targets" title="Antibiotic targets"><span aria-hidden="true">?</span></button><button class="vpqMechExit" data-vpqmechgo="vpqMechBack">← Pharmacy</button>';
 n.addEventListener('click',e=>{let b=e.target.closest('[data-vpqmechgo]');if(!b)return;if(b.dataset.vpqmechgo==='vpqMechBack')return changeRoom('pharmacy');return route(b.dataset.vpqmechgo)});
 stage.appendChild(n);
}
const style=document.createElement('style');
style.textContent=`.vpqMechanismArt,.vpqMechanismApprovedBg{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.vpqMechanismApprovedBg{object-fit:fill;z-index:1}.vpqMechanismFront{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none;z-index:8}.stage[data-room="mechanism"] #interactToast{z-index:11}.stage[data-room="mechanism"] #vpqMechanismHotspots{z-index:10!important}.stage[data-room="mechanism"] .prop,.stage[data-room="mechanism"] .roomdecor{display:none!important}#vpqMechanismHotspots{position:absolute;inset:0;z-index:5;pointer-events:none}.vpqMechHot,.vpqMechExit{position:absolute;pointer-events:auto;border:1.5px solid rgba(255,255,255,.55)!important;border-radius:12px;background:rgba(255,255,255,.035)!important;box-shadow:none!important;filter:none!important;transform:none!important;outline:none!important;transition:background .12s,border-color .12s}.vpqMechHot:hover,.vpqMechHot:focus-visible,.vpqMechHot.vpqApproachNear,.vpqMechExit:hover,.vpqMechExit:focus-visible{background:rgba(255,255,255,.10)!important;border:2px solid rgba(255,255,255,.94)!important;box-shadow:0 0 0 2px rgba(75,126,132,.2)!important;filter:none!important;outline:none!important}.vpqMechHot span,.vpqMechHot.vpqApproachNear span{position:absolute;right:5px;bottom:5px;left:auto;transform:none;display:grid;place-items:center;width:22px;height:22px;white-space:nowrap;border:1.5px solid rgba(135,126,176,.75)!important;border-radius:50%;padding:0;background:rgba(253,250,255,.91)!important;color:#75639c!important;font-weight:900;font-size:13px;box-shadow:none!important}.vpqMechReceptor{left:12%;top:30%;width:21%;height:24%}.vpqMechBacteria{left:73%;top:30%;width:20%;height:24%}.vpqMechTox{left:35%;top:31%;width:31%;height:20%}.vpqMechPath{left:33%;top:58%;width:34%;height:21%}.vpqMechExit{top:9%;right:2%;padding:6px 10px;background:rgba(255,255,255,.9)!important;font-size:12px;color:#315972}.vpqMechLessonGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:9px;margin:15px 0}.vpqMechLessonGrid button{padding:13px;text-align:left;background:#f6fcff}.vpqMechLessonGrid b,.vpqMechLessonGrid small{display:block}.vpqMechLessonGrid small{margin-top:7px;line-height:1.4;font-size:12px;font-weight:400}@media(max-width:560px){.vpqMechHot span{width:19px;height:19px;font-size:11px}.vpqMechExit{font-size:10px}}`;
style.textContent+='.vpqMechCompare{background:#f1f6fc;border:2px solid #b8cce2;border-radius:14px;padding:13px;margin:12px 0}.vpqMechCompare>h3{font-size:15px;margin:0 0 7px}.vpqMechCompareSelect{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.vpqMechCompareSelect label{font-weight:800;font-size:12px}.vpqMechCompareSelect select{width:100%;margin-top:5px}.vpqMechCompareGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:12px 0}.vpqMechCompareGrid section{padding:11px;border:1px solid #bad1e2;border-radius:12px;background:#fff}.vpqMechCompareGrid h4{font-size:14px;color:#476c8f;margin:0 0 8px}.vpqMechCompareGrid p{font-size:12px;line-height:1.55}.vpqMechCompareGrid details,.vpqMechExplain{padding:9px;border-radius:9px;border:1px solid #d2c8e5;background:#fcfaff;margin:9px 0}.vpqMechCompareGrid summary,.vpqMechExplain summary{cursor:pointer;font-weight:800;color:#5b548b}.vpqMechExplain p{font-size:13px;line-height:1.55}@media(max-width:600px){.vpqMechCompareSelect,.vpqMechCompareGrid{grid-template-columns:1fr}}';
document.head.appendChild(style);
// Keep the tabletop in front while the avatar walks to the back, and behind the avatar near the front.
const avatarNode=document.getElementById('avatarSprite');
function updateLabDepth(){const front=stage.querySelector('.vpqMechanismFront');if(!front)return;const bottom=parseFloat(avatarNode?.style.bottom||'17');front.style.zIndex=stage.dataset.room==='mechanism'&&bottom>17.5?'8':'4';}
if(avatarNode)new MutationObserver(updateLabDepth).observe(avatarNode,{attributes:true,attributeFilter:['style']});
const observer=new MutationObserver(()=>{if((stage.dataset.room==='mechanism')!==!!stage.querySelector('#vpqMechanismHotspots'))refresh()});
observer.observe(stage,{childList:true,attributes:true,attributeFilter:['data-room']});refresh();updateLabDepth();
return {route,menu,lesson,refresh};
};