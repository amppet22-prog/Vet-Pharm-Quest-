/* Vet Pharm Quest: preserve approved room art proportions and declutter surgery.
 * Keeps all existing clickable surgery targets, E-key actions and room controls.
 * Do not stretch approved art from its native composition into a 2.3:1 viewport.
 */
(function(){
'use strict';
if(document.getElementById('vpq-clinical-art-proportions-v1'))return;
const style=document.createElement('style');
style.id='vpq-clinical-art-proportions-v1';
style.textContent=[
 // These native aspect ratios match the approved backgrounds in main.
 '#stage[data-room="surgery"],#stage[data-room="treatment"],#stage[data-room="pharmacy"]{height:auto!important;min-height:0!important;max-height:none!important}',
 '#stage[data-room="surgery"]{aspect-ratio:1672/941!important}',
 '#stage[data-room="treatment"]{aspect-ratio:1671/941!important}',
 '#stage[data-room="pharmacy"]{aspect-ratio:1447/1087!important}',
 // Keep the complete approved image visible, not squeezed horizontally.
 '#stage[data-room="surgery"] .vpqClinicalApprovedBg,#stage[data-room="treatment"] .vpqClinicalApprovedBg,#stage[data-room="pharmacy"] .vpqApprovedPharmacyBg{object-fit:contain!important}',
 // The old five visible station captions clutter the lower edge of surgery.
 // Keep their transparent buttons, pointer access, and E-key action mapping.
 '#stage[data-room="surgery"] #vpqSpecHits .vpqSpecHit>span{display:none!important}',
 '#stage[data-room="surgery"] #vpqSpecHits .vpqSpecHit{border:1px solid transparent!important;box-shadow:none!important}',
 '#stage[data-room="surgery"] #vpqSpecHits .vpqSpecHit:hover,#stage[data-room="surgery"] #vpqSpecHits .vpqSpecHit:focus-visible{outline:2px solid #d9b66e!important;outline-offset:-2px!important;background:#fff8bd1b!important}',
 // Leave the five shared walking / interact controls under the room untouched.
].join('');
document.head.appendChild(style);
window.VPQ_CLINICAL_ART_PROPORTIONS={version:'20261130-v1',rooms:['surgery','treatment','pharmacy']};
})();