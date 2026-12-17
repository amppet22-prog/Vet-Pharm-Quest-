/* Normals Atlas practice: "Normal or abnormal?"
 * Shows one lecture photo at a time (caption hidden). Step 1: normal or abnormal?
 * Step 2 (abnormal photos): which lesion is it? (4 choices from the same exam).
 * Normal photos come from the Normals Atlas; abnormal photos come from lesion cards in the same exam,
 * so the student compares healthy tissue against the lesions taught alongside it.
 * Study practice only: no rewards, scores are kept in this browser.
 */
window.VPQ_NORMAL_VS_ABNORMAL=(function(){
'use strict';
const EXAM=l=>{l=+l;return l>=67?7:l>=59?6:l>=50?5:l>=42?4:l>=31?3:l>=17?2:1};
const STORE='vpq-normal-vs-abnormal-v1';
let ui=null,back=null,exam='all',deck=[],step=0,phase='ask',pick1=null,pick2=null,score={right:0,total:0},opts=[];
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rich=s=>h(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const SKIP_ID=/compare|-info-|barrier/;
const NOT_LESION=/\bnormal\b|anatomy|structure|\bcells?\b|overview|function|physiology|terminology|nomenclature|response to injury|objectives|introduction|how to|orientation|diagram|layers|zones|types of|classification|stages|repair|healing|ossification|defen[cs]e/i;
const isLesion=c=>!c.normal&&!SKIP_ID.test(c.id)&&!NOT_LESION.test(c.title);
const SKIP_PHOTO=/diagram|table|flow|patterns|layers|locations|keys\//i;
function cards(){return (window.VPQ_PATH_EXAM7?.cards||window.VPQ_PATH_EXAM7_DATA||[]).filter(c=>c&&!c.canonicalDuplicateOf&&c.title)}
function usable(p){return p&&p.asset&&!SKIP_PHOTO.test(p.asset)&&!SKIP_PHOTO.test(p.caption||'')}
function lesionPhoto(p){return usable(p)&&!/\bnormal\b/i.test(p.caption||'')&&!/normal/i.test(p.asset.split('/').pop())}
/* A normal photo whose caption contrasts it with a lesion ("Normal ileum vs Johne's") would be graded "normal" while showing disease, so it is left out of the normal pool. "Right vs left ventricle" compares two normal structures and stays. */
function normalPhoto(p){return usable(p)&&!(/\bvs\.?\b/i.test(p.caption||'')&&!/right vs left/i.test(p.caption||''))}
const base=a=>String(a||'').split('/').pop();
function pools(){
 const all=cards(),inExam=c=>exam==='all'||EXAM(c.lecture)===+exam;
 const normals=all.filter(c=>c.normal&&inExam(c)).map(c=>({c,photos:(c.publicLecturePhotos||[]).filter(normalPhoto)})).filter(x=>x.photos.length);
 /* A photo filed under a normal reference (e.g. lactating udder, incidental melanosis) is never shown as "abnormal" from a lesion card. */
 const normalAssets=new Set(all.filter(c=>c.normal).flatMap(c=>(c.publicLecturePhotos||[]).map(p=>base(p.asset))));
 const lesions=all.filter(c=>isLesion(c)&&inExam(c)).map(c=>({c,photos:(c.publicLecturePhotos||[]).filter(p=>lesionPhoto(p)&&!normalAssets.has(base(p.asset)))})).filter(x=>x.photos.length);
 return {normals,lesions};
}
function build(n=12){
 const {normals,lesions}=pools();const items=[];
 const half=Math.min(Math.ceil(n/2),normals.length);
 for(const x of shuffle(normals.slice()).slice(0,half))items.push({kind:'normal',card:x.c,photo:shuffle(x.photos.slice())[0]});
 for(const x of shuffle(lesions.slice()).slice(0,n-items.length))items.push({kind:'abnormal',card:x.c,photo:shuffle(x.photos.slice())[0]});
 return shuffle(items);
}
function lesionOptions(it){
 const ex=EXAM(it.card.lecture);
 const others=cards().filter(c=>isLesion(c)&&c.id!==it.card.id&&EXAM(c.lecture)===ex&&c.title.trim().toLowerCase()!==it.card.title.trim().toLowerCase());
 const near=shuffle(others.filter(c=>Math.abs(+c.lecture-+it.card.lecture)<=1)),far=shuffle(others);
 const seen=new Set([it.card.title.toLowerCase()]),out=[it.card];
 for(const c of [...near,...far]){if(out.length>=4)break;const k=c.title.toLowerCase();if(!seen.has(k)){seen.add(k);out.push(c)}}
 return shuffle(out);
}
function save(){try{const s=JSON.parse(localStorage.getItem(STORE)||'{}');s.best=Math.max(s.best||0,score.total?Math.round(100*score.right/score.total):0);s.rounds=(s.rounds||0)+1;localStorage.setItem(STORE,JSON.stringify(s))}catch(e){}}
function show(title,body){ui.showModal(title,'<div class="vpq-path-pastel" data-nva-root="1">'+body+'</div>')}
function examPicker(){return '<label style="font-size:13px">Exam <select data-nva-exam="1">'+['all','1','2','3','4','5','6','7'].map(v=>'<option value="'+v+'"'+(v===exam?' selected':'')+'>'+(v==='all'?'All exams':'Exam '+v)+'</option>').join('')+'</select></label>'}
function intro(){
 const {normals,lesions}=pools();
 show('🔍 Normal or abnormal?',
  '<p style="font-size:14px">You get a lecture photo with no caption. First decide: <b>normal</b> or <b>abnormal</b>? If it is abnormal, pick the lesion. Then compare against the normal reference.</p>'+
  '<div class="buttonrow" style="margin:8px 0;align-items:center">'+examPicker()+'</div>'+
  '<p class="tiny" style="font-size:12px;color:#5b6b7d">'+normals.length+' normal references and '+lesions.length+' lesion cards with photos in this selection. Study practice only — no XP or coins.</p>'+
  '<div class="buttonrow"><button data-nva-start="1" style="background:#e5f6eb;font-weight:800" '+(normals.length&&lesions.length?'':'disabled')+'>▶ Start 12 photos</button>'+(back?'<button data-nva-back="1">← Normals Atlas</button>':'')+'</div>');
}
function photoBox(it,showCap){
 return '<div style="background:#fff;border:1px solid #d6e2ee;border-radius:10px;padding:8px;text-align:center"><img src="'+h(it.photo.asset)+'" alt="Unlabeled pathology photo" style="max-width:100%;max-height:360px;object-fit:contain;border-radius:6px">'+(showCap?'<div style="font-size:12.5px;margin-top:6px;text-align:left"><b>Caption:</b> '+h(it.photo.caption||'')+'</div>':'')+'</div>';
}
function render(){
 const it=deck[step];if(!it)return finish();
 let body='<p style="font-size:12px;color:#5b6b7d;margin:0 0 6px">Photo '+(step+1)+' of '+deck.length+' · Score '+score.right+'/'+score.total+'</p>'+photoBox(it,phase==='done');
 if(phase==='ask')body+='<p style="font-weight:800;margin:10px 0 6px">Is this tissue normal or abnormal?</p><div class="buttonrow"><button data-nva-a1="normal" style="flex:1;font-weight:800;background:#edf9f1">✅ Normal</button><button data-nva-a1="abnormal" style="flex:1;font-weight:800;background:#fdeeee">⚠️ Abnormal</button></div>';
 else if(phase==='which')body+='<p style="font-weight:800;margin:10px 0 6px">Correct — it is abnormal. Which lesion is it?</p><div style="display:grid;gap:6px">'+opts.map((c,i)=>'<button data-nva-a2="'+i+'" style="text-align:left;padding:9px">'+String.fromCharCode(65+i)+'. '+h(c.title)+'</button>').join('')+'</div>';
 else body+=feedback(it);
 show('🔍 Normal or abnormal?',body);
}
function feedback(it){
 const c=it.card;let head;
 if(it.kind==='normal')head=pick1==='normal'?'<b style="color:#1d7a46">✓ Correct — this is normal.</b>':'<b style="color:#b23a3a">✗ This one is normal.</b> Use the normal features below to see why.';
 else if(pick1==='normal')head='<b style="color:#b23a3a">✗ This one is abnormal:</b> '+h(c.title)+'.';
 else head=(opts[pick2]===c?'<b style="color:#1d7a46">✓ Correct — abnormal, and you named it.</b>':'<b style="color:#b07a12">½ Abnormal is right, but the lesion is:</b> '+h(c.title)+(pick2!=null?' (you chose '+h(opts[pick2].title)+')':''))+'';
 let more='';
 if(it.kind==='normal')more=box('Normal reference: '+h(c.title),(c.gross?'<p><b>Normal gross:</b> '+rich(c.gross)+'</p>':'')+(c.histo?'<p><b>Normal histology:</b> '+rich(c.histo)+'</p>':'')+(c.why?'<p>'+rich(c.why)+'</p>':''));
 else{const n=matchNormal(c);more=box('Lesion: '+h(c.title),(c.gross?'<p><b>Gross:</b> '+rich(c.gross)+'</p>':'')+(c.dx?'<p><b>Morphologic diagnosis:</b> '+rich(c.dx)+'</p>':''))+(n?box('Compare with normal: '+h(n.title),(n.gross?'<p>'+rich(n.gross)+'</p>':'')+(n.why?'<p>'+rich(n.why)+'</p>':'')):'');}
 return '<div style="margin:10px 0">'+head+'</div>'+more+'<div class="buttonrow" style="margin-top:8px"><button data-nva-next="1" style="font-weight:800;background:#e5f6eb">Next photo →</button></div>';
}
function box(t,b){return '<details open style="background:#f6f9fd;border:1px solid #d5e0eb;border-radius:10px;padding:9px 11px;margin:7px 0"><summary style="font-weight:800;cursor:pointer">'+t+'</summary><div style="font-size:13px">'+b+'</div></details>'}
function matchNormal(c){const ns=cards().filter(x=>x.normal);const L=+c.lecture;let best=null,d=99;for(const n of ns){const dd=Math.abs(+n.lecture-L);if(EXAM(n.lecture)===EXAM(L)&&dd<d&&(!c.system||!n.system||dd<=2)){d=dd;best=n}}return d<=3?best:null}
function finish(){save();show('🔍 Normal or abnormal? · Done','<p style="font-size:16px"><b>'+score.right+' / '+score.total+'</b> correct.</p><p style="font-size:13px">Half credit counts as not correct in the score; review those lesions in the atlas.</p><div class="buttonrow"><button data-nva-start="1" style="font-weight:800;background:#e5f6eb">↻ New round</button><button data-nva-intro="1">Change exam</button>'+(back?'<button data-nva-back="1">← Normals Atlas</button>':'')+'</div>')}
function start(){deck=build(12);step=0;phase='ask';pick1=pick2=null;score={right:0,total:0};render()}
function onClick(ev){
 const root=ev.target.closest&&ev.target.closest('[data-nva-root]');if(!root)return;
 const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.nvaStart!==undefined)return start();
 if(d.nvaIntro!==undefined)return intro();
 if(d.nvaBack!==undefined)return back&&back();
 const it=deck[step];
 if(d.nvaA1&&it){pick1=d.nvaA1;if(it.kind==='abnormal'&&pick1==='abnormal'){opts=lessonOpts(it);phase='which';return render()}score.total++;if(it.kind===pick1)score.right++;phase='done';return render()}
 if(d.nvaA2!==undefined&&it){pick2=+d.nvaA2;score.total++;if(opts[pick2]===it.card)score.right++;phase='done';return render()}
 if(d.nvaNext!==undefined){step++;phase='ask';pick1=pick2=null;return render()}
}
function lessonOpts(it){return lesionOptions(it)}
function onChange(ev){const s=ev.target;if(s&&s.dataset&&s.dataset.nvaExam!==undefined&&s.closest('[data-nva-root]')){exam=s.value;intro()}}
let bound=null;
function open(api,backFn){
 ui=api;back=backFn||null;
 if(bound!==api.body){api.body.addEventListener('click',onClick);api.body.addEventListener('change',onChange);bound=api.body}
 const L=window.VPQ_NECROPSY_ATLAS_LOADER;
 if(L&&L.load&&!(L.ready&&L.ready())){show('🔍 Normal or abnormal?','<p>Loading lecture photos…</p>');Promise.resolve(L.load()).catch(()=>{}).then(()=>{try{window.VPQ_ATLAS_LAYER?.apply?.()}catch(e){}intro()});return}
 intro();
}
return {open,_pools:pools,_build:build};
})();
