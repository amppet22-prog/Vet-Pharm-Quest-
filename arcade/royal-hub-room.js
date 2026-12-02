/* Royal Arcade: one room definition, one hotspot map. No reward/save writes. */
(function(){
'use strict';
const stations=[
 ['bug','Bug Battles',6,36,2,32,8,42],
 ['path','Pathology Pursuit',15,36,10,35,8,40],
 ['pharma','Pharma Fighters',22,37,18,37,7,38],
 ['match','Drug Match',29,40,25,39,6,35],
 ['imaging','Imaging Investigator',69,40,65,40,6,34],
 ['anatomy','Anatomy Arena',75,39,71,39,7,36],
 ['outbreak','Outbreak Commander',81,38,78,37,6,39],
 ['surprise','State Surprise',86,37,84,35,5,40],
 ['gallery','Defeated Boss Gallery',91,10,83,7,13,10],
 ['training','Training Grounds',91,19,83,17,13,7],
 ['studio','Master Content Studio',91,28,83,24,13,9],
 ['exit','Return to Student Lounge',94,53,90,35,10,37]
];
const descriptions={bug:'Identify organisms, virulence factors and antimicrobial targets.',path:'Recognize cells, predict findings and explain disease mechanisms.',pharma:'Choose and justify appropriate treatment decisions.',match:'Match drugs, classes and mechanisms.',imaging:'Future diagnostic imaging challenges.',anatomy:'Future anatomy challenges.',outbreak:'One Health outbreak investigation and containment.',surprise:'Reserved for a future game.',gallery:'Defeated and mastered boss collection.',training:'Practice and tutorial battles.',studio:'Owner content editing, master uploads and publishing.'};
const room={name:'The Royal Arcade',color:'#101022',banner:'THE ROYAL ARCADE',decor:[],props:stations.filter(s=>!['gallery','training','studio'].includes(s[0])).map(s=>({x:s[2],emoji:'🎮',label:s[1],action:'royalArcade:'+s[0],bubble:'Interact'}))};
const art=()=>'<img class="vpqRoyalArt" src="royal-arcade-hub.webp" alt="Retro neon Royal Arcade with eight cabinets and veterinary team mural" draggable="false"><div class="vpqRoyalFallback" hidden>Arcade artwork is not installed yet. The cabinet controls remain available.</div>'+stations.map(s=>'<button type="button" class="vpqRoyalHot" data-royal-station="'+s[0]+'" aria-label="'+s[1]+'" title="'+s[1]+'" style="left:'+s[4]+'%;top:'+s[5]+'%;width:'+s[6]+'%;height:'+s[7]+'%"><span>?</span></button>').join('');
function install(api){
 const stage=document.getElementById('stage'),scene=document.getElementById('scene'),body=document.getElementById('modalBody'),wrap=document.getElementById('modalWrap');
 let practice=null;
 function dispose(){practice?.dispose();practice=null;}
 function launch(id){
  dispose();
  const config=window.VPQArcadePilots?.[id];
  try{if(!config||!window.VPQArcadeEngine||!window.VPQArcadePractice)throw Error('Practice resources unavailable');
   practice=window.VPQArcadePractice.create({engine:window.VPQArcadeEngine,config,showModal:api.showModal,closeModal:api.closeModal,body});practice.start();
  }catch(e){dispose();api.showModal('Practice unavailable','<p>The practice encounter could not initialize. Please refresh and retry.</p>');}
 }

 const css=document.createElement('style');css.id='vpqRoyalArcadeStyles';css.textContent=`
 #stage[data-room="royalArcade"]{aspect-ratio:1670/942!important;height:auto!important;min-height:0!important;max-height:none!important;background:#101022!important}
 #stage[data-room="royalArcade"] :is(.walls,.floor,.roomBanner,.roomdecor,.prop){display:none!important}
 #stage[data-room="royalArcade"] #scene{position:absolute;inset:0;z-index:2}
 .vpqRoyalArt{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none}
 .vpqRoyalHot{position:absolute;z-index:3;min-width:0!important;min-height:0!important;padding:0!important;background:transparent!important;border:1px solid transparent!important;box-shadow:none!important;border-radius:6px;cursor:pointer;pointer-events:auto}
 .vpqRoyalHot span{position:absolute;right:1px;top:1px;display:none;background:#15132c;color:white;border:1px solid #c7e5ff;border-radius:50%;width:20px;height:20px;line-height:18px;font-size:12px}
 .vpqRoyalHot:is(:hover,:focus-visible){border-color:#fff!important;outline:2px solid #a4efff;outline-offset:-2px}.vpqRoyalHot:is(:hover,:focus-visible) span{display:block}
 #stage[data-room="royalArcade"] #scene.vpqRoyalMissingArt{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;padding:8px;align-content:start;overflow:auto}
 #stage[data-room="royalArcade"] .vpqRoyalMissingArt .vpqRoyalArt{display:none}
 #stage[data-room="royalArcade"] .vpqRoyalMissingArt .vpqRoyalFallback{position:static;grid-column:1/-1;width:auto}
 #stage[data-room="royalArcade"] .vpqRoyalMissingArt .vpqRoyalHot{position:relative!important;inset:auto!important;width:auto!important;height:auto!important;min-height:44px!important;background:#32284e!important;border-color:#8ba1d9!important;white-space:normal}
 .vpqRoyalFallback{position:absolute;top:1%;left:25%;width:50%;padding:8px;background:#32284e;color:white;z-index:4;text-align:center}
 #stage[data-room="royalArcade"] #avatarSprite{height:clamp(42px,12vw,145px)!important;width:clamp(24px,7vw,85px)!important}
 #stage[data-room="royalArcade"] #petSprite{transform:translateX(-80%) scale(.55)!important}
 .vpqRoyalPanel{background:#17162c;color:#f5efff;padding:18px;border:1px solid #6b65a0;border-radius:14px}.vpqRoyalPanel h3{color:#a5eaff}.vpqRoyalPanel button{min-height:44px;color:#f5efff;background:#32284e;border:1px solid #8278ad;margin:4px 0;padding:10px;white-space:normal}.vpqBattle button[data-arcade-event="answer"],.vpqRoyalTraining button{display:block;width:100%;text-align:left}.vpqBattle progress{width:100%;accent-color:#c17ce5}.vpqBattle h3,.vpqBattle p{overflow-wrap:anywhere}.vpqBattle button:focus-visible,.vpqRoyalTraining button:focus-visible{outline:2px solid white}
 
 .vpqCombatArena{position:relative;display:grid;place-items:center;isolation:isolate;overflow:hidden;min-height:190px;height:clamp(190px,38vw,320px);border:1px solid #7166a5;border-radius:14px;background:radial-gradient(ellipse at 50% 80%,#49366f,#17162c 70%);margin:10px 0}
 .vpqCombatTarget{position:relative;display:grid;place-items:center;width:min(65%,270px);height:90%;z-index:2}
 .vpqCombatSprite{width:100%;height:100%;min-height:0;object-fit:contain;filter:drop-shadow(0 8px 10px #0008)}
 .vpqCombatReticle{position:absolute;left:50%;top:48%;width:48px;height:48px;border:2px solid #a5eaff;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 12px #84dfff88;pointer-events:none;animation:vpqReticle 2s ease-in-out infinite}
 .vpqCombatReticle:before,.vpqCombatReticle:after{content:'';position:absolute;background:#a5eaff;left:50%;top:50%;transform:translate(-50%,-50%)}.vpqCombatReticle:before{width:18px;height:2px}.vpqCombatReticle:after{width:2px;height:18px}
 .vpqAttackChoices{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.vpqAttackChoices button{flex:1 1 110px}.vpqAttackChoices button[aria-pressed="true"]{background:#51427b;border:2px solid #a5eaff;color:white}
 .vpqCombatProjectile{position:absolute;z-index:4;left:50%;top:52%;width:28px;height:28px;background:#b9f9ff;border-radius:50%;box-shadow:0 0 22px 8px #79d9ff;pointer-events:none;animation:vpqPrecision .48s ease-out both}
 .vpqCombatArena[data-style="burst"] .vpqCombatProjectile{background:#ffe6a4;box-shadow:0 0 30px 12px #ffa852;animation:vpqBurst .62s ease-out both}
 .vpqCombatArena[data-style="wave"] .vpqCombatProjectile{background:transparent;border:4px solid #c4a4ff;box-shadow:0 0 18px #b795ff;animation:vpqWave .7s ease-out both}
 .vpqCombatArena[data-effect="hit"] .vpqCombatTarget{animation:vpqRecoil .42s .25s both}
 .vpqCombatArena[data-effect="block"] .vpqCombatTarget{animation:vpqShield .55s .2s both}
 .vpqCombatArena[data-effect="block"] .vpqCombatProjectile{opacity:.65;filter:saturate(.3)}
 .vpqCombatDamage{position:absolute;z-index:5;left:50%;top:30%;transform:translateX(-50%);color:#a6f2af;font-size:clamp(20px,4vw,30px);text-shadow:0 2px 5px #000;animation:vpqDamage .9s .25s both;white-space:nowrap}
 .vpqCombatArena[data-effect="block"] .vpqCombatDamage{color:#ffb575}
 .vpqCombatArena[data-effect="victory"] .vpqCombatTarget{animation:vpqDefeat .9s ease-out forwards}
 .vpqCombatArena[data-effect="victory"] .vpqCombatReticle{display:none}
 @keyframes vpqPrecision{0%{transform:translate(-220% ,260%) scale(.4);opacity:0}20%{opacity:1}80%{transform:translate(-50%,-50%) scale(1)}100%{transform:translate(-50%,-50%) scale(.2);opacity:0}}
 @keyframes vpqBurst{0%{transform:translate(-50%,180%) scale(.3);opacity:0}45%{transform:translate(-50%,-50%) scale(1);opacity:1}100%{transform:translate(-50%,-50%) scale(5);opacity:0}}
 @keyframes vpqWave{0%{transform:translate(-50%,-50%) scale(.2);opacity:0}25%{opacity:1}100%{transform:translate(-50%,-50%) scale(8);opacity:0}}
 @keyframes vpqRecoil{0%,100%{transform:translateX(0)}25%{transform:translateX(9px) rotate(3deg);filter:brightness(1.7)}55%{transform:translateX(-6px) rotate(-2deg)}}
 @keyframes vpqShield{0%,100%{filter:none}45%{filter:drop-shadow(0 0 14px #a5eaff) brightness(1.3)}}
 @keyframes vpqDamage{0%{transform:translate(-50%,12px);opacity:0}25%{opacity:1}100%{transform:translate(-50%,-22px);opacity:1}}
 @keyframes vpqReticle{50%{box-shadow:0 0 22px #84dfff;opacity:.65}}
 @keyframes vpqDefeat{0%{transform:scale(1)}35%{filter:brightness(1.7)}100%{transform:scale(.72);opacity:.25;filter:grayscale(.7)}}
 @media(prefers-reduced-motion:reduce){.vpqCombatArena *{animation:none!important;transition:none!important}.vpqCombatProjectile{display:none}.vpqCombatArena[data-effect="victory"] .vpqCombatTarget{opacity:.35}}
`;document.head.appendChild(css);
 function open(id){
  dispose();
  if(['bug','path','pharma','training'].includes(id)){
   const modes={bug:'bug-battles',path:'pathology-pursuit',pharma:'pharma-fighters'};const ids=Object.keys(window.VPQArcadePilots||{}).filter(k=>id==='training'||window.VPQArcadePilots[k].mode===modes[id]);
   api.showModal(id==='training'?'Training Grounds':stations.find(s=>s[0]===id)[1],'<section class="vpqRoyalPanel vpqRoyalTraining"><p>Untimed draft practice. No permanent rewards or saved mastery.</p>'+ids.map(k=>'<button type="button" data-royal-launch="'+k+'">'+window.VPQArcadePilots[k].title+' — '+window.VPQArcadePilots[k].bossName+'</button>').join('')+'<button type="button" data-royal-close>Return to arcade</button></section>');return;
  }
  if(id==='exit'){api.closeModal();api.changeRoom('study');return;}
  const s=stations.find(x=>x[0]===id);if(!s)return;
  api.showModal(s[1],'<section class="vpqRoyalPanel"><h3>'+s[1]+'</h3><p>'+descriptions[id]+'</p><p><strong>In development.</strong> This station is reserved for the new native arcade. No legacy game or rewards are launched.</p><button type="button" data-royal-close>Return to arcade</button></section>');
 }
 function refresh(){
  if(stage.dataset.room!=='royalArcade')return;
  scene.classList.remove('vpqRoyalMissingArt');const img=scene.querySelector('.vpqRoyalArt');if(img&&!img.dataset.bound){img.dataset.bound='1';const failed=()=>{const f=scene.querySelector('.vpqRoyalFallback');if(f)f.hidden=false;scene.classList.add('vpqRoyalMissingArt');scene.querySelectorAll('.vpqRoyalHot').forEach(b=>{b.style.borderColor='#8ba1d9';b.textContent=b.getAttribute('aria-label');b.style.color='white';b.style.background='#23213e';b.style.fontSize='10px';})};img.addEventListener('error',failed,{once:true});if(img.complete&&!img.naturalWidth)failed();}
 }
 scene.addEventListener('click',e=>{const b=e.target.closest('[data-royal-station]');if(b&&stage.dataset.room==='royalArcade'){e.stopPropagation();open(b.dataset.royalStation)}});
 body.addEventListener('click',e=>{const b=e.target.closest('[data-royal-launch]');if(b){launch(b.dataset.royalLaunch);return;}if(e.target.closest('[data-royal-close]')){dispose();api.closeModal();}});
 new MutationObserver(()=>{if(wrap.classList.contains('hidden')||!body.querySelector('.vpqBattle'))dispose();}).observe(wrap,{attributes:true,attributeFilter:['class']});
 new MutationObserver(()=>{if(practice&&!body.querySelector('.vpqBattle'))dispose();}).observe(body,{childList:true});
 new MutationObserver(()=>{if(stage.dataset.room!=='royalArcade')dispose();}).observe(stage,{attributes:true,attributeFilter:['data-room']});
 new MutationObserver(refresh).observe(scene,{childList:true});refresh();
 return {open,enter:()=>{api.closeModal();api.changeRoom('royalArcade')}};
}
window.VPQ_ROYAL_ARCADE={room,art,install,stations};
})();
