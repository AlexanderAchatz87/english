import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Abschnitt, Aufgabe, Kapitel, SchrittId } from '../types';
import { useFortschritt, BESTEHEN } from '../lib/fortschritt';
import { Text, inline } from '../lib/format';
import { auswahl, mischen } from '../lib/zufall';
import { gehe } from '../lib/route';
import { TabelleAnzeige } from './aufgaben/Aufgaben';
import { Ablauf } from './aufgaben/Ablauf';
import { Schreibaufgabe } from './Werkstatt';
import { schreibaufgabe } from '../content/schreibaufgaben';

/** Die sechs Schritte eines Kapitels; Training und Schreibaufgabe sind je Kapitel verschieden. */
export function schritte(k: Kapitel): { id: SchrittId; titel: string; info: string }[] {
  const a = k.schreibaufgabe ? schreibaufgabe(k.schreibaufgabe) : undefined;
  return [
    { id: 'lernen', titel: 'Learn', info: 'short and clear' },
    { id: 'ueben', titel: 'Practice', info: 'mixed tasks' },
    { id: 'training', titel: k.training.titel, info: k.training.info },
    { id: 'korrektur', titel: 'Proofreading', info: 'find the mistakes' },
    { id: 'schreiben', titel: 'Write', info: a ? `${a.textsorte} + AI feedback` : 'text + AI feedback' },
    { id: 'test', titel: 'Chapter test', info: `badge from ${BESTEHEN}%` },
  ];
}
export const ANZAHL_SCHRITTE = 6;

const RUNDE = 10;

export function KapitelAnsicht({ k, schritt: rohSchritt }: { k: Kapitel; schritt?: string }) {
  const roh = rohSchritt;
  const f = useFortschritt();
  const ks = f.stand.k[k.id] ?? { s: [] };
  const SCHRITTE = useMemo(() => schritte(k), [k]);
  const schritt: SchrittId = SCHRITTE.some((s) => s.id === roh) ? (roh as SchrittId) : (SCHRITTE.find((s) => !ks.s.includes(s.id))?.id ?? 'lernen');
  const inhalt = useRef<HTMLDivElement>(null);
  const navi = useRef<HTMLOListElement>(null);
  const regeln = useMemo(() => Object.fromEntries(k.abschnitte.map((a) => [a.id, a.titel])), [k]);

  useEffect(() => {
    inhalt.current?.scrollTo(0, 0);
    window.scrollTo(0, 0);
    navi.current?.querySelector('.aktiv')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [schritt]);

  const zu = (s: SchrittId) => gehe('kapitel', k.id, s);
  const fertig = (s: SchrittId) => f.schrittFertig(k.id, s);
  const nach = (s: SchrittId) => SCHRITTE[SCHRITTE.findIndex((x) => x.id === s) + 1];
  const weiterNach = (s: SchrittId) => { const n = nach(s); return n ? { text: `Next: ${n.titel}`, onClick: () => zu(n.id) } : undefined; };

  return (
    <div className="modul">
      <aside className="schritte">
        <button className="zurueck" onClick={() => gehe()}>← Course overview</button>
        <div className="modul-nr">Chapter</div>
        <h2 className="modul-titel">{k.titel}</h2>
        <ol ref={navi}>
          {SCHRITTE.map((s, i) => {
            const erledigt = ks.s.includes(s.id);
            return (
              <li key={s.id}>
                <button className={'schritt' + (schritt === s.id ? ' aktiv' : '') + (erledigt ? ' erledigt' : '')} onClick={() => zu(s.id)}>
                  <span className="schritt-nr">{erledigt ? '✓' : i + 1}</span>
                  <span><span className="schritt-titel">{s.titel}</span><span className="schritt-info">{s.info}</span></span>
                </button>
              </li>
            );
          })}
        </ol>
        {ks.t !== undefined && <p className="bestwert">Best test: <strong className={ks.t >= BESTEHEN ? 'gut' : ''}>{ks.t}%</strong></p>}
      </aside>

      <div className="inhalt" ref={inhalt}>
        <div className="inhalt-innen">
          {schritt === 'lernen' && (
            <>
              <p className="ueberzeile">Learn</p>
              <h1>{k.titel}</h1>
              <div className="lernziel"><strong>Learning goal:</strong> {k.lernziel}</div>
              <nav className="inhaltsverzeichnis">
                {k.abschnitte.map((a) => <a key={a.id} href={`#${a.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(a.id)?.scrollIntoView({ behavior: 'smooth' }); }}>{a.titel}</a>)}
              </nav>
              {k.abschnitte.map((a) => <AbschnittAnzeige key={a.id} a={a} />)}
              <div className="knopf-reihe"><button className="knopf primaer" onClick={() => { fertig('lernen'); zu('ueben'); }}>Done reading – start practicing</button></div>
            </>
          )}

          {schritt === 'ueben' && (
            <Runde
              key={'ueben-' + k.id} ueberzeile="Practice" titel="Mixed tasks"
              text={`Each round picks ${RUNDE} tasks from a pool of ${k.uebungen.length}. Tasks you get wrong come back at the end.`}
              neu={() => auswahl(k.uebungen, RUNDE)} regeln={regeln}
              onFertig={() => fertig('ueben')} weiter={weiterNach('ueben')}
            />
          )}

          {schritt === 'training' && (
            <Runde
              key={'training-' + k.id} ueberzeile="Drill" titel={k.training.titel}
              text={`${RUNDE} tasks per round from a pool of ${k.training.pool.length}. ${k.training.text} Score 80% to complete this step.`}
              neu={() => auswahl(k.training.pool, RUNDE)} regeln={regeln}
              onFertig={(r, g) => { if (r / g >= 0.8) fertig('training'); }} weiter={weiterNach('training')}
            />
          )}

          {schritt === 'korrektur' && (
            <Runde
              key={'korrektur-' + k.id} ueberzeile="Proofreading" titel="Find the mistakes"
              text={`Read each text like a careful proofreader before it goes to a client. ${k.korrekturHinweis} Afterwards you see the corrections with explanations.`}
              neu={() => mischen(k.korrektur)} regeln={regeln}
              onFertig={() => fertig('korrektur')} weiter={weiterNach('korrektur')}
            />
          )}

          {schritt === 'schreiben' && <Schreiben k={k} />}

          {schritt === 'test' && <Test k={k} regeln={regeln} />}
        </div>
      </div>
    </div>
  );
}

export function AbschnittAnzeige({ a }: { a: Abschnitt }) {
  return (
    <section className="abschnitt" id={a.id}>
      <h2>{a.titel}</h2>
      {a.text && <Text text={a.text} />}
      {a.tabelle && <TabelleAnzeige t={a.tabelle} />}
      {a.beispiele && (
        <ul className="beispiele">
          {a.beispiele.map(([b, e], i) => <li key={i}><span className="beispiel-satz">{b}</span><span className="beispiel-info">{inline(e)}</span></li>)}
        </ul>
      )}
      {a.achtung && (
        <div className="kasten achtung">
          <strong>Typical mistake:</strong> <s>{a.achtung[0]}</s> → <strong>{a.achtung[1]}</strong>
        </div>
      )}
      {a.merke && <div className="kasten merke"><strong>Remember:</strong> {inline(a.merke)}</div>}
    </section>
  );
}

function Runde({ ueberzeile, titel, text, neu, regeln, onFertig, weiter }: {
  ueberzeile: string; titel: string; text: string; neu: () => Aufgabe[]; regeln: Record<string, string>;
  onFertig: (richtig: number, gesamt: number) => void; weiter?: { text: string; onClick: () => void };
}) {
  const [runde, setRunde] = useState(0);
  const [aufgaben, setAufgaben] = useState(neu);
  return (
    <>
      <p className="ueberzeile">{ueberzeile}</p>
      <h1>{titel}</h1>
      <p className="einleitung">{text}</p>
      <Ablauf
        key={runde} aufgaben={aufgaben} modus="training" regeln={regeln}
        onFertig={onFertig}
        onNeustart={() => { setAufgaben(neu()); setRunde(runde + 1); }}
        weiter={weiter}
      />
    </>
  );
}

function Schreiben({ k }: { k: Kapitel }) {
  const f = useFortschritt();
  const a = k.schreibaufgabe ? schreibaufgabe(k.schreibaufgabe) : undefined;
  if (!a) return <p>There is no writing task for this chapter yet.</p>;
  return (
    <>
      <p className="ueberzeile">Write</p>
      <h1>Put it into practice: {a.textsorte}</h1>
      <p className="einleitung">
        {k.schreibHinweis && <>{inline(k.schreibHinweis)} </>}
        Then get detailed feedback from your AI tool, measured against the C1 level.
      </p>
      <Schreibaufgabe a={a} onPrompt={() => f.schrittFertig(k.id, 'schreiben')} />
    </>
  );
}

function Test({ k, regeln }: { k: Kapitel; regeln: Record<string, string> }) {
  const f = useFortschritt();
  const [lauf, setLauf] = useState(0);
  const [aufgaben, setAufgaben] = useState<Aufgabe[] | null>(null);
  const [pruefung, setPruefung] = useState(true);
  const bester = f.stand.k[k.id]?.t;
  const starten = (p: boolean) => { setPruefung(p); setAufgaben(k.test()); setLauf(lauf + 1); };
  const onFertig = useCallback((r: number, g: number) => f.testErgebnis(k.id, Math.round((r / g) * 100), pruefung), [f, k.id, pruefung]);

  if (!aufgaben) {
    return (
      <>
        <p className="ueberzeile">Chapter test</p>
        <h1>Complete {k.titel}</h1>
        <div className="fall-karte">
          <p>Each test puts together <strong>13 new tasks</strong>: tasks from the {k.training.titel}, mixed tasks and one proofreading text.</p>
          <ul>
            <li>Score <strong>{BESTEHEN}%</strong> or more to earn the badge <strong>{k.abzeichen.symbol} {k.abzeichen.name}</strong> and 100 XP.</li>
            <li>Each task counts once. You can retake the test as often as you like; your best result counts.</li>
            <li><strong>Exam mode:</strong> {k.testMinuten} minutes, just like in an exam. Pass it this way to earn the extra badge ⏱️.</li>
          </ul>
          {bester !== undefined && <p>Your best result so far: <strong>{bester}%</strong></p>}
        </div>
        <div className="knopf-reihe">
          <button className="knopf" onClick={() => starten(false)}>No time limit</button>
          <button className="knopf primaer" onClick={() => starten(true)}>⏱️ Start exam mode</button>
        </div>
      </>
    );
  }
  return (
    <>
      <p className="ueberzeile">Chapter test{pruefung ? ' · Exam mode' : ''}</p>
      <h1>{k.titel}</h1>
      <Ablauf
        key={lauf} aufgaben={aufgaben} modus="test" regeln={regeln}
        zeitlimit={pruefung ? k.testMinuten * 60 : undefined}
        onFertig={onFertig}
        onNeustart={() => setAufgaben(null)}
        weiter={{ text: 'Back to the course', onClick: () => gehe() }}
      />
    </>
  );
}
