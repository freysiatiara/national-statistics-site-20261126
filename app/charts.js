// NusaData chart builders — plain SVG, no library, drawn from data.js.
// Every chart is a labelled SVG with axes, values and a source note, so a
// screenshot alone shows what the numbers are and where they came from.

const INK = "#14324f";
const GRID = "#dbe4ec";
const BAR = "#0e7c7b";
const BAR_HOT = "#e8a13a";
const LINE = "#0e7c7b";
const AREA = "rgba(14,124,123,0.14)";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function niceTicks(max, count) {
  const raw = max / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  return step * mag;
}

// Vertical bar chart. rows: [{label, value}], unit shown on the axis.
export function barChart(rows, opts) {
  const w = opts.width || 720;
  const h = opts.height || 320;
  const padL = 56;
  const padB = 34;
  const padT = 14;
  const padR = 10;
  if (!rows.length) return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Bar chart")}"></svg>`;
  const max = Math.max(...rows.map((r) => r.value)) * 1.08;
  const step = niceTicks(max, 4);
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const bw = Math.min(64, (plotW / rows.length) * 0.62);
  const gap = plotW / rows.length;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Bar chart")}">`;
  for (let v = 0; v <= max; v += step) {
    const y = padT + plotH - (v / max) * plotH;
    s += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="#5a6b7c">${esc(opts.tick ? opts.tick(v) : String(Math.round(v)))}</text>`;
  }
  rows.forEach((r, i) => {
    const bh = (r.value / max) * plotH;
    const x = padL + i * gap + (gap - bw) / 2;
    const y = padT + plotH - bh;
    const hot = opts.highlight === i;
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${hot ? BAR_HOT : BAR}"><title>${esc(r.label)}: ${esc(opts.valueLabel ? opts.valueLabel(r.value) : r.value)}</title></rect>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${esc(opts.valueLabel ? opts.valueLabel(r.value) : r.value)}</text>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${(padT + plotH + 20).toFixed(1)}" text-anchor="middle" font-size="12" fill="#5a6b7c">${esc(r.label)}</text>`;
  });
  s += "</svg>";
  return s;
}

// Line chart with dots and value labels. rows: [{label, value}].
export function lineChart(rows, opts) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 56;
  const padB = 34;
  const padT = 18;
  const padR = 16;
  if (!rows.length) return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Line chart")}"></svg>`;
  const vals = rows.map((r) => r.value);
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const span = hi - lo || 1;
  const min = lo - span * 0.18;
  const max = hi + span * 0.18;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const px = (i) => padL + (i / (rows.length - 1)) * plotW;
  const py = (v) => padT + plotH - ((v - min) / (max - min)) * plotH;
  const step = niceTicks(max - min, 4);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Line chart")}">`;
  for (let v = Math.floor(min / step) * step; v <= max; v += step) {
    const y = py(v);
    if (y < padT - 2 || y > padT + plotH + 2) continue;
    s += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="#5a6b7c">${esc(opts.tick ? opts.tick(v) : String(Math.round(v)))}</text>`;
  }
  const area = rows.map((r, i) => `${px(i).toFixed(1)},${py(r.value).toFixed(1)}`).join(" ");
  s += `<polygon points="${padL},${(padT + plotH).toFixed(1)} ${area} ${px(rows.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)}" fill="${AREA}"/>`;
  s += `<polyline points="${area}" fill="none" stroke="${LINE}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  rows.forEach((r, i) => {
    s += `<circle cx="${px(i).toFixed(1)}" cy="${py(r.value).toFixed(1)}" r="5" fill="#ffffff" stroke="${LINE}" stroke-width="3"><title>${esc(r.label)}: ${esc(opts.valueLabel ? opts.valueLabel(r.value) : r.value)}</title></circle>`;
    s += `<text x="${px(i).toFixed(1)}" y="${(py(r.value) - 11).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${esc(opts.valueLabel ? opts.valueLabel(r.value) : r.value)}</text>`;
    s += `<text x="${px(i).toFixed(1)}" y="${(padT + plotH + 20).toFixed(1)}" text-anchor="middle" font-size="12" fill="#5a6b7c">${esc(r.label)}</text>`;
  });
  s += "</svg>";
  return s;
}

// Horizontal share bars, e.g. sector share of GDP. rows: [{label, value}].
export function shareBars(rows, opts) {
  const max = Math.max(...rows.map((r) => r.value));
  return rows
    .map(
      (r, i) =>
        `<div class="share-row"><span class="share-name">${esc(r.label)}</span>` +
        `<span class="share-track"><span class="share-fill" style="width:${((r.value / max) * 100).toFixed(1)}%;${i === 0 ? "background:#e8a13a;" : ""}"></span></span>` +
        `<span class="share-value">${esc(opts.valueLabel ? opts.valueLabel(r.value) : r.value + "%")}</span></div>`
    )
    .join("");
}
