/* Read-only content assignment and release validation; no publication or storage side effects. */
(function(root){
'use strict';
const modes=new Set(['bug-battles','pathology-pursuit','pharma-fighters']);
const text=v=>typeof v==='string'&&v.trim().length>0;
const norm=v=>String(v).normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
const tuple=(...v)=>JSON.stringify(v);
function validate({questions=[],assignments=[],bosses=[],encounters=[]}={},engine){
 const errors=[],warnings=[],qmap=new Map(),bmap=new Map(),seen=new Set(),fingerprints=new Map(),coverage=new Map(),emap=new Set();
 const issue=(list,code,id,message)=>list.push({code,id,message});
 const error=(...v)=>issue(errors,...v),warn=(...v)=>issue(warnings,...v);
 for(const b of bosses){
  if(!b||!text(b.id)||bmap.has(b.id)){error('boss-id',b?.id,'Missing or duplicate boss ID');continue}
  bmap.set(b.id,b);coverage.set(b.id,0);
  if(!b.artPath||b.assetStatus!=='verified')warn('asset-pending',b.id,'Approved artwork not verified');
 }
 for(const q of questions){
  if(!q||!text(q.id)||qmap.has(q.id)){error('question-id',q?.id,'Missing or duplicate canonical question ID');continue}
  qmap.set(q.id,q);
  try{engine.validate({id:'validation',revision:'1',bossId:'validation',mode:'bug-battles',hp:20,questions:[q]});}
  catch(e){error('question-invalid',q.id,e.message);continue}
  const fp=norm(q.prompt);if(fingerprints.has(fp))warn('duplicate-prompt',q.id,'Same normalized prompt as '+fingerprints.get(fp));else fingerprints.set(fp,q.id);
  const labels=q.choices.map(c=>norm(c.text));if(new Set(labels).size!==labels.length)error('duplicate-choice-text',q.id,'Answer choices must be distinguishable');
  if(q.reviewStatus!=='approved')warn('question-draft',q.id,'Question requires educational review');
 }
 const assigned=new Set();
 for(const a of assignments){
  if(!a||!text(a.questionId)||!text(a.bossId)||!text(a.mode)){error('assignment-invalid',null,'Assignment requires question, boss and mode');continue}
  const key=tuple(a.questionId,a.bossId,a.mode);
  if(seen.has(key)){error('assignment-duplicate',key,'Duplicate assignment');continue}seen.add(key);
  const q=qmap.get(a.questionId),b=bmap.get(a.bossId);
  if(!q||!b){error('assignment-orphan',key,'Unknown question or boss');continue}
  if(b.archived){error('assignment-archived',key,'Boss is archived');continue}
  if(!modes.has(a.mode)){error('mode-unsupported',key,'This mode requires a separate reviewed format adapter');continue}
  if(a.mode!==b.mode&&!(Array.isArray(b.compatibleModes)&&b.compatibleModes.includes(a.mode))){error('mode-incompatible',key,'Boss does not support this game');continue}
  assigned.add(q.id);coverage.set(b.id,coverage.get(b.id)+1);
 }
 for(const q of qmap.values())if(!assigned.has(q.id))warn('question-unassigned',q.id,'No valid game assignment');
 for(const [id,count] of coverage)if(!count&&!bmap.get(id).archived)warn('boss-empty',id,'No assigned questions');
 for(const e of encounters){
  if(!e||!text(e.id)||emap.has(e.id)){error('encounter-id',e?.id,'Missing or duplicate encounter ID');continue}emap.add(e.id);
  const boss=bmap.get(e.bossId);
  if(!boss||boss.archived){error('encounter-boss',e.id,'Unknown or archived boss');continue}
  if(!Array.isArray(e.questionIds)||new Set(e.questionIds).size!==e.questionIds.length){error('encounter-questions',e.id,'Missing or duplicate question references');continue}
  const qs=e.questionIds.map(id=>qmap.get(id));
  for(const id of e.questionIds)if(!seen.has(tuple(id,e.bossId,e.mode)))error('encounter-unassigned',e.id,'Question not assigned: '+id);
  try{engine.validate({...e,questions:qs});}catch(err){error('encounter-invalid',e.id,err.message)}
  if(e.reviewStatus!=='approved')warn('encounter-draft',e.id,'Encounter requires review');
 }
 return {valid:errors.length===0,releaseReady:errors.length===0&&warnings.length===0,errors,warnings,coverage:[...coverage].map(([bossId,count])=>({bossId,count}))};
}
function fromPilots(pilots,bosses){
 const questions=[],assignments=[],encounters=[];
 for(const cfg of Object.values(pilots)){
  for(const q of cfg.questions){questions.push({...q,reviewStatus:cfg.reviewStatus});assignments.push({questionId:q.id,bossId:cfg.bossId,mode:cfg.mode})}
  const {questions:qs,...meta}=cfg;encounters.push({...meta,questionIds:qs.map(q=>q.id)});
 }
 return {questions,assignments,bosses,encounters};
}
const api=Object.freeze({validate,fromPilots});
if(typeof module==='object'&&module.exports)module.exports=api;else root.VPQArcadeContentValidation=api;
})(typeof globalThis==='object'?globalThis:this);
