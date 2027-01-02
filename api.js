
(function () {
  'use strict';

  const WORKER_URL =
    'https://fasha-shop-api.dinz354.workers.dev';

  // Info perangkat untuk log login. IP & lokasi dari layanan ipwho.is (perkiraan).
  async function infoPerangkat() {
    const ua = navigator.userAgent, d = {};
    const b = ua.match(/(EdgA?|OPR|SamsungBrowser|Firefox|FxiOS|CriOS|Chrome)\/([\d]+)/) || ua.match(/Version\/([\d]+).*(Safari)/);
    const nama = { Edg: 'Edge', EdgA: 'Edge', OPR: 'Opera', FxiOS: 'Firefox', CriOS: 'Chrome' };
    if (b) d.browser = b[2] === 'Safari' ? 'Safari ' + b[1] : (nama[b[1]] || b[1]) + ' ' + b[2];
    d.os = /Android/.test(ua) ? (ua.match(/Android [\d.]+/) || ['Android'])[0] : /iPhone|iPad/.test(ua) ? 'iOS ' + ((ua.match(/OS ([\d_]+)/) || [])[1] || '').replace(/_/g, '.') : /Windows/.test(ua) ? 'Windows' : /Mac OS/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : '';
    d.perangkat = /iPad|Tablet/.test(ua) ? 'Tablet' : /Mobi|iPhone/.test(ua) ? 'HP' : 'Komputer';
    try {
      const h = await navigator.userAgentData.getHighEntropyValues(['platformVersion', 'model']);
      if (h.model) d.perangkat += ' ' + h.model;
      if (d.os.indexOf('Android') === 0 && h.platformVersion) d.os = 'Android ' + h.platformVersion.split('.')[0];
    } catch (e) { }
    d.layar = screen.width + '×' + screen.height;
    d.bahasa = navigator.language;
    d.zona = Intl.DateTimeFormat().resolvedOptions().timeZone;
    try {
      const c = new AbortController();
      setTimeout(() => c.abort(), 2500);
      const j = await (await fetch('https://ipwho.is/', { signal: c.signal })).json();
      if (j.success) {
        d.ip = j.ip;
        d.lokasi = [j.city, j.region, j.country].filter(Boolean).join(', ');
        d.isp = j.connection && j.connection.isp;
      }
    } catch (e) { }
    return d;
  }

  async function apiCall(method, ...args) {
    if (['verifyPin', 'pinForgot', 'pinReset'].includes(method)) args.push({ _dev: await infoPerangkat() });
    const response = await fetch(WORKER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        method: method,
        args: args
      })
    });

    let result;

    try {
      result = await response.json();
    } catch (error) {
      throw new Error('Respons server tidak valid.');
    }

    if (!response.ok) {
      throw new Error(result.error || 'Permintaan API gagal.');
    }

    if (!result.ok) {
      throw new Error(result.error || 'Terjadi kesalahan API.');
    }

    return result.value;
  }

  window.apiCall = apiCall;

  console.log('FaSha API menggunakan Cloudflare Worker.');
})();
