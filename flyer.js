/* ===== FaSha Shop — flyer.js (tab Flyer di halaman admin) ===== */
// Posisi tiap slot, diukur dari draft 1414 x 2000. c = lingkaran harga, l = label nama, p = area foto.
const FLY_SLOT = {"9":[{"c":[376,432,56],"l":[264,677,397,78],"p":[225,395,241,395,266,399,289,407,311,419,319,425,368,489,372,500,375,515,374,536,370,549,363,562,357,570,335,591,309,606,290,613,258,619,227,619,198,614,175,606,161,599,150,591,138,578,134,571,131,562,129,552,129,532,132,511,141,478,153,452,171,427,189,410,206,400]},{"c":[818,432,56],"l":[707,677,396,78],"p":[668,395,692,396,715,401,736,409,759,423,811,490,815,503,817,514,816,537,813,547,807,559,800,569,788,582,765,599,749,607,721,616,700,619,669,619,640,614,622,608,605,600,590,589,579,576,573,562,571,552,571,534,574,512,580,487,585,473,594,454,608,433,630,411,637,406,657,397]},{"c":[1261,432,56],"l":[1149,677,396,78],"p":[1110,395,1126,395,1154,400,1176,408,1191,416,1203,425,1253,489,1259,513,1259,532,1256,545,1248,561,1239,573,1219,591,1207,599,1178,612,1163,616,1143,619,1111,619,1079,613,1057,605,1044,598,1036,592,1023,579,1016,564,1013,551,1013,536,1015,519,1022,488,1034,458,1051,432,1071,412,1081,405,1091,400]},{"c":[376,893,56],"l":[265,1137,396,79],"p":[243,856,263,859,277,863,292,869,305,876,319,886,368,949,374,970,375,989,371,1007,367,1016,360,1027,343,1045,324,1059,311,1066,282,1076,256,1080,228,1080,203,1076,180,1069,163,1061,149,1051,138,1039,134,1032,129,1013,129,993,133,966,142,936,150,918,165,895,185,874,196,866,206,861,219,857]},{"c":[818,893,56],"l":[707,1137,396,79],"p":[685,856,705,859,722,864,749,877,761,886,810,949,816,969,817,991,813,1008,803,1026,783,1047,766,1059,746,1069,720,1077,698,1080,670,1080,641,1075,622,1069,602,1059,588,1048,579,1037,573,1022,571,1013,571,995,576,963,585,934,594,915,608,894,631,871,648,861,667,856]},{"c":[1261,893,56],"l":[1149,1137,396,79],"p":[1127,856,1147,859,1164,864,1184,873,1203,886,1253,950,1259,974,1259,993,1256,1006,1246,1025,1230,1043,1207,1060,1183,1071,1162,1077,1140,1080,1112,1080,1092,1077,1067,1070,1051,1063,1036,1053,1024,1041,1019,1033,1013,1012,1013,997,1018,964,1025,940,1035,917,1051,893,1072,872,1090,861,1109,856]},{"c":[376,1354,56],"l":[265,1598,396,78],"p":[244,1317,263,1320,280,1325,307,1338,319,1347,368,1410,374,1431,375,1450,371,1468,362,1485,356,1493,343,1506,324,1520,306,1529,277,1538,254,1541,229,1541,204,1537,178,1529,160,1520,147,1510,137,1498,131,1484,129,1474,129,1453,133,1427,143,1394,157,1367,169,1351,186,1334,196,1327,208,1321,224,1317]},{"c":[818,1354,56],"l":[707,1598,396,78],"p":[687,1317,706,1320,732,1329,749,1338,761,1347,810,1410,816,1430,817,1452,814,1466,805,1484,799,1492,785,1506,766,1520,738,1533,719,1538,696,1541,671,1541,646,1537,620,1529,602,1520,586,1507,576,1492,571,1474,571,1456,575,1428,585,1395,598,1369,613,1349,631,1332,648,1322,666,1317]},{"c":[1261,1354,56],"l":[1149,1598,396,78],"p":[1129,1317,1148,1320,1162,1324,1186,1335,1203,1346,1253,1411,1259,1435,1259,1454,1255,1469,1245,1487,1231,1503,1208,1520,1193,1528,1166,1537,1138,1541,1114,1541,1084,1536,1065,1530,1046,1521,1035,1513,1025,1503,1019,1494,1013,1472,1013,1458,1018,1425,1026,1398,1035,1378,1050,1355,1073,1332,1090,1322,1108,1317]}],"12":[{"c":[376,370,56],"l":[265,614,396,78],"p":[222,333,237,332,268,337,293,346,309,355,319,362,369,428,373,441,375,453,375,466,371,484,362,501,355,510,334,529,316,540,295,549,275,554,250,557,223,556,196,551,174,543,162,537,152,530,139,517,132,503,129,490,129,469,131,454,138,424,143,410,151,393,158,381,167,369,187,349,205,338]},{"c":[818,370,56],"l":[706,614,396,78],"p":[658,334,678,332,706,336,732,345,749,354,760,362,810,427,814,439,816,450,816,470,812,485,807,495,798,508,777,528,765,536,749,544,733,550,705,556,678,557,651,554,620,545,600,535,583,520,575,507,570,488,571,463,579,425,588,402,601,379,612,365,626,351,637,343]},{"c":[1259,372,56],"l":[1147,616,397,79],"p":[1126,335,1146,338,1160,342,1186,354,1201,364,1251,428,1257,450,1258,467,1254,486,1245,503,1238,512,1225,525,1207,538,1179,551,1160,556,1139,559,1111,559,1086,555,1063,548,1044,539,1033,531,1021,518,1014,503,1012,492,1012,470,1016,445,1020,429,1026,412,1034,395,1051,370,1069,352,1079,345,1089,340,1107,335]},{"c":[376,746,56],"l":[264,990,397,78],"p":[245,709,267,713,290,721,307,730,319,739,368,802,374,823,375,842,371,860,362,877,355,886,343,898,324,912,298,924,281,929,253,933,230,933,204,929,178,921,160,912,146,901,137,890,131,876,129,866,129,845,133,819,143,786,151,769,168,744,186,726,196,719,208,713,224,709]},{"c":[818,743,56],"l":[706,988,396,78],"p":[671,706,690,707,717,713,730,718,755,732,760,736,810,801,814,813,816,824,815,849,812,859,807,869,797,883,778,901,761,912,741,921,721,927,689,931,666,930,643,926,623,920,602,910,590,901,578,887,572,871,570,862,570,848,574,819,580,796,587,778,594,764,610,741,628,723,642,714,651,710]},{"c":[1259,743,56],"l":[1148,988,396,78],"p":[1104,707,1121,706,1148,710,1169,717,1189,727,1202,736,1252,802,1257,821,1258,839,1256,851,1249,868,1244,876,1233,889,1218,902,1206,910,1180,922,1157,928,1130,931,1108,930,1080,925,1062,919,1042,909,1034,903,1023,892,1015,877,1012,864,1012,842,1016,816,1024,789,1036,763,1049,744,1071,722,1078,717,1090,711]},{"c":[376,1117,56],"l":[265,1362,396,78],"p":[226,1080,249,1081,276,1087,301,1098,318,1109,368,1174,373,1189,375,1201,374,1221,370,1234,363,1247,357,1255,335,1276,323,1284,299,1295,279,1301,259,1304,226,1304,202,1300,182,1294,159,1283,150,1276,138,1263,134,1256,131,1247,129,1237,129,1217,132,1196,141,1163,153,1137,166,1118,188,1096,204,1086,215,1082]},{"c":[818,1117,56],"l":[706,1362,396,78],"p":[667,1080,691,1081,714,1086,735,1094,758,1108,810,1175,814,1187,816,1198,815,1223,811,1235,803,1249,796,1258,775,1277,766,1283,735,1297,720,1301,701,1304,668,1304,639,1299,614,1290,594,1278,580,1264,573,1249,570,1236,570,1222,574,1193,581,1167,585,1156,594,1138,609,1116,628,1097,638,1090,648,1085]},{"c":[1259,1117,56],"l":[1148,1362,396,78],"p":[1109,1080,1132,1081,1159,1087,1182,1097,1201,1109,1251,1174,1256,1189,1258,1202,1258,1213,1256,1225,1249,1242,1239,1256,1218,1276,1204,1285,1182,1295,1162,1301,1142,1304,1109,1304,1085,1300,1065,1294,1051,1288,1034,1277,1023,1266,1019,1260,1014,1248,1012,1237,1012,1216,1014,1201,1020,1175,1025,1160,1033,1142,1048,1119,1072,1095,1089,1085]},{"c":[376,1491,56],"l":[265,1735,396,79],"p":[225,1454,251,1455,277,1461,294,1468,317,1482,368,1548,372,1559,375,1574,374,1595,369,1610,360,1625,336,1649,313,1663,293,1671,278,1675,256,1678,228,1678,212,1676,195,1672,173,1664,158,1656,150,1650,138,1637,134,1630,131,1621,129,1611,129,1591,133,1564,142,1534,150,1516,165,1493,184,1473,196,1464,206,1459]},{"c":[818,1491,56],"l":[706,1735,396,79],"p":[684,1454,704,1457,721,1462,748,1475,760,1484,810,1548,816,1572,816,1591,813,1604,810,1611,800,1627,787,1641,764,1658,740,1669,719,1675,698,1678,669,1678,649,1675,624,1668,608,1661,593,1651,585,1644,576,1631,570,1610,570,1595,575,1562,582,1538,592,1515,608,1491,629,1470,636,1465,650,1458,666,1454]},{"c":[1259,1491,56],"l":[1148,1735,396,79],"p":[1108,1454,1133,1455,1160,1461,1186,1473,1202,1484,1251,1548,1255,1559,1258,1576,1257,1595,1251,1612,1243,1625,1219,1649,1194,1664,1176,1671,1161,1675,1139,1678,1111,1678,1095,1676,1078,1672,1058,1665,1044,1658,1033,1650,1021,1637,1017,1630,1014,1621,1012,1611,1012,1590,1015,1569,1021,1545,1033,1516,1048,1493,1068,1472,1079,1464,1089,1459]}]};
let FLY_N = 12, FLY_SEL = [], FLY_URL = '', FLY_HASIL = [];
const FLY_CACHE = {};

const flyHarga = p => p.diskon > 0 && p.diskon < p.harga ? p.diskon : p.harga;
const flyK = n => String(Math.round(n / 10) / 100).replace('.', ',') + 'K';

function loadFly() {
  if (!$('#fq')) {
    $('#p-fly').innerHTML =
      '<div class="ph"><h3>🖼️ Buat Flyer</h3></div><div class="card">' +
      '<div class="chips" id="flyJenis"></div>' +
      '<div class="sb"><input id="fq" placeholder="🔍 Cari produk" oninput="flyCari()"><button class="clr" type="button" onclick="clr(\'fq\')" title="Hapus">✕</button></div>' +
      '<div id="flyRes"></div><h4 id="flyJml" style="margin-top:10px"></h4><div id="flySel"></div>' +
      '<button class="btn full" id="bFly" style="margin-top:14px" onclick="flyGenerate()">Generate</button></div>' +
      '<div class="card" style="max-width:520px;margin:0 auto"><h4>Hasil flyer</h4><div id="flyView" class="empty">Belum ada flyer. Pilih produk lalu tekan Generate.</div>' +
      '<button class="btn full" id="bFlyDl" style="margin-top:12px" onclick="flyUnduh()" disabled>Download flyer (.jpg)</button></div>';
    $('#p-fly').addEventListener('click', flyKlik);
  }
  flyGambarDaftar();
  return swr('stok', 'admStokList', [0], r => { STOK = r.list; KAT = r.kategori; flyGambarDaftar(); }).catch(fail);
}

function flyCari() {
  const q = $('#fq').value.trim().toLowerCase();
  const l = q ? STOK.filter(p => !FLY_SEL.includes(p.nama) && (p.nama + ' ' + p.kategori).toLowerCase().includes(q)).slice(0, 8) : [];
  $('#flyRes').innerHTML = l.map(p => '<div class="li"><div><b>' + esc(p.nama) + '</b><br><small>' + flyK(flyHarga(p)) + ' • stok ' + p.stok + (p.foto ? '' : ' • belum ada foto') + '</small></div><button class="btn sm" data-add="' + esc(p.nama) + '">+ Pilih</button></div>').join('') ||
    (q ? '<div class="empty">Produk tidak ditemukan</div>' : '');
}

function flyGambarDaftar() {
  $('#flyJenis').innerHTML = [9, 12].map(n => '<button class="chip' + (n === FLY_N ? ' on' : '') + '" data-j="' + n + '">' + n + ' produk</button>').join('');
  $('#flyJml').textContent = 'Produk dipilih: ' + FLY_SEL.length + ' / ' + FLY_N;
  $('#flySel').innerHTML = FLY_SEL.map((n, i) => {
    const p = STOK.find(x => x.nama === n) || { foto: '', harga: 0 };
    return '<div class="li"><div class="th">' + (p.foto ? '<img src="' + esc(p.foto) + '" alt="">' : '🎀') + '</div><div style="flex:1;min-width:0"><b>' + (i + 1) + '. ' + esc(n) + '</b><br><small>' + flyK(flyHarga(p)) + '</small></div>' +
      '<button class="btn sm ghost" data-up="' + i + '"' + (i ? '' : ' disabled') + ' title="Naikkan urutan">↑</button><button class="btn sm bad" data-rm="' + i + '" title="Hapus">✕</button></div>';
  }).join('');
  flyCari();
}

function flyKlik(e) {
  const b = e.target.closest('[data-add],[data-rm],[data-up],[data-j]');
  if (!b) return;
  const d = b.dataset;
  if (d.j) {
    if (FLY_SEL.length > Number(d.j)) return toast('Kurangi dulu pilihan menjadi ' + d.j + ' produk');
    FLY_N = Number(d.j);
  } else if (d.add) {
    if (FLY_SEL.length >= FLY_N) return toast('Maksimal ' + FLY_N + ' produk');
    FLY_SEL.push(d.add); $('#fq').value = '';
  } else if (d.rm) FLY_SEL.splice(Number(d.rm), 1);
  else { const i = Number(d.up); FLY_SEL.splice(i - 1, 0, FLY_SEL.splice(i, 1)[0]); }
  flyGambarDaftar();
}

function flyImg(src) {
  return new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => no(new Error('Gambar tidak bisa dibaca')); im.src = src; });
}
async function flyAmbil(key, fn, arg) {
  if (!(key in FLY_CACHE)) { const u = await api(fn, arg); FLY_CACHE[key] = u ? await flyImg(u) : null; }
  return FLY_CACHE[key];
}

function flyBaris(c, teks, lebar) {
  const out = [''];
  teks.split(/\s+/).forEach(w => {
    const i = out.length - 1, coba = (out[i] + ' ' + w).trim();
    if (!out[i] || c.measureText(coba).width <= lebar) out[i] = coba; else out.push(w);
  });
  return out;
}

function flyProduk(c, S, p, foto, draft) {
  const [cx, cy, r] = S.c, [lx, ly, lw, lh] = S.l;
  const xs = S.p.filter((v, i) => !(i % 2)), ys = S.p.filter((v, i) => i % 2);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), bw = Math.max(...xs) - x0, bh = Math.max(...ys) - y0;

  // Foto produk di dalam bingkai (menutup gambar awan)
  c.save();
  c.beginPath();
  xs.forEach((x, i) => c[i ? 'lineTo' : 'moveTo'](x, ys[i]));
  c.closePath();
  c.fillStyle = c.strokeStyle = '#fff'; c.lineWidth = 4; c.fill(); c.stroke(); c.clip();
  if (foto) {
    const s = Math.min(bw * .9 / foto.width, bh * .96 / foto.height), w = foto.width * s, h = foto.height * s;
    c.drawImage(foto, x0 + (bw - w) / 2, y0 + (bh - h) / 2, w, h);
  }
  c.restore();

  // Kembalikan lingkaran kuning dari draft di atas foto
  c.save();
  c.beginPath(); c.arc(cx, cy, r + 2, 0, 7); c.clip();
  c.drawImage(draft, 0, 0, 1414, 2000);
  c.restore();

  c.textAlign = 'center'; c.textBaseline = 'middle';
  const harga = flyK(flyHarga(p));
  let f = Math.round(r * .68);
  do { c.font = '700 ' + f-- + 'px Poppins'; } while (c.measureText(harga).width > r * 1.75);
  c.fillStyle = '#111'; c.fillText(harga, cx, cy);
  const maks = lw - 30;
  let fs = 27, br;
  do { c.font = '500 ' + fs-- + 'px Poppins'; br = flyBaris(c, p.nama, maks); } while ((br.length > 2 || br.some(t => c.measureText(t).width > maks)) && fs > 14);
  c.fillStyle = '#fff';
  br.slice(0, 2).forEach((t, k, a) => c.fillText(t, lx, ly + (k - (a.length - 1) / 2) * lh * .45, maks));
}

async function flyGenerate() {
  if (FLY_SEL.length !== FLY_N) return toast('Pilih tepat ' + FLY_N + ' produk (sekarang ' + FLY_SEL.length + ')');
  const b = $('#bFly'), n = FLY_N, nama = FLY_SEL.slice();
  busy(b, true, 'Membuat flyer…');
  try {
    const draft = await flyAmbil('draft' + n, 'admFlyerTemplate', n);
    const foto = await Promise.all(nama.map(x => flyAmbil('foto:' + (STOK.find(p => p.nama === x) || {}).foto, 'admFlyerFoto', x)));
    await Promise.all([document.fonts.load('500 26px Poppins'), document.fonts.load('700 40px Poppins')]);
    const cv = document.createElement('canvas'), c = cv.getContext('2d');
    cv.width = draft.width; cv.height = draft.height;
    c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height);
    c.drawImage(draft, 0, 0);
    c.scale(cv.width / 1414, cv.height / 2000);
    nama.forEach((x, i) => flyProduk(c, FLY_SLOT[n][i], STOK.find(p => p.nama === x), foto[i], draft));
    FLY_URL = cv.toDataURL('image/jpeg', .92);
    FLY_HASIL = nama;
    $('#flyView').className = '';
    $('#flyView').innerHTML = '<img src="' + FLY_URL + '" alt="Hasil flyer" style="width:100%;display:block;border-radius:12px">';
    $('#bFlyDl').disabled = false;
    const kosong = foto.filter(f => !f).length;
    toast(kosong ? 'Flyer jadi, tetapi ' + kosong + ' produk belum punya foto' : 'Flyer jadi ✔');
  } catch (e) { fail(e); }
  busy(b, false);
}

// Simpan pratinjau kecil ke Log History
async function flyCatat(file) {
  try {
    const im = await flyImg(FLY_URL), cv = document.createElement('canvas');
    cv.width = 90; cv.height = Math.round(90 * im.height / im.width);
    cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
    await api('admFlyerLog', { produk: FLY_HASIL, file: file, thumb: cv.toDataURL('image/jpeg', .6) });
  } catch (e) { toast('Flyer terunduh, tetapi gagal dicatat di log'); }
}

function flyUnduh() {
  const a = document.createElement('a');
  a.href = FLY_URL; a.download = 'flyer-fasha-' + new Date().toLocaleDateString('sv') + '.jpg';
  document.body.appendChild(a); a.click(); a.remove();
  flyCatat(a.download);
}
