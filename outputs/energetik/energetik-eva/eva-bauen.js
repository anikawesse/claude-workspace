// Baut eva.html aus eva-vorlage.html + gpt-anweisung-original.md (Anweisung 1:1 ab "1. Persönlichkeit und Rolle") + anweisung-ergaenzung-anika.md.
// Aufruf: node outputs/energetik/energetik-eva/eva-bauen.js
const fs = require('fs'), path = require('path');
const dir = path.dirname(__filename);
const lines = fs.readFileSync(path.join(dir, 'gpt-anweisung-original.md'), 'utf8').replace(/\r/g, '').split('\n');
const start = lines.findIndex(l => l.startsWith('1. Persönlichkeit und Rolle'));
const titel = lines.find(l => l.startsWith('Energetik Eva –'));
const ergaenzung = fs.readFileSync(path.join(dir, 'anweisung-ergaenzung-anika.md'), 'utf8').replace(/\r/g, '').trim();
const prompt = [titel, '', ...lines.slice(start)].join('\n').trim() + '\n\n' + ergaenzung;
const tpl = fs.readFileSync(path.join(dir, 'eva-vorlage.html'), 'utf8');
fs.writeFileSync(path.join(dir, 'eva.html'), tpl.replace('__PROMPT__', () => JSON.stringify(prompt).replace(/</g, '\\u003c')));
console.log('eva.html gebaut, Anweisung', prompt.length, 'Zeichen');
