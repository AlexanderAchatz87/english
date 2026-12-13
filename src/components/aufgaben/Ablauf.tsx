import { useEffect, useRef, useState } from 'react';
import type { Aufgabe } from '../../types';
import { useFortschritt, BESTEHEN } from '../../lib/fortschritt';
import { inline } from '../../lib/format';
import { AufgabeAnzeige, vorbereiten, type Antwort } from './Aufgaben';

interface Eintrag { a: Aufgabe; key: number; wiederholung: boolean }

interface Props {
  aufgaben: Aufgabe[];
  modus: 'training' | 'test';
  /** Zeitlimit in Sekunden (Prüfungsmodus); bei Ablauf zählen offene Aufgaben als falsch. */
  zeitlimit?: number;
  /** Regel-Titel je Abschnitt-Id – für den Hinweis „Regel: …“ in der Rückmeldung. */
  regeln?: Record<string, string>;
  onFertig: (richtig: number, gesamt: number) => void;
  onNeustart: () => void;
  weiter?: { text: string; onClick: () => void };
}

export const uhr = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/**
 * Spielt eine Aufgabenfolge ab. Im Training kommen falsch beantwortete Aufgaben am Ende noch einmal;
 * im Test zählt jede Aufgabe genau einmal.
 */
export function Ablauf({ aufgaben, modus, zeitlimit, regeln, onFertig, onNeustart, weiter }: Props) {
  const { xp } = useFortschritt();
  const [queue, setQueue] = useState<Eintrag[]>(() => aufgaben.map((a, i) => ({ a: vorbereiten(a), key: i, wiederholung: false })));
  const [pos, setPos] = useState(0);
  const [antwort, setAntwort] = useState<Antwort | null>(null);
  const [richtig, setRichtig] = useState(0);
  const [fertig, setFertig] = useState<null | 'normal' | 'zeit'>(null);
  const [rest, setRest] = useState(zeitlimit ?? 0);
  const [xpRunde, setXpRunde] = useState(0);
  const antwortZeit = useRef(0);
  const aktuell = queue[pos];

  useEffect(() => {
    if (!zeitlimit || fertig) return;
    const t = setInterval(() => setRest((r) => r - 1), 1000);
    return () => clearInterval(t);
  }, [zeitlimit, fertig]);

  useEffect(() => {
    if (zeitlimit && rest <= 0 && !fertig) {
      setFertig('zeit');
      onFertig(richtig, aufgaben.length);
    }
  }, [rest, zeitlimit, fertig, richtig, aufgaben.length, onFertig]);

  const beantworten = (x: Antwort) => {
    antwortZeit.current = performance.now();
    setAntwort(x);
    if (x.ok) {
      const n = aktuell.wiederholung ? 2 : 5;
      if (!aktuell.wiederholung) setRichtig((r) => r + 1);
      xp(n);
      setXpRunde((r) => r + n);
    } else if (modus === 'training' && !aktuell.wiederholung) {
      setQueue((q) => [...q, { a: vorbereiten(aktuell.a), key: q.length + 1000, wiederholung: true }]);
    }
  };

  const naechste = () => {
    setAntwort(null);
    if (pos + 1 >= queue.length) {
      setFertig('normal');
      onFertig(richtig, aufgaben.length);
    } else setPos(pos + 1);
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      // Die Enter-Taste, mit der eine Eingabe bestätigt wurde, darf nicht gleich weiterblättern.
      if (e.key === 'Enter' && antwort && e.timeStamp > antwortZeit.current + 50) { e.preventDefault(); naechste(); }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });

  if (fertig) {
    const prozent = Math.round((richtig / aufgaben.length) * 100);
    const bestanden = prozent >= BESTEHEN;
    return (
      <div className="ergebnis">
        {fertig === 'zeit' && <p className="schlecht">⏱️ Time is up – unanswered tasks count as wrong.</p>}
        <div className="ergebnis-zahl">{prozent}%</div>
        <p>{richtig} of {aufgaben.length} tasks correct at the first attempt.</p>
        {xpRunde > 0 && <p className="xp-plus">+{xpRunde} XP</p>}
        {modus === 'test' && (bestanden
          ? <p className="gut">Passed! You have earned the badge for this chapter.</p>
          : <p className="schlecht">You need {BESTEHEN}% to pass. A new attempt puts together new tasks.</p>)}
        <div className="knopf-reihe">
          <button className={'knopf' + (modus === 'test' && !bestanden ? ' primaer' : '')} onClick={onNeustart}>
            {modus === 'test' ? 'New attempt' : 'New round'}
          </button>
          {weiter && (modus === 'training' || bestanden) && <button className="knopf primaer" onClick={weiter.onClick}>{weiter.text}</button>}
        </div>
      </div>
    );
  }

  const regel = aktuell.a.regel && regeln?.[aktuell.a.regel];
  return (
    <div>
      <div className="balken"><div className="balken-fuellung" style={{ width: `${(pos / queue.length) * 100}%` }} /></div>
      <div className="ablauf-info">
        <span>Task {pos + 1} of {queue.length}</span>
        {aktuell.wiederholung && <span className="marke">Repeat</span>}
        {zeitlimit ? <span className={'timer' + (rest < 60 ? ' knapp' : '')} role="timer">⏱️ {uhr(Math.max(0, rest))}</span> : null}
      </div>
      <AufgabeAnzeige key={aktuell.key} a={aktuell.a} beantwortet={antwort} onAntwort={beantworten} />
      {antwort && (
        <div className={'rueckmeldung ' + (antwort.ok ? 'gut' : 'schlecht')} role="status">
          <div>
            <strong>{antwort.ok ? 'Correct!' : 'Not quite.'}</strong>
            {antwort.hinweis && <div className="erklaerung">{antwort.hinweis}</div>}
            {!antwort.ok && antwort.loesung && <div className="erklaerung">Correct answer: <strong>{antwort.loesung}</strong></div>}
            {aktuell.a.erklaerung && <div className="erklaerung">{inline(aktuell.a.erklaerung)}</div>}
            {regel && <div className="erklaerung regel-hinweis">📘 Rule: {regel}</div>}
          </div>
          <button className="knopf primaer" onClick={naechste}>Next</button>
        </div>
      )}
    </div>
  );
}
