/* Komunikasi lintas domain melalui iframe Google Apps Script.
   Tidak menggunakan fetch/CORS; fungsi server dipanggil oleh google.script.run di Bridge.html. */
(function(){
  'use strict';
  const url = window.FASHA_CONFIG && window.FASHA_CONFIG.appsScriptUrl;
  if (!url || url.indexOf('/exec') < 0 || url.indexOf('PASTE_URL') >= 0) {
    console.error('Isi appsScriptUrl pada config.js terlebih dahulu.');
  }
  const frame = document.createElement('iframe');
  frame.id = 'fasha-api-bridge';
  frame.title = 'FaSha API bridge';
  frame.setAttribute('aria-hidden','true');
  frame.style.cssText = 'position:absolute;width:1px;height:1px;border:0;left:-9999px;';
  frame.src = (url || '') + (url && url.indexOf('?') >= 0 ? '&' : '?') + 'bridge=1';
  document.addEventListener('DOMContentLoaded',()=>document.body.appendChild(frame));
  let ready=false, queue=[], seq=0;
  const pending=new Map();
  window.addEventListener('message',e=>{
    if(e.source!==frame.contentWindow || !e.data || e.data.fashaBridge!=='response') return;
    const p=pending.get(e.data.id); if(!p)return; pending.delete(e.data.id); clearTimeout(p.timer);
    if(e.data.ok)p.resolve(e.data.value);else p.reject(new Error(e.data.error||'Permintaan gagal'));
  });
  function send(item){
    if(!frame.contentWindow){item.reject(new Error('Jembatan API belum siap'));return;}
    pending.set(item.id,item);
    item.timer=setTimeout(()=>{if(pending.has(item.id)){pending.delete(item.id);item.reject(new Error('API tidak merespons. Periksa URL Apps Script dan FASHA_GITHUB_ORIGIN.'))}},45000);
    frame.contentWindow.postMessage({fashaBridge:'request',id:item.id,method:item.method,args:item.args},'*');
  }
  function apiCall(method,...args){
    return new Promise((resolve,reject)=>{
      const item={id:'fs_'+(++seq)+'_'+Date.now(),method,args,resolve,reject};
      if(ready)send(item);else queue.push(item);
    });
  }
  frame.addEventListener('load',()=>{ready=true;const q=queue;queue=[];q.forEach(send)});
  frame.addEventListener('error',()=>{const q=queue;queue=[];q.forEach(x=>x.reject(new Error('Gagal memuat API Apps Script')))});
  window.apiCall=apiCall;
})();
