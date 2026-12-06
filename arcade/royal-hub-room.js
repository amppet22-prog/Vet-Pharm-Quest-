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
const descriptions={bug:'Identify organisms, virulence factors and antimicrobial targets.',path:'Recognize cells, predict findings and explain disease mechanisms.',pharma:'Choose and justify appropriate treatment decisions.',match:'Match drugs, classes and mechanisms.',imaging:'Practice diagnostic imaging principles and artifacts.',anatomy:'Practice anatomical identification and function.',outbreak:'One Health outbreak investigation and containment.',surprise:'Reserved for a future game.',gallery:'Defeated and mastered boss collection.',training:'Practice and tutorial battles.',studio:'Owner content editing, master uploads and publishing.'};
const room={name:'The Royal Arcade',color:'#101022',banner:'THE ROYAL ARCADE',decor:[],props:stations.filter(s=>!['gallery','training','studio'].includes(s[0])).map(s=>({x:s[2],emoji:'🎮',label:s[1],action:'royalArcade:'+s[0],bubble:'Interact'}))};
const art=()=>'<img class="vpqRoyalArt" src="royal-arcade-hub.webp" alt="Retro neon Royal Arcade with eight cabinets and veterinary team mural" draggable="false"><div class="vpqRoyalFallback" hidden>Arcade artwork is not installed yet. The cabinet controls remain available.</div>'+stations.map(s=>'<button type="button" class="vpqRoyalHot" data-royal-station="'+s[0]+'" aria-label="'+s[1]+'" title="'+s[1]+'" style="left:'+s[4]+'%;top:'+s[5]+'%;width:'+s[6]+'%;height:'+s[7]+'%"><span>?</span></button>').join('');
const lazyGroups={battle:["arcade/core/battle-engine.js?v=20261202-difficulty14","arcade/content/boss-registry.js?v=20261202-roster6","arcade/content/pilot-encounters.js?v=20261202-phase6-1","arcade/ui/mechanism-effects.js?v=20261202-phase3-1","arcade/content/mechanism-battles.js?v=20261202-clinical-prompts","arcade/ui/mechanism-mode.js?v=20261202-phase9","arcade/ui/practice-shell.js?v=20261202-attacks-visible"],side:["arcade/ui/side-games.js?v=20261202-phase1-1","arcade/content/drug-match.js?v=20261202-phase10","arcade/ui/drug-match-mode.js?v=20261206-polish1","arcade/content/cabinet-questions.js?v=20261202-phase8","arcade/ui/cabinet-mode.js?v=20261202-phase9"]};
const pendingScripts=new Map();
function loadScript(src){
 if(pendingScripts.has(src))return pendingScripts.get(src);
 const promise=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=src;script.async=true;const timeout=setTimeout(()=>{script.remove();reject(Error('Arcade resource timed out: '+src))},20000);script.onload=()=>{clearTimeout(timeout);resolve()};script.onerror=()=>{clearTimeout(timeout);script.remove();reject(Error('Arcade resource failed: '+src))};document.head.appendChild(script);});
 pendingScripts.set(src,promise);promise.catch(()=>pendingScripts.delete(src));return promise;
}
function loadGroup(group){return Promise.all(lazyGroups[group].map(loadScript));}
function install(api){
 const stage=document.getElementById('stage'),scene=document.getElementById('scene'),body=document.getElementById('modalBody'),wrap=document.getElementById('modalWrap');
 let practice=null, difficulty='All', currentCabinet='training',openRequest=0;
 const head=wrap.querySelector('.modalhead');
 const showArcadeModal=(title,html)=>{head.querySelector('.vpqArcadeHeaderHelp')?.remove();api.showModal(title,html);const help=body.querySelector('.vpqArcadeHelp');if(help){const panel=document.createElement('div');panel.className='vpqArcadeHelpPopover';for(const node of [...help.childNodes]){if(node.nodeType===1&&node.tagName==='SUMMARY')continue;panel.appendChild(node);}help.appendChild(panel);help.classList.add('vpqArcadeHeaderHelp');help.open=false;head.insertBefore(help,head.querySelector('#closeModal'));}};
 const filtered=c=>{const questions=c.questions.filter(q=>difficulty==='All'||(q.difficulty||'Applied')===difficulty);return {...c,questions,hp:questions.reduce((sum,q)=>sum+window.VPQArcadeEngine.TIERS[q.difficulty||'Applied'].hp,0)}};
 const eligible=id=>Object.keys(window.VPQArcadePilots||{}).filter(k=>(id==='training'||window.VPQArcadePilots[k].mode===({bug:'bug-battles',path:'pathology-pursuit',pharma:'pharma-fighters'})[id])&&filtered(window.VPQArcadePilots[k]).questions.length);
 function nextBattle(id,random=false){const ids=eligible(currentCabinet);if(!ids.length)return open(currentCabinet);const others=ids.filter(k=>k!==id);const next=random?(others.length?others[Math.floor(Math.random()*others.length)]:ids[0]):ids[(ids.indexOf(id)+1)%ids.length];launch(next)}
 function dispose(){practice?.dispose();practice=null;}
 function launch(id){
  dispose();
  const original=window.VPQArcadePilots?.[id];const config=original&&filtered(original);
  try{if(!config||!window.VPQArcadeEngine||!window.VPQArcadePractice)throw Error('Practice resources unavailable');
   practice=window.VPQArcadePractice.create({engine:window.VPQArcadeEngine,config,showModal:showArcadeModal,closeModal:api.closeModal,body,rewards:api.rewards,onMenu:()=>open(currentCabinet),onNext:()=>nextBattle(id),onRandom:()=>nextBattle(id,true)});practice.start();
  }catch(e){dispose();showArcadeModal('Practice unavailable','<p>The practice encounter could not initialize. Please refresh and retry.</p>');}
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
 .vpqStudioForm label,.vpqRoyalPanel label:has([data-studio-filter]){display:block;margin:9px 0;font-weight:700}.vpqRoyalPanel [data-studio-filter],.vpqStudioForm input,.vpqStudioForm select,.vpqStudioForm textarea{display:block;box-sizing:border-box;width:100%;padding:9px;margin-top:4px;border:1px solid #8d80b7;border-radius:8px;background:#28243f;color:#f5efff;font:inherit}.vpqStudioForm fieldset{border:1px solid #8278ad;border-radius:10px;margin:10px 0;padding:10px}.vpqStudioForm legend{color:#b6dfff;font-weight:800}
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

 /* Scoped contrast and fullscreen layout: normal hospital modals are unaffected. */
 #modalBody .vpqRoyalPanel{color:#f5efff!important;line-height:1.55}
 #modalBody .vpqRoyalPanel :is(p,small,li,label){color:#e8edff!important;font-size:16px;line-height:1.55;opacity:1}
 #modalBody .vpqRoyalPanel h3{color:#b9f2ff!important;font-weight:850;font-size:clamp(18px,2vw,24px);text-shadow:0 0 9px #6bdcff55;line-height:1.35}
 #modalBody .vpqRoyalPanel [data-grade="best"]{color:#98f5b4!important;text-shadow:0 0 8px #70da9550}
 #modalBody .vpqRoyalPanel [data-grade="partial"],#modalBody .vpqRoyalPanel [data-grade="incorrect"],#modalBody .vpqRoyalPanel [data-grade="harmful"]{color:#ffd0a0!important}
 #modalBody .vpqRoyalPanel button{color:#fff!important;font-size:16px;font-weight:750;line-height:1.4}
 #modalBody .vpqRoyalPanel .vpqAttackDescription{display:block;color:#d5def9!important;font-size:13px;font-weight:500;margin-top:4px;line-height:1.35}
 #modalBody .vpqRoyalPanel .vpqAttackSelected{border-left:3px solid #a5eaff;padding:8px 12px;background:#252741;border-radius:6px}
 #modalBody .vpqRoyalPanel .vpqRationale{display:block;margin-top:4px;color:#e8edff!important;font-weight:500}
 #modalBody .vpqRoyalPanel .vpqFeedbackItem{border:1px solid #635c84;border-radius:10px;padding:12px;margin:8px 0;background:#211e36}
 #modalWrap:has(.vpqBattle):not(.hidden){padding:0!important;align-items:stretch!important;justify-content:center!important}
 #modalWrap>.modal:has(.vpqBattle){width:100vw!important;max-width:none!important;height:100dvh!important;max-height:100dvh!important;margin:0!important;border-radius:0!important;display:flex!important;flex-direction:column!important;overflow:hidden!important}
 #modalWrap>.modal:has(.vpqBattle) .modalhead{flex:0 0 auto;position:relative;z-index:10}
 #modalWrap>.modal:has(.vpqBattle) #modalBody{flex:1 1 auto;min-height:0;max-height:none!important;overflow:auto!important;padding:clamp(8px,1.5vw,24px)!important;background:#17162c}
 #modalBody .vpqBattle{max-width:1500px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:24px;border:0;padding:clamp(8px,2vw,26px)}
 #modalBody .vpqBattleVisual{min-width:0;position:sticky;top:0;align-self:start}
 #modalBody .vpqBattleContent{min-width:0}
 #modalBody .vpqBattle .vpqCombatArena{height:clamp(220px,48vh,520px)}
 #modalBody .vpqBattle .vpqCombatTarget{width:min(85%,440px)}
 #modalBody .vpqBattle .vpqCombatSprite{max-height:100%;max-width:100%;object-fit:contain}
 #modalBody .vpqBattle progress{height:16px}
 #modalBody .vpqBattle .vpqBattleActions{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
 @media(max-width:760px){#modalBody .vpqBattle{display:block}#modalBody .vpqBattleVisual{position:static}#modalBody .vpqBattle .vpqCombatArena{height:clamp(175px,31vh,260px)}#modalBody .vpqBattle .vpqCombatTarget{width:min(75%,250px)}#modalBody .vpqRoyalPanel button{font-size:15px}}

 /* Cosmetic special attacks: all styles preserve the same answer, damage and reward rules. */
 .vpqCombatArena{--vpq-impact: .62s}
 .vpqCombatArena[data-style="burst"]{--vpq-impact:.85s}
 .vpqCombatArena[data-style="wave"]{--vpq-impact:.72s}
 .vpqCombatArena .vpqCombatProjectile{z-index:7;left:50%;top:52%;width:88px;height:9px;border:0;border-radius:50%;background:linear-gradient(90deg,transparent,#57cfff 38%,#f0ffff 93%);box-shadow:0 0 15px #61e6ff;animation:vpqBoltTravel .95s linear both}
 .vpqCombatProjectile::before,.vpqCombatProjectile::after{content:"";position:absolute;pointer-events:none}
 .vpqCombatArena[data-style="precision"] .vpqCombatProjectile::after{inset:-20px 18px;clip-path:polygon(50% 0,58% 37%,100% 50%,58% 61%,50% 100%,42% 61%,0 50%,42% 37%);background:#e7ffff;animation:vpqSharpSpark .95s both}
 .vpqCombatArena[data-style="burst"] .vpqCombatProjectile{width:44px;height:44px;border:0;border-radius:50%;background:radial-gradient(circle at 38% 35%,#fffbe5 0 12%,#ffe49a 32%,#ff9e31 65%,#d8520b);box-shadow:0 0 20px 8px #ffad45;animation:vpqOrbTravel 1.4s ease-in-out both}
 .vpqCombatArena[data-style="burst"] .vpqCombatProjectile::before{inset:-24px;border-radius:50%;border:4px solid #ffd67d;box-shadow:0 0 22px #ff953c;animation:vpqBlastRing 1.4s both}
 .vpqCombatArena[data-style="burst"] .vpqCombatProjectile::after{inset:-28px;background:radial-gradient(circle,#fff4b4,#ffae36 40%,transparent 70%);clip-path:polygon(50% 0,61% 32%,85% 8%,79% 39%,100% 50%,74% 59%,90% 90%,60% 74%,50% 100%,38% 71%,8% 90%,27% 58%,0 50%,31% 38%,12% 12%,40% 31%);animation:vpqBlastRing 1.4s both}
 .vpqCombatArena[data-style="wave"] .vpqCombatProjectile{width:54px;height:54px;border:3px solid #e0c7ff;border-radius:50%;background:transparent;box-shadow:0 0 16px #c4a4ff,inset 0 0 12px #a67cff;animation:vpqRipple 1.3s ease-out both}
 .vpqCombatArena[data-style="wave"] .vpqCombatProjectile::before,.vpqCombatArena[data-style="wave"] .vpqCombatProjectile::after{inset:0;border:2px solid #b699ff;border-radius:50%;box-shadow:0 0 10px #bd96ff;animation:vpqEcho 1.05s ease-out both}
 .vpqCombatArena[data-style="wave"] .vpqCombatProjectile::after{animation-delay:.18s}
 .vpqCombatArena[data-effect="hit"] .vpqCombatTarget,.vpqCombatArena[data-mechanism="true"][data-effect="hit"] .vpqCombatTarget{animation:vpqNeedleRecoil .5s var(--vpq-impact) both}
 .vpqCombatArena[data-effect="hit"][data-style="burst"] .vpqCombatTarget,.vpqCombatArena[data-mechanism="true"][data-effect="hit"][data-style="burst"] .vpqCombatTarget{animation:vpqBlastShake .62s var(--vpq-impact) both}
 .vpqCombatArena[data-effect="hit"][data-style="wave"] .vpqCombatTarget,.vpqCombatArena[data-mechanism="true"][data-effect="hit"][data-style="wave"] .vpqCombatTarget{animation:vpqWaveWobble .65s var(--vpq-impact) both}
 .vpqCombatArena[data-effect="block"] .vpqCombatTarget{animation-delay:var(--vpq-impact)}
 .vpqCombatArena[data-effect="victory"][data-style="precision"] .vpqCombatTarget{animation:vpqNeedleRecoil .5s var(--vpq-impact) both,vpqDefeat .9s 1.18s forwards}
 .vpqCombatArena[data-effect="victory"][data-style="burst"] .vpqCombatTarget{animation:vpqBlastShake .62s var(--vpq-impact) both,vpqDefeat .9s 1.5s forwards}
 .vpqCombatArena[data-effect="victory"][data-style="wave"] .vpqCombatTarget{animation:vpqWaveWobble .65s var(--vpq-impact) both,vpqDefeat .9s 1.4s forwards}
 @keyframes vpqBoltTravel{0%{transform:translate(-235px,70px) rotate(-20deg);opacity:0}12%{opacity:1}64%{transform:translate(-50%,-50%) rotate(-20deg);opacity:1}75%{transform:translate(-50%,-50%) rotate(-20deg) scale(.7);opacity:1}100%{transform:translate(-50%,-50%) rotate(-20deg) scale(.3);opacity:0}}
 @keyframes vpqSharpSpark{0%,57%{opacity:0;transform:scale(.15)}68%{opacity:1;transform:scale(1.3)}100%{opacity:0;transform:scale(.5)}}
 @keyframes vpqOrbTravel{0%{transform:translate(-200px,75px) scale(.35);opacity:0}20%{opacity:1;transform:translate(-170px,65px) scale(.9)}60%{transform:translate(-50%,-50%) scale(1);opacity:1}75%{transform:translate(-50%,-50%) scale(1.5);opacity:1}100%{transform:translate(-50%,-50%) scale(2.6);opacity:0}}
 @keyframes vpqBlastRing{0%,55%{opacity:0;transform:scale(.25)}65%{opacity:1;transform:scale(.65)}100%{opacity:0;transform:scale(2.3)}}
 @keyframes vpqRipple{0%{transform:translate(-50%,-50%) scale(.15);opacity:.95}35%{opacity:1}75%{opacity:.8}100%{transform:translate(-50%,-50%) scale(6);opacity:0}}
 @keyframes vpqEcho{0%{transform:scale(.35);opacity:.9}100%{transform:scale(1.7);opacity:0}}
 @keyframes vpqNeedleRecoil{0%,100%{transform:translateX(0)}30%{transform:translateX(12px) rotate(3deg);filter:brightness(1.45)}}
 @keyframes vpqBlastShake{0%,100%{transform:translateX(0)}15%{transform:translate(13px,-6px) rotate(5deg);filter:brightness(1.7)}35%{transform:translate(-12px,3px) rotate(-4deg)}55%{transform:translate(8px,-3px)}75%{transform:translateX(-4px)}}
 @keyframes vpqWaveWobble{0%,100%{transform:scale(1)}28%{transform:scale(1.08,.94) rotate(-3deg);filter:drop-shadow(0 0 14px #be9cff) brightness(1.35)}58%{transform:scale(.95,1.05) rotate(2deg)}}

 .vpqCombatArena[data-mechanism='true'] .vpqMechanismOverlay{animation-delay:1.42s;animation-fill-mode:both}
 .vpqCombatArena[data-mechanism='true'] .vpqCombatDamage{animation-delay:var(--vpq-impact);animation-duration:1.6s}
 .vpqMechanismOverlay{position:absolute;inset:12%;z-index:6;display:grid;place-items:center;pointer-events:none;color:#b9f2ff;filter:drop-shadow(0 0 9px #73dfff);animation:vpqMechanismReveal 1.25s ease-out both}
 .vpqMechanismDiagram{width:min(85%,300px);height:auto;max-height:100%;background:#15152bd9;border:1px solid #a5eaff;border-radius:16px;padding:10px}
 .vpqMechanismDiagram :is(path,ellipse,rect,circle){animation:vpqMechanismDraw .85s ease-out both;stroke-dashoffset:0}
 #modalBody .vpqMechanismCard{background:#242d43;border:1px solid #8bd6eb;border-radius:12px;padding:12px;margin:8px 0 16px}
 #modalBody .vpqMechanismCard h3{margin:0 0 6px}#modalBody .vpqMechanismCard p{margin:0 0 6px}
 @keyframes vpqMechanismReveal{0%,20%{opacity:0;transform:scale(.75)}45%{opacity:1;transform:scale(1.04)}100%{opacity:1;transform:scale(1)}}
 @keyframes vpqMechanismDraw{0%{opacity:.15;stroke-width:1}60%{opacity:1;stroke-width:5}100%{opacity:1;stroke-width:4}}
 @media(prefers-reduced-motion:reduce){.vpqMechanismOverlay,.vpqMechanismDiagram *,.vpqCombatProjectile::before,.vpqCombatProjectile::after{animation:none!important}}
 
 #modalBody .vpqRoyalPanel :is(strong,b){color:#f1f6ff!important;font-weight:800}
 #modalBody .vpqRoyalPanel [data-grade="best"]{color:#98f5b4!important}
 #modalBody .vpqRoyalPanel :is([data-grade="partial"],[data-grade="incorrect"],[data-grade="harmful"]){color:#ffd0a0!important}
 #modalBody .vpqRoyalPanel .vpqBattleInstructions{color:#e8edff!important;background:#252741;border:1px solid #718bb3;border-radius:10px;padding:12px}
 #modalBody .vpqRoyalPanel .vpqBattleInstructions strong{color:#b9f2ff!important;text-shadow:0 0 7px #6bdcff44}
 #modalBody .vpqRoyalPanel .vpqRewardBar{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
 #modalBody .vpqRoyalPanel .vpqRewardBar span{color:#fff!important;background:#292743;border:1px solid #8479b2;border-radius:9px;padding:8px 12px;font-weight:750}
 #modalBody .vpqRoyalPanel .vpqRewardNotice{color:#aff5c3!important;font-weight:750}
 
 /* Compact landscape battle window, with a pinned header and independently scrollable controls. */
 @media(min-width:761px) and (orientation:landscape){
 #modalWrap:has(.vpqBattle):not(.hidden){padding:10px!important;align-items:center!important}
 #modalWrap>.modal:has(.vpqBattle){width:min(96vw,1380px)!important;height:min(94dvh,880px)!important;max-height:94dvh!important;border-radius:14px!important}
 #modalWrap>.modal:has(.vpqBattle) #modalBody{padding:10px!important;overflow:hidden!important;display:flex}
 #modalBody .vpqBattle{width:100%;height:100%;grid-template-columns:minmax(0,.85fr) minmax(0,1.25fr);gap:18px;padding:12px;min-height:0}
 #modalBody .vpqBattleVisual{position:static;overflow:auto;max-height:100%;min-height:0}
 #modalBody .vpqBattleContent{overflow:auto;min-height:0;padding-right:8px}
 #modalBody .vpqBattle .vpqCombatArena{height:clamp(150px,39vh,360px);min-height:0}
 #modalBody .vpqBattle .vpqCombatTarget{width:min(85%,340px);min-height:0}
 #modalBody .vpqBattle h3{font-size:19px;margin:6px 0 10px}
 #modalBody .vpqBattle p{font-size:15px;margin:6px 0;line-height:1.4}
 #modalBody .vpqBattle button{padding:8px 10px;margin:3px 0;min-height:44px}
 #modalBody .vpqBattle .vpqAttackChoices{gap:5px;margin:6px 0}
 #modalBody .vpqBattle .vpqBattleInstructions{padding:8px}
 #modalBody .vpqBattle .vpqRewardBar{margin:4px 0;gap:5px}
 #modalBody .vpqBattle .vpqRewardBar span{font-size:13px;padding:5px 8px}
 }
 #modalBody .vpqMechanismCard small{display:block;margin-top:6px}
 #modalBody .vpqMechanismCard button{margin-right:6px}
 #modalBody .vpqEffectHint{border-left:3px solid #91a7d3;padding:6px 10px}
 
 /* Arcade-only size, using the shared depth model rather than a fixed character size. */
 #stage[data-room="royalArcade"]{container-type:inline-size}
 #stage[data-room="royalArcade"]#stage>#avatarSprite{height:clamp(110px,calc(var(--vpq-depth-height,240px) * 1.55),min(43cqw,420px))!important;width:clamp(60px,calc(var(--vpq-depth-width,132px) * 1.55),min(24cqw,231px))!important;min-height:0!important;min-width:0!important}
 #stage[data-room="royalArcade"]#stage>#petSprite.petSprite{transform:translateX(-95%) scale(clamp(.85,calc(var(--vpq-depth-pet-scale,1) * 2.1),2.15))!important;transform-origin:center bottom!important}
 #stage[data-room="royalArcade"]#stage>#avatarSprite .vpq-game-avatar{height:100%!important;width:100%!important}
 @media(max-width:600px){#stage[data-room="royalArcade"]#stage>#avatarSprite{height:clamp(65px,calc(var(--vpq-depth-height,240px) * .65),36cqw)!important;width:clamp(36px,calc(var(--vpq-depth-width,132px) * .65),20cqw)!important}#stage[data-room="royalArcade"]#stage>#petSprite.petSprite{transform:translateX(-80%) scale(clamp(.55,calc(var(--vpq-depth-pet-scale,1) * 1.25),1.25))!important}}
 #modalWrap:has(.vpqRoyalPanel) .modalhead{display:flex;align-items:center;gap:8px;overflow:visible}
 #modalWrap:has(.vpqRoyalPanel) #modalTitle{min-width:0;overflow-wrap:anywhere}
 #modalWrap:has(.vpqRoyalPanel) .vpqArcadeHeaderHelp{z-index:35}
 #modalBody .vpqBattleContent :is([data-arcade-event="next"],[data-side="next"],[data-vpq-mech="next"]){border-color:#a5eaff;background:#354c65}
  #modalBody .vpqArcadeHelp{margin:4px 0 10px}
 #modalBody .vpqArcadeHelp summary{display:inline-block;cursor:pointer;border:1px solid #a5c7e9;border-radius:8px;background:#32284e;color:#e8f7ff!important;font-size:14px;font-weight:800;padding:8px 12px;min-height:36px}
 #modalBody .vpqArcadeHelp summary::before{content:'?';display:inline-grid;place-items:center;border:1px solid #b9f2ff;border-radius:50%;width:17px;height:17px;margin-right:7px}
 #modalBody .vpqArcadeHelp summary:focus-visible{outline:2px solid #fff}
 #modalBody .vpqArcadeHelp[open] summary{margin-bottom:8px}
 #modalBody .vpqArcadeHelp .vpqBattleInstructions{font-size:15px;line-height:1.5}
 .vpqArcadeHeaderHelp{position:relative;margin:0 8px 0 auto;flex:0 0 auto;color:#f5efff}
 .vpqArcadeHeaderHelp summary{cursor:pointer;list-style:none;background:#32284e;color:#fff;border:1px solid #a5c7e9;border-radius:8px;padding:8px 12px;font-size:14px;font-weight:750;white-space:nowrap}
 .vpqArcadeHeaderHelp summary::-webkit-details-marker{display:none}
 .vpqArcadeHeaderHelp[open] > .vpqArcadeHelpPopover{position:absolute;right:0;top:calc(100% + 8px);width:min(340px,78vw);max-height:60dvh;overflow:auto;z-index:30;background:#252741;color:#fff;border:1px solid #a5c7e9;border-radius:10px;padding:14px;font-size:15px;line-height:1.5;box-shadow:0 8px 28px #0008}
 #modalBody .vpqBattleContent :is([data-arcade-event="answer"],[data-side="answer"]){display:block;width:100%;text-align:left;white-space:normal;overflow-wrap:anywhere;font-size:16px;line-height:1.45;padding:12px 14px;margin:6px 0;min-height:44px}
 #modalBody .vpqDrugMatch .vpqDMTiles{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:12px;margin:16px 0}
 #modalBody .vpqDrugMatch .vpqDMTiles>div{display:grid;grid-template-rows:auto repeat(4,minmax(68px,auto));gap:10px;min-width:0}
 #modalBody .vpqDrugMatch .vpqDMTiles h4{margin:0;color:#b9e8ff}
 #modalBody .vpqDrugMatch button.vpqDMTile{display:block;width:100%;margin:0;padding:12px;min-height:68px;font-size:17px;line-height:1.4;overflow-wrap:anywhere;border:2px solid #8b83b3;background:#51466f;color:#fff!important}
 #modalBody .vpqDrugMatch button.vpqDMTile[aria-pressed="true"]{background:#b9e4ff!important;color:#172c49!important;border-color:#e4f6ff!important;outline:2px solid #b9eeff;outline-offset:2px}
 #modalBody .vpqDrugMatch .vpqDMTileDone{min-height:68px;visibility:hidden}
 @media(max-width:480px){#modalBody .vpqDrugMatch .vpqDMTiles{gap:7px;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}#modalBody .vpqDrugMatch button.vpqDMTile{font-size:14px;padding:8px}}
 #modalBody .vpqDrugMatch h4{color:#d8eaff!important;font-size:18px!important;font-weight:800;margin:18px 0 10px}
 #modalBody .vpqDrugMatch .vpqDMFormats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0}
 #modalBody .vpqDrugMatch button.vpqDMFormatCard{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;text-align:left;gap:7px;min-height:144px;padding:16px;border:2px solid #b6a6e4;border-radius:15px;background:#574575;color:#fff!important;white-space:normal}
 #modalBody .vpqDrugMatch button.vpqDMFormatCard[data-value="table"]{background:#365d68;border-color:#93d3d4}
 #modalBody .vpqDrugMatch button.vpqDMFormatCard[data-value="tiles"]{background:#485d88;border-color:#a6c7ff}
 #modalBody .vpqDrugMatch button.vpqDMFormatCard[aria-pressed="true"]{background:#e4dcff!important;color:#282039!important;border-color:#b9eaff!important;box-shadow:0 0 0 2px #a9d9ef}
 #modalBody .vpqDrugMatch .vpqDMFormatCard strong{font-size:19px;line-height:1.25}
 #modalBody .vpqDrugMatch .vpqDMFormatIcon{font-size:27px;line-height:1}
 #modalBody .vpqDrugMatch .vpqDMFormatDesc{font-size:14px;font-weight:500;line-height:1.4}
 #modalBody .vpqDrugMatch .vpqDMFormatState{font-size:12px;font-weight:800;opacity:.95}
 #modalBody .vpqDrugMatch .vpqDMHint{color:#d9e5f8;font-size:15px!important}
 #modalBody .vpqDrugMatch .vpqBattleVisual{background:#262940;border:1px solid #666e91;border-radius:14px;padding:16px}
 #modalBody .vpqDrugMatch .vpqBattleVisual progress{height:14px;accent-color:#a9d9ff;width:100%}
 #modalBody .vpqDrugMatch button.vpqDMTile[data-side-name="answer"]{background:#3d6075;border-color:#95c3df}
 #modalBody .vpqDrugMatch button.vpqDMTile:hover:not([aria-pressed="true"]){filter:brightness(1.2)}
 #modalBody .vpqDrugMatch button:focus-visible{outline:3px solid #e3f4ff;outline-offset:3px}
 #modalBody .vpqDrugMatch .vpqDMNotice{padding:10px 13px;border-radius:9px;background:#303853;color:#e5efff!important}
 #modalBody .vpqDrugMatch .vpqDMNotice[data-tone="correct"]{background:#28523f;color:#c9ffda!important}
 #modalBody .vpqDrugMatch .vpqDMNotice[data-tone="incorrect"]{background:#5e392d;color:#ffe0ba!important}
 @media(max-width:620px){#modalBody .vpqDrugMatch .vpqDMFormats{grid-template-columns:1fr}#modalBody .vpqDrugMatch button.vpqDMFormatCard{min-height:100px}}
 #modalBody .vpqDrugMatch .vpqDMTable{display:grid;gap:10px;margin:16px 0}
 #modalBody .vpqDrugMatch .vpqDMRow{display:grid;grid-template-columns:minmax(115px,.65fr) minmax(0,1.35fr);gap:10px;align-items:center;padding:14px;background:#242d43;border:1px solid #8198b8;border-radius:12px;font-size:18px}
 #modalBody .vpqDrugMatch .vpqDMRow label{display:grid;gap:5px;min-width:0}
 #modalBody .vpqDrugMatch .vpqDMRow select{width:100%;min-width:0;min-height:48px;background:#f3f6ff;color:#263452;border:1px solid #a5c7e9;border-radius:8px;padding:9px;font-size:17px}
 #modalBody .vpqDrugMatch .vpqDMRow>div{grid-column:1/-1;border-top:1px solid #8198b8;padding-top:8px}
 #modalBody .vpqDrugMatch .vpqDMRow>div p{margin:4px 0}
 @media(max-width:520px){#modalBody .vpqDrugMatch .vpqDMRow{grid-template-columns:1fr}}
 /* Drug Match has no combat art: reserve more space for the actual question. */
 #modalBody .vpqBattle.vpqDrugMatch{grid-template-columns:minmax(0,.3fr) minmax(0,1fr);gap:24px}
 #modalBody .vpqDrugMatch .vpqBattleContent .vpqQuestionPrompt{font-size:clamp(22px,2.1vw,28px);line-height:1.4}
 #modalBody .vpqDrugMatch .vpqBattleContent p{font-size:17px;line-height:1.5}
 #modalBody .vpqDrugMatch .vpqBattleContent button[data-dm="answer"]{display:block;width:100%;text-align:left;white-space:normal;overflow-wrap:anywhere;font-size:18px;line-height:1.4;padding:12px 16px;margin:8px 0;min-height:50px}
 #modalBody .vpqDrugMatch button[data-dm="answer"][data-grade="best"]{opacity:1;border:2px solid #98f5b4!important;background:#234635!important;color:#c9ffda!important}
 #modalBody .vpqDrugMatch button[data-dm="answer"][data-grade="incorrect"]{opacity:1;border:2px solid #ffd0a0!important;background:#4c3028!important}
 #modalBody .vpqDrugMatch button[data-dm="answer"][data-grade="neutral"]{opacity:.85}
 #modalBody .vpqDrugMatch .vpqMechanismCard{padding:16px}
 #modalBody .vpqDrugMatch .vpqMechanismCard h3{font-size:22px}
 #modalBody .vpqDrugMatch button[data-dm="advance"]{font-size:17px;background:#354c65;border-color:#a5eaff;margin-right:8px}
 @media(max-width:760px){#modalBody .vpqBattle.vpqDrugMatch{display:block;height:auto}#modalBody .vpqDrugMatch .vpqBattleVisual{margin-bottom:14px}#modalBody .vpqDrugMatch .vpqBattleContent{overflow:visible}}
 #modalBody .vpqBattleContent .vpqQuestionPrompt{font-size:clamp(20px,2vw,26px);font-weight:800!important;color:#a8dfff!important;line-height:1.45;margin:10px 0 14px}
 #modalBody .vpqBattleContent .vpqAttackPicker{margin:8px 0 12px;color:#e8edff}
 #modalBody .vpqAttackDeck{padding:10px;border:1px solid #776eaa;border-radius:12px;background:#211d3a}
 #modalBody .vpqAttackDeck h4{color:#cce9ff;font-size:15px;letter-spacing:.02em;margin:0 0 6px;font-weight:800}
 #modalBody .vpqAttackDeck .vpqAttackChoices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
 #modalBody .vpqRoyalPanel .vpqAttackDeck button{min-width:0;width:100%;margin:0;min-height:60px;font-size:14px;line-height:1.25;padding:8px 5px;text-align:center;border:1px solid #8174b0;background:#342b56;color:#eaf4ff;font-weight:700}
 #modalBody .vpqRoyalPanel .vpqAttackDeck button[aria-pressed='true']{border:2px solid #b4eaff;background:#3b5074;box-shadow:0 0 0 1px #b4eaff66}
 #modalBody .vpqAttackDeck .vpqAttackIcon{display:block;font-size:24px;line-height:1.1;color:#b9f9ff;margin-bottom:4px}
 #modalBody .vpqAttackDeck button[data-style='burst'] .vpqAttackIcon,#modalBody .vpqAttackDeck button[data-value='burst'] .vpqAttackIcon{color:#ffe6a4}
 #modalBody .vpqAttackDeck button[data-style='wave'] .vpqAttackIcon,#modalBody .vpqAttackDeck button[data-value='wave'] .vpqAttackIcon{color:#c4a4ff}
 #modalBody .vpqAttackDeck .vpqAttackDescription{font-size:11px;line-height:1.25}
 #modalBody .vpqAttackSelected{font-size:12px;margin:5px 0 0}
 @media(max-width:430px){#modalBody .vpqRoyalPanel .vpqAttackDeck button{font-size:12px}#modalBody .vpqAttackDeck .vpqAttackDescription{display:none}}
 #modalBody .vpqAttackPicker summary{cursor:pointer;font-size:14px;padding:6px 0}
 #modalBody .vpqBattleActions{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
 #modalBody .vpqBattleActions button{width:auto;flex:1 1 120px}
 .vpqTargetRegions{position:absolute;inset:8% 15%;z-index:8;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:1fr;align-items:center;justify-items:center;pointer-events:none}
 #modalBody .vpqRoyalPanel .vpqTargetRegion{pointer-events:auto;width:44px;min-width:44px;min-height:44px;height:44px;padding:0;margin:0;border-radius:50%;border:2px solid #c8f5ff;background:#2b2548ed;color:#fff;font-size:18px;font-weight:800;box-shadow:0 0 9px #90d9f988}
 #modalBody .vpqRoyalPanel .vpqTargetRegion[aria-pressed="true"]{border:3px solid #fff;background:#45688b;box-shadow:0 0 0 3px #84d9f5}
 #modalBody .vpqTargetRegion:focus-visible{outline:3px solid white;outline-offset:3px}
 .vpqTargetLegend,.vpqMechanismTier{font-size:14px;line-height:1.45;color:#d9e8ff}
 .vpqStageObjective{padding:10px 12px;border:1px solid #91a7d3;border-radius:8px;line-height:1.5}
 @media(max-width:400px){.vpqTargetRegions{inset:5% 8%}}
 #modalBody .vpqBattleContent .vpqScenarioClue{font-size:16px;line-height:1.5;border-left:3px solid #91a7d3;padding:8px 12px}
 #modalBody [data-side="answer"][data-grade="best"]{border:2px solid #98f5b4!important;opacity:1}
 #modalBody [data-side="answer"][data-grade="incorrect"]{border:2px solid #ffd0a0!important;opacity:1}
 .vpqArcadeHeaderHelp > .vpqArcadeHelpPopover :is(p,div,li,strong,b){color:#f5efff!important;white-space:normal;overflow-wrap:anywhere;text-shadow:none!important}
 .vpqArcadeHeaderHelp > .vpqArcadeHelpPopover p{margin:0 0 8px}
 .vpqArcadeHeaderHelp > .vpqArcadeHelpPopover > :last-child{margin-bottom:0}
 #modalWrap:has(.vpqRoyalPanel) .modalhead #modalTitle{min-width:0;overflow-wrap:normal;word-break:normal}
 @media(max-width:600px){.vpqArcadeHeaderHelp summary{font-size:12px;padding:7px}.vpqArcadeHeaderHelp{margin-right:4px}#modalBody .vpqBattleContent :is([data-arcade-event="answer"],[data-side="answer"]){font-size:16px}}
 `;document.head.appendChild(css);
 const mechanismChoices=()=> (window.VPQMechanismBattles?.scenarios||[]) .filter(s=>(difficulty==='All'||(s.difficulty||'Applied')===difficulty)&&(currentCabinet==='training'||(currentCabinet==='bug'&&s.boss.startsWith('BB'))||(currentCabinet==='pharma'&&s.boss.startsWith('PF'))||(currentCabinet==='path'&&s.boss.startsWith('PP'))));
 function nextMechanism(id,random=false){const ids=mechanismChoices().map(s=>s.id);if(!ids.length)return open(currentCabinet);const others=ids.filter(k=>k!==id);launchMechanism(random&&others.length?others[Math.floor(Math.random()*others.length)]:ids[(ids.indexOf(id)+1)%ids.length]);}
 function nextSide(id,random=false){const ids=Object.keys(window.VPQSideGames.bank),others=ids.filter(k=>k!==id);return open(random&&others.length?others[Math.floor(Math.random()*others.length)]:ids[(ids.indexOf(id)+1)%ids.length]);}
 function launchMechanism(id){dispose();const scenario=window.VPQMechanismBattles?.scenarios.find(s=>s.id===id);if(!scenario||!window.VPQMechanismMode)return;practice=window.VPQMechanismMode.create({scenario,showModal:showArcadeModal,closeModal:api.closeModal,body,rewards:api.rewards,onMenu:()=>open(currentCabinet),onNext:()=>nextMechanism(id),onRandom:()=>nextMechanism(id,true)});practice.start();}
 async function open(id){
  const request=++openRequest;dispose();if(id==='studio')showArcadeModal('Master Content Studio','<section class="vpqRoyalPanel"><p role="status">Loading content collections…</p><button data-royal-close>Cancel</button></section>');
  const group=['bug','path','pharma','training','gallery'].includes(id)?'battle':['match','imaging','anatomy','outbreak'].includes(id)?'side':null;
  if(group){const loaded=group==='battle'?window.VPQArcadeEngine&&window.VPQArcadePilots&&window.VPQArcadePractice&&window.VPQMechanismMode&&window.VPQArcadeEffects&&window.VPQArcadeBosses&&window.VPQMechanismBattles:window.VPQSideGames&&window.VPQDrugMatchMode&&window.VPQDrugMatchContent&&window.VPQCabinetMode&&window.VPQCabinetContent;if(!loaded){showArcadeModal('Loading arcade','<section class="vpqRoyalPanel"><p role="status">Loading this cabinet for the first time…</p><button data-royal-close>Cancel</button></section>');try{await loadGroup(group)}catch(e){if(request===openRequest&&!wrap.classList.contains('hidden'))showArcadeModal('Arcade unavailable','<section class="vpqRoyalPanel"><p>A resource failed to load. Reopen the cabinet to retry.</p><button data-royal-close>Return to arcade</button></section>');return}if(request!==openRequest||stage.dataset.room!=='royalArcade'||wrap.classList.contains('hidden'))return;}}

  if(group||id==='studio'){try{await loadScript('arcade/core/owner-content.js?v=20261202-phase10');if(id==='studio'){await Promise.all([loadGroup('battle'),loadGroup('side'),loadScript('arcade/ui/owner-studio.js?v=20261202-phase10')]);}if(request!==openRequest||stage.dataset.room!=='royalArcade')return;await window.VPQArcadeOwnerContent.load();if(request!==openRequest||stage.dataset.room!=='royalArcade'||(id==='studio'&&wrap.classList.contains('hidden')))return;}catch(e){if(request===openRequest)showArcadeModal('Arcade content unavailable','<section class="vpqRoyalPanel"><p>Unable to load this collection. Reopen the cabinet to retry.</p><button data-royal-close>Return to arcade</button></section>');return;}}
  if(id==='studio'){practice=window.VPQArcadeStudio.create({body,showModal:showArcadeModal,closeModal:api.closeModal});practice.start();return;}
  if(id==='match'&&window.VPQDrugMatchMode&&window.VPQDrugMatchContent){practice=window.VPQDrugMatchMode.create({body,rewards:api.rewards,showModal:showArcadeModal,closeModal:api.closeModal,onNext:()=>nextSide(id),onRandom:()=>nextSide(id,true)});practice.start();return;}
  if(window.VPQCabinetMode&&window.VPQCabinetContent?.[id]){practice=window.VPQCabinetMode.create({id,body,rewards:api.rewards,showModal:showArcadeModal,closeModal:api.closeModal,onNext:()=>nextSide(id),onRandom:()=>nextSide(id,true)});practice.start();return;}
  if(window.VPQSideGames?.bank[id]){practice=window.VPQSideGames.create({id,body,showModal:showArcadeModal,closeModal:api.closeModal,onNext:()=>nextSide(id),onRandom:()=>nextSide(id,true)});practice.start();return;}
  if(['bug','path','pharma','training'].includes(id)){
   currentCabinet=id;const ids=eligible(id);const mechanisms=mechanismChoices();
   showArcadeModal(id==='training'?'Training Grounds':stations.find(s=>s[0]===id)[1],'<section class="vpqRoyalPanel vpqRoyalTraining"><details class="vpqArcadeHelp"><summary>How to play</summary><div class="vpqBattleInstructions">Choose a boss for a question-based battle, or a Mechanism Battle to match drugs to biological targets. Question battles award XP for new independently correct answers. Mechanism Battles also award first-time mastery XP. All educational content is available without level requirements.</div></details>'+ '<div class="vpqAttackChoices" aria-label="Encounter difficulty">'+['All','Basic','Applied','Advanced'].map(d=>'<button type="button" data-royal-difficulty="'+d+'" aria-pressed="'+(difficulty===d)+'">'+d+'</button>').join('')+'</div>'+(ids.length?'<button type="button" data-royal-random>Random boss</button>':'<p>No questions at this difficulty yet.</p>')+ids.map(k=>'<button type="button" data-royal-launch="'+k+'">'+window.VPQArcadePilots[k].title+' — '+window.VPQArcadePilots[k].bossName+' · '+filtered(window.VPQArcadePilots[k]).questions.length+' questions</button>').join('')+(mechanisms.length?'<h3>Mechanism Battles • drug + target</h3>'+mechanisms.map(s=>'<button type="button" data-royal-mechanism="'+s.id+'">'+s.title+' · '+(s.difficulty||'Applied')+'</button>').join(''):'')+'<button type="button" data-royal-close>Return to arcade</button></section>');return;
  }
  if(id==='gallery'){
   const mastered=id=>Boolean(api.rewards?.mastered?.(id));
   const entries=Object.values(window.VPQArcadePilots||{}).map(c=>({c,n:c.questions.filter(q=>mastered(q.id)).length,total:c.questions.length}));
   const full=entries.filter(e=>e.total&&e.n===e.total).length;
   const total=entries.reduce((n,e)=>n+e.total,0),count=entries.reduce((n,e)=>n+e.n,0);
   const mechanisms=window.VPQMechanismBattles?.scenarios||[];
   const mechDone=mechanisms.filter(s=>s.allowed.every(d=>mastered('mechanism:'+s.id+':'+d))).length;
   const totals=api.rewards?.totals?.()||{};
   const safe=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
   const milestones=[['First mastery',count>=1],['Clinical investigator',count>=25],['Centurion',count>=100],['Boss specialist',full>=1],['Boss collector',full>=10],['Mechanism expert',mechDone>=5]];
   showArcadeModal('Defeated Boss Gallery','<section class="vpqRoyalPanel"><h3>Arcade mastery collection</h3><div class="vpqRewardBar"><span>XP: '+(totals.xp||0)+'</span><span>Coins: '+(totals.coins||0)+'</span></div><p>'+count+' / '+total+' boss questions mastered · '+full+' / '+entries.length+' boss encounters fully mastered</p><progress value="'+count+'" max="'+Math.max(total,1)+'"></progress><p>'+mechDone+' / '+mechanisms.length+' mechanism encounters fully mastered</p><h3>Achievements</h3><div class="vpqAttackChoices">'+milestones.map(([label,on])=>'<span style="padding:8px;border:1px solid #8278ad;border-radius:8px">'+(on?'🏆 ':'○ ')+safe(label)+'</span>').join('')+'</div><p>Achievements are cosmetic milestones, never educational requirements.</p><h3>Boss collection</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px">'+entries.map(({c,n,total})=>{const boss=window.VPQArcadeBosses?.get(c.bossId);return '<article style="border:1px solid #8278ad;border-radius:10px;padding:10px;text-align:center">'+(boss?.artPath?'<img loading="lazy" decoding="async" src="'+safe(boss.artPath)+'" alt="" style="width:100%;height:100px;object-fit:contain;opacity:'+(n===total?1:.55)+'">':'')+'<strong>'+safe(c.bossName)+'</strong><p>'+n+' / '+total+' mastered</p><progress max="'+Math.max(total,1)+'" value="'+n+'"></progress><small>'+(n===total?'🏆 Fully mastered':n?'In progress':'Not mastered yet')+'</small></article>'}).join('')+'</div><button data-royal-close>Return to arcade</button></section>');return;
  }
  if(id==='exit'){api.closeModal();api.changeRoom('study');return;}
  const s=stations.find(x=>x[0]===id);if(!s)return;
  showArcadeModal(s[1],'<section class="vpqRoyalPanel"><h3>'+s[1]+'</h3><p>'+descriptions[id]+'</p><p><strong>In development.</strong> This station is reserved for the new native arcade. No legacy game or rewards are launched.</p><button type="button" data-royal-close>Return to arcade</button></section>');
 }
 function refresh(){
  if(stage.dataset.room!=='royalArcade')return;
  scene.classList.remove('vpqRoyalMissingArt');const img=scene.querySelector('.vpqRoyalArt');if(img&&!img.dataset.bound){img.dataset.bound='1';const failed=()=>{const f=scene.querySelector('.vpqRoyalFallback');if(f)f.hidden=false;scene.classList.add('vpqRoyalMissingArt');scene.querySelectorAll('.vpqRoyalHot').forEach(b=>{b.style.borderColor='#8ba1d9';b.textContent=b.getAttribute('aria-label');b.style.color='white';b.style.background='#23213e';b.style.fontSize='10px';})};img.addEventListener('error',failed,{once:true});if(img.complete&&!img.naturalWidth)failed();}
 }
 scene.addEventListener('click',e=>{const b=e.target.closest('[data-royal-station]');if(b&&stage.dataset.room==='royalArcade'){e.stopPropagation();open(b.dataset.royalStation)}});
 body.addEventListener('click',e=>{const diff=e.target.closest('[data-royal-difficulty]');if(diff){difficulty=diff.dataset.royalDifficulty;open(currentCabinet);return}if(e.target.closest('[data-royal-random]')){nextBattle(null,true);return}const mech=e.target.closest('[data-royal-mechanism]');if(mech){launchMechanism(mech.dataset.royalMechanism);return}const b=e.target.closest('[data-royal-launch]');if(b){launch(b.dataset.royalLaunch);return;}if(e.target.closest('[data-royal-close]')){openRequest++;dispose();api.closeModal();}});
 new MutationObserver(()=>{if(wrap.classList.contains('hidden'))head.querySelector('.vpqArcadeHeaderHelp')?.remove();if(wrap.classList.contains('hidden')||!body.querySelector('.vpqBattle'))dispose();}).observe(wrap,{attributes:true,attributeFilter:['class']});
 new MutationObserver(()=>{if(!body.querySelector('.vpqRoyalPanel'))head.querySelector('.vpqArcadeHeaderHelp')?.remove();if(practice&&!body.querySelector('.vpqBattle'))dispose();}).observe(body,{childList:true});
 new MutationObserver(()=>{if(stage.dataset.room!=='royalArcade'){openRequest++;dispose();}}).observe(stage,{attributes:true,attributeFilter:['data-room']});
 new MutationObserver(refresh).observe(scene,{childList:true});refresh();
 return {open,enter:()=>{api.closeModal();api.changeRoom('royalArcade')}};
}
window.VPQ_ROYAL_ARCADE={room,art,install,stations};
})();
