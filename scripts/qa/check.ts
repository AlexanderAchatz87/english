import { KAPITEL } from '../../src/content/kurs';
import { SCHREIBAUFGABEN } from '../../src/content/schreibaufgaben';
import { textPruefen, fehlerZerlegen, lueckenZerlegen, gapsZerlegen } from '../../src/lib/pruefen';
import { kiPrompt, ergebnisLesen } from '../../src/lib/prompt';
import { docxXmlZuText } from '../../src/lib/upload';
let f = 0;
const err = (m: string) => { f++; console.log('ERROR', m); };
for (const k of KAPITEL) {
  const ids = new Set<string>();
  const regeln = new Set(k.abschnitte.map((a) => a.id));
  for (const a of [...k.uebungen, ...k.training.pool, ...k.korrektur]) {
    if (ids.has(a.id)) err('duplicate id ' + a.id); ids.add(a.id);
    if (a.regel && !regeln.has(a.regel)) err('rule missing ' + a.id + ' ' + a.regel);
    if (a.typ === 'mc' && (a.loesung >= a.optionen.length || new Set(a.optionen).size !== a.optionen.length)) err('mc ' + a.id);
    if (a.typ === 'fehler') { const e = fehlerZerlegen(a.text).filter((x) => x.fehler); const soll = Number(a.frage.match(/find the (\d+)/)?.[1]); if (soll !== e.length) err(`fehler count ${a.id}: ${e.length} vs ${soll}`); e.forEach((x) => { if (!x.erklaerung) err('expl missing ' + a.id + ' ' + x.anzeige); if (x.anzeige === x.richtig) err('no diff ' + a.id + ' ' + x.anzeige); }); }
    if (a.typ === 'luecke') lueckenZerlegen(a.text).forEach((l) => { if (Array.isArray(l) && (l.length < 2 || new Set(l).size !== l.length)) err('luecke ' + a.id); });
    if (a.typ === 'gaps') { const g = gapsZerlegen(a.text).filter(Array.isArray); if (!g.length) err('gaps ' + a.id); if (/\[[^\[]/.test(a.text.replace(/\[\[[^\]]+\]\]/g, ''))) err('stray bracket ' + a.id); }
    if (a.typ === 'grid') a.zeilen.forEach((z) => { if (z.zellen.length !== a.spalten.length) err('grid width ' + a.id); });
    if (a.typ === 'text') a.loesungen.forEach((l) => { if (textPruefen(l, a.loesungen) !== 'richtig') err('text ' + a.id); });
  }
  for (let i = 0; i < 200; i++) { const t = k.test(); if (t.length !== 13 || new Set(t.map((x) => x.id)).size !== 13) err('test'); }
  console.log(k.id, k.uebungen.length, 'practice,', k.training.pool.length, 'drill,', k.korrektur.length, 'proofreading');
}
for (const a of SCHREIBAUFGABEN) console.log(a.id, 'prompt', kiPrompt(a, { text: 'x', variante: 'auto', pruefungsmodus: false }).length, 'chars');
const t = (x: unknown, y: unknown, m: string) => { if (JSON.stringify(x) !== JSON.stringify(y)) err(m + ' ' + JSON.stringify(x)); };
t(ergebnisLesen('bla\nRESULT: Task=3; Organization=2; Vocabulary=2; Grammar=1; Overall=2; Words=214'), { stufen: [3, 2, 2, 1], note: 2, woerter: 214 }, 'parse1');
t(ergebnisLesen('**RESULT:** Task = C1; Organisation = B2; Vocabulary = B2; Grammar = below B1; Overall = B2; Words = 199'), { stufen: [3, 2, 2, 0], note: 2, woerter: 199 }, 'parse2');
t(ergebnisLesen('no result'), null, 'parse3');
t(textPruefen("They don't launch", ['they do not launch']), 'richtig', 'tp1');
t(textPruefen('Will they launch?', ['will they launch']), 'richtig', 'tp2');


t(textPruefen("They've launched", ['they have launched']), 'richtig', 'tp5');
t(docxXmlZuText('<w:body><w:p><w:r><w:t>Dear Ms.</w:t></w:r><w:r><w:t xml:space="preserve"> Bennett,</w:t></w:r></w:p><w:p/><w:p><w:r><w:t>Sales &amp; marketing</w:t></w:r></w:p></w:body>'), 'Dear Ms. Bennett,\n\nSales & marketing', 'docx');
console.log(f ? f + ' errors' : 'all ok');
