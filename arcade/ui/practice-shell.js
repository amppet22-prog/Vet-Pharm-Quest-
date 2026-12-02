/* Native practice shell. Ephemeral only; no account, rewards or storage access. */
(function(root){
'use strict';
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(action,label,extra='')=>'<button type="button" data-arcade-event="'+action+'" '+extra+'>'+esc(label)+'</button>';
function create({engine,config,showModal,closeModal,body}){
 engine.validate(config);
 let state=null,disposed=false;
 const format=x=>esc(x).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>').replace(/\n/g,'<br>');
 function render(){
  const v=engine.view(state,config);
  let html='<section class="vpqRoyalPanel vpqBattle"><h3>'+esc(config.bossName||config.bossId)+'</h3><p>Draft practice preview • no XP, coins or saved mastery</p>';
  if(v.phase==='results'){
   html+='<h3>'+(v.outcome.defeated?'Boss defeated!':'Round complete — try again')+'</h3><p>Independent correct: '+v.outcome.independentCorrect+' / '+v.outcome.total+'</p><p>'+(v.outcome.mastered?'All objectives answered independently.':'Review the explanations and retry.')+'</p>'+btn('restart','Play again')+btn('exit','Return to arcade');
  }else if(v.phase==='paused'){
   html+='<h3>Paused</h3>'+btn('resume','Resume')+btn('exit','End practice');
  }else{
   html+='<p>Boss HP: '+v.hp+' / '+v.maxHp+'</p><progress aria-label="Boss health" max="'+v.maxHp+'" value="'+v.hp+'"></progress><p>Question '+(v.cursor+1)+' of '+v.total+'</p><h3>'+format(v.prompt)+'</h3>';
   if(v.phase==='question'){
    html+=v.choices.map((c,i)=>btn('answer',String.fromCharCode(65+i)+'. '+c.text,'data-choice="'+esc(c.id)+'" data-question="'+esc(v.questionId)+'"')).join('');
    const q=config.questions.find(q=>q.id===v.questionId);
    if(state.hinted)html+='<p>Hint: '+esc(q.hint||'Consider the mechanism, not only the name.')+'</p>';
    else html+=btn('hint','Hint');
   }else{
    html+='<h3 aria-live="polite" style="color:'+(v.feedback.grade==='best'?'#8be4a6':'#ffb575')+'">'+(v.feedback.grade==='best'?'Correct':v.feedback.grade==='partial'?'Partially correct':'Review this answer')+' • '+v.feedback.damage+' damage</h3>';
    html+=v.feedback.alternatives.map(c=>'<p><strong style="color:'+(c.grade==='best'?'#8be4a6':'#ffb575')+'">'+esc(c.text)+(c.id===v.feedback.choiceId?' (your answer)':'')+'</strong><br>'+format(c.rationale)+'</p>').join('');
    html+=btn('next',v.cursor+1===v.total?'See results':'Next question','data-question="'+esc(v.questionId)+'"');
   }
   html+=btn('pause','Pause')+btn('exit','End practice');
  }
  showModal((config.title||config.mode)+' • Training',html+'</section>');
 }
 function start(){if(disposed)return;state=engine.start(config,{sessionId:'practice-'+Date.now(),practice:true});render()}
 function click(e){
  const b=e.target.closest?.('[data-arcade-event]');if(!b||!body.contains(b)||!state)return;
  const type=b.dataset.arcadeEvent;
  if(type==='exit'){dispose();closeModal();return}
  if(type==='restart'){start();return}
  const next=engine.transition(state,{type,choiceId:b.dataset.choice,questionId:b.dataset.question},config);
  if(next!==state){state=next;render()}
 }
 body.addEventListener('click',click);
 function dispose(){disposed=true;state=null;body.removeEventListener('click',click)}
 return {start,dispose};
}
root.VPQArcadePractice={create};
})(typeof globalThis==='object'?globalThis:this);
