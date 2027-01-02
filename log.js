/* ===== FaSha Shop — log.js (Log History dengan detail). Menggantikan loadLog & renderLog. ===== */
const LOG_BUKA = new Set();
document.head.insertAdjacentHTML('beforeend', '<style>.g-fly{background:#fef3c7;color:#92400e}.lbtn{border:0;background:none;color:var(--p);font-weight:600;font-size:12px;cursor:pointer;padding:2px 0;flex:none}.ldt{margin-top:8px;padding:10px 12px;background:var(--bg);border:1px solid var(--ln);border-radius:12px;font-size:12px}.ldt .r{display:flex;justify-content:space-between;gap:10px;padding:2px 0}.lth{height:38px;border-radius:4px;vertical-align:middle;margin-left:6px;border:1px solid var(--ln)}</style>');

function loadLog() {
  Promise.all([api('admLog'), api('admOrders', 0).catch(() => ORD)]).then(([r, o]) => {
    ORD = o; LOG_BUKA.clear();
    LOGS = r.map((l, i) => Object.assign(l, { id: i, g: l.j === 'Flyer' ? 'fly' : l.g }));
    renderLog();
  }).catch(fail);
}

const logR = (a, b, tebal) => '<div class="r"' + (tebal ? ' style="font-weight:700"' : '') + '><span>' + esc(a) + '</span><span style="text-align:right">' + esc(b) + '</span></div>';

function logDetail(l) {
  const baris = l.k.split('\n');
  let h = '<div class="hint">' + esc(l.tgl) + '</div>';
  const no = (l.k.match(/[A-Z0-9]+-\d{6}-\d{3,}/) || [])[0];
  const o = no && ORD.find(x => x.no === no);
  if (o) {
    h += '<b>' + esc(o.no + ' • ' + o.nama) + '</b>' + o.items.map(i => logR(i.n + ' ×' + i.q + ' @ ' + rp(i.h), rp(i.s))).join('');
    if (o.potongan > 0) h += logR('Potongan penjual', '−' + rp(o.potongan));
    h += logR('Total', rp(o.total), true);
    if (o.tipe) h += logR(o.tipe === 'est' ? 'Estimasi untung bersih' : 'Untung bersih terealisasi', (o.untung < 0 ? '−' : '') + rp(Math.abs(o.untung)) + ' (' + (o.total ? Math.round(o.untung / o.total * 100) : 0) + '%)', true);
    return h + logR('Status sekarang', o.status) + '<div class="hint">' + esc(baris[0]) + '</div>';
  }
  let m;
  if (l.j === 'Barang Masuk' && (m = l.k.match(/^(.*) \+(\d+) @ (Rp[\d.]+)(?: • (.*))?$/)))
    return h + logR('Produk', m[1]) + logR('Jumlah masuk', m[2] + ' unit') + logR('Modal per unit', m[3]) + logR('Total modal', rp(l.n), true) + logR('Supplier / catatan', m[4] || '–');
  if (l.j === 'Ubah Harga' && (m = l.k.match(/^(.*) → (Rp[\d.]+)(?: • (.*))?$/)))
    return h + logR('Produk', m[1]) + logR('Harga jual baru', m[2], true) + logR('Catatan', m[3] || '–');
  if (l.x && l.x.indexOf('data:image/jpeg;base64,') === 0)
    h += '<img src="' + esc(l.x) + '" alt="Pratinjau flyer" style="width:90px;display:block;margin:6px 0;border-radius:6px">';
  h += baris.map(b => {
    const i = b.indexOf(': ');
    return i > 0 && i < 24 ? logR(b.slice(0, i), b.slice(i + 2)) : '<div>' + esc(b) + '</div>';
  }).join('');
  return h + (l.n ? logR('Nominal', rp(l.n), true) : '');
}

function renderLog() {
  const F = { Semua: '', web: 'Pesanan Web', luar: 'Penjualan Luar Web', masuk: 'Barang Masuk', sys: 'Produk & Setting', fly: 'Flyer', sec: 'Keamanan' }, q = ($('#gq') || {}).value || '';
  const list = LOGS.filter(l => (logF === 'Semua' || l.g === logF) && (!q || (l.j + l.k).toLowerCase().includes(q.toLowerCase())));
  let last = '', h = '';
  list.forEach(l => {
    const day = l.tgl.slice(0, 10), buka = LOG_BUKA.has(l.id);
    if (day !== last) { last = day; h += '<div class="sect" style="margin:12px 0 2px">' + esc(dayLabel(day)) + '</div>'; }
    h += '<div class="lg"><span class="lt">' + esc(l.tgl.slice(11)) + '</span><div class="lc"><span class="pill g-' + l.g + '">' + esc(l.j) + '</span>' + esc(l.k.split('\n')[0]) +
      (l.x ? '<img class="lth" src="' + esc(l.x) + '" alt="">' : '') + (buka ? '<div class="ldt">' + logDetail(l) + '</div>' : '') + '</div>' +
      (l.n ? '<b class="ln2">' + rp(l.n) + '</b>' : '') + '<button class="lbtn" data-d="' + l.id + '">' + (buka ? 'tutup' : 'detail') + '</button></div>';
  });
  $('#p-log').innerHTML = sbox('gq', '🔍 Cari di log', q, 'renderLog') +
    '<div class="chips">' + Object.keys(F).map(k => '<button class="chip' + (k === logF ? ' on' : '') + '" data-f="' + k + '">' + (F[k] || 'Semua') + '</button>').join('') + '</div>' +
    (list.length ? '<div class="card" style="padding:2px 14px 6px">' + h + '</div>' : '<div class="empty">Belum ada catatan</div>');
}

$('#p-log').addEventListener('click', e => {
  const b = e.target.closest('[data-d]');
  if (!b) return;
  const id = Number(b.dataset.d);
  LOG_BUKA.has(id) ? LOG_BUKA.delete(id) : LOG_BUKA.add(id);
  renderLog();
});
