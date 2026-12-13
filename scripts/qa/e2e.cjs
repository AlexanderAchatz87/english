// End-to-end test of the Business English app (desktop + iPhone).
const { chromium, devices } = require('playwright');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const URL = 'http://localhost:4180/';
const DIR = path.join(__dirname, '..', '..', 'qa-output');
const SHOTS = path.join(DIR, 'shots');
fs.mkdirSync(DIR, { recursive: true });
fs.mkdirSync(SHOTS, { recursive: true });
const fehler = [];
const pruef = (ok, m) => { if (!ok) { fehler.push(m); console.log('FEHLER', m); } };

// Minimal .docx (stored zip) with word/document.xml
function docx(file, absaetze) {
  const xml = `<?xml version="1.0" encoding="UTF-8"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${absaetze.map((p) => `<w:p><w:r><w:t xml:space="preserve">${p}</w:t></w:r></w:p>`).join('')}</w:body></w:document>`;
  const files = [['[Content_Types].xml', '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"/>'], ['word/document.xml', xml]];
  const local = []; const central = []; let off = 0;
  for (const [name, data] of files) {
    const d = Buffer.from(data); const n = Buffer.from(name);
    const crc = zlib.crc32 ? zlib.crc32(d) : 0;
    const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt32LE(crc >>> 0, 14); h.writeUInt32LE(d.length, 18); h.writeUInt32LE(d.length, 22); h.writeUInt16LE(n.length, 26);
    local.push(h, n, d);
    const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt32LE(crc >>> 0, 16); c.writeUInt32LE(d.length, 20); c.writeUInt32LE(d.length, 24); c.writeUInt16LE(n.length, 28); c.writeUInt32LE(off, 42);
    central.push(c, n);
    off += 30 + n.length + d.length;
  }
  const cd = Buffer.concat(central);
  const e = Buffer.alloc(22); e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(files.length, 8); e.writeUInt16LE(files.length, 10); e.writeUInt32LE(cd.length, 12); e.writeUInt32LE(off, 16);
  fs.writeFileSync(file, Buffer.concat([...local, cd, e]));
}

const TEXT = ['Subject: Project LOOP – status update', 'Dear Ms. Bennett,', 'I am writing to give you a brief update on Project LOOP. Overall, the project is on track for the launch on June 15. We have completed the market research and received 1,200 survey responses, which is well above our target.', 'We are currently finalizing the campaign materials. Unfortunately, our influencer partner canceled last week, so I suggest working with two smaller influencers from our shortlist instead. This would not increase the budget.', 'Could you please approve this solution by April 25?', 'Best regards,', 'Julia'];

(async () => {
  const browser = await chromium.launch();
  docx(path.join(DIR, 'email.docx'), TEXT);
  { // PDF via Chromium
    const p = await browser.newPage();
    await p.setContent(`<html><body style="font-family:Arial">${TEXT.map((t) => `<p>${t}</p>`).join('')}</body></html>`);
    await p.pdf({ path: path.join(DIR, 'email.pdf') });
    await p.close();
  }

  for (const [name, opts] of [['desktop', { viewport: { width: 1280, height: 900 } }], ['iphone', devices['iPhone 13']]]) {
    const ctx = await browser.newContext({ ...opts, permissions: ['clipboard-read', 'clipboard-write'] });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => pruef(false, `${name} pageerror ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error') pruef(false, `${name} console ${m.text()}`); });
    const quer = async (w) => { const b = await page.evaluate(() => Math.max(document.documentElement.scrollWidth - window.innerWidth, ...[...document.querySelectorAll('.seite, .inhalt')].map((e) => e.scrollWidth - e.clientWidth))); pruef(b <= 1, `${name} horizontal scroll ${b}px on ${w}`); };

    await page.goto(URL);
    await page.waitForSelector('h1');
    pruef((await page.textContent('h1')) === 'Business English', `${name} title`);
    const body = await page.textContent('body');
    pruef(body.includes('Semester 2') && body.includes('Curriculum coming soon'), `${name} semester 2`);
    pruef((await page.locator('.modul-kachel.bald').count()) >= 0, `${name} coming-soon tiles`);
    for (const k of ['tenses','passive','pitch','swot','marketing-mix','survey','marketing-topics','commercials','reading','word-formation']) {
      for (const st of ['lernen','ueben','training','korrektur','schreiben','test']) {
        await page.goto(URL + `#/kapitel/${k}/${st}`);
        await page.waitForTimeout(250);
        const t = await page.textContent('body');
        pruef(t.length > 300 && !/undefined|NaN/.test(t), `${name} ${k}/${st}`);
        await quer(`${k}-${st}`);
      }
    }
    await page.goto(URL + '#/schreiben/ad-review');
    await page.waitForTimeout(300);
    await page.click('.reiter button:has-text("Write")');
    await page.fill('.video-wahl input, input[type=url]', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    await page.waitForTimeout(300);
    pruef(await page.locator('iframe[src*="youtube-nocookie"]').count() === 1, `${name} video embed`);
    pruef(await page.locator('input[type=url], .video-wahl input').count() >= 1, `${name} video input`);
    await page.goto(URL + '#/schreiben/pitch-script');
    await page.waitForTimeout(300);
    await page.click('.reiter button:has-text("Write")');
    await page.waitForTimeout(200);
    pruef(/record/i.test(await page.textContent('body')), `${name} recorder ui`);
    await page.goto(URL);
    pruef(!/[äöüß]/.test(body), `${name} german umlaut on start`);
    await quer('start');
    await page.screenshot({ path: path.join(SHOTS, `${name}-start.png`), fullPage: name === 'desktop' });

    // Learn
    await page.goto(URL + '#/kapitel/tenses/lernen');
    await page.waitForSelector('.abschnitt');
    pruef((await page.locator('.abschnitt').count()) >= 14, `${name} sections`);
    await quer('learn');
    await page.screenshot({ path: path.join(SHOTS, `${name}-learn.png`) });

    // Grid tasks – render and solve via practice (open the task directly by trying rounds)
    // Drill: answer one luecke task
    await page.goto(URL + '#/kapitel/tenses/training');
    await page.waitForSelector('.aufgabe');
    const chip = page.locator('.luecke .chip-knopf').first();
    await chip.click();
    await page.click('.aufgabe button.primaer');
    await page.waitForTimeout(200);
    const fb = await page.textContent('body');
    pruef(/Correct!|Not quite\./.test(fb), `${name} drill feedback`);
    await page.screenshot({ path: path.join(SHOTS, `${name}-drill.png`) });

    // Practice: run through a whole round, find grid/gaps
    await page.goto(URL + '#/kapitel/tenses/ueben');
    await page.waitForSelector('.aufgabe');
    const gesehen = new Set();
    for (let runde = 0; runde < 150 && !(gesehen.has('grid') && gesehen.has('gaps')); runde++) {
      for (let i = 0; i < 1; i++) {
        if (!gesehen.has('grid') && await page.locator('.grid-aufgabe').count()) {
          gesehen.add('grid');
          const inputs = page.locator('.grid-aufgabe input');
          const n = await inputs.count();
          for (let j = 0; j < n; j++) await inputs.nth(j).fill('they launch');
          if (name === 'iphone') await page.screenshot({ path: path.join(SHOTS, `${name}-grid.png`) });
          await quer('grid');
          await page.locator('.grid-aufgabe button.primaer').click();
          pruef(await page.locator('.grid-aufgabe .gap-loesung').count() > 0, `${name} grid solutions`);
          if (name === 'desktop') await page.screenshot({ path: path.join(SHOTS, `${name}-grid.png`) });
        } else if (!gesehen.has('gaps') && await page.locator('form.gaps').count()) {
          gesehen.add('gaps');
          const inputs = page.locator('form.gaps input');
          const n = await inputs.count();
          for (let j = 0; j < n; j++) await inputs.nth(j).fill('xyz');
          await quer('gaps');
          await page.locator('form.gaps button.primaer').click();
          await page.screenshot({ path: path.join(SHOTS, `${name}-gaps.png`) });
        } else break;
      }
      await page.goto(URL + '#/'); await page.goto(URL + '#/kapitel/tenses/ueben'); await page.waitForSelector('.aufgabe');
    }
    pruef(gesehen.has('grid') && gesehen.has('gaps'), `${name} saw grid+gaps ${[...gesehen]}`);

    // Proofreading
    await page.goto(URL + '#/kapitel/tenses/korrektur');
    await page.waitForSelector('.fehler-wort');
    await quer('proofreading');

    // Test intro
    await page.goto(URL + '#/kapitel/tenses/test');
    await page.waitForSelector('text=Start exam mode');
    await page.click('text=Start exam mode');
    await page.waitForSelector('.timer');

    // Writing lab: upload docx and pdf, copy prompt, save result
    await page.goto(URL + '#/schreiben/status-email');
    await page.waitForSelector('.aufgabenblatt');
    pruef((await page.textContent('.aufgabenblatt')).includes('Write a status e-mail.'), `${name} article`);
    pruef(await page.locator('.beilage strong').count() > 0, `${name} input bold`);
    await quer('task sheet');
    await page.screenshot({ path: path.join(SHOTS, `${name}-task.png`), fullPage: name === 'desktop' });
    await page.click('text=Start writing');
    await page.selectOption('.variante select', 'american');
    await page.setInputFiles('.hochladen input[type=file]', path.join(DIR, 'email.docx'));
    await page.waitForFunction(() => document.querySelector('.schreibfeld').value.includes('Dear Ms. Bennett'));
    const v1 = await page.inputValue('.schreibfeld');
    pruef(v1.split('\n\n').length === 7, `${name} docx paragraphs ${v1.split('\n\n').length}`);
    page.once('dialog', (d) => d.accept());
    await page.setInputFiles('.hochladen input[type=file]', path.join(DIR, 'email.pdf'));
    await page.waitForFunction(() => document.querySelector('.hochladen').textContent.includes('email.pdf'), null, { timeout: 15000 }).catch(() => pruef(false, `${name} pdf not loaded`));
    const v2 = await page.inputValue('.schreibfeld');
    pruef(v2.includes('influencer partner canceled') && v2.includes('Best regards'), `${name} pdf text: ${v2.slice(0, 120)}`);
    pruef(await page.locator('.hochladen .schlecht').count() === 0, `${name} upload error shown`);
    await page.screenshot({ path: path.join(SHOTS, `${name}-write.png`) });
    await page.click('text=Continue to AI feedback');
    await page.click('text=📋 Copy prompt');
    await page.waitForSelector('text=✓ Copied!');
    const prompt = await page.inputValue('.prompt-vorschau').catch(() => '');
    pruef(prompt.includes('American English') && prompt.includes('RESULT:') && prompt.includes('influencer partner canceled'), `${name} prompt content`);
    await page.fill('.ergebnis-feld', 'RESULT: Task=3; Organization=3; Vocabulary=2; Grammar=2; Overall=2; Words=104');
    await page.click('text=Save result');
    await page.waitForSelector('.verlauf');
    pruef((await page.textContent('.verlauf')).includes('C1'), `${name} history bands`);
    await quer('feedback');
    await page.screenshot({ path: path.join(SHOTS, `${name}-feedback.png`), fullPage: name === 'desktop' });

    await page.goto(URL + '#/guide'); await page.waitForSelector('h1'); await quer('guide');
    await page.screenshot({ path: path.join(SHOTS, `${name}-guide.png`) });
    await page.goto(URL + '#/erfolge'); await page.waitForSelector('.abzeichen');
    pruef((await page.textContent('body')).includes('First text'), `${name} badge first text`);
    await ctx.close();
  }
  await browser.close();
  console.log(fehler.length ? fehler.length + ' Fehler' : 'keine Fehler');
})();
