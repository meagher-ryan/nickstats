/* Chart drawings, shared by the site and the mockups. */
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const INK = "#17173b";
const COLORS = [["#ffc42e", INK], ["#ff7f66", INK], ["#7fdcb5", INK], ["#2d40e8", "#fff"], ["#ffa6d3", INK], ["#93ccff", INK], [INK, "#fff"], ["#c9e265", INK]];

const person = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})" fill="currentColor" opacity="${o}"><circle cx="10" cy="6" r="6"/><path d="M0 32V22a8 8 0 0 1 8-8h4a8 8 0 0 1 8 8v10z"/></g>`;

// Each chart draws into a 480 x 400 box
const CHARTS = {
  people: d => Array.from({ length: 100 }, (_, i) => person((i % 10) * 46 + 12, Math.floor(i / 10) * 40 + 4, 1, i < d.n ? 1 : .2)).join(""),
  oneIn(d) {
    const cols = d.n <= 4 ? d.n : Math.ceil(d.n / 2), rows = Math.ceil(d.n / cols), s = Math.min(480 / cols / 27, 400 / rows / 40);
    const w = 27 * s, x0 = (480 - cols * w) / 2 + 3.5 * s, y0 = (400 - rows * 40 * s) / 2 + 4 * s;
    return Array.from({ length: d.n }, (_, i) => person(x0 + (i % cols) * w, y0 + Math.floor(i / cols) * 40 * s, s, i ? .22 : 1)).join("");
  },
  donut(d) {
    const op = [1, .62, .36, .16], R = 84, C = 2 * Math.PI * R;
    let start = 0;
    const arcs = d.rows.map((x, i) => {
      const len = x.v / 100 * C;
      const arc = `<circle cx="240" cy="118" r="${R}" fill="none" stroke="currentColor" stroke-opacity="${op[i]}" stroke-width="54" stroke-dasharray="${Math.max(0, len - 4)} ${C}" stroke-dashoffset="${-start}" transform="rotate(-90 240 118)"/>`;
      start += len;
      return arc;
    }).join("");
    return arcs + `<text class="num" x="240" y="131" text-anchor="middle" style="font-size:36px">${d.rows[0].v}%</text>` +
      d.rows.map((x, i) => `<rect x="60" y="${258 + i * 36}" width="20" height="20" rx="4" fill="currentColor" fill-opacity="${op[i]}"/><text x="92" y="${275 + i * 36}">${esc(x.name)}</text><text class="num" x="420" y="${275 + i * 36}" text-anchor="end">${x.v}%</text>`).join("");
  },
  bars: d => d.rows.map((x, i) => `<text x="0" y="${22 + i * 79}">${esc(x.name)}</text><rect class="grow-x" x="0" y="${32 + i * 79}" width="${x.v / 100 * 420}" height="34" rx="5" fill="currentColor" opacity="${i ? .45 : 1}"/><text class="num" x="${x.v / 100 * 420 + 10}" y="${57 + i * 79}" style="font-size:23px">${x.v}</text>`).join(""),
  line(d) {
    const last = d.pts.length - 1, X = i => 12 + i / last * 420, Y = v => 340 - v / 100 * 300, e = d.pts[last], s = d.pts[0];
    const path = d.pts.map((p, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(p.v).toFixed(1)}`).join("");
    return `<path d="${path}L${X(last)} 340L12 340Z" fill="currentColor" opacity=".14"/><path d="M0 340H450" stroke="currentColor" stroke-width="2"/>` +
      `<path class="draw" pathLength="1" d="${path}" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>` +
      `<circle cx="${X(last)}" cy="${Y(e.v)}" r="11" fill="currentColor"/><text class="num" x="${X(last) + 12}" y="${Math.min(...d.pts.slice(-3).map(p => Y(p.v))) - 22}" text-anchor="end" style="font-size:34px">${e.v}</text>` +
      `<text class="num" x="4" y="${Math.min(...d.pts.slice(0, 2).map(p => Y(p.v))) - 26}" style="font-size:26px">${s.v}</text><text x="0" y="372">${s.year}</text><text x="444" y="372" text-anchor="end">${e.year}</text>`;
  },
  versus(d) {
    const R = 140, q = R / Math.sqrt(d.x), cx = 385; // circle areas match the numbers
    return `<circle cx="140" cy="180" r="${R}" fill="currentColor"/><text class="num" x="140" y="194" text-anchor="middle" style="font-size:42px;fill:var(--bg)">${fmt(d.va)}</text><text x="140" y="354" text-anchor="middle">${esc(d.a)}</text>` +
      `<circle cx="${cx}" cy="${320 - q}" r="${q}" fill="currentColor" opacity=".45"/><text class="num" x="${cx}" y="${320 - 2 * q - 14}" text-anchor="middle" style="font-size:28px">${fmt(d.vb)}</text><text x="${cx}" y="354" text-anchor="middle">${esc(d.b)}</text>`;
  },
  week: d => d.rows.map((x, i) => {
    const h = x.v / 100 * 300, left = i * 69;
    return `<rect class="grow-y" x="${left}" y="${345 - h}" width="56" height="${h}" rx="5" fill="currentColor" opacity="${i === d.peak ? 1 : .4}"/><text class="num" x="${left + 28}" y="${335 - h}" text-anchor="middle" style="font-size:22px">${x.v}</text><text x="${left + 28}" y="374" text-anchor="middle">${x.name.slice(0, 3)}</text>`;
  }).join(""),
  life: d => Array.from({ length: 80 }, (_, i) => `<rect x="${(i % 10) * 48 + 2}" y="${Math.floor(i / 10) * 44 + 2}" width="40" height="36" rx="5" fill="currentColor" opacity="${i < d.n ? 1 : .18}"/>`).join("") + `<text x="2" y="382">Each square is one year of an 80-year life</text>`
};

