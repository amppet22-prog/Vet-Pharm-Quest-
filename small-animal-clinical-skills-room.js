/* Small Animal Clinical Skills Lab — approved scene + independent hotspots.
 * Room identity: skills. No change to the Main Teaching Barn or player saves.
 * Foreground is deliberately disabled until cutout alignment is approved.
 */
window.VPQ_SMALL_ANIMAL_SKILLS=function(api){
'use strict';
const art=window.VPQ_SCENERY, stage=document.getElementById('stage');
if(!art||!stage)return null;
const older=art.roomArt.bind(art);
const W=1672,H=941;
const background='small-animal-clinical-skills-approved.png?v=20261201-skills-v1';
const optionalForeground='small-animal-clinical-skills-optional-table-foreground.png';
let useForeground=false;
const stations=[
 ['restraint','Restraint & Muzzles',[185,165,505,402],null,'Restraint training models, towel wrapping, cat bags and muzzle identification.'],
 ['injection','Injection & Venipuncture',[55,405,473,614],'injectionPractice','Practice identifying injection routes using the existing interactive skills workflow.'],
 ['iv','IV Catheter & Fluid Setup',[18,250,173,563],null,'Catheter selection, taping, line assembly and supervised model practice.'],
 ['ocular','Ocular & Fundic Exam',[470,314,714,487],null,'Canine-head eye model, ophthalmoscopy, fundic examination and PLR.'],
 ['physical','Physical Exam & Assessment',[711,273,1146,482],null,'Canine and feline mannequins, TPR, examination sequences and body systems.'],
 ['neuro','Neurological Examination',[1147,155,1393,465],null,'Cranial nerves, spinal reflexes, postural reactions and neurolocalization.'],
 ['dental','Dental Care & Oral Exam',[1390,200,1662,484],null,'Canine/feline teeth models, dental charts and examination instruments.'],
 ['suturing','Suturing & Wound Care',[1197,499,1658,752],null,'Suture pads, knots, instrument identification and wound care.'],
 ['treatment','Treatment & Bandaging',[0,647,305,920],null,'Bandage layers, clinical supplies and practice-model technique.'],
 ['sample','Sample Handling',[301,408,479,488],'diagnosticSkills','Tubes, sample quality and common handling artifacts.']
];
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function onStation(id){
 const st=stations.find(x=>x[0]===id);if(!st)return;
 if(st[3]){api.doAction(st[3]);return;}
 api.showModal('🩺 '+escape(st[1]),'<p>'+escape(st[4])+'</p><p><b>Station status:</b> Artwork and click target are installed; interactive teaching exercises are planned, not yet available.</p><p class="tiny">Veterinary procedures should be practiced using supervised skills models and school protocols.</p><div class="buttonrow"><button type="button" data-room="skills">Return to Small Animal Clinical Skills</button></div>');
}
function roomArt(k){
 if(k!=='skills')return older(k);
 return '<div class="vpqSmallSkillsScene" aria-label="Small Animal Clinical Skills and Procedures Lab">'+
 '<img class="vpqSmallSkillsBackground" src="'+background+'" alt="Illustrated Small Animal Clinical Skills and Procedures Lab" draggable="false">'+
 (useForeground?'<img class="vpqSmallSkillsOptionalForeground" src="'+optionalForeground+'" aria-hidden="true" alt="">':'')+
 stations.map(s=>{const r=s[2],x=r[0]/W*100,y=r[1]/H*100,w=(r[2]-r[0])/W*100,h=(r[3]-r[1])/H*100;return '<button type="button" class="vpqSmallSkillsHotspot" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%" data-vpqsmallskills="'+s[0]+'" title="'+escape(s[1])+'" aria-label="'+escape(s[1])+'"><span aria-hidden="true">?</span></button>';}).join('')+
 '</div>';
}
art.roomArt=roomArt;
const style=document.createElement('style');
style.id='vpqSmallSkillsCSS';
style.textContent=`
#stage[data-room="skills"] .vpqSmallSkillsScene{position:absolute;inset:0;width:100%;height:100%;overflow:hidden}
#stage[data-room="skills"] .vpqSmallSkillsBackground,
#stage[data-room="skills"] .vpqSmallSkillsOptionalForeground{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none}
#stage[data-room="skills"] .vpqSmallSkillsBackground{z-index:0}
#stage[data-room="skills"] .vpqSmallSkillsOptionalForeground{z-index:2}
#stage[data-room="skills"] .vpqSmallSkillsHotspot{position:absolute;z-index:3;display:block;padding:0;margin:0;border:1.5px solid rgba(255,255,255,.08);border-radius:10px;background:transparent;box-shadow:none;transform:none;cursor:pointer;transition:background .15s,border-color .15s}
#stage[data-room="skills"] .vpqSmallSkillsHotspot:hover,
#stage[data-room="skills"] .vpqSmallSkillsHotspot:focus-visible{border-color:rgba(255,255,255,.95);background:rgba(255,255,255,.12);outline:2px solid rgba(101,133,132,.55);box-shadow:none;filter:none}
#stage[data-room="skills"] .vpqSmallSkillsHotspot span{position:absolute;right:4px;bottom:4px;display:grid;place-items:center;width:21px;height:21px;border:1.5px solid #a38bc4;border-radius:50%;background:#fffaf4e8;color:#715992;font-size:13px;font-weight:900;pointer-events:none}
#stage[data-room="skills"] .prop,#stage[data-room="skills"] .roomBanner,#stage[data-room="skills"] .roomdecor{display:none!important}
/* Legacy specialist overlay still provides walking/E-key behavior, but its three
   large labels and yellow proximity frame must never cover the approved image. */
#stage[data-room="skills"] #vpqSpecHits{display:none!important}
#stage[data-room="skills"] .vpqSpecHit,
#stage[data-room="skills"] .vpqSpecHit.vpqSpecNear{display:none!important}
#stage[data-room="skills"] .vpqSpecHit.vpqSpecNear::after{display:none!important}
#stage[data-room="skills"] .vpqSmallSkillsHotspot{border-color:transparent!important;background:transparent!important}
#stage[data-room="skills"] .vpqSmallSkillsHotspot:hover,
#stage[data-room="skills"] .vpqSmallSkillsHotspot:focus-visible{border:1px solid rgba(255,255,255,.8)!important;background:rgba(255,255,255,.07)!important;outline:none!important}
#stage[data-room="skills"] .vpqSmallSkillsHotspot span{background:rgba(255,250,244,.93);box-shadow:0 1px 4px #51445a33}
#stage[data-room="skills"] .vpqSmallSkillsScene img{max-width:none}
@media(max-width:650px){#stage[data-room="skills"] .vpqSmallSkillsHotspot span{width:17px;height:17px;font-size:11px;right:2px;bottom:2px}}
`;
document.head.appendChild(style);
stage.addEventListener('click',e=>{const b=e.target.closest('[data-vpqsmallskills]');if(b&&stage.dataset.room==='skills')onStation(b.dataset.vpqsmallskills)});
return {stations,openStation:onStation,enableForeground:function(enabled){useForeground=!!enabled;return useForeground},foregroundEnabled:()=>useForeground};
};
