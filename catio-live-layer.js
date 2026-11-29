/* Vet Pharm Quest — Cat Studio layered art adapter, 2026-11-29.
   Non-destructive: the existing cat room stations, owned-cat placement, purchases,
   saves, and fallback renderer stay with reception-hallway-and-habitats.js.
   Opt-out: append ?catio=classic to the URL (or set localStorage vpqCatioVisualMode='classic').
*/
(function(){
'use strict';
const old=window.VPQ_CAT_CORNER_ART;
if(typeof old!=='function'||window.VPQ_CATIO_LIVE_LAYER)return;
const skins=[
 ['decor-cat-tree','cat_tower_classic_lavender.png'],
 ['decor-cat-tree-cloud','cat_tower_sage_cream.png'],
 ['decor-cat-tree-castle','cat_tower_pink_blossom.png'],
 ['decor-cat-tree-forest','cat_tower_rustic_woodland.png'],
 ['decor-cat-tree-moon','cat_tower_night_sky.png']
];
const q=new URLSearchParams(location.search);
function enabled(){try{return q.get('catio')!=='classic'&&localStorage.getItem('vpqCatioVisualMode')!=='classic'}catch{return q.get('catio')!=='classic'}}
function art(){
 if(!enabled())return old();
 return '<svg class="vpqWingArt vpqCatioImageRoom" viewBox="0 0 1000 500" preserveAspectRatio="none" role="img" aria-label="Cat Studio and Catio with reception doorway, window, and climbing resources">'+
 '<image href="catio_approved_base_reference.png" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" pointer-events="none"/>';
}
window.VPQ_CAT_CORNER_ART=art;
window.VPQ_CATIO_LIVE_LAYER={
 enabled,
 // Called only if existing shop inventory shows one of the already-equipped trees.
 treeArt(placed){
  if(!enabled())return null;
  const pair=skins.find(([id])=>placed.includes(id));
  if(!pair)return '';
  const src=pair[1];
  return '<image href="'+src+'" x="440" y="205" width="153" height="197" preserveAspectRatio="xMidYMax meet" pointer-events="none" aria-label="Owned cat tree decorative skin"/>';
 },
 activeTreeId(placed){return skins.find(([id])=>placed.includes(id))?.[0]||null},
 originalArt:old
};
})();