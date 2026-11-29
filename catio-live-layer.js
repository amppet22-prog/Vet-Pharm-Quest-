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
 ['decor-cat-tree-moon','cat_tower_night_sky.png'],
 ['catio-tower-lavender','cat_tower_classic_lavender.png'],
 ['catio-tower-sage','cat_tower_sage_cream.png'],
 ['catio-tower-pink','cat_tower_pink_blossom.png'],
 ['catio-tower-teal','cat_tower_teal_oasis.png'],
 ['catio-tower-woodland','cat_tower_rustic_woodland.png'],
 ['catio-tower-night','cat_tower_night_sky.png'],
 ['catio-tower-autumn','cat_tower_autumn_harvest.png'],
 ['catio-tower-rainbow','cat_tower_rainbow_pride.png']
];
const q=new URLSearchParams(location.search);
const visualKey='vpqCatioTowerPreviewSkin_v1';
const allSkins=[
 ['Classic Lavender','cat_tower_classic_lavender.png'],['Sage & Cream','cat_tower_sage_cream.png'],
 ['Pink Blossom','cat_tower_pink_blossom.png'],['Teal Oasis','cat_tower_teal_oasis.png'],
 ['Rustic Woodland','cat_tower_rustic_woodland.png'],['Night Sky','cat_tower_night_sky.png'],
 ['Autumn Harvest','cat_tower_autumn_harvest.png'],['Rainbow Pride','cat_tower_rainbow_pride.png']
];
function previewSkin(){try{return localStorage.getItem(visualKey)||''}catch{return ''}}
function setPreview(src){if(src&&!allSkins.some(x=>x[1]===src))return false;try{if(src)localStorage.setItem(visualKey,src);else localStorage.removeItem(visualKey)}catch{}return true}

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
  const src=pair?.[1]||previewSkin();
  if(!src)return '';
  // Right of the window, not over the central walking rug or doorway.
  return '<image href="'+src+'" x="704" y="237" width="128" height="175" preserveAspectRatio="xMidYMax meet" pointer-events="none" aria-label="Equipped cat tree overlay"/>';
 },
 skins:allSkins,previewSkin,setPreview,
 activeTreeId(placed){return skins.find(([id])=>placed.includes(id))?.[0]||null},
 originalArt:old
};
})();