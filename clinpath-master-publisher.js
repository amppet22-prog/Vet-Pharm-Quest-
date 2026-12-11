/* Master Study owner publisher: public JSON overlay, private draft until explicit publish. */
window.VPQ_MASTER_PUBLISHER=(function(){
'use strict';
const OWNER='amppet22-prog',REPO='Vet-Pharm-Quest-',FILE='clinpath-master-published.json',API='https://api.github.com/repos/'+OWNER+'/'+REPO+'/contents/';
let records={},ready=false,cyRecords={},cyCaptions={},ohRecords={},ohSessionRecords={};
const OHFILE='one-health-final-published.json';
const PARAFILE='parasitology-master-published.json';
let paraRecords={},paraSessionRecords={};
async function loadParasitology(){try{const r=await fetch('./'+PARAFILE+'?v='+Date.now(),{cache:'no-store'});if(r.ok){const x=await r.json();if(x?.cards&&typeof x.cards==='object'&&!Array.isArray(x.cards))paraRecords={...x.cards,...paraSessionRecords}}}catch(e){console.warn('Parasitology published corrections unavailable',e)}return paraRecords}
function parasitology(){return paraRecords}
const CYFILE='clinpath-cytology-published.json';
const validId=id=>/^[a-zA-Z0-9-]{2,90}$/.test(String(id||''));
const enc=text=>{const bytes=new TextEncoder().encode(text);let raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(raw)};
const dec=text=>new TextDecoder().decode(Uint8Array.from(atob(text.replace(/\s/g,'')),c=>c.charCodeAt(0)));
async function load(){
 try{const r=await fetch('./'+FILE+'?v='+Date.now(),{cache:'no-store'});if(r.ok){const x=await r.json();if(x&&x.cards&&typeof x.cards==='object'&&!Array.isArray(x.cards))records=x.cards}}
 catch(e){console.warn('Master Study published questions unavailable; using built-in questions.',e)}
 ready=true;return records;
}
async function loadCytology(){try{const r=await fetch('./'+CYFILE+'?v='+Date.now(),{cache:'no-store'});if(r.ok){const x=await r.json();if(x?.cards&&typeof x.cards==='object'&&!Array.isArray(x.cards))cyRecords=x.cards;if(x?.captions&&typeof x.captions==='object'&&!Array.isArray(x.captions))cyCaptions=x.captions}}catch(e){console.warn('Cytology published questions unavailable',e)}return cyRecords}
async function loadOneHealth(){for(const url of ['https://raw.githubusercontent.com/'+OWNER+'/'+REPO+'/main/'+OHFILE+'?v='+Date.now(),'./'+OHFILE+'?v='+Date.now()]){try{const r=await fetch(url,{cache:'no-store'});if(!r.ok)continue;const x=await r.json();if(x?.cards&&typeof x.cards==='object'&&!Array.isArray(x.cards)){ohRecords={...x.cards,...ohSessionRecords};break}}catch(e){console.warn('One Health published questions unavailable at source',e)}}return ohRecords}
function oneHealth(){return ohRecords}
function cytology(){return cyRecords}
function cytologyCaptions(){return cyCaptions}
function all(){return records}
function isReady(){return ready}
async function request(path,token,method,payload,allowMissing=false){
 const r=await fetch(path.startsWith('https://')?path:API+path,{method:method||'GET',headers:{'Accept':'application/vnd.github+json','Authorization':'Bearer '+token,'X-GitHub-Api-Version':'2022-11-28',...(payload?{'Content-Type':'application/json'}:{})},...(payload?{body:JSON.stringify(payload)}:{})});
 if(allowMissing&&r.status===404)return null;
 if(!r.ok){let message='HTTP '+r.status;try{message=(await r.json()).message||message}catch{}throw Error(message)}
 return r.json();
}

const PHOTOFILE='media-library/catalog.json';
const GIT='https://api.github.com/repos/'+OWNER+'/'+REPO+'/git/';
async function readPhotoCatalog(token,head){
 const meta=await request(PHOTOFILE+'?ref='+head,token);
 if(!meta?.sha)throw Error('Photo catalog SHA unavailable.');
 let data;
 if(meta.content&&meta.encoding==='base64')data=JSON.parse(dec(meta.content));
 else{const response=await fetch(API+PHOTOFILE+'?ref='+head,{headers:{Accept:'application/vnd.github.raw+json',Authorization:'Bearer '+token,'X-GitHub-Api-Version':'2022-11-28'}});if(!response.ok)throw Error('Cannot read canonical photo catalog: HTTP '+response.status);data=await response.json()}
 if(data?.schemaVersion!==1||!data.photos||Array.isArray(data.photos))throw Error('Invalid canonical photo catalog.');
 return {sha:meta.sha,data};
}
async function registerParaAssociation(token,item,record,progress,head){
 const path=record.photo.startsWith('./')?record.photo.slice(2):'';
 if(!path)return;
 progress('Validating registered photo and updating its canonical association…');
 const {data}=await readPhotoCatalog(token,head);
 const matches=Object.entries(data.photos).filter(([id,p])=>p.path===path&&p.id===id);
 if(matches.length!==1)throw Error('Select a uniquely registered photo in the Master Photo Reference Bank.');
 const [id,photo]=matches[0];
 if(item.photoId&&item.photoId!==id)throw Error('Photo ID and path do not match. Re-select the photograph.');
 if(item.photoChanged&&(!record.photoCredit||!record.photoRights))throw Error('Confirm attribution and reuse permission.');
 record.photoId=id;
 // Preserve previous associations as historical references; do not remove other contributors' usage.
 const usage=Array.isArray(photo.usedIn)?photo.usedIn:[];
 const association={file:PARAFILE,questionId:item.id};
 if(usage.some(u=>u.file===association.file&&u.questionId===association.questionId))return;
 photo.usedIn=[...usage,association];
 // GitHub rejects stale SHA. A concurrent update must be reloaded, never overwritten.
 return {path:PHOTOFILE,mode:'100644',type:'blob',content:JSON.stringify(data,null,2)+'\n'};
}



function parseParaUpload(value){
 const m=String(value||'').match(/^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/);
 if(!m||m[2].length%4!==0)throw Error('Choose a valid PNG, JPEG or WebP image.');
 const raw=atob(m[2]);if(raw.length>350000||raw.length<12)throw Error('Image must be between 12 bytes and 350 KB.');
 const b=i=>raw.charCodeAt(i);
 const valid=m[1]==='png'?raw.slice(0,8)==='\x89PNG\r\n\x1a\n':m[1]==='jpeg'?b(0)===255&&b(1)===216&&b(2)===255:raw.slice(0,4)==='RIFF'&&raw.slice(8,12)==='WEBP';
 if(!valid)throw Error('Image bytes do not match the declared file type.');
 return {base64:m[2],extension:m[1]==='jpeg'?'jpg':m[1]};
}
async function stageParaUpload(token,head,item,record,progress){
 const img=parseParaUpload(record.photo);
 if(!record.photoCredit||!record.photoRights||!String(item.photoDescription||'').trim()||!String(item.photoType||'').trim())throw Error('New photographs require credit, reuse permission, specimen description and photo type.');
 progress('Preparing new photograph and canonical registration…');
 const blob=await request(GIT+'blobs',token,'POST',{content:img.base64,encoding:'base64'});
 if(!/^[a-f0-9]{40}$/.test(blob?.sha||''))throw Error('Image blob creation failed.');
 const {data}=await readPhotoCatalog(token,head);
 const path='parasitology-photos/'+blob.sha+'.'+img.extension;
 const matches=Object.entries(data.photos).filter(([id,p])=>p.path===path&&p.id===id);
 if(matches.length>1)throw Error('Duplicate canonical photo path; reconcile catalog before publishing.');
 let id,photo;
 if(matches.length){[id,photo]=matches[0];}
 else{
  id='photo:'+path;
  if(data.photos[id])throw Error('Canonical photo ID collision.');
  photo={id,path,course:['Parasitology'],species:String(item.photoSpecies||'').split(/[,;]+/).map(s=>s.trim()).filter(Boolean).slice(0,12),bodySystem:[],organ:[],disease:[],diseaseProcess:[],morphologicDiagnosis:[],etiology:[],photoType:String(item.photoType).trim().slice(0,100),lecture:[record.lecture],exam:[],source:[record.photoCredit],tags:['owner-upload','parasitology'],verification:'owner-identified',usedIn:[],title:String(item.photoDescription).trim().slice(0,200),description:String(item.photoDescription).trim().slice(0,2000),reuseTerms:record.photoRights,sourceUrl:record.sourceUrl||undefined};
  data.photos[id]=photo;
 }
 const usage=Array.isArray(photo.usedIn)?photo.usedIn:[];
 if(!usage.some(u=>u.file===PARAFILE&&u.questionId===item.id))photo.usedIn=[...usage,{file:PARAFILE,questionId:item.id}];
 record.photo='./'+path;record.photoId=id;record.photoRequired=true;
 return [{path,mode:'100644',type:'blob',sha:blob.sha},{path:PHOTOFILE,mode:'100644',type:'blob',content:JSON.stringify(data,null,2)+'\n'}];
}

async function publishParaAtomic(token,head,parsed,item,record,progress){
 const edits=[];
 if(record.photo.startsWith('data:'))edits.push(...await stageParaUpload(token,head,item,record,progress));
 else{const association=await registerParaAssociation(token,item,record,progress,head);if(association)edits.push(association);}
 parsed.cards[item.id]=record;
 edits.push({path:PARAFILE,mode:'100644',type:'blob',content:JSON.stringify(parsed,null,2)+'\n'});
 progress('Preparing atomic question and catalog commit…');
 const parent=await request(GIT+'commits/'+head,token);
 if(!parent?.tree?.sha)throw Error('Main branch tree unavailable.');
 const tree=await request(GIT+'trees',token,'POST',{base_tree:parent.tree.sha,tree:edits});
 if(!tree?.sha)throw Error('GitHub tree creation failed.');
 const commit=await request(GIT+'commits',token,'POST',{message:'Publish Parasitology card '+item.id,tree:tree.sha,parents:[head]});
 if(!commit?.sha)throw Error('GitHub commit creation failed.');
 // Non-force update rejects a competing commit after the pinned snapshot.
 await request(GIT+'refs/heads/main',token,'PATCH',{sha:commit.sha,force:false});
 return record;
}

async function publish(token,item,progress=()=>{},target='master'){
 const isCy=target==='cytology',isOH=target==='one-health',isPara=target==='parasitology',file=isPara?PARAFILE:isOH?OHFILE:isCy?CYFILE:FILE;
 if(!token)throw Error('GitHub publishing token required.');
 if(!validId(item?.id))throw Error('Invalid study card ID.');
 if(typeof item?.q!=='string'||!item.q.trim())throw Error('Question text is required.');
 const options=Array.isArray(item.options)?item.options.filter(v=>typeof v==='string'&&v.trim()).slice(0,6):[];
 const correct=Number(item.correct)||0;
 if(isPara&&(options.length!==4||new Set(options).size!==4||!Number.isInteger(Number(item.correct))||Number(item.correct)<0||Number(item.correct)>3||!String(item.lecture||'').trim()||!String(item.why||'').trim()))throw Error('Parasitology requires four distinct answers, a valid correct answer, lecture and rationale.');
 if(isPara&&item.photoChanged&&item.photo&&(!String(item.photoCredit||'').trim()||!String(item.photoRights||'').trim()))throw Error('Provide image credit and reuse permission before publishing a replacement.');
 if(isPara&&/^data:/i.test(String(item.photo||'')))parseParaUpload(item.photo);
 if(options.length&&(options.length<2||correct<0||correct>=options.length))throw Error('Provide valid multiple-choice answers and a correct option.');
 if(!options.length&&!String(item.back||'').trim())throw Error('A flashcard answer is required.');
 progress('Checking repository ownership…');
 const profile=await request('https://api.github.com/user',token);
 if(profile?.login?.toLowerCase()!==OWNER.toLowerCase())throw Error('Only the GitHub repository owner can publish.');
 const head=isPara?(await request(GIT+'ref/heads/main',token))?.object?.sha:null;
 if(isPara&&!/^[a-f0-9]{40}$/.test(head||''))throw Error('Unable to pin current main branch.');
 const current=await request(file+(isPara?'?ref='+head:''),token,'GET',null,true);
 if(isPara&&current&&!current.content)throw Error('Published manifest cannot be read safely.');
 const parsed=current?.content?JSON.parse(dec(current.content)):{version:1,cards:{}};
 if(!parsed.cards||typeof parsed.cards!=='object'||Array.isArray(parsed.cards))throw Error('Published manifest is not valid.');
 const record={id:item.id,topic:String(item.topic||'General').slice(0,120),q:item.q.trim().slice(0,5000),back:String(item.back||'').slice(0,8000),why:String(item.why||'').slice(0,12000),source:String(item.source||'Custom study card').slice(0,250),exams:Array.isArray(item.exams)?item.exams.filter(v=>typeof v==='string').slice(0,10):['5'],options,correct};
 let photo=String(isPara&&!item.photoChanged&&parsed.cards[item.id]?.photo!==undefined?parsed.cards[item.id].photo:item.photo||'').trim();
 if(!isPara&&/^data:image\/(?:png|jpeg|webp);base64,/.test(photo)){
  const match=photo.match(/^data:image\/(png|jpeg|webp);base64,(.+)$/);
  const ext=match[1]==='jpeg'?'jpg':match[1],bytes=match[2].length*0.75;
  if(bytes>600000)throw Error('Photo exceeds 600 KB publishing limit. Reduce size or use a hosted HTTPS image.');
  const path='master-study-photos/'+item.id+'.'+ext;
  progress('Uploading study image…');
  const prior=await request(path,token,'GET',null,true);
  await request(path,token,'PUT',{message:'Publish Master Study photo '+item.id,content:match[2],...(prior?.sha?{sha:prior.sha}:{}),branch:'main'});
  photo='./'+path;
 }
 if(photo&&!(isPara&&photo.startsWith('data:'))&&!photo.startsWith('./master-study-photos/')&&!/^https:\/\//i.test(photo)&&!(isPara&&/^\.\/[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_.-]+)+\.(?:jpg|jpeg|png|webp)$/i.test(photo)&&!photo.includes('..',2)))throw Error('Only HTTPS image URLs or uploaded images can be published.');
 record.photo=photo;
 if(isPara){record.lecture=String(item.lecture).slice(0,160);record.recallPrompt=String(item.recallPrompt||'').slice(0,5000);record.sourceUrl=/^https:\/\//i.test(String(item.sourceUrl||''))?String(item.sourceUrl).slice(0,1500):'';record.photoCredit=String(item.photoCredit||parsed.cards[item.id]?.photoCredit||'').slice(0,500);record.photoRights=String(item.photoRights||parsed.cards[item.id]?.photoRights||'').slice(0,500);record.photoRequired=!!photo;record.exams=[];record.subject='Parasitology';record.ns='pathogen';record.difficulty=[1,2,3,4].includes(Number(item.difficulty))?Number(item.difficulty):null;record.hidden=item.hidden===true;record.created=item.created===true||parsed.cards[item.id]?.created===true;if(record.created&&!/^para-owner-[a-z0-9-]{8,70}$/.test(item.id))throw Error('Invalid owner-created question ID.');}
 if(isOH){record.recallPrompt=String(item.recallPrompt||'').slice(0,5000);record.clinicalRelevance=String(item.clinicalRelevance||'').slice(0,12000);record.difficulty=[1,2,3,4].includes(Number(item.difficulty))?Number(item.difficulty):null;record.includePhoto=item.includePhoto!==false;record.disease=String(item.disease||'').slice(0,150);record.objective=String(item.objective||'').slice(0,150);record.lecture=String(item.lecture||'OH3 Final');record.type=options.length?'mc':'recall';record.answer=correct;record.supplemental=item.supplemental===true;record.classmate=item.classmate===true;}

 if(isCy){record.skill=String(item.skill||'extra');record.originalId=String(item.originalId||'')}else if(item.skill)record.skill=String(item.skill).slice(0,40);
 if(Array.isArray(item.answers)){const ans=item.answers.filter(v=>typeof v==='string'&&options.includes(v)).slice(0,6);if(ans.length>1)record.answers=ans}
 if(isPara){await publishParaAtomic(token,head,parsed,item,record,progress);paraRecords[item.id]=record;paraSessionRecords[item.id]=record;return record;}
 parsed.cards[item.id]=record;
 progress('Publishing question updates to GitHub…');
 await request(file,token,'PUT',{message:'Publish '+(isPara?'Parasitology':isOH?'One Health Final': 'Clinical Pathology Master Study')+' card '+item.id,content:enc(JSON.stringify(parsed,null,2)+'\n'),...(current?.sha?{sha:current.sha}:{}),branch:'main'});
 if(isPara){paraRecords[item.id]=record;paraSessionRecords[item.id]=record;}else if(isOH){ohRecords[item.id]=record;ohSessionRecords[item.id]=record;}else if(isCy)cyRecords[item.id]=record;else{records[item.id]=record;ready=true;}
 return record;
}
/* Owner-named cytology lesson photos: stored beside the cards in the cytology manifest. */
async function publishCaption(token,file,caption,progress=()=>{}){
 if(!token)throw Error('GitHub publishing token required.');
 if(!/^img\/[A-Za-z0-9._-]{3,80}$/.test(String(file||'')))throw Error('Invalid photo reference.');
 const text=String(caption||'').trim().slice(0,240);if(!text)throw Error('Caption is required.');
 progress('Checking repository ownership…');
 const profile=await request('https://api.github.com/user',token);
 if(profile?.login?.toLowerCase()!==OWNER.toLowerCase())throw Error('Only the GitHub repository owner can publish.');
 const current=await request(CYFILE,token,'GET',null,true);
 const parsed=current?.content?JSON.parse(dec(current.content)):{version:1,cards:{}};
 if(!parsed.cards||typeof parsed.cards!=='object'||Array.isArray(parsed.cards))throw Error('Published manifest is not valid.');
 parsed.captions=parsed.captions&&typeof parsed.captions==='object'&&!Array.isArray(parsed.captions)?parsed.captions:{};
 parsed.captions[file]=text;
 progress('Publishing caption to GitHub…');
 await request(CYFILE,token,'PUT',{message:'Publish cytology photo caption '+file,content:enc(JSON.stringify(parsed,null,2)+'\n'),...(current?.sha?{sha:current.sha}:{}),branch:'main'});
 cyCaptions[file]=text;return text;
}
return Object.freeze({load,all,isReady,publish,loadCytology,cytology,cytologyCaptions,publishCaption,loadOneHealth,oneHealth,loadParasitology,parasitology});
})();
