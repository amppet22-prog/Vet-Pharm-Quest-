/* Published arcade overrides are separate from generated curriculum and player saves. */
(function(root){'use strict';
const path='arcade/content/owner-published.json',empty=()=>({version:1,records:{}}),copy=x=>JSON.parse(JSON.stringify(x));
let manifest=empty(),pending=null,last=0;
const tiers={Basic:10,Applied:20,Advanced:35},str=x=>typeof x==='string'&&x.trim().length>0;
function validate(type,r){
 if(!r||!str(r.id)||!/^[-a-zA-Z0-9_:]+$/.test(r.id))throw Error('Invalid record ID');
 if(type==='drug'){if(![1,2].includes(r.exam)||!['topic','name','group','mechanism','indication','safety'].every(k=>str(r[k])))throw Error('Complete every drug profile field');return true;}
 if(type==='mechanism'){const base=root.VPQMechanismBattles?.scenarios.find(s=>s.id===r.id);if(!base||!str(r.title)||!str(r.clue)||!Object.hasOwn(tiers,r.difficulty))throw Error('Invalid mechanism scenario');if(base.stages&&(!Array.isArray(r.stagePrompts)||r.stagePrompts.length!==base.stages.length||!r.stagePrompts.every(str)))throw Error('Complete every stage prompt');return true;}
 if(!['boss','cabinet'].includes(type)||!str(r.prompt)||!Object.hasOwn(tiers,r.difficulty)||!Array.isArray(r.choices)||r.choices.length!==4)throw Error('Question requires a prompt, difficulty and four choices');
 if(new Set(r.choices.map(c=>String(c.text).trim().toLowerCase())).size!==4||!r.choices.every(c=>str(c.text)&&str(c.rationale)))throw Error('Provide four unique answers and individual rationales');
 if(r.choices.filter(c=>type==='boss'?c.grade==='best':c.correct===true).length!==1)throw Error('Exactly one best answer is required');
 if(type==='boss'&&(new Set(r.choices.map(c=>c.id)).size!==4||!r.choices.every(c=>str(c.id)&&['best','partial','incorrect','harmful'].includes(c.grade))))throw Error('Invalid choice identities or grades');
 if(type==='cabinet'&&!str(r.topic))throw Error('Topic is required');return true;
}
function apply(){for(const entry of Object.values(manifest.records||{})){try{const {type,parent,record:r}=entry;validate(type,r);
 if(type==='boss'){const c=root.VPQArcadePilots?.[parent];if(!c)continue;const i=c.questions.findIndex(q=>q.id===r.id);if(i<0)c.questions.push(copy(r));else c.questions[i]={...c.questions[i],...copy(r)};c.hp=c.questions.reduce((n,q)=>n+tiers[q.difficulty||'Applied'],0);}
 else if(type==='cabinet'){const a=root.VPQCabinetContent?.[parent];if(!a)continue;const i=a.findIndex(q=>q.id===r.id);if(i<0)a.push(copy(r));else a[i]={...a[i],...copy(r)};}
 else if(type==='drug'){const a=root.VPQDrugMatchContent?.drugs;if(!a)continue;const i=a.findIndex(q=>q.id===r.id);if(i>=0)Object.assign(a[i],copy(r));else if(!Object.isFrozen(a))a.push(copy(r));}
 else if(type==='mechanism'){const s=root.VPQMechanismBattles?.scenarios.find(q=>q.id===r.id);if(!s)continue;s.title=r.title;s.clue=r.clue;s.difficulty=r.difficulty;if(s.stages)s.stages.forEach((t,i)=>t.prompt=r.stagePrompts[i]);}
 }catch(e){console.warn('Skipped invalid arcade owner record',entry?.record?.id,e.message);}}}
 async function load(force=false){if(pending)return pending;if(!force&&Date.now()-last<60000){apply();return manifest;}pending=(async()=>{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),5000);try{const res=await fetch(path,{cache:'no-cache',signal:ctl.signal});if(!res.ok)throw Error('Published arcade records unavailable');const m=await res.json();if(m.version!==1||!m.records||Array.isArray(m.records)||typeof m.records!=='object')throw Error('Invalid published arcade manifest');manifest=m;last=Date.now();}catch(e){console.warn(e.message);}finally{clearTimeout(t);}apply();return manifest;})();try{return await pending;}finally{pending=null;}}
 function accept(m){manifest=copy(m);last=Date.now();apply();}
 root.VPQArcadeOwnerContent={path,validate,load,apply,accept,get:()=>copy(manifest)};
})(typeof globalThis==='object'?globalThis:this);
