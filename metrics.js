'use strict';
(() => {
 const script=document.currentScript;
 if(!script||!/^https?:$/.test(location.protocol))return;
 const endpoint=new URL('api/events',script.src);
 const visitorKey='green-island-v5-browser',queueKey='green-island-v5-events';
 let memoryQueue=[],browserId,working=false,memoryOnly=false,timer,delay=1500;
 const maxQueue=180;
 function newId(){
  if(crypto.randomUUID)return crypto.randomUUID();
  const b=crypto.getRandomValues(new Uint8Array(16));b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;
  const s=Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
  return s.slice(0,8)+'-'+s.slice(8,12)+'-'+s.slice(12,16)+'-'+s.slice(16,20)+'-'+s.slice(20);
 }
 function visitor(){
  if(browserId)return browserId;
  try{
   const stored=localStorage.getItem(visitorKey);
   if(stored&&/^[a-f\d-]{36}$/i.test(stored))return browserId=stored;
   browserId=newId();localStorage.setItem(visitorKey,browserId);return browserId;
  }catch{return browserId|| (browserId=newId())}
 }
 function read(){
  if(memoryOnly)return memoryQueue;
  try{
   const a=JSON.parse(localStorage.getItem(queueKey)||'[]');
   return Array.isArray(a)?a:memoryQueue;
  }catch{return memoryQueue}
 }
 function write(q){memoryQueue=q;if(!memoryOnly){try{localStorage.setItem(queueKey,JSON.stringify(q))}catch{memoryOnly=true}}}
 function schedule(ms){clearTimeout(timer);timer=setTimeout(pump,ms)}
 function remove(id){write(read().filter(x=>x?.eventId!==id))}
 async function pump(){
  if(working||navigator.onLine===false)return;
  const rows=read();
  if(!rows.length)return;
  const row=rows[0];
  if(!row||typeof row.eventId!=='string'){write(rows.slice(1));schedule(0);return}
  working=true;const ctrl=new AbortController();const deadline=setTimeout(()=>ctrl.abort(),7000);
  try{
   const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(row),credentials:'same-origin',cache:'no-store',signal:ctrl.signal});
   if(r.ok||[400,413,415].includes(r.status)){
    remove(row.eventId);delay=1500;if(read().length)schedule(30);
   }else{schedule(delay);delay=Math.min(delay*2,60000)}
  }catch{schedule(delay);delay=Math.min(delay*2,60000)}
  finally{clearTimeout(deadline);working=false}
 }
 function track(type,stationId){
  try{
   const item={eventId:newId(),visitorId:visitor(),type};
   if(type==='checkin')item.stationId=stationId;
   write([...read(),item].slice(-maxQueue));
   pump();
  }catch{} // 不影响本地打卡与海报。
 }
 const wake=()=>{delay=1500;pump()};
 window.addEventListener('online',wake);
 window.addEventListener('pageshow',wake);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});
 window.GreenIslandMetrics=Object.freeze({track});
 pump();
})();
