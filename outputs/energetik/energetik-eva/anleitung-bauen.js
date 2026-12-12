// Baut anleitung-teilnehmerinnen.html aus der .md (Akademie-Look, druckbar). Aufruf: node anleitung-bauen.js
const fs = require('fs'), path = require('path'); const dir = path.dirname(__filename);
const md = fs.readFileSync(path.join(dir, 'anleitung-teilnehmerinnen.md'), 'utf8').replace(/\r/g, '');
const esc = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(https:\/\/[^\s<]+)/g, '<a href="$1" style="color:#3f6534">$1</a>');
let out = [], list = null; const close = () => { if (list) { out.push(`</${list}>`); list = null; } };
for (const raw of md.split('\n')) { const l = raw.trim(); let m;
  if (!l) { close(); continue; }
  if (l === '---') { close(); out.push('<hr>'); continue; }
  if ((m = l.match(/^# (.*)/))) { close(); out.push(`<h1>${inl(m[1])}</h1>`); continue; }
  if ((m = l.match(/^## (\d+)\. (.*)/))) { close(); out.push(`<h2><span class="n">${m[1]}</span>${inl(m[2])}</h2>`); continue; }
  if ((m = l.match(/^## (.*)/))) { close(); out.push(`<h2>${inl(m[1])}</h2>`); continue; }
  if ((m = l.match(/^- (.*)/))) { if (list !== 'ul') { close(); out.push('<ul>'); list = 'ul'; } out.push(`<li>${inl(m[1])}</li>`); continue; }
  if ((m = l.match(/^\d+\. (.*)/))) { if (list !== 'ol') { close(); out.push('<ol>'); list = 'ol'; } out.push(`<li>${inl(m[1])}</li>`); continue; }
  if (l === "Deine Anika" && out.length && out[out.length-1].startsWith("<p>")) { out[out.length-1] = out[out.length-1].replace("</p>", "<br>" + inl(l) + "</p>"); continue; }
  close(); out.push(`<p>${inl(l)}</p>`); }
close();
const html = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Anleitung Energetik Eva</title>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@800&family=Nunito+Sans:wght@400;700&display=swap" rel="stylesheet">
<style>@page{size:A4;margin:0}html{background:#f3ecdf}*{box-sizing:border-box}body{margin:0;background:#f3ecdf;color:#26301f;font:15.5px/1.5 "Nunito Sans",system-ui,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.wrap{max-width:720px;margin:0 auto;padding:15mm 17mm;-webkit-box-decoration-break:clone;box-decoration-break:clone}
h1{font:800 34px/1.1 Nunito,sans-serif;color:#3f6534;margin:0 0 14px}
h2{font:800 20px/1.25 Nunito,sans-serif;color:#3f6534;margin:20px 0 6px;display:flex;align-items:center;gap:10px;break-after:avoid}
.n{flex:none;width:30px;height:30px;border-radius:50%;background:#3f6534;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:16px}
p{margin:0 0 10px}ul,ol{margin:0 0 10px;padding-left:24px}li{margin:4px 0}ul li::marker{color:#c9a45c}
hr{border:0;border-top:1.5px solid #e2d8c4;margin:18px 0}strong{color:#2f4d27}
h2,p,li{break-inside:avoid}</style></head><body><div class="wrap">${out.join('\n')}</div></body></html>`;
fs.writeFileSync(path.join(dir, 'anleitung-teilnehmerinnen.html'), html); console.log('HTML gebaut');
