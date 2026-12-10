// Baut pro Clip: Schnittpunkte (an Pausen ausgerichtet), Segmente (lange Pausen gekürzt), Untertitel-Häppchen
import fs from "fs";
const dir = new URL(".", import.meta.url).pathname.replace(/^\/(\w:)/, "$1");
const ts = t => { const p = t.split(":").map(Number); return p.length === 3 ? p[0]*3600+p[1]*60+p[2] : p[0]*60+p[1]; };
const clips = JSON.parse(fs.readFileSync(dir + "clips.json", "utf8"));

// VTT
const vtt = fs.readFileSync(dir + "vimeo.vtt", "utf8").replace(/\r/g, "");
const cues = [];
for (const block of vtt.split(/\n\n+/)) {
  const m = block.match(/(\d\d:\d\d:\d\d\.\d+) --> (\d\d:\d\d:\d\d\.\d+)\n([\s\S]+)/);
  if (m) cues.push({ a: ts(m[1]), b: ts(m[2]), t: m[3].replace(/\n/g, " ").trim() });
}
const FIX = [[/im Streckengalopp/g, "im gestreckten Galopp"], [/Seelenzzieger/g, "Säbelzahntiger"], [/[„“"]/g, ""]];
const words = [];
for (const c of cues) {
  let t = c.t; for (const [r, s] of FIX) t = t.replace(r, s);
  const ws = t.split(/\s+/).filter(Boolean);
  const total = ws.reduce((s, w) => s + w.length + 1, 0);
  let acc = 0;
  for (const w of ws) {
    const a = c.a + (acc / total) * (c.b - c.a); acc += w.length + 1;
    const b = c.a + (acc / total) * (c.b - c.a);
    words.push({ w, a, b, m: (a + b) / 2 });
  }
}

// Pausen
const sil = []; let cur = null;
for (const line of fs.readFileSync(dir + "silences.txt", "utf8").split(/\n/)) {
  const m = line.match(/silence_(start|end): ([\d.]+)/); if (!m) continue;
  if (m[1] === "start") cur = { a: +m[2] }; else if (cur) { cur.b = +m[2]; sil.push(cur); cur = null; }
}

const out = [];
for (const c of clips) {
  let S = ts(c.s), E = ts(c.e);
  const ws0 = null;
  // Start: Pause, die kurz vor/um S endet
  const ps = sil.filter(p => p.b >= S - 0.8 && p.b <= S + 0.4).sort((x, y) => Math.abs(x.b - S) - Math.abs(y.b - S))[0];
  const S2 = c.S2o ?? (ps ? ps.b - 0.12 : S - 0.1);
  const pe = sil.filter(p => p.a >= E - 0.4 && p.a <= E + 0.8).sort((x, y) => Math.abs(x.a - E) - Math.abs(y.a - E))[0];
  const E2 = c.E2o ?? (pe ? pe.a + 0.25 : E + 0.15);
  // Lange Pausen innen kürzen (> 1,0 s auf 0,5 s)
  const cuts = sil.filter(p => p.a > S2 + 0.3 && p.b < E2 - 0.3 && p.b - p.a > 1.0).map(p => [p.a + 0.25, p.b - 0.25]);
  const segs = []; let a = S2;
  for (const [x, y] of cuts) { segs.push([a, x]); a = y; }
  segs.push([a, E2]);
  const map = t => { let o = 0; for (const [x, y] of segs) { if (t < x) return o; if (t <= y) return o + t - x; o += y - x; } return o; };
  const dur = segs.reduce((s, [x, y]) => s + y - x, 0);
  // Untertitel-Häppchen
  const ws = words.filter(w => w.m >= S && w.m <= E + (0)).map(w => ({ ...w }));
  if (ws.length) ws[0].w = ws[0].w[0].toUpperCase() + ws[0].w.slice(1);
  const chunks = []; let ch = [];
  const flush = () => { if (ch.length) { chunks.push(ch); ch = []; } };
  for (const w of ws) {
    const len = ch.map(x => x.w).join(" ").length;
    if (ch.length && len + 1 + w.w.length > 30) flush();
    ch.push(w);
    if (/[.?!]$/.test(w.w) || (/,$/.test(w.w) && ch.map(x => x.w).join(" ").length > 14)) flush();
  }
  flush();
  const subs = chunks.map((k, i) => ({
    t: k.map(x => x.w).join(" "),
    a: Math.max(0, map(k[0].a)),
    b: i + 1 < chunks.length ? Math.max(map(chunks[i + 1][0].a), map(k[k.length - 1].b)) : dur
  }));
  while (subs.length && /^(Und|Also)$/.test(subs.at(-1).t)) subs.pop();
  if (subs.length) { const L = subs.at(-1); L.t = L.t.replace(/\s+(Und|Also)$/, "").replace(/,$/, ""); }
  // Lücken vermeiden, Überlappungen glätten
  for (let i = 0; i < subs.length; i++) { if (i + 1 < subs.length) subs[i].b = subs[i + 1].a; }
  if (subs.length) subs[0].a = 0;
  out.push({ ...c, S2: +S2.toFixed(3), E2: +E2.toFixed(3), segs: segs.map(s => s.map(v => +v.toFixed(3))), dur: +dur.toFixed(2), subs });
}
fs.writeFileSync(dir + "plan.json", JSON.stringify(out, null, 1));
for (const o of out) console.log(`${o.n}\t${o.dur}s\t${o.segs.length} Seg\t| ${o.subs[0]?.t} … ${o.subs.at(-1)?.t}`);
