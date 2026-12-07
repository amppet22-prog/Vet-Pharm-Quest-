/* Lightweight daily usage; never blocks gameplay or writes saves. */
(function(){
"use strict";
let busy=false;
async function record(){
 if(busy||document.visibilityState==="hidden"||navigator.globalPrivacyControl||navigator.doNotTrack==="1")return;
 busy=true;
 try{
  const client=window.VPQ_PLAYER_ACCOUNT?.getClient?.();
  if(!client)return;
  const {data,error}=await client.auth.getSession();
  if(error)return;
  const uid=data?.session?.user?.id||null;
  let id=uid;
  if(!id){id=localStorage.getItem("vpq-analytics-browser");if(!id){id=crypto.randomUUID();localStorage.setItem("vpq-analytics-browser",id);}}
  const key="vpq-analytics-day:"+id, day=new Date().toISOString().slice(0,10);
  if(localStorage.getItem(key)===day)return;
  const result=await client.from("vpq_daily_visits").insert({visitor_id:id,user_id:uid});
  if(!result.error||result.error.code==="23505")localStorage.setItem(key,day);
 }catch(_){}finally{busy=false;}
}
window.addEventListener("vpq-player-auth-change",()=>setTimeout(record,500));
document.addEventListener("visibilitychange",record);
setTimeout(record,1500);
setInterval(record,600000);
})();