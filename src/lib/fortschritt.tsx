import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Feedback, SchrittId, Stand } from '../types';

const SCHLUESSEL = 'business-english-progress';
export const BESTEHEN = 80;

const leer = (): Stand => ({ v: 1, xp: 0, tage: [], k: {}, a: [], f: {} });

function laden(): Stand {
  try {
    const roh = localStorage.getItem(SCHLUESSEL);
    if (roh) {
      const s = JSON.parse(roh) as Stand;
      if (s.v === 1) return { ...leer(), ...s };
    }
  } catch { /* beschädigt oder kein Speicher: neu beginnen */ }
  return leer();
}

export function heute(d = new Date()): string {
  const z = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}

/** Aufeinanderfolgende Lerntage bis heute (oder bis gestern, wenn heute noch nicht gelernt wurde). */
export function serie(tage: string[]): number {
  const set = new Set(tage);
  const d = new Date();
  if (!set.has(heute(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(heute(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

/** Allgemeine Abzeichen; Kapitel-Abzeichen kommen aus den Kapiteldaten (Id = kapitel:<id>). */
export const ABZEICHEN: Record<string, { symbol: string; name: string; text: string }> = {
  start: { symbol: '🚀', name: 'Off to a good start', text: 'You earned your first XP.' },
  serie3: { symbol: '🔥', name: 'Three in a row', text: 'You studied on 3 days in a row.' },
  serie7: { symbol: '🏆', name: 'Week streak', text: 'You studied on 7 days in a row.' },
  xp500: { symbol: '⭐', name: '500 XP', text: 'You collected 500 experience points.' },
  feder: { symbol: '✒️', name: 'First text', text: 'You saved AI feedback on your first own text.' },
  pruefung: { symbol: '⏱️', name: 'Under exam conditions', text: 'You passed a chapter test in exam mode.' },
};

interface Kontext {
  stand: Stand;
  /** Zuletzt freigeschaltetes Abzeichen (für die Einblendung). */
  neu: string | null;
  neuGesehen: () => void;
  xp: (n: number) => void;
  schrittFertig: (kapitel: string, s: SchrittId) => void;
  testErgebnis: (kapitel: string, prozent: number, pruefungsmodus: boolean) => void;
  feedbackSpeichern: (aufgabe: string, f: Feedback) => void;
  feedbackLoeschen: (aufgabe: string, index: number) => void;
  zuruecksetzen: () => void;
}

const Ctx = createContext<Kontext | null>(null);

/** Ergänzt Lerntag und automatisch erreichbare Abzeichen. */
function abschliessen(s: Stand, vorher: Stand): Stand {
  let r = s;
  if (r.xp > vorher.xp && !r.tage.includes(heute())) r = { ...r, tage: [...r.tage, heute()].slice(-400) };
  const a = new Set(r.a);
  if (r.xp > 0) a.add('start');
  const n = serie(r.tage);
  if (n >= 3) a.add('serie3');
  if (n >= 7) a.add('serie7');
  if (r.xp >= 500) a.add('xp500');
  if (Object.values(r.f).some((l) => l.length)) a.add('feder');
  return a.size === r.a.length ? r : { ...r, a: [...r.a, ...[...a].filter((x) => !r.a.includes(x))] };
}

export function FortschrittProvider({ children }: { children: ReactNode }) {
  const [stand, setStand] = useState<Stand>(laden);
  const [neu, setNeu] = useState<string | null>(null);
  const erst = useRef(true);

  useEffect(() => {
    if (erst.current) { erst.current = false; return; }
    try { localStorage.setItem(SCHLUESSEL, JSON.stringify(stand)); } catch { /* privater Modus */ }
  }, [stand]);

  const aendern = useCallback((f: (s: Stand) => Stand) => setStand((alt) => {
    const n = abschliessen(f(alt), alt);
    const dazu = n.a.filter((x) => !alt.a.includes(x));
    if (dazu.length) setTimeout(() => setNeu(dazu[dazu.length - 1]), 0);
    return n;
  }), []);
  const neuGesehen = useCallback(() => setNeu(null), []);
  const kap = (s: Stand, id: string) => s.k[id] ?? { s: [] };

  const k: Kontext = {
    stand,
    neu,
    neuGesehen,
    xp: (n) => aendern((s) => ({ ...s, xp: s.xp + n })),
    schrittFertig: (id, schritt) => aendern((s) => {
      const m = kap(s, id);
      if (m.s.includes(schritt)) return s;
      return { ...s, xp: s.xp + 20, k: { ...s.k, [id]: { ...m, s: [...m.s, schritt] } } };
    }),
    testErgebnis: (id, prozent, pruefung) => aendern((s) => {
      const m = kap(s, id);
      const ok = prozent >= BESTEHEN;
      const neuBestanden = ok && (m.t ?? 0) < BESTEHEN;
      const schritte = ok && !m.s.includes('test') ? [...m.s, 'test' as const] : m.s;
      const a = [...s.a];
      if (ok && !a.includes('kapitel:' + id)) a.push('kapitel:' + id);
      if (ok && pruefung && !a.includes('pruefung')) a.push('pruefung');
      return { ...s, a, xp: s.xp + (neuBestanden ? 100 : 0), k: { ...s.k, [id]: { ...m, s: schritte, t: Math.max(m.t ?? 0, prozent) } } };
    }),
    feedbackSpeichern: (aufgabe, f) => aendern((s) => ({ ...s, xp: s.xp + 50, f: { ...s.f, [aufgabe]: [...(s.f[aufgabe] ?? []), f] } })),
    feedbackLoeschen: (aufgabe, i) => aendern((s) => ({ ...s, f: { ...s.f, [aufgabe]: (s.f[aufgabe] ?? []).filter((_, j) => j !== i) } })),
    zuruecksetzen: () => setStand(leer()),
  };

  return <Ctx.Provider value={k}>{children}</Ctx.Provider>;
}

export function useFortschritt() {
  const k = useContext(Ctx);
  if (!k) throw new Error('FortschrittProvider fehlt');
  return k;
}
