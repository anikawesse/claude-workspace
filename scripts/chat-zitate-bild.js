// Baut ein Bild aus echten Chat-Zitaten im dunklen Chat-Look (für Mails). Aufruf: node scripts/chat-zitate-bild.js
const { createCanvas } = require("canvas");
const fs = require("fs");
const path = require("path");

// Aufruf: node scripts/chat-zitate-bild.js [ausgabe.png] [anzahl-zitate]
const OUT = process.argv[2] || path.join(__dirname, "..", "outputs", "webinar-gelaende", "workshop-22-11-2026", "chat-zitate-mail.png");
const ALL = [
  { name: "HPP Leena", text: "E Scooter von hinten war doof, beide Pferde haben sich erschreckt sind ein stück vorgesprungen aber waren sofort wieder bei mir weil ich in dem Moment total Ruhig war. schöner Aha Effekt" },
  { name: "Sabine", text: "ja, ich konnte einiges mitnehmen" },
  { name: "MZ", text: "Danke für den sehr informativen und netten Workshop." },
  { name: "Melanie", text: "Vielen lieben Dank, für den lehrreichen Workshop" },
  { name: "Waltraud", text: "vielen Dank für den informativen Abend," },
  { name: "simone", text: "danke war sehr interessant :-)" },
  { name: "Nicole", text: "Ich muss leider auch los… Ganz lieben Dank für die Infos!!!" },
  { name: "Anja", text: "Muss leider los Vielen Dank für alles" },
];

const QUOTES = ALL.slice(0, Number(process.argv[3]) || ALL.length);
const W = 900, PAD = 40, BUB_W = W - 2 * PAD, INNER = 28, FONT = 34, NAMEFONT = 26, GAP = 28, LH = 46;
const FAM = "Arial, sans-serif";
const probe = createCanvas(10, 10).getContext("2d");

function wrap(ctx, text, maxW) {
  const words = text.split(" "), lines = [];
  let cur = "";
  for (const w of words) {
    const t = cur ? cur + " " + w : w;
    if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}

probe.font = FONT + "px " + FAM;
const boxes = QUOTES.map(q => {
  const lines = wrap(probe, q.text, BUB_W - 2 * INNER);
  return { ...q, lines, h: INNER + NAMEFONT + 14 + lines.length * LH + INNER - 10 };
});
const H = PAD + boxes.reduce((s, b) => s + b.h + GAP, 0) + PAD - GAP;
const c = createCanvas(W, H), ctx = c.getContext("2d");
ctx.fillStyle = "#1e1e1e";
ctx.fillRect(0, 0, W, H);

function rr(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

let y = PAD;
for (const b of boxes) {
  ctx.fillStyle = "#2f2f2f";
  rr(PAD, y, BUB_W, b.h, 30); ctx.fill();
  ctx.fillStyle = "#9aa0a6";
  ctx.font = "bold " + NAMEFONT + "px " + FAM;
  ctx.fillText(b.name, PAD + INNER, y + INNER + NAMEFONT - 4);
  ctx.fillStyle = "#f1f1f1";
  ctx.font = FONT + "px " + FAM;
  b.lines.forEach((l, i) => ctx.fillText(l, PAD + INNER, y + INNER + NAMEFONT + 14 + (i + 1) * LH - 12));
  y += b.h + GAP;
}
fs.writeFileSync(OUT, c.toBuffer("image/png"));
console.log("OK", OUT, W + "x" + H);
