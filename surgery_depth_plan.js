/** Vet Pharm Quest Surgery Suite - painter-order render helper.
 * Artwork based on approved 1672x941 flattened image.
 * Load /layer_manifest.json relative to the extracted directory.
 * This helper produces a sorted draw plan for your existing canvas renderer.
 * If using DOM layering, set absolute offsets in the normalized base-sized stage.
 * FootY is avatar's bottom-center in *background image coordinates*.
 */
export function surgeryDrawPlan(manifest, avatarFootY, {inOperatingRoom = false} = {}) {
  const back = {type:'image', src:manifest.background, x:0, y:0, width:manifest.baseSize.width, height:manifest.baseSize.height};
  const avatar = {type:'avatar', key:'existing-avatar'};
  const behind = [], above = [];
  for (const layer of manifest.layers) {
    // The OR furniture is already visible in background. It has no occluding purpose
    // unless the game actually lets the avatar into the operating room.
    if (layer.id === 'operating_table' && !inOperatingRoom) continue;
    const item={type:'image',src:layer.src,x:layer.left,y:layer.top,width:layer.width,height:layer.height,id:layer.id};
    if (avatarFootY < layer.depthY) above.push(item); else behind.push(item);
  }
  return [back,...behind,avatar,...above];
}
export function surgeryScenePoint(clientX,clientY,rect,manifest) {
  // Scale normalized stage for letterboxed/contain output from the same source aspect.
  const w=manifest.baseSize.width,h=manifest.baseSize.height;
  const scale=Math.min(rect.width/w,rect.height/h);
  return {x:(clientX-rect.left-(rect.width-w*scale)/2)/scale,
          y:(clientY-rect.top-(rect.height-h*scale)/2)/scale};
}
