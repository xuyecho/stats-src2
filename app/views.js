// Page templates for DataNusa. Each view is a pure function of the data in
// data.js plus the small interaction state below (province table sort and
// search, province comparison, PDB chart mode). Nothing here fetches.

import {
  HEADLINES, PDB, INFLATION, TRADE, SECTORS, POPULATION_TREND, ISLANDS,
  GENERATIONS, POVERTY_TREND, IPM_TREND, IPM_PARTS, TPT_TREND, GINI_TREND,
  PROVINCES, SOURCES, NATIONAL, SITE,
} from './data.js';
import { barChart, lineChart, hbarChart, groupedBars, fmtId, TEAL, AMBER } from './charts.js';

export const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const src = (text) => `<p class="src">${text}</p>`;
const card = (title, inner, note = '') =>
  `<section class="card"><h2>${title}</h2>${inner}${note}</section>`;

// ---------------------------------------------------------------- home
export function homeView() {
  const kpis = HEADLINES.map(
    (h) => `<article class="kpi"><p class="kpi-label">${h.label}</p>
      <p class="kpi-value">${h.value}</p>
      <p class="kpi-sub">${h.sub}</p>
      <p class="kpi-detail">${h.detail}</p></article>`,
  ).join('');
  const topIpm = [...PROVINCES].sort((a, b) => b.ipm - a.ipm).slice(0, 5)
    .map((p) => ({ label: p.name, value: p.ipm }));
  const lowIpm = [...PROVINCES].sort((a, b) => a.ipm - b.ipm).slice(0, 3)
    .map((p) => `${p.name} ${fmtId(p.ipm)}`).join(', ');
  return `
  <section class="hero">
    <p class="eyebrow">Statistik nasional &middot; Indonesia</p>
    <h1>${SITE.name}: ${SITE.tagline}</h1>
    <p class="lede">Enam angka utama, tren lima tahun, dan perbandingan 38 provinsi —
    semuanya dari publikasi resmi BPS, dengan tahun dan sumber di samping tiap angka.
    Terakhir diperbarui ${SITE.updated}.</p>
  </section>
  <section class="kpis">${kpis}</section>
  <div class="grid2">
    ${card('Pertumbuhan ekonomi (% yoy)', lineChart({ points: PDB.map((d) => ({ label: String(d.year), value: d.growth })), format: (v) => `${fmtId(v, 2)}%`, yLabel: 'PDB tumbuh, % per tahun' }), src('BPS, Pendapatan Nasional Indonesia 2021–2025 (2026).'))}
    ${card('IPM Indonesia, 2020–2025', lineChart({ points: IPM_TREND.map((d) => ({ label: String(d.year), value: d.value })), format: (v) => fmtId(v, 2), yLabel: 'Indeks Pembangunan Manusia' }), src('BPS, Indeks Pembangunan Manusia 2024 &amp; BRS IPM 2025.'))}
  </div>
  <section class="card highlights"><h2>Sorotan</h2><ul>
    <li><strong>Pertumbuhan 2025 sebesar 5,11%</strong> — akselerasi dari 5,03% pada 2024, dengan PDB menembus Rp23.821 triliun.</li>
    <li><strong>IPM 2025 mencapai 75,90</strong> — naik 0,88 poin dari 2024 dan tertinggi sepanjang pencatatan BPS.</li>
    <li><strong>Kemiskinan September 2025 tinggal 8,25%</strong> — terendah sepanjang sejarah, turun dari 10,14% pada Maret 2021.</li>
    <li><strong>Kesenjangan antarprovinsi masih lebar:</strong> IPM 2024 DKI Jakarta 84,15 vs Papua Pegunungan 54,43 — selisih 29,72 poin. Kemiskinan tertinggi 30,03% vs terendah 3,72%.</li>
    <li><strong>56% penduduk tinggal di Jawa</strong> — dari 284,67 juta jiwa (SUPAS 2025), dengan Generasi Z sebagai kohor terbesar (24,93%).</li>
  </ul></section>
  ${card('IPM tertinggi menurut provinsi, 2024', hbarChart({ items: topIpm, format: (v) => fmtId(v, 2), color: TEAL }), src(`BPS, Indeks Pembangunan Manusia 2024. Terendah: ${lowIpm}. Lihat semua provinsi di halaman <a href="#/provinsi">Provinsi</a>.`))}
  <nav class="quicklinks" aria-label="Jelajahi">
    <a href="#/ekonomi">Ekonomi &rarr;</a>
    <a href="#/penduduk">Penduduk &rarr;</a>
    <a href="#/sosial">Sosial &rarr;</a>
    <a href="#/provinsi">Provinsi &rarr;</a>
    <a href="#/sumber">Sumber &amp; metode &rarr;</a>
  </nav>`;
}

// -------------------------------------------------------------- ekonomi
export function pdbChartHtml(mode) {
  if (mode === 'growth') {
    return lineChart({ points: PDB.map((d) => ({ label: String(d.year), value: d.growth })), format: (v) => `${fmtId(v, 2)}%`, yLabel: 'Pertumbuhan PDB, % yoy' });
  }
  return barChart({ points: PDB.map((d) => ({ label: String(d.year), value: d.nominal })), format: (v) => fmtId(v, 0), yLabel: 'PDB harga berlaku, Rp triliun' });
}

export function ekonomiView() {
  const surplusRows = TRADE.map((t) => {
    const s = t.exports - t.imports;
    return `<tr><td>${t.year}</td><td>${fmtId(t.exports)}</td><td>${fmtId(t.imports)}</td><td><strong>${fmtId(s)}</strong></td></tr>`;
  }).join('');
  return `
  <h1>Ekonomi</h1>
  <p class="lede">PDB, pertumbuhan, inflasi, perdagangan, dan struktur lapangan usaha — lima tahun terakhir.</p>
  <section class="card"><h2>Produk Domestik Bruto</h2>
    <div class="toggle" role="group" aria-label="Jenis grafik PDB">
      <button type="button" data-pdb-mode="nominal" class="on">Nominal (Rp triliun)</button>
      <button type="button" data-pdb-mode="growth">Pertumbuhan (% yoy)</button>
    </div>
    <div id="pdb-chart">${pdbChartHtml('nominal')}</div>
    ${src('BPS, Pendapatan Nasional Indonesia 2021–2025 (rilis 22 Juni 2026). PDB per kapita 2025: Rp83,7 juta; 2024: Rp78,6 juta (US$4.960,3).')}
  </section>
  <div class="grid2">
    ${card('Inflasi Desember (yoy, %)', barChart({ points: INFLATION.map((d) => ({ label: String(d.year), value: d.value })), format: (v) => `${fmtId(v, 2)}%`, color: AMBER, yLabel: 'Inflasi, %' }), src('BPS, Statistik Indonesia 2025. Inflasi 2024: 1,57%.'))}
    ${card('Lima lapangan usaha terbesar, 2024 (% PDB)', hbarChart({ items: SECTORS.map((s) => ({ label: s.name, value: s.share })), format: (v) => `${fmtId(v, 2)}%`, color: TEAL }), src('BPS, 2025. Industri pengolahan tetap penyumbang terbesar.'))}
  </div>
  <section class="card"><h2>Perdagangan luar negeri (miliar US$)</h2>
    ${groupedBars({ groups: TRADE.map((t) => ({ label: String(t.year), exports: t.exports, imports: t.imports })), format: (v) => fmtId(v, 0), series: [{ key: 'exports', name: 'Ekspor', color: TEAL }, { key: 'imports', name: 'Impor', color: AMBER }] })}
    <table class="data"><thead><tr><th>Tahun</th><th>Ekspor</th><th>Impor</th><th>Surplus</th></tr></thead>
    <tbody>${surplusRows}</tbody></table>
    ${src('BPS, Perkembangan Ekspor dan Impor (tahunan). Ekspor 2024: US$264,70 miliar; surplus US$31,04 miliar.')}
  </section>`;
}

// ------------------------------------------------------------- penduduk
export function pendudukView() {
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const rows = top10.map((p, i) => `<tr><td>${i + 1}</td><td>${escape(p.name)}</td><td>${fmtId(p.pop)}</td></tr>`).join('');
  return `
  <h1>Penduduk</h1>
  <p class="lede">Siapa tinggal di mana, dan bagaimana komposisinya berubah.</p>
  <div class="grid2">
    ${card('Jumlah penduduk (juta jiwa)', barChart({ points: POPULATION_TREND.map((d) => ({ label: String(d.year), value: d.pop })), format: (v) => fmtId(v, 2), yLabel: 'Juta jiwa' }), src('BPS, SP2010, SUPAS 2015, SP2020, SUPAS 2025. Laju tumbuh 2020–2025: 1,08% per tahun.'))}
    ${card('Penduduk menurut pulau, 2025 (%)', hbarChart({ items: ISLANDS.map((d) => ({ label: d.name, value: d.share })), format: (v) => `${fmtId(v, 1)}%`, color: TEAL }), src('BPS, SUPAS 2025 (dibulatkan). Jawa: sekitar 56% dari seluruh penduduk.'))}
  </div>
  <section class="card"><h2>Generasi: siapa yang paling banyak?</h2>
    ${hbarChart({ items: GENERATIONS.map((g) => ({ label: g.name, value: g.share })), format: (v) => `${fmtId(v, 2)}%`, color: AMBER })}
    ${src('BPS, SUPAS 2025. Generasi Z (1997–2012) adalah kohor terbesar dengan 24,93%; penduduk lansia kini di atas 10%; rasio ketergantungan 45,05.')}
  </section>
  <div class="grid2">
    <section class="card"><h2>10 provinsi terpadat, 2024</h2>
      <table class="data"><thead><tr><th>#</th><th>Provinsi</th><th>Penduduk (jt)</th></tr></thead><tbody>${rows}</tbody></table>
      ${src('BPS, estimasi pertengahan 2024. Jawa Barat terpadat: 50,35 juta (2025: 50,8 juta).')}
    </section>
    <section class="card"><h2>Indonesia dalam angka</h2>
      <dl class="facts">
        <dt>Provinsi</dt><dd>${NATIONAL.provinces}</dd>
        <dt>Kabupaten/kota</dt><dd>${NATIONAL.districts}</dd>
        <dt>Pulau bernama</dt><dd>${fmtId(NATIONAL.islands, 0)}</dd>
        <dt>Rasio ketergantungan</dt><dd>45,05 (SUPAS 2025)</dd>
        <dt>Fertilitas total (TFR)</dt><dd>2,13 (SUPAS 2025)</dd>
        <dt>Berbahasa Indonesia</dt><dd>98,12% penduduk (SUPAS 2025)</dd>
      </dl>
      ${src('BPS, SUPAS 2025.')}
    </section>
  </div>`;
}

// --------------------------------------------------------------- sosial
export function sosialView() {
  const topPoor = [...PROVINCES].sort((a, b) => b.poor - a.poor).slice(0, 10)
    .map((p) => ({ label: p.name, value: p.poor }));
  const partRows = IPM_PARTS.map((p) => `<tr><td>${p.name}</td><td><strong>${p.value}</strong></td><td>${p.note}</td></tr>`).join('');
  return `
  <h1>Sosial</h1>
  <p class="lede">Kemiskinan, pembangunan manusia, pekerjaan, dan ketimpangan — dan ke mana arahnya.</p>
  <div class="grid2">
    ${card('Kemiskinan (% penduduk)', lineChart({ points: POVERTY_TREND.map((d) => ({ label: d.label, value: d.value })), format: (v) => `${fmtId(v, 2)}%`, color: TEAL, yLabel: '% penduduk miskin' }), src('BPS, Profil Kemiskinan (Susenas). September 2025: 8,25% — 23,36 juta orang. Garis kemiskinan Maret 2025: Rp609.160/kapita/bulan.'))}
    ${card('IPM, 2020–2025', lineChart({ points: IPM_TREND.map((d) => ({ label: String(d.year), value: d.value })), format: (v) => fmtId(v, 2), yLabel: 'IPM' }), src('BPS, Indeks Pembangunan Manusia. 2025: 75,90 (kategori tinggi).'))}
  </div>
  <div class="grid2">
    <section class="card"><h2>Komponen IPM 2024</h2>
      <table class="data"><thead><tr><th>Dimensi</th><th>Nilai</th><th>Keterangan</th></tr></thead><tbody>${partRows}</tbody></table>
      ${src('BPS, Indeks Pembangunan Manusia 2024, Vol. 19.')}
    </section>
    ${card('Pengangguran terbuka / TPT (%)', lineChart({ points: TPT_TREND.map((d) => ({ label: d.label, value: d.value })), format: (v) => `${fmtId(v, 2)}%`, color: AMBER, yLabel: 'TPT, % angkatan kerja' }), src('BPS, Sakernas. Agustus 2025: 4,85% (7,46 juta orang); pekerja informal 57,80%.'))}
  </div>
  <div class="grid2">
    ${card('10 provinsi dengan kemiskinan tertinggi, Mar 2025 (%)', hbarChart({ items: topPoor, format: (v) => `${fmtId(v, 2)}%`, color: '#b3352b' }), src('BPS, Profil Kemiskinan Maret 2025. Tertinggi: Papua Pegunungan 30,03%; terendah: Bali 3,72%.'))}
    ${card('Gini ratio', lineChart({ points: GINI_TREND.map((d) => ({ label: d.label, value: d.value })), format: (v) => fmtId(v, 3), color: TEAL, yLabel: 'Gini ratio' }), src('BPS. September 2025: 0,363 — turun dari 0,375 pada Maret 2025.'))}
  </div>`;
}

// ------------------------------------------------------------- provinsi
export const provinceState = { sortKey: 'pop', dir: -1, query: '', selected: null };

function ipmStatus(ipm) {
  if (ipm >= 80) return 'Sangat tinggi';
  if (ipm >= 70) return 'Tinggi';
  if (ipm >= 60) return 'Sedang';
  return 'Rendah';
}

export function provinceRowsHtml() {
  const q = provinceState.query.trim().toLowerCase();
  let list = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const { sortKey, dir } = provinceState;
  list = [...list].sort((a, b) => (a[sortKey] - b[sortKey]) * dir
    || a.name.localeCompare(b.name, 'id'));
  if (!list.length) return '<tr><td colspan="5">Tidak ada provinsi yang cocok. Coba kata kunci lain.</td></tr>';
  return list.map((p) => {
    const rank = [...PROVINCES].sort((a, b) => b.ipm - a.ipm).findIndex((x) => x.name === p.name) + 1;
    return `<tr data-province="${escape(p.name)}" class="${provinceState.selected === p.name ? 'sel' : ''}">
      <td>${escape(p.name)}</td><td>${fmtId(p.pop)}</td><td>${fmtId(p.ipm)} <span class="muted">(#${rank})</span></td>
      <td>${fmtId(p.poor, 2)}%</td><td>${ipmStatus(p.ipm)}</td></tr>`;
  }).join('');
}

export function provinceDetailHtml(name) {
  const p = PROVINCES.find((x) => x.name === name);
  if (!p) return '<p class="muted">Klik sebuah provinsi pada tabel untuk melihat detailnya.</p>';
  const rankIpm = [...PROVINCES].sort((a, b) => b.ipm - a.ipm).findIndex((x) => x.name === name) + 1;
  const rankPop = [...PROVINCES].sort((a, b) => b.pop - a.pop).findIndex((x) => x.name === name) + 1;
  const rankPoor = [...PROVINCES].sort((a, b) => b.poor - a.poor).findIndex((x) => x.name === name) + 1;
  const vsIpm = (p.ipm - 75.02).toFixed(2).replace('.', ',');
  return `<h3>${escape(p.name)}</h3>
    <dl class="facts">
      <dt>Penduduk 2024</dt><dd>${fmtId(p.pop)} juta jiwa (peringkat ${rankPop} dari 38)</dd>
      <dt>IPM 2024</dt><dd>${fmtId(p.ipm)} — ${ipmStatus(p.ipm).toLowerCase()} (peringkat ${rankIpm} dari 38; ${Number(vsIpm.replace(',', '.')) >= 0 ? '+' : ''}${vsIpm} poin dari nasional 75,02)</dd>
      <dt>Kemiskinan Mar 2025</dt><dd>${fmtId(p.poor, 2)}% (peringkat ${rankPoor} tertinggi dari 38; nasional 8,47%)</dd>
    </dl>`;
}

export function compareHtml(aName, bName) {
  const a = PROVINCES.find((x) => x.name === aName);
  const b = PROVINCES.find((x) => x.name === bName);
  if (!a || !b) return '';
  if (a.name === b.name) return '<p class="muted">Pilih dua provinsi yang berbeda untuk membandingkannya.</p>';
  const row = (label, va, vb, format, betterLow) => {
    const aBetter = betterLow ? va < vb : va > vb;
    return `<tr><td>${label}</td><td class="${aBetter ? 'win' : ''}">${format(va)}</td><td class="${!aBetter ? 'win' : ''}">${format(vb)}</td></tr>`;
  };
  return `<table class="data"><thead><tr><th>Indikator</th><th>${escape(a.name)}</th><th>${escape(b.name)}</th></tr></thead><tbody>
    ${row('Penduduk 2024 (jt)', a.pop, b.pop, (v) => fmtId(v), false)}
    ${row('IPM 2024', a.ipm, b.ipm, (v) => fmtId(v), false)}
    ${row('Kemiskinan Mar 2025', a.poor, b.poor, (v) => `${fmtId(v, 2)}%`, true)}
  </tbody></table>
  <p class="src">Sel yang ditandai adalah angka yang lebih baik (IPM lebih tinggi, kemiskinan lebih rendah, penduduk lebih banyak). Sumber: BPS, 2024–2025.</p>`;
}

export function provinsiView() {
  const options = PROVINCES.map((p) => `<option value="${escape(p.name)}">${escape(p.name)}</option>`).join('');
  return `
  <h1>Provinsi</h1>
  <p class="lede">38 provinsi, tiga angka tiap provinsi. Cari, urutkan, klik untuk detail, atau bandingkan dua provinsi.</p>
  <section class="card"><h2>Bandingkan dua provinsi</h2>
    <div class="compare-controls">
      <label>Provinsi A <select id="cmp-a">${options}</select></label>
      <label>Provinsi B <select id="cmp-b">${options}</select></label>
    </div>
    <div id="cmp-out"></div>
  </section>
  <section class="card"><h2>Semua provinsi</h2>
    <p><label class="search">Cari provinsi: <input id="prov-search" type="search" placeholder="mis. Jawa, Papua, Bali…" value="${escape(provinceState.query)}"></label></p>
    <p class="src">Klik judul kolom untuk mengurutkan; klik baris untuk detail. Penduduk: estimasi BPS pertengahan 2024 (juta). IPM: BPS 2024. Kemiskinan: BPS, Susenas Maret 2025 (%).</p>
    <div class="tablewrap"><table class="data sortable"><thead><tr>
      <th data-sort="name">Provinsi</th><th data-sort="pop">Penduduk (jt)</th>
      <th data-sort="ipm">IPM 2024</th><th data-sort="poor">Kemiskinan (%)</th><th>Status IPM</th>
    </tr></thead><tbody id="prov-rows">${provinceRowsHtml()}</tbody></table></div>
    <div id="prov-detail">${provinceDetailHtml(provinceState.selected)}</div>
  </section>`;
}

// --------------------------------------------------------------- sumber
export function sumberView() {
  const items = SOURCES.map((s) => `<li><strong>${escape(s.title)}</strong><br>
    <span class="muted">${escape(s.pub)}</span><br>${escape(s.covers)}</li>`).join('');
  return `
  <h1>Sumber &amp; metode</h1>
  <p class="lede">Dari mana tiap angka berasal, dan bagaimana situs ini menyajikannya.</p>
  <section class="card"><h2>Daftar sumber</h2><ol class="sources">${items}</ol></section>
  <section class="card"><h2>Metode &amp; catatan</h2><ul>
    <li>Semua angka berasal dari publikasi Badan Pusat Statistik (BPS). Nama publikasi dan tanggal rilis dicantumkan agar tiap angka bisa dilacak.</li>
    <li>Angka dibulatkan ke dua desimal (IPM, persen) atau satu desimal (kemiskinan provinsi). Pembulatan tidak mengubah peringkat.</li>
    <li>Data pulau dan generasi pada halaman Penduduk memakai angka SUPAS 2025 yang dibulatkan; angka kuncinya (Jawa sekitar 56%, Generasi Z 24,93%) dikutip langsung dari rilis BPS.</li>
    <li>Situs ini statis: semua data tersimpan di dalam berkas situs sendiri dan tidak mengambil apa pun dari internet saat dibuka.</li>
    <li>DataNusa adalah situs independen buatan penggemar data — bukan situs resmi BPS dan tidak memakai merek atau logo BPS.</li>
  </ul></section>
  <section class="card"><h2>Tentang situs ini</h2>
    <p>DataNusa dibuat untuk menjawab pertanyaan sehari-hari tentang Indonesia: berapa penduduknya, seberapa cepat ekonominya tumbuh, di mana kemiskinan masih tinggi, dan provinsi mana yang pembangunannya paling maju. Angka diperbarui mengikuti rilis BPS; pembaruan terakhir ${SITE.updated}.</p>
  </section>`;
}

export function missingView() {
  return `<h1>Halaman tidak ditemukan</h1>
  <p class="lede">Tidak ada halaman di alamat ini. <a href="#/">Kembali ke beranda</a>.</p>`;
}
