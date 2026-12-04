// Loaded on demand from Settings & Support → Owner Administration.
const lists = 'course room species bodySystem organ disease diseaseProcess morphologicDiagnosis etiology lecture exam source tags'.split(' ');
const details = 'title photoType description contributor sourceUrl accessionNumber originalFilename reuseTerms modality projection positioning anatomicalRegion imagingPattern distribution chronicity severity sampleType cellType stain magnification normalOrAbnormal'.split(' ');
const statuses = ['existing-association-unreviewed','owner-identified','source-verified','needs-review'];
const api = 'https://api.github.com/repos/amppet22-prog/Vet-Pharm-Quest-/contents/';
const manifest = 'media-library/catalog.json';
const draftKey = 'vpq-owner-photo-metadata-draft-v1';
const label = key => key.replace(/([A-Z])/g,' $1').replace(/^./,c=>c.toUpperCase());
const safePath = path => typeof path==='string' && /^[\w .()/-]+\.(?:jpe?g|png|webp|gif|avif)$/i.test(path) && path.split('/').every(part=>part && part!=='.' && part!=='..');
const values = value => Array.isArray(value)?value:value==null?[]:[value];
function node(tag,text,attrs={}) {
  const el=document.createElement(tag);
  if(text!=null) el.textContent=text;
  for(const [key,value] of Object.entries(attrs)) el.setAttribute(key,value);
  return el;
}
function button(text,run) {
  const el=node('button',text,{type:'button'});
  el.onclick=run;
  return el;
}
function field(parent,name,input) {
  const wrap=node('label',name);
  input.setAttribute("aria-label",name);
  wrap.append(input);parent.append(wrap);
  return input;
}
async function owner() {
  const client=window.VPQ_PLAYER_ACCOUNT?.getClient?.();
  const user=(await client?.auth.getUser())?.data?.user;
  if(user){
    const record=await client.from('vpq_request_owners').select('user_id').eq('user_id',user.id).maybeSingle();
    if(!record.error && record.data?.user_id===user.id)return user.id;
  }
  throw Error('Sign in with the authorized owner account to open the photo bank.');
}
async function get(url,options={}) {
  const res=await fetch(url,{cache:'no-store',...options});
  if(!res.ok)throw Error('Request failed ('+res.status+'). '+([409,422].includes(res.status)?'The repository changed. Reopen the editor and reconcile your draft.':'Check access and try again.'));
  return res;
}
function checkCatalog(data){
  if(data.schemaVersion!==1 || !data.photos || Array.isArray(data.photos) || typeof data.photos!=='object')throw Error('Unsupported photo catalog.');
  return data;
}
export async function openBank(){
  const userId=await owner();
  const dialog=node('dialog',null,{class:'vpq-photo-bank','aria-label':'Master Photo Reference Bank'});
  document.body.append(dialog);
  if(!document.querySelector('link[data-bank-css]'))document.head.append(node('link',null,{rel:'stylesheet',href:'media-library/bank.css','data-bank-css':''}));
  dialog.showModal();
  const title=node('h2','Master Photo Reference Bank'),head=node('header'),body=node('section'),status=node('p','Loading photographs…',{role:'status'});
  head.append(title,button('Close',()=>dialog.close()));dialog.append(head,status,body);
  const close=()=>dialog.close();
  window.addEventListener('vpq-player-auth-change',close);
  dialog.addEventListener('close',()=>{window.removeEventListener('vpq-player-auth-change',close);dialog.remove()},{once:true});
  let catalog,query='',offset=0,filters={};
  const guarded=async fn=>{try{await fn()}catch(error){status.textContent=error.message}};
  const draft=()=>JSON.parse(localStorage.getItem(draftKey)||'null');
  function gallery(){
    body.replaceChildren();
    const rows=Object.values(catalog.photos),controls=node('div',null,{class:'bank-fields'}),results=node('div'),summary=node('details');
    summary.append(node('summary','Photo counts by course and body system'));
    for(const key of ['course','bodySystem']){
      const counts=new Map();
      for(const r of rows)for(const name of new Set(values(r[key]).length?values(r[key]):['Unspecified']))counts.set(name,(counts.get(name)||0)+1);
      summary.append(node('p',label(key)+' · '+[...counts].sort().map(([k,v])=>k+' ('+v+')').join(', ')));
    }
    const search=field(controls,'Search photos',node('input',null,{type:'search',placeholder:'Disease, species, organ or diagnosis'}));
    search.value=query;search.oninput=()=>{query=search.value;offset=0;render()};
    for(const key of ['course','room','lecture','exam','photoType','review']){
      const select=field(controls,label(key),node('select'));select.add(new Option('All',''));
      const options=key==='review'?['Unassigned','Missing metadata','Needs review']:[...new Set(rows.flatMap(r=>values(r[key])).map(String))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
      for(const name of options)select.add(new Option(name,name));select.value=filters[key]||'';
      select.onchange=()=>{filters[key]=select.value;offset=0;render()};
    }
    body.append(controls,summary,button('Add photo metadata',()=>edit(null)),results);
    if(draft()?.userId===userId)body.insertBefore(button('Resume metadata draft',()=>{const d=draft();edit(d.base,d.record)}),results);
    function render(){
      const terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
      const matches=rows.filter(r=>{
        if(terms.length){const text=JSON.stringify(Object.values(r)).toLowerCase();if(!terms.every(t=>text.includes(t)))return false;}
        for(const [k,v] of Object.entries(filters))if(v && k!=='review' && !values(r[k]).map(String).includes(v))return false;
        if(filters.review==='Unassigned')return !r.usedIn?.length;
        if(filters.review==='Missing metadata')return ['course','species','bodySystem','source','photoType'].some(k=>!values(r[k]).length);
        if(filters.review==='Needs review')return !['source-verified','owner-identified'].includes(r.verification);
        return true;
      });
      results.replaceChildren(node('p',matches.length+' of '+rows.length+' photographs'));
      const grid=node('div',null,{class:'bank-grid'});results.append(grid);
      for(const r of matches.slice(offset,offset+24)){
        const card=button('',()=>show(r)),name=r.title||r.path.split('/').pop();
        if(safePath(r.path))card.append(node('img',null,{src:r.path,alt:'',loading:'lazy'}));
        card.append(node('strong',name),node('small',values(r.course).join(' · ')));grid.append(card);
      }
      for(const [name,step,enabled] of [['Previous',-24,offset>0],['Next',24,offset+24<matches.length]]){
        const b=button(name,()=>{offset+=step;render();results.scrollIntoView({block:'start'})});b.disabled=!enabled;results.append(b);
      }
    }
    render();
  }
  function show(r){
    body.replaceChildren(button('Back to photographs',gallery),node('h3',r.title||r.path.split('/').pop()));
    if(safePath(r.path))body.append(node('img',null,{src:r.path,alt:r.title||'Enlarged photograph',class:'bank-preview'}));
    for(const k of ['id','path'])body.append(node('p',r[k]),button('Copy '+(k==='id'?'photo ID':'repository path'),()=>guarded(async()=>{await navigator.clipboard.writeText(r[k]);status.textContent='Copied.'})));
    for(const [k,v] of Object.entries(r))if(k!=='id'&&k!=='path'&&values(v).length)body.append(node('p',label(k)+' · '+values(v).map(x=>typeof x==='object'?JSON.stringify(x):x).join(' · ')));
    body.append(button('Edit metadata',()=>edit(r)));
  }
  function edit(base,record=base||{}){
    body.replaceChildren(button('Back to photographs',gallery),node('h3',base?'Edit photo metadata':'Register an existing repository photograph'));
    const form=node('div',null,{class:'bank-fields'}),inputs={};
    body.append(node('p','Enter one value per line for lists. Keep unknown details blank.'),form);
    const keys=['path',...lists,...details,'verification','usedIn'];
    for(const k of keys){
      const el=k==='verification'?node('select'):node((lists.includes(k)||k==='usedIn')?'textarea':'input');
      if(k==='verification')for(const v of statuses)el.add(new Option(v,v));
      inputs[k]=field(form,k==='usedIn'?'Question and activity associations (JSON array)':label(k),el);
      el.value=k==='usedIn'?JSON.stringify(record.usedIn||[],null,2):k==='verification'?record[k]||'needs-review':values(record[k]).join('\n');
      if(k==='path'&&base)el.readOnly=true;
    }
    function read(){
      const path=inputs.path.value.trim();
      if(!safePath(path))throw Error('Enter a repository-relative image path.');
      const r={...record,id:base?.id||'photo:'+path,path};
      for(const k of [...lists,...details,'verification']){
        const v=inputs[k].value.trim();
        const previous=values(record[k]).join('\n');
        if(base && v===previous && !(k in r))continue;
        if(lists.includes(k))r[k]=v.split('\n').map(s=>s.trim()).filter(Boolean);
        else r[k]=v||null;
      }
      if((r.exam||[]).some(n=>!/^\d+$/.test(n)))throw Error('Use one numeric exam number per line.');
      if(r.exam)r.exam=r.exam.map(Number);
      r.usedIn=JSON.parse(inputs.usedIn.value);
      if(!Array.isArray(r.usedIn)||r.usedIn.some(a=>!a||typeof a!=='object'||Array.isArray(a)||!Object.keys(a).length))throw Error('Enter an array of activity records.');
      return r;
    }
    const pw=field(body,'Owner vault password',node('input',null,{type:'password',autocomplete:'off'}));
    const token=field(body,'Or GitHub owner token',node('input',null,{type:'password',autocomplete:'off'}));
    const save=button('Publish metadata now',()=>guarded(async()=>{
      save.disabled=true;
      try{
        const r=read();localStorage.setItem(draftKey,JSON.stringify({userId,base,record:r}));
        const raw=token.value,password=pw.value;token.value=pw.value='';
        if(await owner()!==userId || !dialog.open)throw Error('Owner session changed.');
        const key=raw||await window.VPQ_OWNER_KEY_VAULT.unlock(password);
        const headers={Authorization:'Bearer '+key,Accept:'application/vnd.github+json'};
        const account=await (await get('https://api.github.com/user',{headers})).json();
        if(account.login?.toLowerCase()!=='amppet22-prog')throw Error('GitHub repository owner verification failed.');
        const file=await (await get(api+manifest+'?ref=main',{headers})).json();
        // Read the exact Git blob represented by the SHA even for catalogs over 1 MB.
        const blob=file.content?file:await (await get('https://api.github.com/repos/amppet22-prog/Vet-Pharm-Quest-/git/blobs/'+file.sha,{headers})).json();
        const latest=checkCatalog(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(blob.content),c=>c.charCodeAt(0)))));
        const current=latest.photos[r.id];
        if(Boolean(current)!==Boolean(base)||Object.values(latest.photos).some(x=>x.id!==r.id&&x.path===r.path))throw Error('Photo ID or path has changed or is already registered. Reopen the latest record.');
        const merged={...current};
        for(const [k,v] of Object.entries(r)){
          if(JSON.stringify(base?.[k])===JSON.stringify(v))continue;
          if(JSON.stringify(current?.[k])!==JSON.stringify(base?.[k])&&JSON.stringify(current?.[k])!==JSON.stringify(v))throw Error('Concurrent edit to '+label(k)+'. Reopen the latest record and reconcile this field.');
          merged[k]=v;
        }
        if(!base){const image=await (await get(api+r.path.split('/').map(encodeURIComponent).join('/')+'?ref=main',{headers})).json();if(image.type!=='file')throw Error('Image file missing.');}
        latest.photos[r.id]=merged;
        const bytes=new TextEncoder().encode(JSON.stringify(latest,null,2)+'\n');let binary='';
        for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
        if(!dialog.open || await owner()!==userId)throw Error('Owner session changed.');
        await get(api+manifest,{method:'PUT',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({message:'Update photo reference metadata',branch:'main',sha:file.sha,content:btoa(binary)})});
        catalog=latest;localStorage.removeItem(draftKey);status.textContent='Published to GitHub.';show(merged);
      }finally{save.disabled=false}
    }));
    body.append(button('Save local draft',()=>guarded(()=>{localStorage.setItem(draftKey,JSON.stringify({userId,base,record:read()}));status.textContent='Metadata draft saved on this browser.'})),save);
  }
  await guarded(async()=>{catalog=checkCatalog(await (await get(manifest)).json());status.textContent='';gallery()});
}
