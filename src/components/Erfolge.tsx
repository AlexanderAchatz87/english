import { useFortschritt, ABZEICHEN, serie, heute, BESTEHEN } from '../lib/fortschritt';
import { KAPITEL } from '../content/kurs';

export function Erfolge() {
  const { stand, zuruecksetzen } = useFortschritt();
  const tage = new Set(stand.tage);
  const letzte = Array.from({ length: 28 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 27 + i); return heute(d); });
  const alle = [
    ...KAPITEL.map((k) => ({ id: 'kapitel:' + k.id, symbol: k.abzeichen.symbol, name: k.abzeichen.name, text: `Passed the chapter test “${k.titel}” with at least ${BESTEHEN}%.` })),
    ...Object.entries(ABZEICHEN).map(([id, a]) => ({ id, ...a })),
  ];

  return (
    <div className="seite schmal">
      <p className="ueberzeile">Achievements</p>
      <h1>Your progress</h1>
      <div className="held-karten reihe">
        <div className="kennzahl"><span>🔥 {serie(stand.tage)}</span> days in a row</div>
        <div className="kennzahl"><span>⭐ {stand.xp}</span> XP</div>
        <div className="kennzahl"><span>📅 {stand.tage.length}</span> study days</div>
      </div>

      <h2>The last 4 weeks</h2>
      <div className="kalender" aria-label="Study days in the last 28 days">
        {letzte.map((d) => <span key={d} className={tage.has(d) ? 'aktiv' : ''} title={d} />)}
      </div>
      <p className="hinweis-text">Ten minutes a day keeps your streak alive – for example one round of the tense drill.</p>

      <h2>Badges</h2>
      <div className="abzeichen-gitter">
        {alle.map((a) => {
          const hat = stand.a.includes(a.id);
          return (
            <div key={a.id} className={'abzeichen' + (hat ? ' hat' : '')}>
              <span className="abzeichen-symbol">{hat ? a.symbol : '🔒'}</span>
              <strong>{a.name}</strong>
              <span>{a.text}</span>
            </div>
          );
        })}
      </div>

      <h2>How to earn XP</h2>
      <ul>
        <li>+5 XP for every task solved correctly (+2 on the repeat)</li>
        <li>+20 XP for every chapter step you complete</li>
        <li>+100 XP for passing a chapter test</li>
        <li>+50 XP for every piece of AI feedback you save for your own text</li>
      </ul>

      <footer className="fusszeile">
        <p>Your progress is stored only in this browser.</p>
        <button className="link-knopf" onClick={() => { if (confirm('Delete all progress? XP, badges and history will be lost.')) zuruecksetzen(); }}>Reset progress</button>
      </footer>
    </div>
  );
}
