/* Native mechanism challenge and auxiliary cabinet practice. */
(function(root){
'use strict';
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(action,label,value='')=>'<button type="button" data-vpq-mech="'+action+'" data-value="'+esc(value)+'">'+esc(label)+'</button>';
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function create({scenario,showModal,closeModal,body}){
 const api=root.VPQMechanismBattles,fx=root.VPQArcadeEffects;
 let hp=60,drug='',target='',feedback=null,disposed=false,used=new Set(),turns=0;
 const options=shuffle(scenario.options),targets=shuffle([...new Set(scenario.options.map(id=>api.drugs.find(d=>d.id===id).target))]);
 function render(){
  const boss=root.VPQArcadeBosses.get(scenario.boss),d=api.drugs.find(d=>d.id===drug),effect=feedback?.effect?fx.get(feedback.effect):null;
  let h='<section class="vpqRoyalPanel vpqBattle"><div class="vpqBattleVisual"><h3>'+esc(boss.name)+'</h3><div class="vpqCombatArena" data-effect="'+(hp===0?'victory':feedback?(feedback.damage?'hit':'block'):'idle')+'" data-style="precision"><div class="vpqCombatTarget"><img class="vpqCombatSprite" src="'+esc(boss.artPath)+'" alt="'+esc(boss.name)+'"></div>'+(feedback?'<strong class="vpqCombatDamage">'+(feedback.damage?'−'+feedback.damage+' HP':'Blocked')+'</strong>':'')+(effect?'<div class="vpqMechanismOverlay">'+fx.diagram(effect)+'</div>':'')+'</div><p><strong>Boss HP: '+hp+' / 60</strong></p><progress value="'+hp+'" max="60" aria-label="Boss health"></progress><p>Attack attempts: '+turns+'</p></div><div class="vpqBattleContent"><h3>'+esc(scenario.title)+'</h3><p class="vpqBattleInstructions">'+esc(scenario.clue)+'</p><p>Game HP values are fictional and do not compare clinical drug potency. No permanent rewards in this pilot mode.</p>';
  if(feedback){h+='<h3 data-grade="'+(feedback.damage?'best':'incorrect')+'">'+esc(feedback.status)+' • '+feedback.damage+' HP</h3><p>'+esc(feedback.why)+'</p>';if(effect)h+='<div class="vpqMechanismCard"><h3>'+esc(effect.name)+'</h3><p><strong>Target:</strong> '+esc(d.target)+'</p><p><strong>Look at the diagram:</strong> '+esc(effect.watch)+'</p><p><strong>Result:</strong> '+esc(effect.result)+'</p>'+btn('replay','Replay effect')+'</div>';if(hp===0)h+='<h3>Boss defeated!</h3>'+btn('restart','Play again');else h+=btn('next','Choose next attack');}
  else{h+='<h3>1. Select a drug</h3><div class="vpqAttackChoices">'+options.map(id=>{const a=api.drugs.find(d=>d.id===id);return '<button type="button" data-vpq-mech="drug" data-value="'+id+'" aria-pressed="'+(drug===id)+'" '+(used.has(id)?'disabled':'')+'>'+esc(a.name)+'<span class="vpqAttackDescription">'+a.hp+' base HP'+(used.has(id)?' • already used':'')+'</span></button>'}).join('')+'</div><h3>2. Identify the biological target</h3><div class="vpqAttackChoices">'+targets.map(t=>'<button type="button" data-vpq-mech="target" data-value="'+esc(t)+'" aria-pressed="'+(target===t)+'">'+esc(t)+'</button>').join('')+'</div><button type="button" data-vpq-mech="launch" '+(!drug||!target?'disabled':'')+'>Launch attack</button>';if(used.size&&scenario.allowed.every(id=>used.has(id))&&hp>0)h+='<p>All effective attacks used. Restart to try a new sequence.</p>'+btn('restart','Restart encounter');}
  showModal('Mechanism Battle • '+boss.name,h+btn('exit','Return to arcade')+'</div></section>');
 }
 function click(e){const b=e.target.closest?.('[data-vpq-mech]');if(!b||!body.contains(b)||disposed)return;const a=b.dataset.vpqMech,v=b.dataset.value;if(a==='exit'){dispose();closeModal();return}if(a==='restart'){hp=60;drug='';target='';feedback=null;used.clear();turns=0;render();return}if(a==='replay'&&feedback){render();return}if(a==='next'&&feedback&&hp>0){feedback=null;drug='';target='';render();return}if(feedback)return;if(a==='drug'&&options.includes(v)&&!used.has(v))drug=v;else if(a==='target'&&targets.includes(v))target=v;else if(a==='launch'&&drug&&target&&!used.has(drug)){const result=api.resolve(scenario,drug,target);if(!result)return;feedback={...result,damage:Math.min(hp,result.damage)};turns++;hp-=feedback.damage;if(feedback.damage&&scenario.allowed.length>1)used.add(drug);}render()}
 function dispose(){disposed=true;body.removeEventListener('click',click)}
 body.addEventListener('click',click);return {start:render,dispose};
}
root.VPQMechanismMode={create};
})(typeof globalThis==='object'?globalThis:this);
