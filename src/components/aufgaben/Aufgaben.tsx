import type React from 'react';
import { useEffect, useMemo, useState } from 'react';
import type {
  Aufgabe, AufgabeFehler, AufgabeGaps, AufgabeGrid, AufgabeKategorien, AufgabeLuecke, AufgabeMC, AufgabeMehrfach, AufgabeReihenfolge, AufgabeText,
  AufgabeZuordnen, Tabelle,
} from '../../types';
import { inline, Text } from '../../lib/format';
import { mischen } from '../../lib/zufall';
import { fehlerZerlegen, gapsZerlegen, lueckenZerlegen, textPruefen } from '../../lib/pruefen';

export interface Antwort { ok: boolean; text: string; hinweis?: string; loesung?: string }
interface P<T> { a: T; beantwortet: Antwort | null; onAntwort: (x: Antwort) => void }

/** Optionen mischen (außer bei fester Reihenfolge) und Lösung mitführen. */
export function vorbereiten(a: Aufgabe): Aufgabe {
  if (a.typ === 'mc' && !a.fest) {
    const idx = mischen(a.optionen.map((_, i) => i));
    return { ...a, optionen: idx.map((i) => a.optionen[i]), loesung: idx.indexOf(a.loesung) };
  }
  if (a.typ === 'mehrfach') {
    const idx = mischen(a.optionen.map((_, i) => i));
    return { ...a, optionen: idx.map((i) => a.optionen[i]), loesungen: a.loesungen.map((l) => idx.indexOf(l)) };
  }
  return a;
}

export function TabelleAnzeige({ t, klein }: { t: Tabelle; klein?: boolean }) {
  return (
    <div className="tabelle-rahmen">
      <table className={'tabelle' + (klein ? ' klein' : '')}>
        {t.titel && <caption>{t.titel}</caption>}
        {t.kopf.some(Boolean) && <thead><tr>{t.kopf.map((k, i) => <th key={i}>{k}</th>)}</tr></thead>}
        <tbody>{t.zeilen.map((z, i) => <tr key={i}>{z.map((c, j) => <td key={j}>{inline(c)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function AufgabeAnzeige(p: P<Aufgabe>) {
  const { a } = p;
  return (
    <div className="aufgabe">
      <p className="frage">{inline(a.frage)}</p>
      {a.angabe && <div className="angabe"><Text text={a.angabe} /></div>}
      {a.tabelle && <TabelleAnzeige t={a.tabelle} klein />}
      {a.typ === 'mc' && <MC {...p} a={a} />}
      {a.typ === 'mehrfach' && <Mehrfach {...p} a={a} />}
      {a.typ === 'text' && <TextEingabe {...p} a={a} />}
      {a.typ === 'zuordnen' && <Zuordnen {...p} a={a} />}
      {a.typ === 'kategorien' && <Kategorien {...p} a={a} />}
      {a.typ === 'reihenfolge' && <Reihenfolge {...p} a={a} />}
      {a.typ === 'gaps' && <Gaps {...p} a={a} />}
      {a.typ === 'grid' && <Grid {...p} a={a} />}
      {a.typ === 'fehler' && <Fehler {...p} a={a} />}
      {a.typ === 'luecke' && <Luecke {...p} a={a} />}
    </div>
  );
}

function MC({ a, beantwortet, onAntwort }: P<AufgabeMC>) {
  const [wahl, setWahl] = useState<number | null>(null);
  const waehlen = (i: number) => {
    if (beantwortet) return;
    setWahl(i);
    onAntwort({ ok: i === a.loesung, text: a.optionen[i], loesung: a.optionen[a.loesung] });
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      const n = Number(e.key);
      if (n >= 1 && n <= a.optionen.length) waehlen(n - 1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });
  return (
    <div className="optionen">
      {a.optionen.map((o, i) => {
        let k = 'option';
        if (beantwortet && i === a.loesung) k += ' richtig';
        else if (beantwortet && i === wahl) k += ' falsch';
        return (
          <button key={i} className={k} disabled={!!beantwortet} onClick={() => waehlen(i)}>
            <span className="taste">{i + 1}</span><span>{o}</span>
          </button>
        );
      })}
    </div>
  );
}

function Mehrfach({ a, beantwortet, onAntwort }: P<AufgabeMehrfach>) {
  const [wahl, setWahl] = useState<Set<number>>(new Set());
  const umschalten = (i: number) => {
    if (beantwortet) return;
    const n = new Set(wahl);
    if (n.has(i)) n.delete(i); else n.add(i);
    setWahl(n);
  };
  const pruefen = () => {
    const ok = wahl.size === a.loesungen.length && a.loesungen.every((l) => wahl.has(l));
    onAntwort({ ok, text: [...wahl].map((i) => a.optionen[i]).join('; '), loesung: a.loesungen.map((l) => a.optionen[l]).join('; ') });
  };
  return (
    <>
      <div className="optionen eine-spalte">
        {a.optionen.map((o, i) => {
          let k = 'option';
          if (wahl.has(i)) k += ' aktiv';
          if (beantwortet) k += a.loesungen.includes(i) ? (wahl.has(i) ? ' richtig' : ' fehlt') : wahl.has(i) ? ' falsch' : '';
          return (
            <button key={i} className={k} disabled={!!beantwortet} onClick={() => umschalten(i)} aria-pressed={wahl.has(i)}>
              <span className="kaestchen">{wahl.has(i) ? '✓' : ''}</span><span>{o}</span>
            </button>
          );
        })}
      </div>
      {!beantwortet && <div className="knopf-reihe"><button className="knopf primaer" disabled={!wahl.size} onClick={pruefen}>Check</button></div>}
    </>
  );
}

function EingabeZeile({ platzhalter, beantwortet, klasse, onPruefen }: {
  platzhalter?: string; beantwortet: Antwort | null; klasse: string; onPruefen: (w: string) => void;
}) {
  const [wert, setWert] = useState('');
  return (
    <form className="eingabe-zeile" onSubmit={(e) => { e.preventDefault(); if (!beantwortet && wert.trim()) onPruefen(wert); }}>
      <input
        className={'eingabe ' + klasse} value={wert} autoFocus readOnly={!!beantwortet}
        placeholder={platzhalter ?? 'Your answer'} onChange={(e) => setWert(e.target.value)} autoComplete="off" spellCheck={false}
      />
      {!beantwortet && <button className="knopf primaer" disabled={!wert.trim()}>Check</button>}
    </form>
  );
}

function TextEingabe({ a, beantwortet, onAntwort }: P<AufgabeText>) {
  return (
    <EingabeZeile
      platzhalter={a.platzhalter} beantwortet={beantwortet}
      klasse={beantwortet ? (beantwortet.ok ? 'richtig' : 'falsch') : ''}
      onPruefen={(w) => {
        const r = textPruefen(w, a.loesungen);
        onAntwort({ ok: r === 'richtig', text: w, hinweis: r === 'fast' ? 'Almost – check your spelling: every letter counts.' : undefined, loesung: a.loesungen[0] });
      }}
    />
  );
}

function Zuordnen({ a, beantwortet, onAntwort }: P<AufgabeZuordnen>) {
  const rechts = useMemo(() => mischen(a.paare.map((_, i) => i)), [a]);
  const [links, setLinks] = useState<number | null>(null);
  const [fertig, setFertig] = useState<Set<number>>(new Set());
  const [fehler, setFehler] = useState(0);
  const [blitz, setBlitz] = useState<number | null>(null);

  const rechtsKlick = (i: number) => {
    if (links === null || beantwortet) return;
    if (i === links) {
      const n = new Set(fertig).add(i);
      setFertig(n);
      setLinks(null);
      if (n.size === a.paare.length)
        onAntwort({ ok: fehler === 0, text: fehler ? `${fehler} wrong attempt(s)` : 'all correct', hinweis: fehler ? `All pairs found, but with ${fehler} wrong attempt(s).` : undefined });
    } else {
      setFehler((f) => f + 1);
      setBlitz(i);
      setTimeout(() => setBlitz(null), 450);
    }
  };
  return (
    <div className="zuordnen">
      <div className="spalte">
        {a.paare.map(([l], i) => (
          <button key={i} className={'option' + (fertig.has(i) ? ' richtig' : links === i ? ' aktiv' : '')} disabled={fertig.has(i) || !!beantwortet} onClick={() => setLinks(i)}>{l}</button>
        ))}
      </div>
      <div className="spalte">
        {rechts.map((i) => (
          <button key={i} className={'option' + (fertig.has(i) ? ' richtig' : blitz === i ? ' falsch' : '')} disabled={fertig.has(i) || !!beantwortet} onClick={() => rechtsKlick(i)}>{a.paare[i][1]}</button>
        ))}
      </div>
    </div>
  );
}

function Kategorien({ a, beantwortet, onAntwort }: P<AufgabeKategorien>) {
  const elemente = useMemo(() => mischen(a.elemente), [a]);
  const [wahl, setWahl] = useState<Record<number, number>>({});
  const alle = elemente.every((_, i) => wahl[i] !== undefined);
  const pruefen = () => {
    const falsch = elemente.filter(([, k], i) => wahl[i] !== k).length;
    onAntwort({ ok: falsch === 0, text: elemente.map(([e], i) => `${e}→${a.kategorien[wahl[i]]}`).join('; '), hinweis: falsch ? `${falsch} of ${elemente.length} in the wrong category – the correct categories are highlighted.` : undefined });
  };
  return (
    <>
      <div className="kategorien">
        {elemente.map(([e, k], i) => (
          <div key={i} className={'kat-zeile' + (beantwortet ? (wahl[i] === k ? ' richtig' : ' falsch') : '')}>
            <span className="kat-element">{e}</span>
            <div className="kat-wahl">
              {a.kategorien.map((kat, j) => {
                let c = 'chip-knopf';
                if (wahl[i] === j) c += ' aktiv';
                if (beantwortet && j === k) c += ' loesung';
                return <button key={j} className={c} disabled={!!beantwortet} onClick={() => setWahl({ ...wahl, [i]: j })}>{kat}</button>;
              })}
            </div>
          </div>
        ))}
      </div>
      {!beantwortet && <div className="knopf-reihe"><span className="hinweis-text">{Object.keys(wahl).length} / {elemente.length} sorted</span><button className="knopf primaer" disabled={!alle} onClick={pruefen}>Check</button></div>}
    </>
  );
}

function Reihenfolge({ a, beantwortet, onAntwort }: P<AufgabeReihenfolge>) {
  const [ord, setOrd] = useState<number[]>(() => {
    let r: number[];
    do r = mischen(a.elemente.map((_, i) => i)); while (r.every((x, i) => x === i));
    return r;
  });
  const schieben = (pos: number, d: -1 | 1) => {
    const n = [...ord];
    [n[pos], n[pos + d]] = [n[pos + d], n[pos]];
    setOrd(n);
  };
  const pruefen = () => onAntwort({
    ok: ord.every((x, i) => x === i), text: ord.map((i) => a.elemente[i]).join(' → '),
    loesung: a.elemente.join(' → '),
  });
  return (
    <>
      <ol className="reihenfolge">
        {ord.map((x, pos) => (
          <li key={x} className={beantwortet ? (x === pos ? 'richtig' : 'falsch') : ''}>
            <span className="rf-nr">{pos + 1}</span>
            <span className="rf-text">{a.elemente[x]}</span>
            {!beantwortet && (
              <span className="rf-knoepfe">
                <button aria-label="move up" disabled={pos === 0} onClick={() => schieben(pos, -1)}>↑</button>
                <button aria-label="move down" disabled={pos === ord.length - 1} onClick={() => schieben(pos, 1)}>↓</button>
              </span>
            )}
          </li>
        ))}
      </ol>
      {!beantwortet && <div className="knopf-reihe"><button className="knopf primaer" onClick={pruefen}>Check</button></div>}
    </>
  );
}

const LUECKE_LEER = '(nothing)';

/** Fehler finden: falsche Wörter antippen. */
function Fehler({ a, beantwortet, onAntwort }: P<AufgabeFehler>) {
  const teile = useMemo(() => fehlerZerlegen(a.text), [a]);
  const [mark, setMark] = useState<Set<number>>(new Set());
  const anzahl = teile.filter((t) => t.fehler).length;
  const umschalten = (i: number) => {
    if (beantwortet) return;
    const n = new Set(mark);
    if (n.has(i)) n.delete(i); else n.add(i);
    setMark(n);
  };
  const pruefen = () => {
    const gefunden = teile.filter((t, i) => t.fehler && mark.has(i)).length;
    const falsch = teile.filter((t, i) => !t.fehler && mark.has(i)).length;
    onAntwort({
      ok: gefunden === anzahl && !falsch,
      text: `${gefunden}/${anzahl} found, ${falsch} marked by mistake`,
      hinweis: `You found ${gefunden} of ${anzahl} mistakes${falsch ? ` and marked ${falsch} correct ${falsch > 1 ? 'words' : 'word'}` : ''}.`,
    });
  };
  return (
    <>
      <p className="hinweis-text">This text contains {anzahl === 1 ? '1 mistake' : `${anzahl} mistakes`}. Tap the words that are wrong.</p>
      <div className="fehler-text">
        {teile.map((t, i) => {
          let k = 'fehler-wort';
          if (mark.has(i)) k += ' markiert';
          if (beantwortet) k += t.fehler ? (mark.has(i) ? ' gefunden' : ' uebersehen') : mark.has(i) ? ' irrtum' : '';
          return (
            <button key={i} className={k} disabled={!!beantwortet} onClick={() => umschalten(i)} aria-pressed={mark.has(i)}>
              {t.anzeige}
              {beantwortet && t.fehler && <span className="korrektur">{t.richtig || '(delete)'}</span>}
            </button>
          );
        })}
      </div>
      {beantwortet && (
        <ul className="korrektur-liste">
          {teile.filter((t) => t.fehler).map((t, i) => (
            <li key={i}><s>{t.anzeige}</s> → <strong>{t.richtig || '(delete)'}</strong>{t.erklaerung && <> – {inline(t.erklaerung)}</>}</li>
          ))}
        </ul>
      )}
      {!beantwortet && <div className="knopf-reihe"><span className="hinweis-text">{mark.size} marked</span><button className="knopf primaer" onClick={pruefen}>Check</button></div>}
    </>
  );
}

/** Lückentext: je Lücke eine Option wählen. */
function Luecke({ a, beantwortet, onAntwort }: P<AufgabeLuecke>) {
  const teile = useMemo(() => lueckenZerlegen(a.text).map((t) => (typeof t === 'string' ? t : { richtig: t[0], optionen: mischen(t) })), [a]);
  const luecken = teile.filter((t) => typeof t !== 'string') as { richtig: string; optionen: string[] }[];
  const [wahl, setWahl] = useState<Record<number, string>>({});
  const alle = luecken.every((_, i) => wahl[i] !== undefined);
  const pruefen = () => {
    const falsch = luecken.filter((l, i) => wahl[i] !== l.richtig).length;
    onAntwort({ ok: !falsch, text: luecken.map((_, i) => wahl[i]).join('; '), hinweis: falsch && luecken.length > 1 ? `${falsch} of ${luecken.length} gaps wrong.` : undefined });
  };
  let n = -1;
  return (
    <>
      <div className="lueckentext">
        {teile.map((t, i) => {
          if (typeof t === 'string') return <span key={i}>{t}</span>;
          const nr = ++n;
          return (
            <span key={i} className="luecke">
              {t.optionen.map((o) => {
                let k = 'chip-knopf';
                if (wahl[nr] === o) k += ' aktiv';
                if (beantwortet) k += o === t.richtig ? ' loesung' : wahl[nr] === o ? ' falsch' : ' aus';
                return <button key={o} className={k} disabled={!!beantwortet} onClick={() => setWahl({ ...wahl, [nr]: o })}>{o || LUECKE_LEER}</button>;
              })}
            </span>
          );
        })}
      </div>
      {!beantwortet && <div className="knopf-reihe"><button className="knopf primaer" disabled={!alle} onClick={pruefen}>Check</button></div>}
    </>
  );
}

/** Lücken zum Eintippen, z. B. Verbformen. */
function Gaps({ a, beantwortet, onAntwort }: P<AufgabeGaps>) {
  const teile = useMemo(() => gapsZerlegen(a.text), [a]);
  const luecken = teile.filter((t) => typeof t !== 'string') as string[][];
  const [wert, setWert] = useState<string[]>(() => luecken.map(() => ''));
  const [status, setStatus] = useState<('richtig' | 'fast' | 'falsch')[] | null>(null);
  const alle = wert.every((w) => w.trim());
  const pruefen = () => {
    const st = luecken.map((l, i) => textPruefen(wert[i], l));
    setStatus(st);
    const falsch = st.filter((x) => x !== 'richtig').length;
    const fast = st.some((x) => x === 'fast');
    onAntwort({
      ok: !falsch, text: wert.join('; '),
      hinweis: falsch ? `${falsch} of ${luecken.length} ${luecken.length === 1 ? 'gap' : 'gaps'} wrong${fast ? ' – some only by one letter, so check your spelling' : ''}. The correct answers are shown in the text.` : undefined,
    });
  };
  let n = -1;
  return (
    <>
      <form className="lueckentext gaps" onSubmit={(e) => { e.preventDefault(); if (!beantwortet && alle) pruefen(); }}>
        {teile.map((t, i) => {
          if (typeof t === 'string') return <span key={i}>{t}</span>;
          const nr = ++n;
          const st = status?.[nr];
          const breite = Math.max(5, ...t.map((x) => x.length)) + 2;
          return (
            <span key={i} className="gap">
              <input
                className={'eingabe gap-eingabe' + (st ? (st === 'richtig' ? ' richtig' : ' falsch') : '')}
                style={{ width: `${breite}ch` }} value={wert[nr]} readOnly={!!beantwortet} autoFocus={nr === 0}
                autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label={`Gap ${nr + 1}`}
                onChange={(e) => { const w = [...wert]; w[nr] = e.target.value; setWert(w); }}
              />
              {st && st !== 'richtig' && <span className="gap-loesung">{t[0]}</span>}
            </span>
          );
        })}
        {!beantwortet && <div className="knopf-reihe"><button className="knopf primaer" disabled={!alle}>Check</button></div>}
      </form>
    </>
  );
}

/** Verb-Raster (affirmative / negative / question) wie auf den Arbeitsblättern. */
function Grid({ a, beantwortet, onAntwort }: P<AufgabeGrid>) {
  const offen = a.zeilen.flatMap((z, i) => z.zellen.map((c, j) => (typeof c === 'string' ? null : [i, j] as const)).filter(Boolean)) as (readonly [number, number])[];
  const [wert, setWert] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Record<string, 'richtig' | 'fast' | 'falsch'> | null>(null);
  const alle = offen.every(([i, j]) => wert[`${i}-${j}`]?.trim());
  const pruefen = () => {
    const st: Record<string, 'richtig' | 'fast' | 'falsch'> = {};
    for (const [i, j] of offen) st[`${i}-${j}`] = textPruefen(wert[`${i}-${j}`] ?? '', a.zeilen[i].zellen[j] as string[]);
    setStatus(st);
    const falsch = Object.values(st).filter((x) => x !== 'richtig').length;
    onAntwort({ ok: !falsch, text: Object.values(wert).join('; '), hinweis: falsch ? `${falsch} of ${offen.length} cells wrong – the correct forms are shown in the grid.` : undefined });
  };
  return (
    <form className="grid-aufgabe" style={{ '--spalten': a.spalten.length } as React.CSSProperties} onSubmit={(e) => { e.preventDefault(); if (!beantwortet && alle) pruefen(); }}>
      <div className="grid-kopf" aria-hidden="true"><span />{a.spalten.map((s) => <span key={s}>{s}</span>)}</div>
      {a.zeilen.map((z, i) => (
        <div key={i} className="grid-zeile">
          <span className="grid-label">{z.label}</span>
          {z.zellen.map((c, j) => {
            if (typeof c === 'string') return <span key={j} className="grid-zelle vorgabe"><em className="grid-spalte">{a.spalten[j]}</em>{c}</span>;
            const k = `${i}-${j}`;
            const st = status?.[k];
            return (
              <span key={j} className="grid-zelle">
                <em className="grid-spalte">{a.spalten[j]}</em>
                <input
                  className={'eingabe' + (st ? (st === 'richtig' ? ' richtig' : ' falsch') : '')} value={wert[k] ?? ''} readOnly={!!beantwortet}
                  autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label={`${z.label} – ${a.spalten[j]}`}
                  onChange={(e) => setWert({ ...wert, [k]: e.target.value })}
                />
                {st && st !== 'richtig' && <span className="gap-loesung">{c[0]}</span>}
              </span>
            );
          })}
        </div>
      ))}
      {!beantwortet && <div className="knopf-reihe"><span className="hinweis-text">{Object.values(wert).filter((w) => w.trim()).length} / {offen.length} filled in</span><button className="knopf primaer" disabled={!alle}>Check</button></div>}
    </form>
  );
}
