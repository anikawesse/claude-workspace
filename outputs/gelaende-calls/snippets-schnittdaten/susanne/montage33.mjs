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
const sil=[];{let cur;for(const l of fs.readFileSync(dir+"silences.txt","utf8").split(/\n/)){const m=l.match(/silence_(start|end): ([\d.]+)/);if(!m)continue;if(m[1]=="start")cur={a:+m[2]};else if(cur){cur.b=+m[2];sil.push(cur);cur=null}}}
const P=(a,b,ws)=>{const cuts=sil.filter(p=>p.a>a+0.3&&p.b<b-0.3&&p.b-p.a>1.0).map(p=>[p.a+0.25,p.b-0.25]);const segs=[];let x=a;for(const [c,d] of cuts){segs.push([x,c]);x=d}segs.push([x,b]);return {segs,ws}};
const parts = [
  P(830.15, 843.16, [830.45, 843.0]),
  P(905.95, 921.85, [905.9, 922.3]),
  P(924.28, 936.554, [924.75, 936.5]),
  P(937.915, 948.231, [938.3, 948.19]),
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
const plan = [{ n: 33, file: "33 Fahrplan Sicherheit Kern", hook: "Erst gab mir der Fahrplan Sicherheit. Dann habe ich vor allem an mir gearbeitet.", S2: segs[0][0], E2: segs.at(-1)[1], segs, dur: +off.toFixed(2), subs }];
fs.mkdirSync(dir + "p33", { recursive: true });
fs.writeFileSync(dir + "p33/plan.json", JSON.stringify(plan, null, 1));
fs.writeFileSync(dir + "plan33.json", JSON.stringify(plan, null, 1));
console.log(off.toFixed(1) + " s"); console.log(subs.map(s => s.t).join(" | "));
