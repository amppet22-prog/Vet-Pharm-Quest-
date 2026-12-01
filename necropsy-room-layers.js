/* Vet Pharm Quest — Necropsy approved image integration (v1).
 * Load this AFTER specialist-clinic-wings.js and the existing room scripts.
 * The user's approved artwork and central table are static image assets.
 * Existing data-vpqspecact handlers are preserved; this file only aligns them.
 */
(function(){
  'use strict';
  if(window.VPQ_APPROVED_NECROPSY_ROOM) return;
  const stage=document.getElementById('stage');
  const avatar=document.getElementById('avatarSprite');
  const pet=document.getElementById('petSprite');
  if(!stage||!avatar) return;
  const root=new URL('.',document.currentScript?.src||document.baseURI);
  const native={w:1672,h:941};
  const foregroundRect={x:500,y:540,w:605,h:220};
  const tabletop={x0:515,x1:1090,depth:698};
  const base=new Image();base.src=new URL('necropsy_approved_background.png',root).href;
  const table=new Image();table.src=new URL('necropsy_main_table_foreground.png',root).href;
  for(const im of [base,table]){im.alt='';im.draggable=false;im.setAttribute('aria-hidden','true')}
  base.className='vpqNecropsyApprovedBackground';table.className='vpqNecropsyMainTableForeground';
  let ready=false,tableReady=false,lastTarget=null,lastSignature='',lastDepth='',lastRoom='';
  base.onload=()=>{ready=true;stage.dataset.necropsyArtStatus='loaded'};
  base.onerror=()=>{ready=false;stage.dataset.necropsyArtStatus='fallback-legacy'};
  table.onload=()=>{tableReady=true;stage.dataset.necropsyTableStatus='loaded'};
  table.onerror=()=>{tableReady=false;stage.dataset.necropsyTableStatus='unavailable'};
  const css=document.createElement('style');css.id='vpqNecropsyApprovedCSS';
  css.textContent=[
    '#stage[data-room="necropsy"]{height:auto!important;max-height:none!important;min-height:0!important;aspect-ratio:1672/941!important;width:100%!important}',
    '#stage .vpqNecropsyApprovedBackground,#stage .vpqNecropsyMainTableForeground{position:absolute;pointer-events:none;object-fit:fill!important}',
    '#stage .vpqNecropsyApprovedBackground{z-index:6!important;max-width:none!important}',
    '#stage .vpqNecropsyMainTableForeground{z-index:12!important;max-width:none!important}',
    '#stage[data-room="necropsy"].vpqNecropsyApproved #scene .vpqSpecArt,#stage[data-room="necropsy"].vpqNecropsyApproved #scene .clinicArt{opacity:0!important}',
    '#stage[data-room="necropsy"].vpqNecropsyApproved #scene .prop,#stage[data-room="necropsy"].vpqNecropsyApproved #scene .roomBanner,#stage[data-room="necropsy"].vpqNecropsyApproved .roomdecor{display:none!important}',
    '#stage[data-room="necropsy"] #vpqSpecHits{z-index:16!important}',
    '#stage[data-room="necropsy"].vpqNecropsyApproved #vpqSpecHits .vpqSpecHit span{display:none!important}',
    '#stage[data-room="necropsy"].vpqNecropsyApproved #vpqSpecHits .vpqSpecHit{background:transparent!important;border:1px solid transparent!important;box-shadow:none!important}',
    '#stage[data-room="necropsy"].vpqNecropsyApproved #vpqSpecHits .vpqSpecHit:hover,#stage[data-room="necropsy"].vpqNecropsyApproved #vpqSpecHits .vpqSpecHit:focus-visible,#stage[data-room="necropsy"].vpqNecropsyApproved #vpqSpecHits .vpqSpecHit.vpqSpecNear{border:1.5px solid rgba(255,255,255,.88)!important;background:rgba(255,255,255,.05)!important;outline:none!important;box-shadow:0 0 0 1px rgba(107,96,142,.16)!important}',
    '#stage .vpqNecropsySupplementary{position:absolute;z-index:17;cursor:pointer;pointer-events:auto;border:2px solid transparent;border-radius:9px;background:transparent;color:transparent;font-size:0}',
    '#stage .vpqNecropsySupplementary:hover,#stage .vpqNecropsySupplementary:focus-visible{border-color:#d6aaf1;background:#e8dcff36;outline:2px solid white}'
  ].join('');document.head.appendChild(css);
  const regions={
    necroGross:[53,215,296,337],
    necroShelf:[361,318,195,164],
    necroDx:[570,250,327,206],
    necroHisto:[922,257,247,218],
    necroCases:[1185,235,267,244],
    necroSpecPrep:[380,486,257,62],
    necroBio:[1451,280,198,244]
  };
  const helpPositions={necroGross:[324,246],necroShelf:[532,348],necroDx:[878,268],necroHisto:[1148,275],necroCases:[1440,267],necroSpecPrep:[610,507],necroBio:[1550,285]};
  function extra(action,name,rect){
    const b=document.createElement('button');
    b.type='button';b.className='vpqNecropsySupplementary';
    b.dataset.vpqspecact=action;b.setAttribute('aria-label',name);b.title=name;
    b.textContent=name;b.dataset.baseRect=rect.join(',');
    return b;
  }
  const additional=[
    extra('necroSpecPrep','Tissue Processing — current specimen-preparation activity',[654,486,258,62]),
    extra('necroSpecPrep','Necropsy Table — specimen preparation',[515,548,555,113])
  ];
  function geometry(){
    const r=stage.getBoundingClientRect(); if(!r.width||!r.height)return null;
    const scale=Math.min(r.width/native.w,r.height/native.h);
    const w=native.w*scale,h=native.h*scale;
    return {stageRect:r,scale,x:(r.width-w)/2,y:(r.height-h)/2,w,h};
  }
  function setRect(el,rect,g){
    if(!el||!g)return;
    const [x,y,w,h]=rect;
    Object.assign(el.style,{left:g.x+x*g.scale+'px',top:g.y+y*g.scale+'px',width:w*g.scale+'px',height:h*g.scale+'px',right:'auto',bottom:'auto'});
  }
  function foot(sprite,g){
    if(!sprite||!g)return null;
    const b=sprite.getBoundingClientRect();
    return {x:(b.left+b.width/2-g.stageRect.left-g.x)/g.scale,y:(b.bottom-g.stageRect.top-g.y)/g.scale};
  }
  function tick(){
    const active=stage.dataset.room==='necropsy';
    if(active&&ready){
      stage.classList.add('vpqNecropsyApproved');
      if(!base.isConnected)stage.appendChild(base);
      if(tableReady&&!table.isConnected)stage.appendChild(table);
      const g=geometry();
      if(g){
        const imageSignature=[g.x,g.y,g.w,g.h].join(':');
        if(imageSignature!==lastSignature||!base.style.width){
          setRect(base,[0,0,native.w,native.h],g);
        }
        if(tableReady&&(imageSignature!==lastSignature||!table.style.width)){
          setRect(table,[foregroundRect.x,foregroundRect.y,foregroundRect.w,foregroundRect.h],g);
        }
        const hits=stage.querySelector('#vpqSpecHits');
        const signature=[g.x,g.y,g.w,g.h].join(':');
        if(hits&&(hits!==lastTarget||signature!==lastSignature)){
          Object.assign(hits.style,{left:g.x+'px',top:g.y+'px',width:g.w+'px',height:g.h+'px',right:'auto',bottom:'auto'});
          for(const [action,r] of Object.entries(regions)){
            const b=hits.querySelector('[data-vpqspecact="'+action+'"]');
            if(b){Object.assign(b.style,{left:r[0]/native.w*100+'%',top:r[1]/native.h*100+'%',width:r[2]/native.w*100+'%',height:r[3]/native.h*100+'%'});}
          }
          // Existing help '?' markers are retained as game layers, not baked into artwork.
          for(const [action,[x,y]] of Object.entries(helpPositions)){
            const b=hits.querySelector('[data-vpqnecro-help="'+action+'"]');
            if(b){Object.assign(b.style,{left:x/native.w*100+'%',top:y/native.h*100+'%'})}
          }
          lastTarget=hits;lastSignature=signature;
        }
        for(const b of additional){
          if(hits&&!b.isConnected)hits.appendChild(b);
          if(b.dataset.placedSignature!==signature){
            const r=b.dataset.baseRect.split(',').map(Number);
            Object.assign(b.style,{left:r[0]/native.w*100+'%',top:r[1]/native.h*100+'%',width:r[2]/native.w*100+'%',height:r[3]/native.h*100+'%'});
            b.dataset.placedSignature=signature;
          }
        }
        const behind=(p)=>p&&p.x>tabletop.x0&&p.x<tabletop.x1&&p.y<tabletop.depth;
        if(tableReady){
          const avatarBehind=!!behind(foot(avatar,g));
          const petBehind=!!behind(foot(pet,g));
          // The base illustration already contains the complete central table.
          // Foreground cutout is needed ONLY to cover a character walking behind it.
          // It must never cover the head/torso of a character standing in front.
          // Hide the cutout entirely if either character is standing in front within
          // the table lane; this is safer than cutting that character in half.
          const aFoot=foot(avatar,g),pFoot=foot(pet,g);
          const inLane=p=>p&&p.x>tabletop.x0&&p.x<tabletop.x1;
          const frontOccupant=(inLane(aFoot)&&!avatarBehind)||(inLane(pFoot)&&!petBehind);
          const showCutout=(avatarBehind||petBehind)&&!frontOccupant;
          table.style.display=showCutout?'block':'none';
          const depth=(avatarBehind?'11':'13')+':' +(pet?(petBehind?'11':'13'):'');
          if(depth!==lastDepth){
            const [avatarZ,petZ]=depth.split(':');
            avatar.style.setProperty('z-index',avatarZ,'important');
            if(pet)pet.style.setProperty('z-index',petZ,'important');
            lastDepth=depth;
          }
        }
      }
    }else if(lastRoom==='necropsy'||base.isConnected||table.isConnected){
      base.remove();table.remove();additional.forEach(b=>b.remove());
      stage.classList.remove('vpqNecropsyApproved');
      avatar.style.removeProperty('z-index');pet?.style.removeProperty('z-index');
      lastTarget=null;lastSignature='';lastDepth='';
    }
    lastRoom=stage.dataset.room;
    // While the room is open, 10 Hz preserves existing avatar/table depth.
    // Room changes, rather than a permanent timer, wake the layer when inactive.
    if(active)timer=setTimeout(tick,100);
    else timer=null;
  }
  let timer=null;
  function wake(){
    if(timer!==null){clearTimeout(timer);timer=null}
    tick();
  }
  // The dataset observer watches only room changes, never our own child/style writes.
  new MutationObserver(wake).observe(stage,{attributes:true,attributeFilter:['data-room']});
  window.VPQ_APPROVED_NECROPSY_ROOM={version:'1.3.0',audit:()=>({room:stage.dataset.room,backgroundReady:ready,tableReady,visible:base.isConnected,hotspots:stage.querySelectorAll('#vpqSpecHits .vpqSpecHit').length})};
  tick();
})();
