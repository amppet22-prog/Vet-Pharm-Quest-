/* Native practice shell. Ephemeral only; no account, rewards or storage access. */
(function(root){
'use strict';
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(action,label,extra='')=>'<button type="button" data-arcade-event="'+action+'" '+extra+'>'+esc(label)+'</button>';
function create({engine,config,showModal,closeModal,body,rewards,onMenu,onNext,onRandom}){
 engine.validate(config);
 let state=null,disposed=false,attack='precision',impact=false,targetChoice=null,targetOrder=[],earnedXP=0,earnedCoins=0,lastReward=null,showEffect=true;
 const targetBank={"BB01":["A susceptible growing bacterium is exposed to penicillin. Select the direct drug target.","Penicillin-binding proteins","Beta-lactams inhibit PBPs involved in peptidoglycan cross-linking.","30S ribosomal subunit","DNA gyrase","Dihydrofolate reductase"],"BB02":["A viral attachment inhibitor would interfere most directly with which stage?","Receptor binding and entry","Attachment inhibitors disrupt the initial interaction between a virus and its susceptible host cell; activity depends on the specific virus and agent.","Bacterial cell-wall assembly","Host erythrocyte maturation","Bacterial folate metabolism"],"BB05":["Identify the direct binding target of amphotericin B.","Ergosterol","Amphotericin B binds fungal membrane ergosterol; susceptibility and clinical suitability still matter.","Chitin synthase","Bacterial 50S ribosome","Viral RNA polymerase"],"PP01":["Identify the compartment responsible for the regenerative response to blood loss.","Bone marrow erythroid precursors","Erythroid precursors increase production under erythropoietic stimulation; circulating reticulocytes reflect the response.","Mature circulating erythrocytes","Platelet granules","Bile canaliculi"],"PP04":["Identify the structure primarily involved in albumin leakage in glomerular proteinuria.","Glomerular filtration barrier","Endothelium, basement membrane and podocyte slit diaphragms contribute to selective filtration.","Renal pelvis","Distal urethra","Bladder detrusor"],"PF01":["Identify the target of local anesthetics used to interrupt nociceptive conduction.","Voltage-gated sodium channels","Local anesthetics inhibit voltage-gated sodium channels, preventing action potential propagation.","Cyclooxygenase only","Insulin receptors","Fungal ergosterol"],"PF03":["Identify the receptor through which insulin promotes glucose uptake in responsive tissues.","Insulin receptor","Insulin receptor signaling promotes GLUT4 translocation in skeletal muscle and adipose tissue.","Glucagon receptor","Muscarinic receptor","Beta-1 adrenergic receptor"],"BB04":["Methicillin resistance in a staphylococcal isolate is mediated by mecA. Which target has altered drug affinity?","Penicillin-binding protein 2a","PBP2a has reduced affinity for many beta-lactams.","30S ribosome","DNA gyrase","Ergosterol"],"BB08":["An isoxazoline acts on arthropod neural signaling. Which channel type is a principal target?","Ligand-gated chloride channels","Isoxazolines disrupt arthropod GABA- and glutamate-gated chloride channel signaling; use species-appropriate labeled products.","Insulin receptor","Bacterial porin","Fungal CYP51"],"PP06":["Identify the coagulation factor specific to the extrinsic initiation pathway.","Factor VII","Tissue factor complexes with factor VIIa to initiate coagulation.","Factor XII","Factor VIII","Factor IX"],"PP05":["Identify the compartment in which bile is initially secreted by hepatocytes.","Bile canaliculi","Hepatocytes secrete bile into canaliculi before it enters the ductal system.","Glomerular capillaries","Splenic sinusoids","Bone marrow"],"PF02":["Identify the enzyme family directly inhibited by conventional NSAIDs.","Cyclooxygenase","NSAIDs reduce prostanoid formation by inhibiting COX enzymes.","Phospholipase C","DNA gyrase","Acetylcholinesterase"],"PF04":["Identify the renal transporter inhibited by furosemide.","Na-K-2Cl cotransporter","NKCC2 is inhibited in the thick ascending limb, reducing sodium chloride reabsorption.","GLUT4","Na-Cl cotransporter","Epithelial sodium channel"]};
 const target=targetBank[config.bossId];
 const styles={precision:'Precision Strike',burst:'Energy Burst',wave:'Pulse Wave'};
 const descriptions={precision:'Focused projectile toward a single target.',burst:'Expanding flash of energy at the point of impact.',wave:'A broad, outward-moving shockwave effect.'};
 const sprite=root.VPQArcadeBosses?.get(config.bossId)?.artPath;
 function mechanism(v){const fx=root.VPQArcadeEffects;if(!fx)return null;if(v.phase==='feedback')return fx.forQuestion(v.questionId,v.feedback?.grade);if(v.phase==='results')return fx.forTarget(config.bossId,!!target&&targetChoice===target[1]);return null}
 function arena(v){const hit=impact&&v.phase==='feedback'&&v.feedback;const effect=hit?(hit.damage?'hit':'block'):v.phase==='results'&&v.outcome.defeated?'victory':'idle';return '<div class="vpqCombatArena" data-effect="'+effect+'" data-style="'+attack+'"><div class="vpqCombatTarget">'+(sprite?'<img class="vpqCombatSprite" src="'+sprite+'" alt="'+esc(config.bossName||config.bossId)+'">':'<span>Boss</span>')+'<span class="vpqCombatReticle" aria-hidden="true"></span></div>'+(hit?'<span class="vpqCombatProjectile" aria-hidden="true"></span><strong class="vpqCombatDamage">'+(hit.damage?'−'+hit.damage+' HP':'Blocked')+'</strong>':'')+(showEffect&&mechanism(v)?'<div class="vpqMechanismOverlay">'+root.VPQArcadeEffects.diagram(mechanism(v))+'</div>':'')+'</div>';}

 const format=x=>esc(x).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>').replace(/\n/g,'<br>');
 function targetExercise(){if(!target)return '';const [prompt,correct,why]=target;return '<section class="vpqTargetExercise"><h3>Mechanism targeting • optional practice</h3><p>'+esc(prompt)+'</p><p>Choose the biological target. This exercise does not alter battle HP or mastery.</p><div class="vpqAttackChoices">'+targetOrder.map((label,i)=>btn('target',label,'data-target="'+i+'" aria-pressed="'+(targetChoice===label)+'"')).join('')+'</div>'+(targetChoice===null?'':'<p role="status" data-grade="'+(targetChoice===correct?'best':'incorrect')+'">'+(targetChoice===correct?'Target identified. ':'Not this target. ')+esc(why)+'</p>')+'</section>'}
 function render(){
  const v=engine.view(state,config);
  let html;
  html='<section class="vpqRoyalPanel vpqBattle"><div class="vpqBattleVisual"><h3>'+esc(config.bossName||config.bossId)+'</h3><p>Independent mastery earns rewards</p>'+arena(v)+'<p><strong>Boss HP: '+state.hp+' / '+state.maxHp+'</strong></p><progress aria-label="Boss health" max="'+state.maxHp+'" value="'+state.hp+'"></progress></div><div class="vpqBattleContent">';
  html+='<details class="vpqArcadeHelp"><summary>How to play</summary><div class="vpqBattleInstructions">Choose your attack style and select the best answer to launch it. Each style has a distinct visual effect; answer accuracy determines damage. Basic: 10 HP / 5 XP; Applied: 20 HP / 10 XP; Advanced: 35 HP / 20 XP. Partial answers deal 40% damage; incorrect answers deal zero. XP is awarded only for first independent correct answers. Every 100 study XP earns 10 coins. Hints do not earn XP. Supported correct answers display a mechanism diagram. Review the explanations and advance to the next question.</div></details>';
  const totals=rewards?.totals?.();if(totals)html+='<div class="vpqRewardBar"><span>Session XP: +'+earnedXP+'</span><span>Session coins: +'+earnedCoins+'</span><span>Total XP: '+totals.xp+'</span><span>Coins: '+totals.coins+'</span></div><p>Study coin progress: '+totals.progress+' / 100 XP</p>';
  const fx=mechanism(v);if(fx)html+='<div class="vpqMechanismCard"><h3>Mechanism activated: '+esc(fx.name)+'</h3><p><strong>Drug:</strong> '+esc(fx.drug)+' · <strong>Target:</strong> '+esc(fx.target)+'</p><p><strong>Look at the boss panel:</strong> '+esc(fx.watch)+'</p><p><strong>Biological result:</strong> '+esc(fx.result)+'</p>'+btn('replay-effect','Replay effect')+btn('toggle-effect',showEffect?'Hide diagram':'Show diagram')+'<small>Conceptual diagram, not a literal view of the boss or prediction of clinical efficacy.</small></div>';else if(v.phase==='feedback')html+='<p class="vpqEffectHint">'+(v.feedback.grade==='best'?'Standard hit: this question has no mapped drug-mechanism diagram.':'No successful mechanism effect for this answer.')+'</p>';
  if(v.phase==='results'){
   html+='<h3>'+(v.outcome.defeated?'Boss defeated!':'Round complete — try again')+'</h3><p>Independent correct: '+v.outcome.independentCorrect+' / '+v.outcome.total+'</p><p>'+(v.outcome.mastered?'All objectives answered independently.':'Review the explanations and retry.')+'</p><div class="vpqBattleActions">'+btn('restart','Play again')+(onNext?btn('next-boss','Next boss'):'')+(onRandom?btn('random-boss','Random boss'):'')+(onMenu?btn('menu','Boss selection'):'')+btn('exit','Return to arcade')+'</div>'+targetExercise();
  }else if(v.phase==='paused'){
   html+='<h3>Paused</h3>'+btn('resume','Resume')+btn('exit','End practice');
  }else{
   html+='<p><strong>Question '+(v.cursor+1)+' of '+v.total+'</strong> · '+esc(v.difficulty)+' · '+v.potentialDamage+' HP / '+v.potentialXP+' XP possible</p><h3 class="vpqQuestionPrompt">'+format(v.prompt)+'</h3>';
   if(v.phase==='question'){
    html+='<section class="vpqAttackPicker vpqAttackDeck" aria-label="Choose your attack"><h4>Choose your attack</h4><div class="vpqAttackChoices">'+Object.entries(styles).map(([id,label])=>'<button type="button" data-arcade-event="style" data-style="'+id+'" aria-pressed="'+(attack===id)+'"><span class="vpqAttackIcon" aria-hidden="true">'+({precision:'✦',burst:'✹',wave:'◎'}[id])+'</span>'+esc(label)+'<span class="vpqAttackDescription">'+esc(descriptions[id])+'</span></button>').join('')+'</div><p class="vpqAttackSelected">Selected: <strong>'+esc(styles[attack])+'</strong> · Answer to launch</p></section>';
    html+=v.choices.map((c,i)=>btn('answer',String.fromCharCode(65+i)+'. '+c.text,'data-choice="'+esc(c.id)+'" data-question="'+esc(v.questionId)+'"')).join('');
    const q=config.questions.find(q=>q.id===v.questionId);
    if(state.hinted)html+='<p>Hint: '+esc(q.hint||'Consider the mechanism, not only the name.')+'</p>';
    else html+=btn('hint','Hint');
   }else{
    html+='<h3 aria-live="polite" data-grade="'+esc(v.feedback.grade)+'">'+(v.feedback.grade==='best'?'Correct':v.feedback.grade==='partial'?'Partially correct':'Review this answer')+' • '+v.feedback.damage+' damage</h3>';
    if(lastReward)html+='<p class="vpqRewardNotice" role="status">'+(lastReward.xp?'+'+lastReward.xp+' XP'+(lastReward.coins?' · +'+lastReward.coins+' coins':''):lastReward.reason==='already-mastered'?'Already mastered — no duplicate XP':'No new XP for this attempt')+'</p>';
    html+=v.feedback.alternatives.map(c=>'<div class="vpqFeedbackItem"><strong data-grade="'+esc(c.grade)+'">'+esc(c.text)+(c.id===v.feedback.choiceId?' (your answer)':'')+'</strong><span class="vpqRationale">'+format(c.rationale)+'</span></div>').join('');
    html+=btn('next',v.cursor+1===v.total?'See results':'Next question','data-question="'+esc(v.questionId)+'"');
   }
   html+=btn('pause','Pause')+btn('exit','End practice');
  }
  const existing=body.querySelector?.('.vpqBattleVisual .vpqCombatSprite');
  showModal((config.title||config.mode)+' • Training',html+'</div></section>');
  const replacement=body.querySelector?.('.vpqBattleVisual .vpqCombatSprite');if(existing&&replacement&&existing.getAttribute('src')===replacement.getAttribute('src'))replacement.replaceWith(existing);
 }
 function start(){if(disposed)return;impact=false;earnedXP=0;earnedCoins=0;lastReward=null;targetChoice=null;targetOrder=target?[target[1],...target.slice(3)]:[];for(let i=targetOrder.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[targetOrder[i],targetOrder[j]]=[targetOrder[j],targetOrder[i]]}state=engine.start(config,{sessionId:'practice-'+Date.now(),practice:true});render()}
 function click(e){
  const b=e.target.closest?.('[data-arcade-event]');if(!b||!body.contains(b)||!state)return;
  const type=b.dataset.arcadeEvent;
  if(type==='exit'){dispose();closeModal();return}
  if(type==='restart'){start();return}
  if(state.phase==='results'&&['next-boss','random-boss','menu'].includes(type)){const fn=type==='next-boss'?onNext:type==='random-boss'?onRandom:onMenu;if(fn){dispose();fn()}return}
  if(type==='replay-effect'&&mechanism(engine.view(state,config))){showEffect=true;render();return}
  if(type==='toggle-effect'&&mechanism(engine.view(state,config))){showEffect=!showEffect;render();return}
  if(type==='target'&&state.phase==='results'){const idx=Number(b.dataset.target);if(Number.isInteger(idx)&&targetOrder[idx]!==undefined){targetChoice=targetOrder[idx];showEffect=true;render()}return}
  if(type==='style'&&state.phase==='question'&&Object.hasOwn(styles,b.dataset.style)){attack=b.dataset.style;impact=false;render();return}
  const next=engine.transition(state,{type,choiceId:b.dataset.choice,questionId:b.dataset.question},config);
  if(next!==state){impact=type==='answer';showEffect=true;if(impact){lastReward=rewards?.claim?.(config,next.attempts[next.attempts.length-1])||null;if(lastReward){earnedXP+=Number(lastReward.xp)||0;earnedCoins+=Number(lastReward.coins)||0}}state=next;render()}
 }
 body.addEventListener('click',click);
 function dispose(){disposed=true;state=null;body.removeEventListener('click',click)}
 return {start,dispose};
}
root.VPQArcadePractice={create};
})(typeof globalThis==='object'?globalThis:this);
