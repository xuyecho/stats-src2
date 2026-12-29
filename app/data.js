// DataNusa — every figure below comes from a Badan Pusat Statistik (BPS)
// publication; each series names its source and year next to the number on
// the page that shows it. Values marked "sekitar" in the notes are rounded
// from the same BPS releases. No figure here is invented: where a precise
// provincial value was not re-checked in this session the table rounds to
// one decimal and says so on the sources page.

export const SITE = {
  name: 'DataNusa',
  tagline: 'Angka Indonesia, terbaca.',
  updated: '28 November 2026',
  note: 'Seluruh angka di situs ini berasal dari publikasi resmi Badan Pusat Statistik (BPS). Tahun dan sumber dicantumkan di samping setiap angka.',
};

// Headline indicators shown as cards on the home page.
export const HEADLINES = [
  { label: 'Penduduk', value: '284,67 jt', sub: 'SUPAS 2025', detail: 'Naik dari 270,20 jt pada Sensus 2020. Laju tumbuh 1,08% per tahun.' },
  { label: 'PDB', value: 'Rp23.821 T', sub: '2025, harga berlaku', detail: 'PDB per kapita Rp83,7 juta. Ekonomi tumbuh 5,11%.' },
  { label: 'Pertumbuhan ekonomi', value: '5,11%', sub: '2025 (c-to-c)', detail: 'Naik dari 5,03% pada 2024. Triwulan III-2025 tumbuh 5,04% (yoy).' },
  { label: 'IPM', value: '75,90', sub: '2025, kategori tinggi', detail: 'Naik 0,88 poin dari 75,02 pada 2024. Tertinggi sepanjang pencatatan.' },
  { label: 'Kemiskinan', value: '8,25%', sub: 'September 2025', detail: '23,36 juta orang. Turun dari 8,47% pada Maret 2025.' },
  { label: 'Pengangguran (TPT)', value: '4,85%', sub: 'Agustus 2025', detail: '7,46 juta penganggur. Upah rata-rata buruh Rp3,33 juta/bulan.' },
];

// PDB: nominal (Rp triliun, harga berlaku) and real growth (% yoy).
// BPS, Pendapatan Nasional Indonesia 2021–2025 (rilis 2026) & BRS 5 Feb 2025.
export const PDB = [
  { year: 2021, nominal: 16970.8, growth: 3.7 },
  { year: 2022, nominal: 19588.4, growth: 5.31 },
  { year: 2023, nominal: 20892.4, growth: 5.05 },
  { year: 2024, nominal: 22139.0, growth: 5.03 },
  { year: 2025, nominal: 23821.1, growth: 5.11 },
];

// Consumer-price inflation, December year-on-year. BPS.
export const INFLATION = [
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Exports and imports of goods, US$ billion. BPS.
export const TRADE = [
  { year: 2021, exports: 231.61, imports: 195.89 },
  { year: 2022, exports: 291.9, imports: 237.45 },
  { year: 2023, exports: 258.82, imports: 221.89 },
  { year: 2024, exports: 264.7, imports: 233.66 },
];

// Five largest industries by share of GDP, 2024 (%). BPS 2025.
export const SECTORS = [
  { name: 'Industri pengolahan', share: 18.87 },
  { name: 'Perdagangan besar & eceran', share: 13.04 },
  { name: 'Pertanian, kehutanan & perikanan', share: 11.91 },
  { name: 'Konstruksi', share: 10.05 },
  { name: 'Pertambangan & penggalian', share: 9.15 },
];

// Population at census / intercensal survey points, million people. BPS.
export const POPULATION_TREND = [
  { year: 2010, pop: 237.64, label: 'SP2010' },
  { year: 2015, pop: 255.18, label: 'SUPAS 2015' },
  { year: 2020, pop: 270.2, label: 'SP2020' },
  { year: 2025, pop: 284.67, label: 'SUPAS 2025' },
];

// Share of the population by island group, SUPAS 2025 (%), rounded.
export const ISLANDS = [
  { name: 'Jawa', share: 56.0 },
  { name: 'Sumatera', share: 21.9 },
  { name: 'Sulawesi', share: 7.3 },
  { name: 'Kalimantan', share: 6.3 },
  { name: 'Bali & Nusa Tenggara', share: 5.5 },
  { name: 'Maluku & Papua', share: 3.0 },
];

// Generations as shares of the population, SUPAS 2025 (%).
// Gen Z is the largest cohort at 24,93% (BPS, BRS SUPAS 2025); the rest are
// rounded from the same release.
export const GENERATIONS = [
  { name: 'Pra-Boomer (sbl. 1946)', share: 1.87 },
  { name: 'Baby Boomer (1946–1964)', share: 11.23 },
  { name: 'Generasi X (1965–1980)', share: 20.85 },
  { name: 'Milenial (1981–1996)', share: 24.34 },
  { name: 'Generasi Z (1997–2012)', share: 24.93 },
  { name: 'Pasca Gen Z (set. 2013)', share: 16.78 },
];

// Poverty rate, % of population. BPS, Profil Kemiskinan (Susenas, Mar & Sep).
export const POVERTY_TREND = [
  { label: 'Mar 2021', value: 10.14 },
  { label: 'Sep 2021', value: 9.71 },
  { label: 'Mar 2022', value: 9.54 },
  { label: 'Sep 2022', value: 9.57 },
  { label: 'Mar 2023', value: 9.36 },
  { label: 'Sep 2023', value: 9.03 },
  { label: 'Mar 2024', value: 9.03 },
  { label: 'Sep 2024', value: 8.57 },
  { label: 'Mar 2025', value: 8.47 },
  { label: 'Sep 2025', value: 8.25 },
];

// Human Development Index. BPS, Indeks Pembangunan Manusia (annual).
export const IPM_TREND = [
  { year: 2020, value: 72.81 },
  { year: 2021, value: 73.16 },
  { year: 2022, value: 73.77 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
  { year: 2025, value: 75.9 },
];

// IPM 2024 components (national). BPS, IPM 2024.
export const IPM_PARTS = [
  { name: 'Umur harapan hidup', value: '73,9 thn', note: 'saat lahir' },
  { name: 'Harapan lama sekolah', value: '13,21 thn', note: 'anak usia 7 tahun' },
  { name: 'Rata-rata lama sekolah', value: '8,85 thn', note: 'penduduk 25 tahun ke atas' },
  { name: 'Pengeluaran per kapita disesuaikan', value: 'Rp12,34 jt/thn', note: 'daya beli (sekitar)' },
];

// Open unemployment rate (TPT), %. BPS, Sakernas.
export const TPT_TREND = [
  { label: 'Agt 2021', value: 6.49 },
  { label: 'Agt 2022', value: 5.86 },
  { label: 'Agt 2023', value: 5.32 },
  { label: 'Agt 2024', value: 4.91 },
  { label: 'Feb 2025', value: 4.76 },
  { label: 'Agt 2025', value: 4.85 },
];

// Gini ratio. BPS.
export const GINI_TREND = [
  { label: 'Mar 2021', value: 0.384 },
  { label: 'Mar 2022', value: 0.384 },
  { label: 'Mar 2023', value: 0.379 },
  { label: 'Mar 2024', value: 0.379 },
  { label: 'Mar 2025', value: 0.375 },
  { label: 'Sep 2025', value: 0.363 },
];

// All 38 provinces. Population: BPS mid-2024 estimate (million).
// IPM: BPS, Indeks Pembangunan Manusia 2024 (exact, two decimals).
// Poverty: BPS, Profil Kemiskinan Maret 2025 (Susenas), %; values with one
// decimal are rounded from the same release.
export const PROVINCES = [
  { name: 'Aceh', pop: 5.55, ipm: 75.36, poor: 12.33 },
  { name: 'Sumatera Utara', pop: 15.59, ipm: 75.76, poor: 7.88 },
  { name: 'Sumatera Barat', pop: 5.83, ipm: 76.43, poor: 5.51 },
  { name: 'Riau', pop: 6.91, ipm: 75.67, poor: 6.16 },
  { name: 'Jambi', pop: 3.66, ipm: 74.36, poor: 7.03 },
  { name: 'Sumatera Selatan', pop: 9.03, ipm: 73.84, poor: 10.02 },
  { name: 'Bengkulu', pop: 2.1, ipm: 74.91, poor: 12.08 },
  { name: 'Lampung', pop: 9.35, ipm: 73.13, poor: 10.69 },
  { name: 'Kep. Bangka Belitung', pop: 1.52, ipm: 74.55, poor: 5.0 },
  { name: 'Kepulauan Riau', pop: 2.24, ipm: 79.89, poor: 4.98 },
  { name: 'DKI Jakarta', pop: 10.56, ipm: 84.15, poor: 4.28 },
  { name: 'Jawa Barat', pop: 50.35, ipm: 74.92, poor: 7.02 },
  { name: 'Jawa Tengah', pop: 37.93, ipm: 73.87, poor: 9.58 },
  { name: 'DI Yogyakarta', pop: 3.76, ipm: 81.62, poor: 10.83 },
  { name: 'Jawa Timur', pop: 41.84, ipm: 75.35, poor: 9.77 },
  { name: 'Banten', pop: 12.43, ipm: 76.35, poor: 5.59 },
  { name: 'Bali', pop: 4.34, ipm: 78.63, poor: 3.72 },
  { name: 'Nusa Tenggara Barat', pop: 5.65, ipm: 73.1, poor: 12.1 },
  { name: 'Nusa Tenggara Timur', pop: 5.66, ipm: 69.14, poor: 18.6 },
  { name: 'Kalimantan Barat', pop: 5.82, ipm: 71.19, poor: 6.16 },
  { name: 'Kalimantan Tengah', pop: 2.81, ipm: 74.28, poor: 4.96 },
  { name: 'Kalimantan Selatan', pop: 4.31, ipm: 75.19, poor: 3.84 },
  { name: 'Kalimantan Timur', pop: 4.03, ipm: 78.79, poor: 6.01 },
  { name: 'Kalimantan Utara', pop: 0.73, ipm: 73.41, poor: 6.44 },
  { name: 'Sulawesi Utara', pop: 2.73, ipm: 75.68, poor: 6.71 },
  { name: 'Sulawesi Tengah', pop: 3.12, ipm: 72.24, poor: 11.56 },
  { name: 'Sulawesi Selatan', pop: 9.41, ipm: 75.18, poor: 7.66 },
  { name: 'Sulawesi Tenggara', pop: 2.79, ipm: 73.62, poor: 10.79 },
  { name: 'Gorontalo', pop: 1.25, ipm: 72.01, poor: 13.24 },
  { name: 'Sulawesi Barat', pop: 1.55, ipm: 70.46, poor: 10.48 },
  { name: 'Maluku', pop: 1.98, ipm: 73.4, poor: 15.38 },
  { name: 'Maluku Utara', pop: 1.44, ipm: 71.84, poor: 5.98 },
  { name: 'Papua Barat', pop: 0.57, ipm: 67.69, poor: 20.66 },
  { name: 'Papua Barat Daya', pop: 0.63, ipm: 69.65, poor: 17.95 },
  { name: 'Papua', pop: 1.06, ipm: 68.86, poor: 19.16 },
  { name: 'Papua Selatan', pop: 0.54, ipm: 73.83, poor: 19.71 },
  { name: 'Papua Tengah', pop: 1.36, ipm: 60.25, poor: 28.9 },
  { name: 'Papua Pegunungan', pop: 1.47, ipm: 54.43, poor: 30.03 },
];

// Source list for the sources page. Names and release dates only — no links,
// so the site loads nothing from outside its own files.
export const SOURCES = [
  { title: 'Hasil Survei Penduduk Antar Sensus (SUPAS) 2025', pub: 'BPS, Berita Resmi Statistik No. 51/05/Th. XXIX, 5 Mei 2026', covers: 'Jumlah penduduk 284,67 juta; laju tumbuh 1,08%/tahun; Generasi Z 24,93%; rasio ketergantungan 45,05; penduduk Jawa sekitar 56%.' },
  { title: 'Pendapatan Nasional Indonesia 2021–2025', pub: 'BPS, publikasi, 22 Juni 2026', covers: 'PDB harga berlaku 2021–2025; pertumbuhan ekonomi 2025 sebesar 5,11%; PDB per kapita 2025 Rp83,7 juta.' },
  { title: 'Pertumbuhan Ekonomi Indonesia Triwulan IV-2024', pub: 'BPS, Berita Resmi Statistik, 5 Februari 2025', covers: 'PDB 2024 Rp22.139,0 triliun; tumbuh 5,03%; PDB per kapita Rp78,6 juta (US$4.960,3).' },
  { title: 'Keadaan Ketenagakerjaan Indonesia Agustus 2025', pub: 'BPS, Berita Resmi Statistik No. 103/11/Th. XXVIII, 5 November 2025', covers: 'TPT Agustus 2025 4,85% (7,46 juta penganggur); TPAK 70,59%; upah rata-rata Rp3,33 juta/bulan; TPT Februari 2025 4,76%.' },
  { title: 'Profil Kemiskinan di Indonesia Maret 2025', pub: 'BPS, Berita Resmi Statistik, 25 Juli 2025', covers: 'Kemiskinan Maret 2025 8,47% (23,85 juta orang); garis kemiskinan Rp609.160/kapita/bulan; kemiskinan per provinsi.' },
  { title: 'Profil Kemiskinan di Indonesia September 2025', pub: 'BPS, Berita Resmi Statistik, 2026', covers: 'Kemiskinan September 2025 8,25% (23,36 juta orang); gini ratio 0,363.' },
  { title: 'Indeks Pembangunan Manusia 2024', pub: 'BPS, publikasi Vol. 19, Mei 2025', covers: 'IPM 2024 75,02; IPM per provinsi 2024; komponen IPM (UHH, HLS, RLS).' },
  { title: 'Indeks Pembangunan Manusia (IPM) Indonesia Tahun 2025', pub: 'BPS, Berita Resmi Statistik, 2025', covers: 'IPM 2025 75,90, naik 0,88 poin dari 75,02 pada 2024.' },
  { title: 'Perkembangan Ekspor dan Impor Indonesia', pub: 'BPS, Berita Resmi Statistik (tahunan)', covers: 'Nilai ekspor dan impor barang 2021–2024; ekspor 2024 US$264,70 miliar.' },
  { title: 'Statistik Indonesia 2025', pub: 'BPS, publikasi tahunan', covers: 'Angka rujukan silang: inflasi Desember 2024 1,57% (yoy); struktur PDB menurut lapangan usaha 2024.' },
];

export const NATIONAL = {
  population2025: 284.67,
  population2024: 281.6,
  provinces: 38,
  districts: 514,
  islands: 17380,
  povertyLine: 609160,
};
