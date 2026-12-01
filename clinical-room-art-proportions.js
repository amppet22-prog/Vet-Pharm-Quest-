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
 '#stage[data-room="surgery"],#stage[data-room="treatment"]{height:auto!important;min-height:0!important;max-height:none!important}',
 '#stage[data-room="surgery"]{aspect-ratio:1672/941!important}',
 '#stage[data-room="treatment"]{aspect-ratio:1671/941!important}',
 // Pharmacy fits its own approved art in a compact viewport; do not override that aspect ratio.
 // Keep the complete approved image visible, not squeezed horizontally.
 '#stage[data-room="surgery"] .vpqClinicalApprovedBg,#stage[data-room="treatment"] .vpqClinicalApprovedBg{object-fit:contain!important}',
 // The old five visible station captions clutter the lower edge of surgery.
 // Keep their transparent buttons, pointer access, and E-key action mapping.
 '#stage[data-room="surgery"] #vpqSpecHits .vpqSpecHit>span{display:none!important}',
 '#stage[data-room="surgery"] #vpqSpecHits .vpqSpecHit{border:1px solid transparent!important;box-shadow:none!important}',
 '#stage[data-room="surgery"] #vpqSpecHits .vpqSpecHit:hover,#stage[data-room="surgery"] #vpqSpecHits .vpqSpecHit:focus-visible,#stage[data-room="surgery"] #vpqSpecHits .vpqSpecHit.vpqSpecNear{border:1.5px solid rgba(255,255,255,.86)!important;outline:none!important;box-shadow:0 0 0 1px rgba(110,103,144,.15)!important;background:rgba(255,255,255,.045)!important}',
 // The five surgery action buttons should be invisible over the artwork,
 // not drawn as blank white panels. Preserve their click geometry and keyboard routes.
 '#stage[data-room="surgery"] #vpqSpecHits .vpqSpecHit{appearance:none!important;background:transparent!important;background-image:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;color:transparent!important}',
 '#stage[data-room="surgery"] #vpqSpecHits .vpqSpecHit>span{display:none!important;visibility:hidden!important}',
 // Treatment must use the same low-noise affordance even when styles are loaded out of order.
 '#stage[data-room="treatment"] #vpq25Hotspots .vpq25Hit>span{display:none!important}',
 '#stage[data-room="treatment"] #vpq25Hotspots .vpq25Hit{appearance:none!important;background:transparent!important;box-shadow:none!important;border:1px solid transparent!important;backdrop-filter:none!important}',
 '#stage[data-room="treatment"] #vpq25Hotspots .vpq25Hit:hover,#stage[data-room="treatment"] #vpq25Hotspots .vpq25Hit:focus-visible,#stage[data-room="treatment"] #vpq25Hotspots .vpq25Hit.vpq25Near{background:rgba(255,255,255,.045)!important;border:1.5px solid rgba(255,255,255,.86)!important;outline:none!important;box-shadow:0 0 0 1px rgba(110,103,144,.14)!important}',
 '#stage[data-room="treatment"] #vpq25Hotspots .vpq25Hit:after{display:none!important}',
 // Leave the five shared walking / interact controls under the room untouched.
].join('');
document.head.appendChild(style);
window.VPQ_CLINICAL_ART_PROPORTIONS={version:'20261201-v4',rooms:['surgery','treatment','pharmacy']};
})();