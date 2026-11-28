/* Vet Pharm Quest — Spot the Abnormality (with photos).
 * Uses the published course films (Exams 2–4) that have the professor's marked/annotated slide.
 *  1) Look at the film (title hidden). Tap where you see something abnormal — or choose "Nothing abnormal".
 *  2) Reveal: your marks next to the professor's marked slide, plus her findings.
 *  3) You judge whether your mark matched; then name it (multiple choice) for abnormal films.
 * Normal films are mixed in, because "is this normal?" is half the skill.
 * The old guided "bring your own image" spotter stays available as VPQ_IMAGING_SPOTTER.guided().
 */
(function(){'use strict';
let api=null,R=null,cfg={exam:'all',n:10,normals:true};
const STORE='vpq-spot-abnormal-v1';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isKey=v=>/\bannotat(?:ed|ion)\b/i.test((v.view||'')+' '+(v.caption||''));
function store(){try{return JSON.parse(localStorage.getItem(STORE)||'{}')||{}}catch(e){return {}}}
function save(fn){try{const s=store();fn(s);localStorage.setItem(STORE,JSON.stringify(s))}catch(e){}}
function hash(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function shuffle(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
const examOf=c=>(String(c.id).match(/^exam(\d)/)||[])[1]||'';
const EXAMS={'2':'Exam 2 · Abdomen, GI & GU','3':'Exam 3 · MSK, skull & spine','4':'Exam 4 · Thorax & cardiac','5':'Exam 5 · Equine'};
function isNormal(c){const a=String(c.answer||'');return /^normal\b/i.test(a)||c.exam3Section==='anatomy'||c.exam2Section==='normal'}
function pool(){
 const all=(window.VPQ_IMAGING_PUBLISH?.getCases?.()||[]).filter(c=>/^exam[2345]/.test(String(c.id)));
 return all.map(c=>{const views=(c.images||[]).filter(v=>v.url&&!isKey(v)).map(v=>v.url),keys=(c.images||[]).filter(v=>v.url&&isKey(v));
  return {c,views,keys,normal:isNormal(c),exam:examOf(c)}})
  .filter(x=>x.views.length&&x.keys.length&&(x.normal||x.c.answer));
}
function options(x,all){
 const same=[...new Set(all.filter(y=>!y.normal&&y.exam===x.exam&&y.c.answer!==x.c.answer).map(y=>y.c.answer))];
 const pick=same.sort((a,b)=>hash(x.c.id+a)-hash(x.c.id+b)).slice(0,3);
 return [x.c.answer,...pick].sort((a,b)=>hash(x.c.id+'o'+a)-hash(x.c.id+'o'+b));
}
function page(title,html){api.showModal('🎯 '+title,'<div style="font-size:13px;color:#354967;line-height:1.55">'+html+'</div>');try{api.body.scrollTop=0}catch(e){}}
const btn=(k,l,st)=>'<button type="button" data-vpqspot2="'+k+'"'+(st?' style="'+st+'"':'')+'>'+l+'</button>';
const box=(h,bg='#fff',bd='#e2dcef')=>'<div style="background:'+bg+';border:1px solid '+bd+';border-radius:14px;padding:11px 13px;margin:0 0 11px">'+h+'</div>';

function home(){
 const all=pool(),st=store(),by=k=>all.filter(x=>k==='all'||x.exam===k);
 const ab=by(cfg.exam).filter(x=>!x.normal).length,nm=by(cfg.exam).filter(x=>x.normal).length;
 const chip=(k,l,on)=>'<button type="button" data-vpqspot2="'+k+'" style="padding:5px 10px;border-radius:9px;font-weight:800;'+(on?'background:#3b4b71;color:#fff;border-color:#3b4b71':'')+'">'+l+'</button>';
 page('Spot the Abnormality',
  '<div class="buttonrow" style="margin-bottom:10px">'+btn('back','← X-ray hub')+'</div>'+
  box('<b style="font-size:15px;color:#3b4b71">How it works</b><ol style="margin:6px 0 0;padding-left:20px"><li>Look at the film — no title, no answer.</li><li><b>Tap where you see something abnormal</b> (as many marks as you want) — or choose <b>Nothing abnormal</b>.</li><li>Reveal: your marks next to the professor\'s marked slide and her findings. Decide honestly if you found it.</li><li>Then name it.</li></ol><p style="margin:6px 0 0;font-size:12px;color:#5d6d84">Normal films are mixed in — knowing "this is normal" is half the skill.</p>','linear-gradient(120deg,#f4eaff,#eaf9f5)','#e0d6ed')+
  box('<b>Which films?</b><div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px">'+chip('ex-all','All exams',cfg.exam==='all')+Object.entries(EXAMS).map(([k,l])=>chip('ex-'+k,l,cfg.exam===k)).join('')+'</div>'+
   '<b>How many?</b><div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px">'+[10,20,40].map(n=>chip('n-'+n,n+' films',cfg.n===n)).join('')+'</div>'+
   '<label style="display:flex;gap:8px;align-items:center;font-weight:700"><input type="checkbox" data-vpqspot2-normals '+(cfg.normals?'checked':'')+'> Mix in normal films</label>'+
   '<p style="margin:8px 0 0;font-size:12px;color:#5d6d84">'+ab+' abnormal and '+nm+' normal films available here.'+(st.best?' · Best round: <b>'+st.best+'%</b>':'')+'</p>'+
   '<div style="text-align:center;margin-top:10px">'+btn('start','▶ Start a round','background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800;padding:10px 18px')+'</div>')+
  '<p style="font-size:11px;color:#6b7a90">Films and marked slides: LMU CVM 743 course material, used with LMU permission for non-commercial study. Lecture-slide copies — don\'t measure from them.</p>');
}
function start(){
 const all=pool().filter(x=>cfg.exam==='all'||x.exam===cfg.exam);
 const ab=shuffle(all.filter(x=>!x.normal)),nm=shuffle(all.filter(x=>x.normal));
 const nn=cfg.normals?Math.min(nm.length,Math.round(cfg.n*0.25)):0;
 const list=shuffle(ab.slice(0,cfg.n-nn).concat(nm.slice(0,nn)));
 R={list,i:0,marks:{},said:{},found:{},named:{},all:pool()};
 film();
}
function markLayer(i,marks,color){
 return (marks||[]).map((m,k)=>'<span style="pointer-events:none;position:absolute;left:'+m.x+'%;top:'+m.y+'%;transform:translate(-50%,-50%);width:28px;height:28px;border:3px solid '+color+';border-radius:50%;box-shadow:0 0 0 2px rgba(255,255,255,.8);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900;font-size:12px;text-shadow:0 0 3px #000">'+(k+1)+'</span>').join('');
}
function filmImgs(x,interactive){
 return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:8px;margin:8px 0">'+x.views.map((u,vi)=>{
  const mk=(R.marks[R.i]||{})[vi]||[];
  return '<figure style="margin:0;background:#202a3b;border-radius:10px;overflow:hidden"><div data-vpqspot2-img="'+vi+'" style="position:relative;'+(interactive?'cursor:crosshair;':'')+'"><img src="'+E(u)+'" alt="View '+'ABCD'[vi]+'" draggable="false" style="display:block;width:100%;max-height:520px;object-fit:contain;user-select:none">'+markLayer(vi,mk,'#ff4d6d')+'</div><figcaption style="background:#eef2f8;color:#344f78;font-size:11.5px;padding:5px 8px"><b>View '+'ABCD'[vi]+'</b>'+(interactive?' · tap to mark':'')+(mk.length?' · '+mk.length+' mark'+(mk.length>1?'s':''):'')+'</figcaption></figure>'}).join('')+'</div>';
}
function film(){
 const x=R.list[R.i];if(!x)return summary();
 const n=R.list.length,said=R.said[R.i],c=x.c;
 const nav='<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">'+btn('home','← Spot the Abnormality')+'<small style="color:#5d6d84;margin-left:auto">Film '+(R.i+1)+' of '+n+' · '+E(EXAMS[x.exam]||'')+'</small></div>';
 const hist=c.history?'<div style="border:1px solid #dbe2f0;border-radius:12px;background:#f4f8ff;padding:8px 12px;margin:8px 0"><b>🏥 History</b> '+E(c.history)+'</div>':'<p style="margin:8px 0;color:#5d6d84">'+E((c.species||'').replace(/^Canine$/,'Dog').replace(/^Feline$/,'Cat'))+' · no history given.</p>';
 if(said===undefined){
  const nm=Object.values(R.marks[R.i]||{}).reduce((a,b)=>a+b.length,0);
  return page('Spot the Abnormality',nav+hist+filmImgs(x,true)+
   box('<b>Tap where you see something abnormal.</b> Tap a mark again to remove it.<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">'+
   btn('reveal','👀 Done marking — reveal'+(nm?' ('+nm+')':''),nm?'background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800':'opacity:.55')+btn('normal','🟢 Nothing abnormal')+btn('clear','↺ Clear marks')+'</div>','#f7f1fd','#dacfe8'));
 }
 const findings=(c.findings||'')+(c.interpretation?' '+c.interpretation:'');
 let verdict='';
 if(x.normal&&said==='normal')verdict='<b style="color:#1d5e36">✓ Correct — this film is normal.</b>';
 else if(x.normal)verdict='<b style="color:#8a4a0c">This film is normal.</b> What you marked is normal anatomy or a normal variant — read why below, then compare with the labeled slide.';
 else if(said==='normal')verdict='<b style="color:#8a4a0c">Missed — there is an abnormality.</b> Find it on the marked slide.';
 else verdict='<b>Compare your marks with the professor\'s marked slide.</b>';
 const selfQ=!x.normal&&said==='marked'?(R.found[R.i]===undefined?'<div class="buttonrow" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"><b style="align-self:center">Did your mark hit it?</b>'+btn('hit','✓ Yes, I found it')+btn('miss','✗ No / only partly')+'</div>':'<p style="margin:6px 0 0">'+(R.found[R.i]?'✓ You found it.':'✗ Not this time.')+'</p>'):'';
 let nameQ='';
 if(!x.normal&&(said==='normal'||R.found[R.i]!==undefined)){
  const o=options(x,R.all),ch=R.named[R.i];
  nameQ=box('<b>What is it?</b>'+o.map((t,k)=>{let st='background:#fff;border:1px solid #d8dfea;color:#344f78';if(ch!==undefined){if(t===c.answer)st='background:#e3f6e8;border:2px solid #2e9a57;color:#1d5e36';else if(k===ch)st='background:#fff0e0;border:2px solid #e07b1a;color:#8a4a0c';else st='background:#fafafa;border:1px solid #e3e6ee;color:#8a95a8'}
   return '<button type="button" data-vpqspot2-name="'+k+'" style="display:block;width:100%;text-align:left;margin:6px 0;padding:10px 12px;border-radius:10px;font-weight:700;'+st+'">'+'ABCD'[k]+'. '+E(t)+'</button>'}).join('')+(ch!==undefined?'<p style="margin:4px 0 0;font-weight:700;color:'+(o[ch]===c.answer?'#1d5e36':'#8a4a0c')+'">'+(o[ch]===c.answer?'✓ Correct.':'Not quite — the answer is in green.')+'</p>':''),'#f7f1fd','#dacfe8');
 }
 const done=x.normal||R.named[R.i]!==undefined;
 page('Spot the Abnormality',nav+hist+
  '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:10px"><div><b style="font-size:12px;color:#5d6d84">Your marks</b>'+filmImgs(x,false)+'</div><div><b style="font-size:12px;color:#5d6d84">Professor\'s marked slide</b>'+x.keys.map(k=>'<a href="'+E(k.url)+'" target="_blank" rel="noopener"><img src="'+E(k.url)+'" alt="Marked slide" style="display:block;width:100%;border-radius:10px;border:1px solid #cfd8e6;margin:8px 0"></a>').join('')+'</div></div>'+
  box(verdict+'<p style="margin:6px 0 0"><b>'+(x.normal?'Normal':'Answer')+':</b> '+E(c.answer||String(c.title||'').split(' · ').slice(-1)[0]||'Normal film')+'</p>'+(x.normal&&Array.isArray(c.whyNormal)&&c.whyNormal.length?'<div style="margin:8px 0 0;background:#fff;border:1px solid #cfe0f5;border-radius:12px;padding:9px 11px"><b style="color:#2c4a73">🧭 What you\'re looking at — and why it\'s normal</b><ul style="margin:4px 0 0;padding-left:18px">'+c.whyNormal.map(t=>'<li style="margin:3px 0">'+E(t)+'</li>').join('')+'</ul></div>':(findings.trim()?'<p style="margin:4px 0 0;font-size:12.5px">'+E(findings)+'</p>':''))+selfQ+'<p style="margin:6px 0 0;font-size:11px;color:#6b7a90">'+E(String(c.title||'').replace(/^Exam \d · /,''))+'</p>','#f0f9f5','#cce4db')+nameQ+
  (done?'<div style="text-align:right">'+btn('next',R.i<R.list.length-1?'Next film ›':'See my score ›','font-weight:800')+'</div>':''));
}
function score(i){const x=R.list[i],s=R.said[i];if(x.normal)return s==='normal'?2:0;return (R.found[i]?1:0)+(options(x,R.all)[R.named[i]]===x.c.answer?1:0)}
function summary(){
 const n=R.list.length,pts=R.list.reduce((a,_,i)=>a+score(i),0),pct=Math.round(100*pts/(2*n||1));
 const missed=R.list.map((x,i)=>[x,i]).filter(([x,i])=>score(i)<2);
 save(s=>{s.best=Math.max(s.best||0,pct);s.rounds=(s.rounds||0)+1});
 page('Spot the Abnormality · Round finished',btn('home','← Spot the Abnormality')+
  box('<b style="font-size:18px;color:'+(pct>=80?'#1d5e36':'#8a4a0c')+'">'+pct+'%</b><p style="margin:4px 0 0">2 points per film: found it + named it (normal films: called it normal).</p>','#eefaf3','#c7e7d4')+
  (missed.length?box('<b>Review these</b><ul style="margin:6px 0 0;padding-left:18px">'+missed.map(([x,i])=>'<li><button type="button" data-vpqspot2="go-'+i+'" style="padding:2px 8px;border-radius:8px">Film '+(i+1)+'</button> '+E(x.c.answer||'Normal')+'</li>').join('')+'</ul>'):'')+
  '<div style="text-align:center">'+btn('start','▶ Another round','background:#3b4b71;color:#fff;border-color:#3b4b71;font-weight:800;padding:10px 18px')+'</div>');
}
function open(o){if(o&&o.exam){cfg.exam=String(o.exam)}return (window.VPQ_IMAGING_PUBLISH?.load?.()||Promise.resolve()).then(home).catch(home)}
function init(ctx){
 api=ctx;if(api.body.__vpqSpot2)return;api.body.__vpqSpot2=true;
 api.body.addEventListener('change',e=>{if(e.target.matches?.('[data-vpqspot2-normals]')){cfg.normals=e.target.checked;}});
 api.body.addEventListener('click',e=>{
  const im=e.target.closest('[data-vpqspot2-img]');
  if(im&&R&&R.said[R.i]===undefined){e.preventDefault();const img=im.querySelector('img'),r=img.getBoundingClientRect(),vi=+im.dataset.vpqspot2Img;
   const x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;if(x<0||x>100||y<0||y>100)return;
   const m=(R.marks[R.i]=R.marks[R.i]||{});const arr=(m[vi]=m[vi]||[]);
   const near=arr.findIndex(p=>Math.hypot((p.x-x)*r.width/100,(p.y-y)*r.height/100)<18);
   if(near>=0)arr.splice(near,1);else arr.push({x:Math.round(x*10)/10,y:Math.round(y*10)/10});return film()}
  const nb=e.target.closest('[data-vpqspot2-name]');if(nb&&R){e.preventDefault();if(R.named[R.i]!==undefined)return;const x=R.list[R.i],k=+nb.dataset.vpqspot2Name;R.named[R.i]=k;try{api.awardQuestion?.('spot-abnormal',x.c.id,options(x,R.all)[k]===x.c.answer)}catch(err){}return film()}
  const b=e.target.closest('[data-vpqspot2]');if(!b)return;e.preventDefault();const k=b.dataset.vpqspot2;
  if(k==='back')return window.VPQ_IMAGING_SUITE?.xrayHome?.();
  if(k==='home')return home();
  if(k.startsWith('ex-')){cfg.exam=k.slice(3);return home()}
  if(k.startsWith('n-')){cfg.n=+k.slice(2);return home()}
  if(k==='start')return start();
  if(k==='clear'){R.marks[R.i]={};return film()}
  if(k==='reveal'){const nm=Object.values(R.marks[R.i]||{}).reduce((a,b2)=>a+b2.length,0);if(!nm)return;R.said[R.i]='marked';if(R.list[R.i].normal)try{api.awardQuestion?.('spot-abnormal',R.list[R.i].c.id,false)}catch(err){}return film()}
  if(k==='normal'){R.said[R.i]='normal';const x=R.list[R.i];if(x.normal)try{api.awardQuestion?.('spot-abnormal',x.c.id,true)}catch(err){}return film()}
  if(k==='hit'||k==='miss'){R.found[R.i]=k==='hit';return film()}
  if(k==='next'){R.i++;return film()}
  if(k.startsWith('go-')){R.i=+k.slice(3);return film()}
 });
}
window.VPQ_SPOT_ABNORMAL=Object.freeze({init,open});
// Route every existing "Spot the Abnormality" button to this photo version; keep the old guided tool reachable.
const old=window.VPQ_IMAGING_SPOTTER;
window.VPQ_IMAGING_SPOTTER=Object.assign({},old||{},{open,guided:old?.open});
})();
