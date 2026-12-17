/* Final Mastery · Visual mastery: tags a curated set of lecture-photo questions
 * (pathology-exam1..7-photo-questions.js) with category 'visual' so the Final
 * "Visual mastery" filter includes them. IDs, options, answers and progress keys
 * are unchanged; only category/difficulty (and, for a few L1–30 items, generalTopic) are added. Lectures the Final scope
 * excludes (43, 77, 78, 79) are not tagged.
 */
(function(){'use strict';
const PICKS=['e1-5-01','e1-5-05','e1-8-07','e1-8-09','e1-8-14','e1-10-05','e1-11-01','e1-13-06','e1-13-08','e1-15-03','e1-15-04',
'e2-23-01','e2-25-02','e2-25-05','e2-25-07','e2-26-03','e2-27-03','e2-29-01','e2-30-02',
'e3-32-06','e3-32-09','e3-33-01','e3-34-01','e3-36-01','e3-38-03','e3-38-06','e3-39-01','e3-39-02','e3-40-01',
'e4-42-02','e4-42-06','e4-44-09','e4-44-10','e4-45-04','e4-45-08','e4-46-04','e4-47-01','e4-47-02','e4-48-01','e4-49-10','e4-49-13',
'e5-50-01','e5-51-01','e5-51-06','e5-51-14','e5-52-03','e5-52-08','e5-55-03','e5-55-04','e5-57-01','e5-57-05','e5-58-04',
'e6-59-02','e6-61-05','e6-62-04','e6-62-05','e6-63-01','e6-63-06','e6-64-02','e6-64-04','e6-65-01','e6-65-06','e6-66-01',
'e7-67-03','e7-67-04','e7-68-01','e7-71-01','e7-72-01','e7-72-06','e7-73-05','e7-73-08','e7-74-02','e7-74-04','e7-74-07','e7-75-02','e7-75-06','e7-76-09','e7-76-12'];
const IDS=new Set(PICKS.map(x=>'photo-'+x));
const TAG={category:'visual',difficulty:'Applied',visualMastery:true};
// L1–30 questions count toward the Final only with a general-pathology topic (generalTopics in pathology-final-mode.js).
const GENERAL={'photo-e1-5-01':'death','photo-e1-5-05':'death','photo-e1-10-05':'hemodynamics','photo-e1-11-01':'hemostasis','photo-e1-13-06':'hemostasis','photo-e1-13-08':'hemostasis','photo-e1-15-03':'hemodynamics','photo-e1-15-04':'hemodynamics','photo-e2-23-01':'inflammation','photo-e2-30-02':'neoplasia'};
function tagList(list){let n=0;for(const q of list||[])if(q&&IDS.has(q.id)&&q.category!=='visual'){Object.assign(q,TAG);if(GENERAL[q.id]&&!q.generalTopic)q.generalTopic=GENERAL[q.id];n++}return n}
function run(){let n=0;
 // Source objects (copied into lessons by each photo file's apply()).
 for(let e=1;e<=7;e++){const src=window['VPQ_PATH_EXAM'+e+'_PHOTO_QUESTIONS'];if(src)for(const list of Object.values(src.questions||{}))n+=tagList(list)}
 // Copies already placed in lecture-learn pages or the MCQ center's extra registry.
 const pages=[...Object.values(window.VPQ_PATH_LECTURE_LEARN||{}).map(l=>l?.sections||[]),...Object.values(window.VPQ_PATH_EXTRA_MCQ||{})];
 for(const sections of pages)for(const s of sections)if(s&&s.id==='lecture-photo-id')n+=tagList(s.practiceQuestions);
 return n}
window.VPQ_PATH_PHOTO_VISUAL_MASTERY={ids:[...IDS],count:IDS.size,run};
run();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(run,0));else setTimeout(run,0);
window.addEventListener('load',()=>setTimeout(run,0));
})();
