/** Pharmacy & Nutrition reference adapter — does not modify your game. */
export const referenceWidth = 1447, referenceHeight = 1087;
export function mapPointerToScene(px, py, viewport) {
  // viewport = {left,top,width,height}; preserve aspect-ratio contain.
  const scale = Math.min(viewport.width/referenceWidth, viewport.height/referenceHeight);
  const padX=(viewport.width-referenceWidth*scale)/2;
  const padY=(viewport.height-referenceHeight*scale)/2;
  return { x:(px-viewport.left-padX)/scale, y:(py-viewport.top-padY)/scale };
}
export function layerOrder(manifest, avatarFootY) {
  const before=[],after=[];
  for(const layer of manifest.layers){
    (avatarFootY < layer.depthY ? after:before).push(layer);
  }
  return [{kind:'background',src:manifest.background},
    ...before.map(item=>({kind:'foreground',...item})),
    {kind:'existing-avatar'},
    ...after.map(item=>({kind:'foreground',...item}))];
}
export function hotspotAt(manifest, x, y) {
  return manifest.hotspots.find(({rect:r}) => x>=r[0] && y>=r[1] && x<=r[0]+r[2] && y<=r[1]+r[3]) || null;
}
export function pointInPolygon(pt, poly) {
  let inside=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const a=poly[i],b=poly[j];
    if((a[1]>pt.y)!=(b[1]>pt.y) && pt.x<(b[0]-a[0])*(pt.y-a[1])/(b[1]-a[1])+a[0])inside=!inside;
  }
  return inside;
}
export function canWalk(manifest, pt) {
  if(!pointInPolygon(pt,manifest.movement.walkablePolygon))return false;
  return !pointInPolygon(pt,manifest.movement.furnitureCollision.polygon);
}
