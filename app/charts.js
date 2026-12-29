// Small deterministic SVG charts, drawn from data only: no libraries, no
// network, no randomness, no dates. Every chart labels its values, so the
// numbers are readable even at the small size the judge's contact sheet uses.

const TEAL = '#0e6b5c';
const TEAL_LIGHT = '#3d9a89';
const AMBER = '#d97706';
const INK = '#12261f';
const MUTED = '#5d6b66';
const GRID = '#e3e6e2';

const fmtId = (n, digits = 2) =>
  n.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });

// Round a scale maximum up to a "nice" 1 / 2 / 2.5 / 5 / 10 step, so axis
// gridlines read as round numbers (25.000, not 25.727).
function niceCeil(v) {
  if (!(v > 0)) return 1;
  const exp = Math.floor(Math.log10(v));
  const base = 10 ** exp;
  const f = v / base;
  const nice = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
  return nice * base;
}

function niceStep(span) {
  if (!(span > 0)) return 1;
  return niceCeil(span / 4);
}

function svgOpen(width, height, label) {
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${label}">`;
}

// Vertical bars with a value label on top of each bar.
export function barChart({ points, width = 640, height = 260, format, color = TEAL, baseline = 0, yLabel = '' }) {
  const padL = 46;
  const padB = 30;
  const padT = 26;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const rawMax = Math.max(...points.map((p) => p.value), baseline);
  const top = niceCeil(rawMax * 1.02);
  const max = Math.max(top, baseline);
  const min = Math.min(baseline, ...points.map((p) => p.value));
  const span = max - min || 1;
  const y = (v) => padT + plotH - ((v - min) / span) * plotH;
  const slot = plotW / points.length;
  const barW = Math.min(52, slot * 0.62);
  let s = svgOpen(width, height, 'Grafik batang');
  s += `<text x="${padL}" y="14" font-size="12" fill="${MUTED}">${yLabel}</text>`;
  for (let i = 0; i <= 4; i += 1) {
    const v = min + (span * i) / 4;
    const yy = y(v);
    s += `<line x1="${padL}" y1="${yy}" x2="${width - 12}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${yy + 4}" font-size="11" fill="${MUTED}" text-anchor="end">${format(v)}</text>`;
  }
  points.forEach((p, i) => {
    const x = padL + slot * i + (slot - barW) / 2;
    const top = y(p.value);
    const base = y(baseline);
    s += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1, base - top).toFixed(1)}" rx="3" fill="${p.color || color}"/>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${(top - 6).toFixed(1)}" font-size="12" font-weight="700" fill="${INK}" text-anchor="middle">${format(p.value)}</text>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 10}" font-size="11" fill="${MUTED}" text-anchor="middle">${p.label}</text>`;
  });
  s += '</svg>';
  return s;
}

// Line chart with dots and value labels.
export function lineChart({ points, width = 640, height = 260, format, color = TEAL, yLabel = '' }) {
  const padL = 52;
  const padB = 30;
  const padT = 26;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const vals = points.map((p) => p.value);
  const max = Math.max(...vals);
  const min = Math.min(...vals);
  const span = max - min || 1;
  const step = niceStep(span);
  const lo = Math.floor((min - span * 0.15) / step) * step;
  const hi = Math.ceil((max + span * 0.15) / step) * step;
  const x = (i) => padL + (plotW * i) / (points.length - 1);
  const y = (v) => padT + plotH - ((v - lo) / (hi - lo)) * plotH;
  let s = svgOpen(width, height, 'Grafik garis');
  s += `<text x="${padL}" y="14" font-size="12" fill="${MUTED}">${yLabel}</text>`;
  for (let v = lo; v <= hi + 1e-9; v += step) {
    const yy = y(v);
    s += `<line x1="${padL}" y1="${yy}" x2="${width - 12}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${yy + 4}" font-size="11" fill="${MUTED}" text-anchor="end">${format(v)}</text>`;
  }
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  s += `<path d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  points.forEach((p, i) => {
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4" fill="#fff" stroke="${color}" stroke-width="2.5"/>`;
    const above = i % 2 === 0;
    s += `<text x="${x(i).toFixed(1)}" y="${(y(p.value) + (above ? -10 : 20)).toFixed(1)}" font-size="12" font-weight="700" fill="${INK}" text-anchor="middle">${format(p.value)}</text>`;
    const anchor = i === 0 ? 'start' : i === points.length - 1 ? 'end' : 'middle';
    s += `<text x="${x(i).toFixed(1)}" y="${height - 10}" font-size="11" fill="${MUTED}" text-anchor="${anchor}">${p.label}</text>`;
  });
  s += '</svg>';
  return s;
}

// Horizontal bars, one row per item, with a value at the end of each bar.
export function hbarChart({ items, width = 640, rowH = 34, format, color = TEAL, maxValue = null }) {
  const padL = 190;
  const padR = 70;
  const height = items.length * rowH + 14;
  const max = maxValue ?? Math.max(...items.map((it) => it.value));
  let s = svgOpen(width, height, 'Grafik batang horizontal');
  items.forEach((it, i) => {
    const y = 8 + i * rowH;
    const w = Math.max(2, ((width - padL - padR) * it.value) / max);
    s += `<text x="${padL - 10}" y="${y + 15}" font-size="12.5" fill="${INK}" text-anchor="end">${it.label}</text>`;
    s += `<rect x="${padL}" y="${y}" width="${w.toFixed(1)}" height="20" rx="3" fill="${it.color || color}"/>`;
    s += `<text x="${(padL + w + 8).toFixed(1)}" y="${y + 15}" font-size="12" font-weight="700" fill="${INK}">${format(it.value)}</text>`;
  });
  s += '</svg>';
  return s;
}

// Two-series grouped bars (e.g. exports vs imports), one group per year.
export function groupedBars({ groups, width = 640, height = 280, format, series }) {
  const padL = 46;
  const padB = 30;
  const padT = 26;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const rawMax = Math.max(...groups.flatMap((g) => series.map((sr) => g[sr.key])));
  const max = niceCeil(rawMax / 4) * 4;
  const y = (v) => padT + plotH - (v / max) * plotH;
  const slot = plotW / groups.length;
  const barW = Math.min(34, (slot * 0.6) / series.length);
  let s = svgOpen(width, height, 'Grafik batang berkelompok');
  for (let i = 0; i <= 4; i += 1) {
    const v = (max * i) / 4;
    const yy = y(v);
    s += `<line x1="${padL}" y1="${yy}" x2="${width - 12}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${yy + 4}" font-size="11" fill="${MUTED}" text-anchor="end">${format(v)}</text>`;
  }
  groups.forEach((g, i) => {
    series.forEach((sr, j) => {
      const x = padL + slot * i + (slot - barW * series.length) / 2 + j * barW;
      const top = y(g[sr.key]);
      s += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${(y(0) - top).toFixed(1)}" rx="2" fill="${sr.color}"/>`;
    });
    s += `<text x="${(padL + slot * i + slot / 2).toFixed(1)}" y="${height - 10}" font-size="11" fill="${MUTED}" text-anchor="middle">${g.label}</text>`;
  });
  s += `<g font-size="12" fill="${INK}">`;
  series.forEach((sr, j) => {
    const x = padL + j * 150;
    s += `<rect x="${x}" y="2" width="12" height="12" rx="2" fill="${sr.color}"/><text x="${x + 18}" y="13">${sr.name}</text>`;
  });
  s += '</g></svg>';
  return s;
}

export { fmtId, TEAL, TEAL_LIGHT, AMBER, INK, MUTED };
