/* Owner publishing for existing ultrasound mixed practice and radiology quiz items.
 * Uses the same owner key vault as the published imaging cases.
 * Existing question IDs and image paths are preserved.
 */
(function(){
'use strict';
const OWNER='amppet22-prog',REPO='Vet-Pharm-Quest-',FILE='imaging-question-overrides.json';
const API='https://api.github.com/repos/'+OWNER+'/'+REPO+'/contents/'+FILE;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const encode=s=>{const a=new TextEncoder().encode(s);let o='';for(let i=0;i<a.length;i+=8192)o+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(o)};
const decode=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)));
let data={version:1,ultrasound:{},radiology:{}},ready=false,editing=null,body=null,draft=null;
function get(type,id){return data[type]?.[id]||null}
function apply(type,item){
 if(!item||!item.id)return item;
 const patch=get(type,item.id);
 if(!patch)return item;
 if(type.startsWith('ultrasound')){
  for(const k of ['q','a','ex','src'])if(typeof patch[k]==='string')item[k]=patch[k];
  if(Array.isArray(patch.o)&&patch.o.length>=2)item.o=patch.o.slice();
 }else{
  if(typeof patch.q==='string')item.q=patch.q;
  if(Array.isArray(patch.choices)&&patch.choices.length===4)item.choices=patch.choices.slice();
  if(Number.isInteger(patch.answer)&&patch.answer>=0&&patch.answer<4)item.answer=patch.answer;
  if(typeof patch.why==='string')item.why=patch.why;
 }
 return item;
}
function applyRadiology(){
 const pool=window.VPQ_IMAGING_SUITE?.questions||{};
 Object.values(pool).forEach(arr=>{if(Array.isArray(arr))arr.forEach(q=>apply('radiology',q))});
}
async function load(){
 try{
  const res=await fetch('./'+FILE+'?v='+Date.now(),{cache:'no-store'});
  if(!res.ok)throw Error('Published question overrides unavailable ('+res.status+')');
  const j=await res.json();
  if(j&&j.ultrasound&&j.radiology)data=j;
 }catch(e){console.warn('Imaging question editor: '+e.message)}
 ready=true;applyRadiology();
 return data;
}
function modal(title,html){
 body=document.getElementById('modalBody');
 if(window.VPQ_REFERRAL_MODAL?.show)window.VPQ_REFERRAL_MODAL.show('✏️ '+title,html);
 else throw Error('Game modal is unavailable.');
}
function field(label,id,value,tag='input'){
 const common='id="vpq-qe-'+id+'" style="display:block;box-sizing:border-box;width:100%;font:inherit;padding:9px;border:1px solid #b8c9e4;border-radius:9px;background:#fff;margin-top:4px"';
 return '<label style="display:block;margin:9px 0;font-weight:700;font-size:12px;color:#344f78">'+esc(label)+(tag==='textarea'?'<textarea '+common+' rows="3">'+esc(value)+'</textarea>':'<input '+common+' value="'+esc(value)+'">')+'</label>';
}
function edit(type,item){
 if(!item||!item.id)return;
 editing={type,id:item.id,original:item};
 const old=apply(type,Object.assign({},item));
 const options=type.startsWith('ultrasound')?(old.o||[]).slice():(old.choices||[]).slice();
 const recall=type.startsWith('ultrasound')&&!options.length;
 if(!options.length&&!recall)return;
 draft={...old,options};
 const answer=type.startsWith('ultrasound')?old.a:options[old.answer];
 const status='Changes are saved to GitHub for everyone after owner verification. This does not overwrite the original lecture image.';
 modal((type.startsWith('ultrasound')?'Ultrasound':'Radiology')+' · Edit question',
  '<p style="font-size:12px;color:#53667e">'+esc(status)+'</p>'+
  '<small>Question ID: '+esc(item.id)+'</small>'+
  field('Question','question',old.q,'textarea')+
  (recall?field('Recall answer','recall-answer',old.a,'textarea'):options.map((v,i)=>field('Option '+(i+1),'option'+i,v)).join('')+
  '<label style="display:block;margin:8px 0;font-size:12px;font-weight:700">Correct answer<select id="vpq-qe-correct" style="display:block;width:100%;padding:9px;border:1px solid #b8c9e4;border-radius:9px">'+options.map((v,i)=>'<option value="'+i+'"'+(v===answer?' selected':'')+'>'+String.fromCharCode(65+i)+'. '+esc(v)+'</option>') .join('')+'</select></label>')+
  field('Explanation / rationale','why',type.startsWith('ultrasound')?old.ex:old.why,'textarea')+
  (type==='ultrasound'?field('Source / lecture label','source',old.src||''):'')+
  '<hr><p style="font-size:12px">Enter your existing owner publishing password. GitHub verifies the repository account before saving.</p>'+
  field('Owner publishing password','password','')+
  (window.VPQ_OWNER_KEY_VAULT?.exists?.()?'':field('GitHub token · first setup only','token',''))+
  '<p id="vpq-qe-status" role="status" style="color:#615077;font-weight:700"></p>'+
  '<div class="buttonrow"><button type="button" data-vpq-qe="publish">☁ Publish correction</button><button type="button" data-vpq-qe="back">← Back to practice</button></div>');
 const pass=body?.querySelector('#vpq-qe-password');if(pass)pass.type='password';
 const token=body?.querySelector('#vpq-qe-token');if(token)token.type='password';
}
function editById(type,id){
 const pool=type==='ultrasound'?window.VPQ_ULTRASOUND_UNIT?.audit?.().skills:null;
 let target;
 if(type==='ultrasound')for(const skill of Object.values(pool||{})){target=skill.items?.find(x=>x.id===id);if(target)break}
 else for(const list of Object.values(window.VPQ_IMAGING_SUITE?.questions||{})){target=list.find(x=>x.id===id);if(target)break}
 if(target)edit(type,target);
}
async function apiRequest(url,token,method='GET',payload=null){
 const res=await fetch(url,{method,headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',...(payload?{'Content-Type':'application/json'}:{})},...(payload?{body:JSON.stringify(payload)}:{})});
 if(!res.ok){let msg='';try{msg=(await res.json()).message}catch(e){}throw Error('GitHub '+res.status+': '+(msg||'Request failed'))}
 return res.json();
}
async function publish(){
 if(!editing||!body)return;
 const value=id=>String(body.querySelector('#vpq-qe-'+id)?.value||'').trim();
 const opts=editing.type.startsWith('ultrasound')?(editing.original.o||[]):(editing.original.choices||[]);
 const choices=opts.map((_,i)=>value('option'+i));
 const question=value('question'),why=value('why'),correct=Number(body.querySelector('#vpq-qe-correct')?.value),recall=editing.type.startsWith('ultrasound')&&!opts.length,recallAnswer=value('recall-answer');
 if(!question||(recall?!recallAnswer:(!why||choices.some(x=>!x)||new Set(choices).size!==choices.length||!Number.isInteger(correct)||correct<0||correct>=choices.length)))throw Error('Enter a question, unique answer options, correct answer and explanation.');
 const password=value('password'),rawToken=value('token');
 let token=rawToken;
 const vault=window.VPQ_OWNER_KEY_VAULT;
 if(!token){if(!password)throw Error('Enter your owner password.');if(!vault?.exists?.())throw Error('Enter your GitHub token for first-time setup.');token=await vault.unlock(password)}
 const me=await apiRequest('https://api.github.com/user',token);
 if(String(me.login||'').toLowerCase()!==OWNER)throw Error('Only the repository owner may publish.');
 const remote=await apiRequest(API+'?ref=main',token);
 const manifest=JSON.parse(decode(remote.content));
 if(!manifest.ultrasound||!manifest.radiology)throw Error('Question manifest is invalid.');
 const patch=editing.type.startsWith('ultrasound')?{q:question,o:choices,a:recall?recallAnswer:choices[correct],ex:why,...(editing.type==='ultrasound'?{src:value('source')}:{})}:{q:question,choices,answer:correct,why};
 manifest[editing.type]=manifest[editing.type]||{};
 manifest[editing.type][editing.id]=patch;
 manifest.updated=new Date().toISOString();
 const commit=await apiRequest(API,token,'PUT',{message:'Owner correct '+editing.type+' study question '+editing.id,content:encode(JSON.stringify(manifest,null,2)+'\n'),sha:remote.sha,branch:'main'});
 data=manifest;
 apply(editing.type,editing.original);
 applyRadiology();
 if(rawToken&&password&&!vault?.exists?.())try{await vault.store(rawToken,password)}catch(e){}
 const status=body.querySelector('#vpq-qe-status');
 if(status)status.textContent='✓ Published to GitHub · commit '+String(commit.commit?.sha||'').slice(0,10)+'. Reload practice to see the corrected question.';
}
function bind(){
 body=document.getElementById('modalBody');
 if(!body)return;
 body.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-vpq-qe]');if(!b)return;
  const act=b.dataset.vpqQe;
  if(act==='edit-us')return editById('ultrasound',b.dataset.questionId);
  if(act==='edit-rads')return editById('radiology',b.dataset.questionId);
  if(act==='edit-us-check'||act==='edit-us-case'){
    const type=act==='edit-us-check'?'ultrasoundCheck':'ultrasoundCase';
    const q=window.VPQ_ULTRASOUND_UNIT?.findQuestion?.(type,b.dataset.questionId);
    if(q)return edit(type,q);
  }
  if(act==='back'){if(editing?.type?.startsWith('ultrasound'))return window.VPQ_ULTRASOUND_UNIT?.home?.();return window.VPQ_IMAGING_SUITE?.home?.()}
  if(act==='publish'){
   if(b.disabled)return;
   b.disabled=true;
   publish().catch(e=>{const status=body.querySelector('#vpq-qe-status');if(status)status.textContent='Could not publish: '+e.message;}).finally(()=>{b.disabled=false});
  }
 });
}
window.VPQ_IMAGING_STUDY_EDITOR={load,apply,get,edit,editById,showModal:null,ready:()=>ready};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind,{once:true});else bind();
load();
})();