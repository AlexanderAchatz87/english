import { useEffect, useMemo, useRef, useState } from 'react';
import type { Feedback, Schreibaufgabe as Aufgabe } from '../types';
import { SCHREIBAUFGABEN, schreibaufgabe } from '../content/schreibaufgaben';
import { useFortschritt, heute } from '../lib/fortschritt';
import { Text, inline } from '../lib/format';
import { woerterZaehlen } from '../lib/pruefen';
import { kiPrompt, ergebnisLesen, STUFEN, DIMENSIONEN, VARIANTEN, type Variante } from '../lib/prompt';
import { ERLAUBT, dateiLesen } from '../lib/upload';
import { gehe } from '../lib/route';
import { uhr } from './aufgaben/Ablauf';
import { Rekorder, VideoWahl } from './Medien';

/** Page "Writing lab": overview or a single task. */
export function Werkstatt({ id }: { id?: string }) {
  const a = id ? schreibaufgabe(id) : undefined;
  if (a) {
    return (
      <div className="seite schmal">
        <button className="zurueck" onClick={() => gehe('schreiben')}>← Writing lab</button>
        <p className="ueberzeile">Writing lab · {a.textsorte}</p>
        <h1>{a.thema}</h1>
        <Schreibaufgabe a={a} />
      </div>
    );
  }
  return <Uebersicht />;
}

function Uebersicht() {
  const { stand } = useFortschritt();
  return (
    <div className="seite schmal">
      <p className="ueberzeile">Writing lab</p>
      <h1>Write like a professional</h1>
      <p className="einleitung">Every task describes a realistic business situation and gives you input material, instructions and a word range. Type your text here or upload a file you wrote in Word.</p>
      <h2>How the AI feedback works</h2>
      <ol className="schritt-liste">
        <li><strong>Write:</strong> in practice mode with help, or in exam mode with a time limit. Choose British or American English – and stick to it.</li>
        <li><strong>Copy the prompt:</strong> the app builds an assessment request with the task, the input material, the criteria for the text type, a C1 assessment scale – and your text.</li>
        <li><strong>Paste it into your AI tool</strong> (e.g. ChatGPT, Claude, Copilot or Gemini).</li>
        <li><strong>Save the result:</strong> the AI gives you a CEFR band for each criterion, a full error list with corrections, improvement tips and an overall level. Paste the last line here to track your progress.</li>
      </ol>
      <div className="kasten merke">
        <strong>Good to know:</strong> the app itself sends nothing to the internet. The AI assessment is a guide, not a grade. Discuss surprising results with your lecturer.
      </div>
      <h2>Tasks</h2>
      <div className="modul-gitter">
        {SCHREIBAUFGABEN.map((a) => {
          const l = stand.f[a.id] ?? [];
          return (
            <button key={a.id} className="modul-kachel" onClick={() => gehe('schreiben', a.id)}>
              <span className="nummer">✒️</span>
              <span className="kachel-titel">{a.textsorte}: {a.thema}</span>
              <span className="kachel-themen">{a.woerter[0]}–{a.woerter[1]} words · {a.minuten} min in exam mode</span>
              <span className="kachel-status">{l.length ? `${l.length}× assessed · last result ${STUFEN[l[l.length - 1].note].kurz}` : 'Write →'}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface Entwurf { text: string; variante: Variante; start?: number; abgegeben?: boolean; pruefung: boolean; datei?: string; video?: string }
const entwurfLeer = (): Entwurf => ({ text: '', variante: 'auto', pruefung: false });

function useEntwurf(id: string): [Entwurf, (f: (e: Entwurf) => Entwurf) => void] {
  const schluessel = 'business-english-draft-' + id;
  const [e, setE] = useState<Entwurf>(() => {
    try { return { ...entwurfLeer(), ...JSON.parse(localStorage.getItem(schluessel) ?? '{}') }; } catch { return entwurfLeer(); }
  });
  useEffect(() => { try { localStorage.setItem(schluessel, JSON.stringify(e)); } catch { /* private mode */ } }, [e, schluessel]);
  return [e, setE];
}

type Reiter = 'aufgabe' | 'schreiben' | 'feedback';

/** A writing task with task sheet, editor/upload, exam mode and AI feedback. */
export function Schreibaufgabe({ a, onPrompt }: { a: Aufgabe; onPrompt?: () => void }) {
  const [e, setE] = useEntwurf(a.id);
  const [reiter, setReiter] = useState<Reiter>('aufgabe');
  const [jetzt, setJetzt] = useState(Date.now());
  const laeuft = e.pruefung && e.start !== undefined && !e.abgegeben;
  const rest = e.start !== undefined ? Math.round((e.start + a.minuten * 60_000 - jetzt) / 1000) : a.minuten * 60;
  const woerter = woerterZaehlen(e.text);

  useEffect(() => {
    if (!laeuft) return;
    const t = setInterval(() => setJetzt(Date.now()), 1000);
    return () => clearInterval(t);
  }, [laeuft]);
  useEffect(() => {
    if (laeuft && rest <= 0) { setE((x) => ({ ...x, abgegeben: true })); setReiter('feedback'); }
  }, [laeuft, rest, setE]);

  const pruefungStarten = () => { setE((x) => ({ ...x, pruefung: true, start: Date.now(), abgegeben: false })); setJetzt(Date.now()); setReiter('aufgabe'); };
  const abgeben = () => { setE((x) => ({ ...x, abgegeben: true })); setReiter('feedback'); };
  const modusWechseln = (pruefung: boolean) => {
    if (laeuft && !confirm('Cancel the running exam?')) return;
    setE((x) => ({ ...x, pruefung, start: undefined, abgegeben: false }));
  };
  const hilfen = !e.pruefung;
  const gesperrt = e.pruefung && (e.start === undefined || !!e.abgegeben);

  return (
    <div className="werkstatt">
      <div className="umschalter" role="tablist" aria-label="Mode">
        <button className={!e.pruefung ? 'aktiv' : ''} onClick={() => modusWechseln(false)}>Practice mode</button>
        <button className={e.pruefung ? 'aktiv' : ''} onClick={() => modusWechseln(true)}>⏱️ Exam mode</button>
      </div>

      {e.pruefung && e.start === undefined && (
        <div className="fall-karte pruef-start">
          <p><strong>Exam mode:</strong> {a.minuten} minutes for reading, planning, writing and checking – without the text type profile, useful phrases and checklist.</p>
          <p className="hinweis-text">Time tip: about a sixth of the time for reading and planning, two thirds for writing, the rest for checking tenses, articles and spelling.</p>
          <div className="knopf-reihe"><button className="knopf primaer" onClick={pruefungStarten}>Start exam</button></div>
        </div>
      )}

      {laeuft && (
        <div className={'pruef-leiste' + (rest < 300 ? ' knapp' : '')} role="timer">
          <span>⏱️ <strong>{uhr(Math.max(0, rest))}</strong></span>
          <span>{woerter} words</span>
          <button className="knopf" onClick={abgeben}>Hand in</button>
        </div>
      )}
      {e.pruefung && e.abgegeben && (
        <div className="kasten merke">Handed in{rest <= 0 ? ' – time is up' : ` after ${uhr(a.minuten * 60 - Math.max(0, rest))} minutes`}. Now get your feedback. <button className="link-knopf" onClick={pruefungStarten}>Start a new exam</button></div>
      )}

      {!(e.pruefung && e.start === undefined) && (
        <>
          <div className="reiter" role="tablist">
            <button className={reiter === 'aufgabe' ? 'aktiv' : ''} onClick={() => setReiter('aufgabe')}>1 Task</button>
            <button className={reiter === 'schreiben' ? 'aktiv' : ''} onClick={() => setReiter('schreiben')}>2 Write</button>
            <button className={reiter === 'feedback' ? 'aktiv' : ''} onClick={() => setReiter('feedback')}>3 AI feedback</button>
          </div>

          {reiter === 'aufgabe' && (
            <>
              <Aufgabenblatt a={a} />
              {hilfen && <Hilfen a={a} />}
              <div className="knopf-reihe"><button className="knopf primaer" onClick={() => setReiter('schreiben')}>Start writing</button></div>
            </>
          )}

          {reiter === 'schreiben' && (
            <>
              <label className="feld-label variante">
                Variety of English:{' '}
                <select value={e.variante} onChange={(ev) => setE((x) => ({ ...x, variante: ev.target.value as Variante }))}>
                  {Object.entries(VARIANTEN).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </label>
              {a.video && <VideoWahl url={e.video} vorschlaege={a.video.vorschlaege} onUrl={(video) => setE((x) => ({ ...x, video }))} />}
              <Hochladen gesperrt={gesperrt} datei={e.datei} onText={(text, datei) => setE((x) => ({ ...x, text, datei }))} hatText={!!e.text.trim()} />
              <textarea
                className="schreibfeld" value={e.text} readOnly={gesperrt} lang={e.variante === 'british' ? 'en-GB' : e.variante === 'american' ? 'en-US' : 'en'}
                spellCheck={false} autoCorrect="off" autoCapitalize="sentences"
                placeholder={/e-?mail/i.test(a.textsorte) ? 'Subject: …\n\nDear …,\n\n…' : 'Write your text here …'}
                onChange={(ev) => setE((x) => ({ ...x, text: ev.target.value }))}
              />
              <Wortzaehler woerter={woerter} bereich={a.woerter} absaetze={e.text.split(/\n\s*\n/).filter((x) => x.trim()).length} />
              <p className="hinweis-text">The spellchecker is switched off so that you find your own mistakes. Your draft is saved automatically on this device.</p>
              {hilfen && <Checkliste a={a} />}
              {a.aufnahme && <Rekorder sekunden={a.aufnahme.sekunden} kriterien={a.aufnahme.kriterien} />}
              <div className="knopf-reihe">
                {laeuft && <button className="knopf" onClick={abgeben}>Hand in</button>}
                <button className="knopf primaer" onClick={() => setReiter('feedback')}>Continue to AI feedback</button>
              </div>
            </>
          )}

          {reiter === 'feedback' && (
            laeuft
              ? <div className="kasten merke">The exam is still running. Hand in first – then get your feedback. <button className="knopf" onClick={abgeben}>Hand in now</button></div>
              : <KiFeedback a={a} e={e} woerter={woerter} onPrompt={onPrompt} />
          )}
        </>
      )}
    </div>
  );
}

function Hochladen({ gesperrt, datei, hatText, onText }: { gesperrt: boolean; datei?: string; hatText: boolean; onText: (text: string, datei: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<null | 'laedt' | string>(null);
  const waehlen = async (f?: File) => {
    if (!f) return;
    if (hatText && !confirm('Replace the text in the editor with the content of this file?')) return;
    setStatus('laedt');
    try { onText(await dateiLesen(f), f.name); setStatus(null); } catch (err) { setStatus(err instanceof Error ? err.message : 'The file could not be read.'); }
    if (ref.current) ref.current.value = '';
  };
  return (
    <div className="hochladen">
      <input ref={ref} type="file" accept={ERLAUBT} hidden onChange={(ev) => waehlen(ev.target.files?.[0])} />
      <button className="knopf" disabled={gesperrt || status === 'laedt'} onClick={() => ref.current?.click()}>📎 Upload a file</button>
      <span className="hinweis-text">
        {status === 'laedt' ? 'Reading the file …' : datei ? <>Loaded from <strong>{datei}</strong> – you can still edit the text.</> : 'Word (.docx), PDF or .txt – or type directly below.'}
      </span>
      {status && status !== 'laedt' && <p className="schlecht">{status}</p>}
    </div>
  );
}

/** "a" or "an" before the text type. */
const artikel = (t: string) => (/^[aeiou]/i.test(t) ? 'an' : 'a');

function Aufgabenblatt({ a }: { a: Aufgabe }) {
  return (
    <>
      <section className="aufgabenblatt">
        <p className="ueberzeile">Task</p>
        <h2>Topic: {a.thema}</h2>
        <p><strong>Write {artikel(a.textsorte)} {a.textsorte.toLowerCase()}.</strong></p>
        <Text text={a.situation} />
        <p>Read the input material <em>{a.beilage.titel}</em>. Then write your text and complete the following instructions:</p>
        <ul className="arbeitsauftraege">{a.arbeitsauftraege.map((x, i) => <li key={i}>{inline(x)}</li>)}</ul>
        <p>Write between <strong>{a.woerter[0]} and {a.woerter[1]} words</strong>. Separate paragraphs with a blank line.</p>
      </section>
      <article className="beilage">
        <p className="beilage-kopf">Input material</p>
        <h3>{a.beilage.titel}</h3>
        {a.beilage.untertitel && <p className="beilage-unter">{a.beilage.untertitel}</p>}
        <p className="beilage-quelle">{a.beilage.autor && <>{a.beilage.autor} · </>}{a.beilage.quelle}</p>
        <div className="beilage-text frei"><Text text={a.beilage.text} /></div>
      </article>
    </>
  );
}

function Hilfen({ a }: { a: Aufgabe }) {
  return (
    <div className="hilfen">
      <details className="hilfe">
        <summary>📋 Text type profile: {a.textsorte}</summary>
        {a.steckbrief.map((s, i) => <div key={i}><h4>{s.titel}</h4><Text text={s.text} /></div>)}
      </details>
      <details className="hilfe">
        <summary>💬 Useful phrases</summary>
        {a.formulierungshilfen.map((g, i) => (
          <div key={i}><h4>{g.titel}</h4><ul>{g.beispiele.map((b, j) => <li key={j}>{b}</li>)}</ul></div>
        ))}
      </details>
    </div>
  );
}

function Checkliste({ a }: { a: Aufgabe }) {
  const [ok, setOk] = useState<Set<number>>(new Set());
  return (
    <details className="hilfe" open>
      <summary>✅ Checklist before you hand in ({ok.size}/{a.checkliste.length})</summary>
      <ul className="checkliste">
        {a.checkliste.map((c, i) => (
          <li key={i}>
            <label><input type="checkbox" checked={ok.has(i)} onChange={() => { const n = new Set(ok); if (n.has(i)) n.delete(i); else n.add(i); setOk(n); }} /> <span>{inline(c)}</span></label>
          </li>
        ))}
      </ul>
    </details>
  );
}

function Wortzaehler({ woerter, bereich: [min, max], absaetze }: { woerter: number; bereich: [number, number]; absaetze: number }) {
  const status = woerter < min ? (woerter >= min * 0.9 ? 'knapp' : 'zuwenig') : woerter > max ? (woerter <= max * 1.1 ? 'knapp' : 'zuviel') : 'ok';
  const text = { zuwenig: `${min - woerter} more to reach ${min}`, knapp: woerter < min ? `just under ${min}` : `just over ${max}`, zuviel: `${woerter - max} too many`, ok: 'within range ✓' }[status];
  return (
    <div className={'wortzaehler ' + status}>
      <div className="wz-balken"><span style={{ width: `${Math.min(100, (woerter / (max * 1.1)) * 100)}%` }} /><i style={{ left: `${(min / (max * 1.1)) * 100}%` }} /><i style={{ left: `${(max / (max * 1.1)) * 100}%` }} /></div>
      <span><strong>{woerter}</strong> words · target {min}–{max} · {text}</span>
      <span>{absaetze} {absaetze === 1 ? 'paragraph' : 'paragraphs'}</span>
    </div>
  );
}

async function kopieren(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* fallback */ }
  try {
    const t = document.createElement('textarea');
    t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    const ok = document.execCommand('copy');
    t.remove();
    return ok;
  } catch { return false; }
}

function KiFeedback({ a, e, woerter, onPrompt }: { a: Aufgabe; e: Entwurf; woerter: number; onPrompt?: () => void }) {
  const { stand, feedbackSpeichern, feedbackLoeschen } = useFortschritt();
  const [kopiert, setKopiert] = useState<null | 'ok' | 'fehler'>(null);
  const prompt = useMemo(() => kiPrompt(a, { text: e.text, variante: e.variante, pruefungsmodus: e.pruefung, minuten: a.minuten, video: e.video }), [a, e.text, e.variante, e.pruefung, e.video]);
  const zuKurz = woerter < 40;
  const verlauf = stand.f[a.id] ?? [];

  const kopierenKlick = async () => {
    const ok = await kopieren(prompt);
    setKopiert(ok ? 'ok' : 'fehler');
    if (ok) onPrompt?.();
  };

  return (
    <div className="feedback">
      <section className="feedback-schritt">
        <h3><span className="schritt-nr">1</span> Copy the assessment prompt</h3>
        <p>The prompt contains the task, the input material, the criteria for the text type, a C1 assessment scale, your variety of English ({VARIANTEN[e.variante].toLowerCase()}) – and your text.</p>
        {zuKurz && <p className="schlecht">Your text has only {woerter} words so far. Write or upload your text first.</p>}
        <div className="knopf-gruppe">
          <button className="knopf primaer" disabled={zuKurz} onClick={kopierenKlick}>📋 Copy prompt</button>
          {kopiert === 'ok' && <span className="gut kopiert">✓ Copied!</span>}
          {kopiert === 'fehler' && <span className="schlecht kopiert">Copying is not possible here – select the text below and copy it yourself.</span>}
        </div>
        <details className="hilfe">
          <summary>Show prompt ({prompt.length.toLocaleString('en-GB')} characters)</summary>
          <textarea className="prompt-vorschau" readOnly value={prompt} onFocus={(ev) => ev.target.select()} />
        </details>
      </section>

      <section className="feedback-schritt">
        <h3><span className="schritt-nr">2</span> Paste it into your AI tool</h3>
        <ul>
          <li>Open your AI tool (e.g. ChatGPT, Claude, Copilot or Gemini) and start a <strong>new chat</strong>.</li>
          <li>Paste the prompt and send it.</li>
          <li>Read the feedback carefully – especially the error list. Write out the corrected sentences yourself: that is how the rules stick.</li>
        </ul>
        <p className="hinweis-text">Privacy: don't include real names, customer data or confidential company information in practice texts, and use an AI tool your university allows.</p>
      </section>

      <section className="feedback-schritt">
        <h3><span className="schritt-nr">3</span> Save your result</h3>
        <Ergebnis woerter={woerter} onSpeichern={(f) => feedbackSpeichern(a.id, f)} />
      </section>

      {verlauf.length > 0 && (
        <section className="feedback-schritt">
          <h3>Your history</h3>
          <Verlauf liste={verlauf} onLoeschen={(i) => { if (confirm('Delete this entry?')) feedbackLoeschen(a.id, i); }} />
        </section>
      )}
    </div>
  );
}

/** Suggested overall band: the rounded average, but at most one band above the weakest criterion. */
const gesamtVorschlag = (s: number[]) => Math.min(Math.min(...s) + 1, Math.round(s.reduce((a, x) => a + x, 0) / s.length));

function Ergebnis({ woerter, onSpeichern }: { woerter: number; onSpeichern: (f: Feedback) => void }) {
  const [antwort, setAntwort] = useState('');
  const [stufen, setStufen] = useState<[number, number, number, number] | null>(null);
  const [note, setNote] = useState<number | null>(null);
  const [w, setW] = useState<number | undefined>(undefined);
  const [fehler, setFehler] = useState(false);
  const [gespeichert, setGespeichert] = useState(false);

  const lesen = (t: string) => {
    setAntwort(t);
    setGespeichert(false);
    const r = ergebnisLesen(t);
    if (r) { setStufen(r.stufen); setNote(r.note); setW(r.woerter); setFehler(false); } else setFehler(t.trim().length > 0);
  };
  const s = stufen ?? [2, 2, 2, 2];
  const setze = (i: number, v: number) => {
    const n = [...s] as [number, number, number, number];
    n[i] = v;
    setStufen(n);
    setNote(gesamtVorschlag(n));
  };

  if (gespeichert) {
    return <p className="gut">✓ Saved (+50 XP). Revise your text with the tips and have it assessed again – that is how you see your progress. <button className="link-knopf" onClick={() => { setGespeichert(false); setAntwort(''); setStufen(null); setNote(null); }}>Add another result</button></p>;
  }

  return (
    <>
      <p>Paste the <strong>AI's answer</strong> (or just the last line starting with "RESULT:") here. You can also choose the bands yourself.</p>
      <textarea className="eingabe ergebnis-feld" rows={3} value={antwort} placeholder="RESULT: Task=3; Organization=2; Vocabulary=2; Grammar=2; Overall=2; Words=214" onChange={(ev) => lesen(ev.target.value)} />
      {fehler && <p className="hinweis-text">No RESULT line found – choose the bands below yourself.</p>}
      <div className="stufen-wahl">
        {DIMENSIONEN.map((d, i) => (
          <label key={d}>
            <span>{d}</span>
            <select value={s[i]} onChange={(ev) => setze(i, Number(ev.target.value))}>
              {STUFEN.map((st, j) => <option key={j} value={j}>{st.kurz}</option>)}
            </select>
          </label>
        ))}
        <label>
          <span>Overall level</span>
          <select value={note ?? gesamtVorschlag(s)} onChange={(ev) => setNote(Number(ev.target.value))}>
            {STUFEN.map((st, j) => <option key={j} value={j}>{st.kurz}</option>)}
          </select>
        </label>
      </div>
      <div className="knopf-reihe">
        <button className="knopf primaer" onClick={() => {
          onSpeichern({ datum: heute(), woerter: w ?? woerter, stufen: s, note: note ?? gesamtVorschlag(s) });
          setGespeichert(true);
        }}>Save result</button>
      </div>
    </>
  );
}

function Verlauf({ liste, onLoeschen }: { liste: Feedback[]; onLoeschen: (i: number) => void }) {
  const kurz = ['Task', 'Organization', 'Vocabulary', 'Grammar'];
  return (
    <div className="tabelle-rahmen">
      <table className="tabelle verlauf">
        <thead><tr><th>Date</th><th>Words</th>{kurz.map((d) => <th key={d}>{d}</th>)}<th>Overall</th><th /></tr></thead>
        <tbody>
          {liste.map((f, i) => (
            <tr key={i}>
              <td>{f.datum}</td>
              <td>{f.woerter || '–'}</td>
              {f.stufen.map((x, j) => <td key={j}><span className={'stufe s' + x} title={STUFEN[x]?.lang}>{STUFEN[x]?.kurz}</span></td>)}
              <td><strong>{STUFEN[f.note]?.kurz}</strong></td>
              <td><button className="link-knopf" aria-label="Delete entry" onClick={() => onLoeschen(i)}>✕</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
