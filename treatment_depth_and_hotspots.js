/** Vet Pharm Quest — Treatment Ward occlusion and clickable areas.
 * Asset coordinates are based on 1671×941 original image.
 * This is a reference module, NOT a patch to the existing game.
 */
export function renderOrder(manifest, avatarFootY) {
  const below = [], above = [];
  for (const layer of manifest.layers) {
    const item = {kind:'image',...layer};
    (avatarFootY < layer.depthY ? above : below).push(item);
  }
  return [{kind:'image',src:manifest.background,left:0,top:0},...below,{kind:'avatar'},...above];
}
export function toScene(clientX,clientY,rect,manifest) {
  const {width:w,height:h}=manifest.baseSize;
  const scale=Math.min(rect.width/w,rect.height/h);
  const offsetX=(rect.width-w*scale)/2, offsetY=(rect.height-h*scale)/2;
  return {x:(clientX-rect.left-offsetX)/scale,y:(clientY-rect.top-offsetY)/scale};
}
export function clickAt(manifest,x,y) {
  // First match is a candidate only; preserve existing interaction and navigation priority.
  return manifest.hotspots.find(h => x>=h.rect[0] && x<=h.rect[0]+h.rect[2] && y>=h.rect[1] && y<=h.rect[1]+h.rect[3]) || null;
}
