/* Necropsy Specimen Cabinet — Claude's lecture-verified layer (2026-11-28).
 * Lecture files call VPQ_ATLAS_LAYER.add('67',{id:{...}}). Fields used:
 *   gross, dx, histo, why, notes, visualClue, compare  → replace the card text (owner-published text still wins in the studio)
 *   photos: [[file, caption, prompt?], ...]            → clean lecture photos (pathology-course-photos/examN/L##/)
 *   keys:   [[file, caption], ...]                      → the owner's marked slide(s), shown after the clean photos
 *   caution: 'text'                                    → appended to notes as a ⚠️ flag for the owner to review
 *   photo files named tb-* are credited to the Zachary & McGavin textbook (4th array item = figure number)
 *   like: 'sibling-id' (+ title, species)               → create a NEW card cloned from a sibling when the lecture covers a topic with no card
 *   dup: 'other-id'                                     → hide this card as a duplicate (never hides cards with owner text/photos/drafts)
 * Stable IDs are never changed; cards are patched in place after every data file has loaded.
 */
(function(){'use strict';
const ROOT='https://raw.githubusercontent.com/amppet22-prog/Vet-Pharm-Quest-/main/pathology-course-photos/';
const EXAM=l=>{l=+l;return l>=67?7:l>=59?6:l>=50?5:l>=42?4:l>=31?3:l>=17?2:1};
const LECTURER=l=>'Dr. Andersson';
const BOOK='Zachary & McGavin, Pathologic Basis of Veterinary Disease (7th ed.)';
const pending={};let applied=false;
const TEXT=['title','species','gross','dx','histo','why','notes','visualClue','compare'];
function apply(){
 const data=window.VPQ_PATH_EXAM7_DATA;if(!Array.isArray(data))return 0;let n=0;
 for(const [lec,cards] of Object.entries(pending)){
  for(const [id,p] of Object.entries(cards)){
   let x=data.find(c=>c.id===id);
   if(!x&&p.like){const sib=data.find(c=>c.id===p.like);if(sib){x=JSON.parse(JSON.stringify(sib));x.id=id;for(const k of ['gross','dx','histo','why','notes','visualClue','compare','image','publicLecturePhotos','canonicalDuplicateOf','duplicateReason','species','mechanismSummary'])delete x[k];x.species=p.species||'';x.claudeAdded=true;x.lecture=String(lec);x.lectureAtlasId=lec+'|'+(p.title||id);x.source='Pathology Lecture '+lec;const at=data.indexOf(sib);data.splice(at+1,0,x)}}
   if(!x)continue;n++;
   if(p.dup){x.canonicalDuplicateOf=p.dup;x.duplicateReason='Same topic as '+p.dup+' (Claude atlas pass)';continue}
   let rewrote=false;
   for(const k of TEXT)if(p[k]!=null){x[k]=p[k];rewrote=true}
   if(p.caution){x.claudeCaution=p.caution;rewrote=true}
   if(rewrote){delete x.atlasUnconfirmedMorphology;delete x.atlasNoSpecificHisto;delete x.atlasNoSpecificWhy;if(p.why)delete x.mechanismSummary;x.claudeVerified='L'+lec}
   const BASE=ROOT+'exam'+EXAM(lec)+'/';const src='Lecture '+lec+' slides ('+LECTURER(lec)+')'+(+lec>=59?', owner-annotated copy':'');
   const photos=(p.photos||[]).map(f=>({asset:BASE+'L'+lec+'/'+f[0],caption:f[1],source:/^tb-/.test(f[0])?BOOK+(f[3]?', Fig. '+f[3]:''):src,studyPrompt:f[2]||''}));
   /* Marked-slide keys are kept on disk but not shown on atlas cards: the atlas is for gross/histo photos. */
     const keys=[].map(f=>({asset:BASE+'L'+lec+'/_keys/'+f[0],caption:'Your marked slide · '+f[1],source:src,studyPrompt:'Circles and handwriting are your class notes.'}));
   if(photos.length||keys.length){x.publicLecturePhotos=[...photos,...keys];if(photos[0]&&!x.image)x.image=photos[0].asset}
   if(p.slides)x.lectureSourceSlides=p.slides;
  }
 }
 applied=true;
 /* Hook for add-on modules (e.g. pathology-external-photos.js) that append to cards after each pass. */
 for(const f of (window.VPQ_ATLAS_AFTER_APPLY||[])){try{f()}catch(e){}}
 return n;
}
function add(lec,cards){pending[lec]=Object.assign(pending[lec]||{},cards);if(applied&&!window.VPQ_ATLAS_BUNDLE_LOADING)apply()}
window.VPQ_ATLAS_LAYER={add,apply,pending:()=>pending};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else setTimeout(apply,0);
window.addEventListener('load',apply);
})();
