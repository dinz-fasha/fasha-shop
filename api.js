
/* FaSha Shop API Bridge */
(function () {
  'use strict';

  const url = window.FASHA_CONFIG &&
    window.FASHA_CONFIG.appsScriptUrl;

  if (!url || !url.includes('/exec')) {
    console.error('URL Apps Script belum benar.');
    return;
  }

  const frame = document.createElement('iframe');
  frame.id = 'fasha-api-bridge';
  frame.title = 'FaSha API bridge';
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText =
    'position:absolute;width:1px;height:1px;border:0;left:-9999px;';

  frame.src = url +
    (url.includes('?') ? '&' : '?') + 'bridge=1';

  let ready = false;
  let queue = [];
  let seq = 0;

  const pending = new Map();

  function send(item) {
    if (!ready) {
      queue.push(item);
      return;
    }

    pending.set(item.id, item);

    item.timer = setTimeout(function () {
      if (pending.has(item.id)) {
        pending.delete(item.id);
        item.reject(new Error(
          'API tidak merespons. Periksa akses Apps Script dan Bridge.'
        ));
      }
    }, 45000);

    frame.contentWindow.postMessage({
      fashaBridge: 'request',
      id: item.id,
      method: item.method,
      args: item.args
    }, '*');
  }

  function setReady() {
    if (ready) return;

    ready = true;

    const waiting = queue;
    queue = [];

    waiting.forEach(send);
    console.log('FaSha API Bridge siap.');
  }

  window.addEventListener('message', function (event) {
    if (event.source !== frame.contentWindow) return;
    if (!event.data) return;

    if (event.data.fashaBridge === 'ready') {
      setReady();
      return;
    }

    if (event.data.fashaBridge !== 'response') return;

    const item = pending.get(event.data.id);
    if (!item) return;

    pending.delete(item.id);
    clearTimeout(item.timer);

    if (event.data.ok) {
      item.resolve(event.data.value);
    } else {
      item.reject(new Error(
        event.data.error || 'Permintaan gagal.'
      ));
    }
  });

  function apiCall(method, ...args) {
    return new Promise(function (resolve, reject) {
      const item = {
        id: 'fs_' + (++seq) + '_' + Date.now(),
        method: method,
        args: args,
        resolve: resolve,
        reject: reject
      };

      if (ready) {
        send(item);
      } else {
        queue.push(item);
      }
    });
  }

  window.apiCall = apiCall;

  function attachFrame() {
    if (!frame.isConnected) {
      document.body.appendChild(frame);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attachFrame);
  } else {
    attachFrame();
  }

})();
