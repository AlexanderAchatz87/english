// Reads text from uploaded files – entirely in the browser, nothing is sent anywhere.

/** Supported: .txt, .md, .docx (Word), .pdf (with a text layer, not scanned). */
export const ERLAUBT = '.txt,.md,.docx,.pdf,text/plain,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document';

const entities = (s: string) => s
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&amp;/g, '&');

/** Extracts paragraphs from word/document.xml (w:p → paragraph, w:t → text, w:tab/w:br → space/line). */
export function docxXmlZuText(xml: string): string {
  const absaetze: string[] = [];
  for (const p of xml.match(/<w:p[\s>][\s\S]*?<\/w:p>/g) ?? []) {
    let t = '';
    for (const m of p.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>|<w:tab\/>|<w:br\/>/g)) {
      if (m[0] === '<w:tab/>') t += ' ';
      else if (m[0] === '<w:br/>') t += '\n';
      else t += entities(m[1]);
    }
    absaetze.push(t.trim());
  }
  return absaetze.filter(Boolean).join('\n\n');
}

async function docx(datei: File): Promise<string> {
  const { unzipSync, strFromU8 } = await import('fflate');
  const dateien = unzipSync(new Uint8Array(await datei.arrayBuffer()), { filter: (f) => f.name === 'word/document.xml' });
  const xml = dateien['word/document.xml'];
  if (!xml) throw new Error('This does not look like a Word document (.docx).');
  return docxXmlZuText(strFromU8(xml));
}

async function pdf(datei: File): Promise<string> {
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await datei.arrayBuffer()) }).promise;
  const seiten: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const inhalt = await (await doc.getPage(i)).getTextContent();
    let zeile = '';
    let letztesY: number | null = null;
    const zeilen: string[] = [];
    for (const it of inhalt.items) {
      if (!('str' in it)) continue;
      const y = it.transform[5];
      if (letztesY !== null && Math.abs(y - letztesY) > 2) { zeilen.push(zeile); zeile = ''; }
      zeile += it.str;
      if (it.hasEOL) { zeilen.push(zeile); zeile = ''; letztesY = null; } else letztesY = y;
    }
    if (zeile) zeilen.push(zeile);
    seiten.push(zeilen.map((z) => z.trim()).join('\n'));
  }
  // Blank lines stay paragraph breaks; single line breaks inside a paragraph become spaces.
  return seiten.join('\n\n').replace(/\n{3,}/g, '\n\n').replace(/([^\n])\n(?!\n)/g, '$1 ').replace(/ {2,}/g, ' ').trim();
}

export async function dateiLesen(datei: File): Promise<string> {
  const name = datei.name.toLowerCase();
  if (datei.size > 10 * 1024 * 1024) throw new Error('The file is larger than 10 MB.');
  let text: string;
  if (name.endsWith('.docx')) text = await docx(datei);
  else if (name.endsWith('.pdf')) text = await pdf(datei);
  else if (name.endsWith('.txt') || name.endsWith('.md') || datei.type.startsWith('text/')) text = (await datei.text()).replace(/\r\n?/g, '\n');
  else throw new Error('Please upload a .docx, .pdf or .txt file. (Old .doc files: save them as .docx first.)');
  if (!text.trim()) throw new Error('No text found in this file. A scanned PDF contains only images – please upload the Word file instead or copy the text.');
  return text.trim();
}
