/**
 * Für Textvergleiche: Kleinschreibung, typografische Apostrophe vereinheitlicht, Kurzformen ausgeschrieben
 * (don't = do not, won't = will not, I'll = I will …), Satzzeichen entfernt.
 * Mehrdeutige Kurzformen ('s = is/has, 'd = had/would) bleiben stehen – dafür stehen beide Varianten in den Lösungen.
 */
export function normalisieren(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/\bwon't\b/g, 'will not')
    .replace(/\bshan't\b/g, 'shall not')
    .replace(/\bcan't\b/g, 'cannot')
    .replace(/\bcan not\b/g, 'cannot')
    .replace(/\bain't\b/g, 'is not')
    .replace(/n't\b/g, ' not')
    .replace(/'re\b/g, ' are')
    .replace(/'ve\b/g, ' have')
    .replace(/'ll\b/g, ' will')
    .replace(/\bi'm\b/g, 'i am')
    .replace(/[“”"„.,;:!?()–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/**
 * Textantwort prüfen. Richtig ist, was einer Lösung entspricht (ohne Groß-/Kleinschreibung, Satzzeichen
 * und mit Kurzformen = Langformen). Bei 1 Buchstaben Abweichung gibt es den Hinweis „fast“ – das zählt aber als falsch.
 */
export function textPruefen(eingabe: string, loesungen: string[]): 'richtig' | 'fast' | 'falsch' {
  const e = normalisieren(eingabe);
  if (!e) return 'falsch';
  let fast = false;
  for (const l of loesungen) {
    const n = normalisieren(l);
    if (n === e) return 'richtig';
    if (levenshtein(n, e) <= 1) fast = true;
  }
  return fast ? 'fast' : 'falsch';
}

/** Wörter zählen: alles, was durch Leerzeichen getrennt ist und einen Buchstaben oder eine Ziffer enthält. */
export function woerterZaehlen(text: string): number {
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

export interface FehlerTeil { anzeige: string; richtig: string; fehler: boolean; erklaerung?: string }

/** Zerlegt einen Fehlertext: Wörter sind Folgen ohne Leerzeichen; {falsch|richtig|Erklärung} darf Leerzeichen enthalten. */
export function fehlerZerlegen(text: string): FehlerTeil[] {
  const teile = text.match(/(?:\{[^}]*\}|[^\s{])+/g) ?? [];
  return teile.map((t) => {
    if (!t.includes('{')) return { anzeige: t, richtig: t, fehler: false };
    let erklaerung: string | undefined;
    const anzeige = t.replace(/\{([^}]*)\}/g, (_, g: string) => g.split('|')[0]);
    const richtig = t.replace(/\{([^}]*)\}/g, (_, g: string) => {
      const [, r, e] = g.split('|');
      if (e) erklaerung = e;
      return r;
    });
    return { anzeige, richtig, fehler: true, erklaerung };
  });
}

/** Zerlegt einen Lückentext in Textstücke und Lücken (erste Option = richtig). */
export function lueckenZerlegen(text: string): (string | string[])[] {
  return text.split(/(\[[^\]]+\])/g).filter((t) => t !== '').map((t) => (t.startsWith('[') ? t.slice(1, -1).split('|') : t));
}

/** Zerlegt einen Eintipp-Lückentext: [[richtig|Alternative]] → Lücke mit akzeptierten Lösungen. */
export function gapsZerlegen(text: string): (string | string[])[] {
  return text.split(/(\[\[[^\]]+\]\])/g).filter((t) => t !== '').map((t) => (t.startsWith('[[') ? t.slice(2, -2).split('|') : t));
}
