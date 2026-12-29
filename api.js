
(function () {
  'use strict';

  const WORKER_URL =
    'https://fasha-shop-api.dinz354.workers.dev';

  async function apiCall(method, ...args) {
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
