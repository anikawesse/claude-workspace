// Baut die lesbare Story-Ideen-Übersicht. Aufruf: node scripts/story-ideen-html.js
const fs = require('fs');
const md = fs.readFileSync('outputs/story-themen/story-themen-ideen.md', 'utf8').replace(/\r/g, '');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmt = s => esc(s).replace(/&lt;(\/?)b&gt;/g, '<$1b>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`[^`]*`/g, '').replace(/🔗 Anika( weich| sanfter)?:/g, '<br><span class="a">Für dich:</span>');

// Fortlaufende Liste aus Golriz' Stories (wächst täglich)
const start = md.indexOf("## Fortlaufende Ideenliste");
const end = md.indexOf("\n## ", start + 5);
const days = md.slice(start, end).split('\n### ').slice(1).map(block => {
  const lines = block.split('\n');
  return { title: lines[0], items: lines.filter(l => l.startsWith('- ')).map(l => l.slice(2)) };
});
const total = days.reduce((n, d) => n + d.items.length, 0);

const card = (t, items) => `<section><h3>${t}</h3><ul>${items.map(i => `<li>${fmt(i)}</li>`).join('')}</ul></section>`;

const pool = [
  card('Warum (das Warum hinter dem Produkt, hier: Gelände-Programm)', [
    'Fast alle meine Schülerinnen wünschen sich, mit ihrem Pferd ins Gelände zu gehen.',
    'Kein 10-Kilo-Hund an der Leine, sondern ein Pferd mit 600 Kilo.',
    'Viele wissen nicht, welche Voraussetzungen vorher stimmen sollten.',
    'Dreh- und Angelpunkt bist du: Emotionen, Nervensystem, Notfallstrategien.',
    'Leitfrage: Wie macht das Produkt meine Kundinnen erfolgreicher? Was verändert es?']),
  card('Werte (wofür ich stehe, eigener Bereich)', [
    '<b>Unabhängigkeit:</b> „Meine Unabhängigkeit, deine Unabhängigkeit.“',
    '<b>Unabhängigkeit:</b> „Der verarscht dich nur.“ Der Satz von außen und was du stattdessen prüfst.',
    '<b>Kompetenz:</b> „Du darfst dein Pferd selbst lesen.“',
    '<b>Liebe zum Pferd:</b> Dein Pferd ist kein Sportgerät.',
    '„Niemand hat dein Pferd so lieb wie du.“']),
  card('Autorität und Erfahrung', [
    'Was ich nach 16 Jahren und über 500 Teams als Erstes anders machen würde.',
    '93 % meiner Schülerinnen haben online schneller Erfolg als früher vor Ort.',
    'Eine Story pro Ausbildung: Barockreiterei, Ernährung, TCM mit Osteopunktur, Tierkommunikation.',
    'Haltungsexpertin: mein ausgezeichneter Paddock Trail und was dein Pferd davon hat.',
    '„Finde mir eine, die das alles kann“, nur mit echten Qualifikationen.']),
  card('Fetter Mehrwert (ein Punkt, tief)', [
    'Losreißen ist nur das Symptom. Woran du den Abriss vorher siehst.',
    '„Ich kann nicht“ oder „ich will nicht“: zwei Arten von Losreißen.',
    'Warum Anhalten dein Pferd aufregen kann (Wächterhalten).',
    'Erschrecker oder schleichende Anzeichen: weitergehen oder anhalten?',
    'Zu viele Hilfen auf einmal.']),
  card('Alltag, Verlassmensch, Jungpferd', [
    'Ein Verlasspferd beginnt am Stalltor, nicht im Gelände.',
    'Warum du zuerst zum Verlassmensch wirst.',
    'Das junge Pferd von Tag eins richtig (CTA Videotraining).',
    'Wenn du dich nicht sicher fühlst, spürt es dein Pferd.',
    '„Es geht immer ein kleiner Schritt“: Matsch, Hitze, Insekten, Winter.']),
  card('Persönlich mit Brücke', [
    'Sophia und der Mutter-Tochter-Traum: gemeinsam reiten geht nur mit Verlasspferd.',
    'Ein Morgen am Stall mit Peanut, Ids und den Katzen.',
    'Ids frei ohne Halfter: „Dein Pferd folgt dir wie ein Hund.“',
    'Leroy und der Ritt gegen den Zaun. Der Fahrplan hinterm Weihnachtsbaum.',
    'Schoko-Junkie und 1,87 m groß.',
    'Eigene Wörter erklären: Verlasspferd, Pferdemagnet, Löschanker, Blinker setzen.']),
  card('Beweis, Einwand, Einladung', [
    'Echte Kundinnen-Sätze als Zitat-Slides (mit Freigabe oder anonym).',
    'Einwand der Woche: „Schaffe ich das allein?“, „Brauche ich einen Trainer vor Ort?“',
    'Hinter den Kulissen: Call, Workbook, Aufbau von Anfang an mitnehmen.',
    'Zeigen, dass du selbst in dich investierst.',
    'Einladung: Workshop plus Einladung ins Programm plus besonderes Geschenk.',
    'Mini-Produkte im CTA: Offenstallplaner oder Futterfahrplan.']),
].join('');

const arten = [
  ['Challenge Tag 1', 'Warum des Produkts und USP: „Wie mache ich meine Kundinnen erfolgreicher?“'],
  ['Challenge Tag 2', 'Fetter Mehrwert: Tiefe statt Menge'],
  ['Challenge Tag 3', 'Deine Werte'],
  ['Challenge Tag 4', 'Tacheles: wofür du stehst und wogegen'],
  ['Challenge Tag 5', 'Behind the Scenes: von Anfang an mitnehmen'],
  ['Challenge Tag 6', 'Weiterbildung, Geld, Investments'],
  ['HERO: Hype', 'Will-haben-Gefühl, Zeitrahmen, eigene Begeisterung'],
  ['HERO: Entertainment', 'Humor, echt sein, Wunschkundin fürs Webinar framen'],
  ['HERO: Relevance', 'AHA-Story, eine Sache knallen lassen'],
  ['HERO: Ownership', 'Meinungs-, Werte- und Haltungs-Story'],
];

const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Story-Ideen</title>
<style>body{font-family:Segoe UI,Arial,sans-serif;background:#faf6f1;color:#2b211c;max-width:920px;margin:0 auto;padding:24px 16px;line-height:1.5}
h1{margin:0}h2{margin-top:36px;border-bottom:3px solid #961439;padding-bottom:4px}h3{margin:0 0 6px;color:#961439}
section{background:#fff;border-radius:10px;padding:14px 18px;margin:12px 0;box-shadow:0 2px 8px #0001}li{margin:6px 0}
table{border-collapse:collapse;width:100%;background:#fff}td{border-bottom:1px solid #eadfd5;padding:8px 10px;vertical-align:top}td:first-child{font-weight:600;white-space:nowrap}
.a{color:#961439;font-weight:600}.r{background:#961439;color:#fff;border-radius:10px;padding:12px 18px}details{margin:8px 0}summary{cursor:pointer;font-weight:600;background:#fff;padding:10px 14px;border-radius:8px}</style></head><body>
<h1>Deine Story-Ideen</h1>
<p class="r"><b>Immer:</b> Ein Hook, eine Storyline, eine Kernmessage, ein CTA. Sales-Frame, nicht Freundinnen-Frame. Bildhaft, einfache Sätze. Nutzen und Kompetenz zeigen.</p>
<h2>Story-Arten von Golriz</h2><table>${arten.map(a => `<tr><td>${a[0]}</td><td>${a[1]}</td></tr>`).join('')}</table>
<h2>Dein Ideen-Pool nach Themen</h2>${pool}
<h2>Schon gepostet</h2><section><ul><li>26.11. Quinto (Cart Close)</li><li>27.11. Danke und Teaser</li><li>28.11. Warum Gelände-Programm</li><li>04.12. Das Bild im Kopf (Workshop)</li></ul></section>
<h2>Aus Golriz' Stories (${total} Kniffe, neueste oben)</h2>
${days.map((d, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(d.title)} (${d.items.length})</summary><section><ul>${d.items.map(x => `<li>${fmt(x)}</li>`).join('')}</ul></section></details>`).join('')}
</body></html>`;
fs.writeFileSync('outputs/story-themen/story-ideen-uebersicht.html', html);
console.log(days.map(d => d.title + ': ' + d.items.length).join(' | '), '| gesamt', total);
