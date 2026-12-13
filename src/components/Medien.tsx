import { useEffect, useRef, useState } from 'react';
import { uhr } from './aufgaben/Ablauf';

/** Extracts the video id from common YouTube link formats. */
export function youtubeId(url: string): string | null {
  const m = url.trim().match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : null;
}

/** Embeds a YouTube video in privacy-enhanced mode (youtube-nocookie.com). */
export function YouTube({ id, titel }: { id: string; titel: string }) {
  return (
    <div className="video-rahmen">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`} title={titel} loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}

/** Choose a commercial: paste a YouTube link (or pick a suggestion) and watch it embedded. */
export function VideoWahl({ url, onUrl, vorschlaege }: { url?: string; onUrl: (u: string) => void; vorschlaege?: { titel: string; url: string }[] }) {
  const [eingabe, setEingabe] = useState(url ?? '');
  const id = url ? youtubeId(url) : null;
  const ungueltig = eingabe.trim() !== '' && !youtubeId(eingabe);
  return (
    <div className="fall-karte video-wahl">
      <p><strong>Your commercial:</strong> paste the YouTube link of the commercial you are analyzing.</p>
      <div className="eingabe-zeile">
        <input className="eingabe" type="url" inputMode="url" placeholder="https://www.youtube.com/watch?v=…" value={eingabe}
          onChange={(e) => { setEingabe(e.target.value); if (youtubeId(e.target.value)) onUrl(e.target.value.trim()); }} />
      </div>
      {ungueltig && <p className="schlecht">This does not look like a YouTube link.</p>}
      {vorschlaege && vorschlaege.length > 0 && (
        <div className="knopf-gruppe">
          {vorschlaege.map((v) => <button key={v.url} className="chip-knopf" onClick={() => { setEingabe(v.url); onUrl(v.url); }}>{v.titel}</button>)}
        </div>
      )}
      {id && <YouTube id={id} titel="Commercial" />}
      <p className="hinweis-text">The video is shown in YouTube's privacy-enhanced mode. Watch it at least twice: once for the overall impression, once with the analysis questions in mind.</p>
    </div>
  );
}

type Status = 'bereit' | 'laeuft' | 'fertig' | 'fehler';

/** Records audio or video in the browser. Nothing is uploaded – the recording stays on the device. */
export function Rekorder({ sekunden, kriterien }: { sekunden: number; kriterien: [string, string][] }) {
  const [mitVideo, setMitVideo] = useState(true);
  const [status, setStatus] = useState<Status>('bereit');
  const [fehler, setFehler] = useState('');
  const [zeit, setZeit] = useState(0);
  const [url, setUrl] = useState<string | null>(null);
  const [typ, setTyp] = useState('');
  const [bewertung, setBewertung] = useState<Record<number, number>>({});
  const rec = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const live = useRef<HTMLVideoElement>(null);
  const start = useRef(0);

  const aufraeumen = () => { stream.current?.getTracks().forEach((t) => t.stop()); stream.current = null; };
  useEffect(() => () => { aufraeumen(); if (url) URL.revokeObjectURL(url); }, [url]);
  useEffect(() => {
    if (status !== 'laeuft') return;
    const t = setInterval(() => {
      const s = (Date.now() - start.current) / 1000;
      setZeit(s);
      if (s >= sekunden + 15) rec.current?.stop();
    }, 200);
    return () => clearInterval(t);
  }, [status, sekunden]);

  const starten = async () => {
    setFehler('');
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setStatus('fehler'); setFehler('Your browser cannot record here. Use the voice memo or camera app on your phone instead.'); return;
    }
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true, video: mitVideo ? { facingMode: 'user' } : false });
      stream.current = s;
      if (live.current && mitVideo) { live.current.srcObject = s; live.current.play().catch(() => undefined); }
      const r = new MediaRecorder(s);
      const teile: Blob[] = [];
      r.ondataavailable = (e) => { if (e.data.size) teile.push(e.data); };
      r.onstop = () => {
        const b = new Blob(teile, { type: r.mimeType || (mitVideo ? 'video/webm' : 'audio/webm') });
        if (url) URL.revokeObjectURL(url);
        setUrl(URL.createObjectURL(b)); setTyp(b.type);
        setStatus('fertig'); aufraeumen();
      };
      rec.current = r;
      r.start();
      start.current = Date.now(); setZeit(0); setStatus('laeuft');
    } catch {
      aufraeumen(); setStatus('fehler');
      setFehler('No access to camera/microphone. Allow access in your browser settings – or switch to audio only.');
    }
  };

  const ueber = zeit > sekunden;
  const endung = typ.includes('mp4') ? 'mp4' : 'webm';
  return (
    <div className="rekorder">
      <h3>🎙️ Record your pitch</h3>
      <p>Rehearse with the timer: you have <strong>{sekunden} seconds</strong>. The recording stays on your device – nothing is uploaded.</p>
      {status !== 'laeuft' && (
        <div className="umschalter klein">
          <button className={mitVideo ? 'aktiv' : ''} onClick={() => setMitVideo(true)}>📹 Video</button>
          <button className={!mitVideo ? 'aktiv' : ''} onClick={() => setMitVideo(false)}>🎧 Audio only</button>
        </div>
      )}
      {status === 'laeuft' && mitVideo && <video ref={live} className="rekorder-video" muted playsInline />}
      {status === 'laeuft' && (
        <div className={'rekorder-uhr' + (ueber ? ' knapp' : '')} role="timer">
          <span className="rec-punkt" /> {uhr(Math.floor(zeit))} / {uhr(sekunden)}{ueber && ' – time is up!'}
          <div className="balken"><div className="balken-fuellung" style={{ width: `${Math.min(100, (zeit / sekunden) * 100)}%` }} /></div>
        </div>
      )}
      <div className="knopf-reihe links">
        {status === 'laeuft'
          ? <button className="knopf primaer" onClick={() => rec.current?.stop()}>⏹ Stop</button>
          : <button className="knopf primaer" onClick={starten}>{status === 'fertig' ? '⏺ Record again' : '⏺ Start recording'}</button>}
      </div>
      {fehler && <p className="schlecht">{fehler}</p>}
      {status === 'fertig' && url && (
        <>
          {typ.startsWith('video') ? <video className="rekorder-video" src={url} controls playsInline /> : <audio src={url} controls />}
          <p className="hinweis-text">Length: {uhr(Math.round(zeit))} {zeit > sekunden ? `– ${Math.round(zeit - sekunden)} s too long` : '✓ within time'} · <a href={url} download={`my-pitch.${endung}`}>Save recording</a></p>
          <h4>Self-check – watch your recording and rate yourself (1 = weak, 5 = excellent)</h4>
          <div className="selbstcheck">
            {kriterien.map(([k, frage], i) => (
              <div key={k} className="selbstcheck-zeile">
                <span><strong>{k}</strong><br /><span className="hinweis-text">{frage}</span></span>
                <span className="sterne">{[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} aria-label={`${k}: ${n}`} className={'chip-knopf' + (bewertung[i] === n ? ' aktiv' : '')} onClick={() => setBewertung({ ...bewertung, [i]: n })}>{n}</button>
                ))}</span>
              </div>
            ))}
          </div>
          <p className="hinweis-text">Feedback rule from class: first name one strength, then one concrete suggestion for improvement.</p>
        </>
      )}
    </div>
  );
}
