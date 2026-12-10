// Vertrauens-Reel aus 4 Stellen: baut plan_vt.json (Segmente + Untertitel)
import fs from "fs";
const dir = new URL(".", import.meta.url).pathname.replace(/^\/(\w:)/, "$1");
const ts = t => { const p = t.split(":").map(Number); return p.length === 3 ? p[0]*3600+p[1]*60+p[2] : p[0]*60+p[1]; };
const vtt = fs.readFileSync(dir + "vimeo.vtt", "utf8").replace(/\r/g, "");
const words = [];
for (const block of vtt.split(/\n\n+/)) {
  const m = block.match(/(\d\d:\d\d:\d\d\.\d+) --> (\d\d:\d\d:\d\d\.\d+)\n([\s\S]+)/); if (!m) continue;
  const a0 = ts(m[1]), b0 = ts(m[2]);
  const ws = m[3].replace(/\n/g, " ").replace(/[„“"]/g, "").split(/\s+/).filter(Boolean);
  const total = ws.reduce((s, w) => s + w.length + 1, 0); let acc = 0;
  for (const w of ws) { const a = a0 + acc / total * (b0 - a0); acc += w.length + 1; const b = a0 + acc / total * (b0 - a0); words.push({ w, a, b, m: (a + b) / 2 }); }
}
// Teile: Audio-Segmente + Wortfenster (geplante Satzgrenzen)
const parts = [
  { segs: [[11.5, 19.409], [19.969, 23.178]], ws: [11.7, 23.05] },
  { segs: [[665.40, 672.0]], ws: [665.5, 671.95] },
  { segs: [[701.48, 703.11], [704.359, 711.783], [712.568, 715.6]], ws: [701.5, 715.5] },
  { segs: [[1542.1, 1551.167], [1551.842, 1559.402]], ws: [1541.9, 1559.3] },
];
const segs = []; const subs = []; let off = 0;
for (const p of parts) {
  const map = t => { let o = 0; for (const [x, y] of p.segs) { if (t < x) return o; if (t <= y) return o + t - x; o += y - x; } return o; };
  const dur = p.segs.reduce((s, [x, y]) => s + y - x, 0);
  const ws = words.filter(w => w.m >= p.ws[0] && w.m <= p.ws[1]).map(w => ({ ...w }));
  ws[0].w = ws[0].w[0].toUpperCase() + ws[0].w.slice(1);
  const chunks = []; let ch = [];
  const flush = () => { if (ch.length) { chunks.push(ch); ch = []; } };
  for (const w of ws) {
    const len = ch.map(x => x.w).join(" ").length;
    if (ch.length && len + 1 + w.w.length > 30) flush();
    ch.push(w);
    if (/[.?!]$/.test(w.w) || (/,$/.test(w.w) && ch.map(x => x.w).join(" ").length > 14)) flush();
  }
  flush();
  const local = chunks.map(k => ({ t: k.map(x => x.w).join(" "), a: map(k[0].a) }));
  local[0].a = 0; local.at(-1).t = local.at(-1).t.replace(/,$/, "");
  local.forEach((s, i) => subs.push({ t: s.t, a: off + s.a, b: off + (i + 1 < local.length ? local[i + 1].a : dur) }));
  segs.push(...p.segs); off += dur;
}
const plan = [{ n: 32, file: "32 Vertrauen Zusammenschnitt", hook: "So ein Vertrauen kannte ich vorher nicht.", S2: segs[0][0], E2: segs.at(-1)[1], segs, dur: +off.toFixed(2), subs }];
fs.mkdirSync(dir + "p32", { recursive: true });
fs.writeFileSync(dir + "p32/plan.json", JSON.stringify(plan, null, 1));
fs.writeFileSync(dir + "plan32.json", JSON.stringify(plan, null, 1));
console.log(off.toFixed(1) + " s"); console.log(subs.map(s => s.t).join(" | "));
