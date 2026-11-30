/* Vet Pharm Quest: isolated demo scene layering helper (no global room edits).
 Usage: createClinpathLayer({stage,avatar,background,foreground,obstacle})
 stage should be a position:relative element in the existing room.
 Background and foreground use a shared canvas and object-fit:contain via their wrapper.
 Existing station callbacks must be bound by the host game; this file does not invent actions.
*/
export function createClinpathLayer({stage, avatar, background, foreground, obstacle=[484,562,1425,741]}) {
 const native={width:1672,height:941};
 const canvas=document.createElement('div'); canvas.className='vpq-clinpath-art';
 Object.assign(canvas.style,{position:'absolute',inset:'0',pointerEvents:'none',zIndex:'2'});
 const bg=document.createElement('img');bg.src=background;bg.alt='';
 const front=document.createElement('img');front.src=foreground;front.alt='';
 for(const img of [bg,front]) Object.assign(img.style,{position:'absolute',objectFit:'fill',pointerEvents:'none'});
 front.style.zIndex='12';bg.style.zIndex='2';canvas.append(bg,front);stage.prepend(canvas);
 function layout(){
  const w=stage.clientWidth,h=stage.clientHeight,scale=Math.min(w/native.width,h/native.height);
  const imageW=native.width*scale,imageH=native.height*scale;
  const left=(w-imageW)/2,top=(h-imageH)/2;
  for(const img of [bg,front])Object.assign(img.style,{left:left+'px',top:top+'px',width:imageW+'px',height:imageH+'px'});
  const a=avatar.getBoundingClientRect(),s=stage.getBoundingClientRect();
  const footY=(a.bottom-s.top-top)/scale,x=(a.left+a.width/2-s.left-left)/scale;
  front.style.visibility=(x>445&&x<1466&&footY<734)?'visible':'hidden';
  return {footY,x,scale,view:{left,top,width:imageW,height:imageH}};
 }
 const observer=new ResizeObserver(()=>layout());observer.observe(stage);
 let stopped=false;
 function tick(){if(stopped)return;layout();requestAnimationFrame(tick)}requestAnimationFrame(tick);
 return {layout,destroy(){stopped=true;observer.disconnect();canvas.remove()}};
}
// Walk collision is separate from visual occlusion. This rectangle approximates
// the table footprint; implement swept collision / side detours in the game.
export function isInIslandFootprint(x,y){return x>=484&&x<=1425&&y>=562&&y<=741}
