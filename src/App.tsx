import { useEffect } from 'react';
import { useRoute, gehe } from './lib/route';
import { useFortschritt, serie, ABZEICHEN } from './lib/fortschritt';
import { kapitel, KAPITEL } from './content/kurs';
import { Start } from './components/Start';
import { KapitelAnsicht } from './components/Kapitel';
import { Werkstatt } from './components/Werkstatt';
import { Guide } from './components/Guide';
import { Erfolge } from './components/Erfolge';

export function App() {
  const r = useRoute();
  const { stand, neu, neuGesehen } = useFortschritt();
  const seite = r[0] ?? 'start';

  useEffect(() => { document.querySelector('.seite, .inhalt')?.scrollTo(0, 0); }, [r.join('/')]);
  useEffect(() => {
    if (!neu) return;
    const t = setTimeout(neuGesehen, 4500);
    return () => clearTimeout(t);
  }, [neu, neuGesehen]);

  const k = seite === 'kapitel' ? kapitel(r[1]) : undefined;
  const navi: [string, string, string][] = [['start', 'Course', 'Course'], ['schreiben', 'Writing lab', 'Write'], ['guide', 'Guide', 'Guide'], ['erfolge', 'Achievements', 'Badges']];
  const badge = neu && (ABZEICHEN[neu] ?? (() => { const kk = KAPITEL.find((x) => 'kapitel:' + x.id === neu); return kk && { ...kk.abzeichen, text: `Chapter test “${kk.titel}” passed.` }; })());

  return (
    <div className="app">
      <header className="leiste">
        <button className="markenlogo" onClick={() => gehe()}>
          <span className="logo">BE</span>
          <span>Business English</span>
        </button>
        <nav className="navi">
          {navi.map(([id, lang, kurz]) => (
            <button key={id} className={(seite === id || (id === 'start' && seite === 'kapitel')) ? 'aktiv' : ''} onClick={() => gehe(id === 'start' ? '' : id)}><span className="nur-breit">{lang}</span><span className="nur-schmal">{kurz}</span></button>
          ))}
        </nav>
        <button className="statistik" onClick={() => gehe('erfolge')} title="Study streak and experience points">
          <span title="Study streak in days">🔥 {serie(stand.tage)}</span>
          <span title="Experience points">⭐ {stand.xp} XP</span>
        </button>
      </header>
      <main className="hauptbereich">
        {seite === 'kapitel' && k ? <KapitelAnsicht k={k} schritt={r[2]} />
          : seite === 'schreiben' ? <Werkstatt id={r[1]} />
          : seite === 'guide' ? <Guide />
          : seite === 'erfolge' ? <Erfolge />
          : <Start />}
      </main>
      {badge && (
        <div className="toast" role="status" onClick={neuGesehen}>
          <span className="toast-symbol">{badge.symbol}</span>
          <div><strong>New badge: {badge.name}</strong><div>{badge.text}</div></div>
        </div>
      )}
    </div>
  );
}
