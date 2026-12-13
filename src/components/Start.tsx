import { BEREICHE } from '../content/kurs';
import { SCHREIBAUFGABEN } from '../content/schreibaufgaben';
import { useFortschritt, BESTEHEN, serie } from '../lib/fortschritt';
import { gehe } from '../lib/route';
import { BAND_KURZ } from '../lib/prompt';
import { ANZAHL_SCHRITTE } from './Kapitel';
import type { Bereich } from '../types';

function Kachel({ b }: { b: Bereich }) {
  const { stand } = useFortschritt();
  const k = b.kapitel;
  const ks = stand.k[b.id];
  const anteil = ks ? ks.s.length / ANZAHL_SCHRITTE : 0;
  const ok = (ks?.t ?? 0) >= BESTEHEN;
  return (
    <button className={'modul-kachel' + (k ? '' : ' bald') + (ok ? ' bestanden' : '')} disabled={!k} onClick={() => gehe('kapitel', b.id)}>
      <span className="nummer">{ok && k ? k.abzeichen.symbol : b.symbol}</span>
      <span className="kachel-titel">{b.titel}</span>
      <span className="kachel-themen">{b.themen}</span>
      <span className="kachel-status">
        {!k ? 'Coming soon' : ok ? `✓ Badge “${k.abzeichen.name}” (${ks!.t}%)` : anteil ? `${Math.round(anteil * 100)}% done` : 'Start →'}
      </span>
      {k && <span className="kachel-balken"><span style={{ width: `${anteil * 100}%` }} /></span>}
    </button>
  );
}

export function Start() {
  const { stand } = useFortschritt();
  const tage = serie(stand.tage);
  const texte = Object.values(stand.f).reduce((a, l) => a + l.length, 0);
  const s1 = BEREICHE.filter((b) => b.semester === 1);
  const s2 = BEREICHE.filter((b) => b.semester === 2);

  return (
    <div className="seite">
      <section className="held">
        <div>
          <p className="ueberzeile">Product Marketing &amp; Project Management · Bachelor</p>
          <h1>Business English</h1>
          <p className="einleitung">
            Revise the course content whenever it suits you. Short, clear explanations, practice with instant feedback,
            and a writing lab where you write real business texts and get detailed feedback from your own AI tool –
            on spelling, grammar, vocabulary and style, measured against the C1 level.
          </p>
          <div className="knopf-gruppe">
            <button className="knopf primaer" onClick={() => gehe('kapitel', 'tenses', 'training')}>⚡ 5-minute tense drill</button>
            <button className="knopf" onClick={() => gehe('schreiben')}>✒️ Write a text</button>
          </div>
        </div>
        <div className="held-karten">
          <div className="kennzahl"><span>🔥 {tage}</span> {tage === 1 ? 'day' : 'days'} in a row</div>
          <div className="kennzahl"><span>⭐ {stand.xp}</span> XP</div>
          <div className="kennzahl"><span>🏅 {stand.a.length}</span> {stand.a.length === 1 ? 'badge' : 'badges'}</div>
          <div className="kennzahl"><span>✒️ {texte}</span> {texte === 1 ? 'text' : 'texts'} with feedback</div>
        </div>
      </section>

      <section className="etappe">
        <h2>Semester 1</h2>
        <p className="etappe-text">Every chapter: learn → practice → find the mistakes → write → chapter test. Score 80% in the test to earn the chapter badge.</p>
        <div className="modul-gitter">{s1.map((b) => <Kachel key={b.id} b={b} />)}</div>
      </section>

      <section className="etappe">
        <h2>Semester 2</h2>
        <p className="etappe-text">The curriculum for semester 2 is being finalized. New chapters will appear here.</p>
        <div className="modul-gitter">
          {s2.length ? s2.map((b) => <Kachel key={b.id} b={b} />) : (
            <div className="modul-kachel bald">
              <span className="nummer">🗓️</span>
              <span className="kachel-titel">Curriculum coming soon</span>
              <span className="kachel-themen">Your progress from semester 1 is kept.</span>
              <span className="kachel-status">Coming soon</span>
            </div>
          )}
        </div>
      </section>

      <section className="etappe">
        <h2>Writing lab</h2>
        <p className="etappe-text">Business writing tasks with input material – type your text or upload a file, then get AI feedback.</p>
        <div className="modul-gitter">
          {SCHREIBAUFGABEN.map((a) => {
            const l = stand.f[a.id] ?? [];
            return (
              <button key={a.id} className="modul-kachel" onClick={() => gehe('schreiben', a.id)}>
                <span className="nummer">✒️</span>
                <span className="kachel-titel">{a.textsorte}: {a.thema}</span>
                <span className="kachel-themen">{a.woerter[0]}–{a.woerter[1]} words · Input: “{a.beilage.titel}”</span>
                <span className="kachel-status">{l.length ? `Last result: ${BAND_KURZ[l[l.length - 1].note]}` : 'Write →'}</span>
              </button>
            );
          })}
          <div className="modul-kachel bald">
            <span className="nummer">＋</span>
            <span className="kachel-titel">More text types</span>
            <span className="kachel-themen">Report, survey invitation, pitch script, product description, review of a commercial</span>
            <span className="kachel-status">Coming soon</span>
          </div>
        </div>
      </section>

      <footer className="fusszeile">
        <p>Your progress is stored only in this browser on this device – no account, no data transfer.</p>
      </footer>
    </div>
  );
}
