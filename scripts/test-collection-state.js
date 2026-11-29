/* Isolated regression checks: no account, localStorage, purchases, XP, or cloud calls. */
'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const dom={
  listeners:{},
  addEventListener(type,fn){this.listeners[type]=fn},
  querySelectorAll(){return []}
};
const doc={
  getElementById(id){return id==='modalBody'?dom:null},
  createElement(){return {textContent:''}},
  head:{appendChild(){}}
};
const context={window:{},document:doc,console};
vm.runInNewContext(fs.readFileSync('collection-v2.js','utf8'),context,{filename:'collection-v2.js'});
const originals=[
  {id:'dog-test-bed',name:'Dog test bed',type:'dogBed'},
  {id:'cat-test-bed',name:'Cat test bed',type:'catBed'},
  {id:'lounge-magazines',name:'Vet journals',type:'decor'},
  {id:'plant-test',name:'Study plant',type:'plantFloor'}
];
const rewards=[{id:'reward-plant',label:'Level plant',furnitureKind:'plants',levelRoom:'reception'}];
const state={
  receptionCollection:{owned:originals.map(x=>x.id),placed:[],equippedWall:'paint-peach'},
  upgrades:['reward-plant'],coins:0,xp:0
  // Deliberately omit furnitureHidden: older profiles may lack this field.
};
let html='',saves=0,heads=0;
const api={
  state,persist:()=>{saves++},updateHUD:()=>{},renderRoom:()=>{heads++},
  showModal:(_title,markup)=>{html=markup},
  originals:()=>originals,rewards:()=>rewards,
  escapeHtml:s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),
  slotMatch:()=>null,slotsFor:()=>[],resolvedSlots:()=>new Map()
};
const game=context.window.VPQ_COLLECTION_V2(api);
assert(game&&typeof game.open==='function'&&typeof game.toggle==='function');
game.open(); // Fails on older saves if furnitureHidden is assumed to exist.
assert.match(html,/Dog test bed/);
assert.match(html,/Cat test bed/);
function chooseRoom(room){
 const target={closest:selector=>selector==='[data-vpqv2-room]'?{dataset:{vpqv2Room:room}}:null};
 dom.listeners.click({target,preventDefault(){},stopImmediatePropagation(){}});
}
chooseRoom('yardview');
assert.match(html,/Dog test bed/);
assert.doesNotMatch(html,/Cat test bed/);
chooseRoom('catcorner');
assert.match(html,/Cat test bed/);
assert.doesNotMatch(html,/Dog test bed/);
chooseRoom('study');
assert.match(html,/Vet journals/);
assert.doesNotMatch(html,/Dog test bed/);
const ownedBefore=[...state.receptionCollection.owned];
game.toggle('dog-test-bed',true);
assert(state.receptionCollection.placed.includes('dog-test-bed'),'Equip should place the owned item');
game.toggle('dog-test-bed',true);
assert(!state.receptionCollection.placed.includes('dog-test-bed'),'Unequip should clear only placement');
assert.deepEqual(state.receptionCollection.owned,ownedBefore,'Equip must never revoke ownership');
assert.equal(saves,2);
assert.equal(heads,2);
console.log('PASS: collection filters, older-save handling, equip/unequip and ownership retention');
