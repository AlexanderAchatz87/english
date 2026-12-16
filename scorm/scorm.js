/* SCORM 1.2 connection for Moodle.
   - Restores the learning progress from the LMS (cmi.suspend_data) into localStorage before the course starts,
     so progress follows the student to every device, and writes it back while they learn.
   - Score (cmi.core.score.raw, 0–100): average of the best chapter test results (chapters without a test count as 0).
   - Status: "incomplete" until every chapter test is passed (80 %), then "passed".
   - Remembers the last page (cmi.core.lesson_location).
   Without an LMS (e.g. opened locally) the course runs as usual, just without reporting. */
(function () {
  'use strict';

  var KAPITEL = ['tenses', 'passive', 'pitch', 'swot', 'marketing-mix', 'survey', 'marketing-topics', 'commercials', 'reading', 'word-formation'];
  var SCHLUESSEL = 'business-english-progress';
  var BESTANDEN = 80;
  var MAX_DATEN = 4000; // SCORM 1.2 allows 4096 characters in cmi.suspend_data

  function apiSuchen(w) {
    for (var i = 0; w && i < 10; i++) {
      try { if (w.API) return w.API; } catch (e) { return null; }
      if (w.parent === w) break;
      w = w.parent;
    }
    return null;
  }
  var api = (window.parent !== window && apiSuchen(window.parent)) || (window.opener && apiSuchen(window.opener)) || null;
  var aktiv = false;
  if (api) {
    try { aktiv = String(api.LMSInitialize('')) === 'true'; } catch (e) { aktiv = false; }
  }

  function lesen(k) {
    if (!aktiv) return '';
    try { return String(api.LMSGetValue(k) || ''); } catch (e) { return ''; }
  }
  function schreiben(k, v) {
    if (!aktiv) return;
    try { api.LMSSetValue(k, String(v)); } catch (e) { /* ignore */ }
  }
  function speichern() {
    if (!aktiv) return;
    try { api.LMSCommit(''); } catch (e) { /* ignore */ }
  }
  function lokalLesen() {
    try { var s = JSON.parse(localStorage.getItem(SCHLUESSEL) || 'null'); return s && s.v === 1 ? s : null; } catch (e) { return null; }
  }
  function lokalSchreiben(s) {
    try { localStorage.setItem(SCHLUESSEL, JSON.stringify(s)); } catch (e) { /* private mode */ }
  }
  function leer() { return { v: 1, xp: 0, tage: [], k: {}, a: [], f: {} }; }

  /* Merge two progress states: union of steps, badges and days, best test result, highest XP. */
  function zusammen(a, b) {
    if (!a) return b; if (!b) return a;
    var r = leer();
    r.xp = Math.max(a.xp || 0, b.xp || 0);
    r.tage = vereinigen(a.tage, b.tage).sort();
    r.a = vereinigen(a.a, b.a);
    var ids = vereinigen(Object.keys(a.k || {}), Object.keys(b.k || {}));
    ids.forEach(function (id) {
      var x = (a.k || {})[id] || { s: [] }, y = (b.k || {})[id] || { s: [] };
      var k = { s: vereinigen(x.s, y.s) };
      if (x.t != null || y.t != null) k.t = Math.max(x.t == null ? -1 : x.t, y.t == null ? -1 : y.t);
      r.k[id] = k;
    });
    var fa = a.f || {}, fb = b.f || {};
    vereinigen(Object.keys(fa), Object.keys(fb)).forEach(function (id) {
      var liste = (fa[id] || []).concat(fb[id] || []), gesehen = {};
      r.f[id] = liste.filter(function (e) { var s = JSON.stringify(e); if (gesehen[s]) return false; gesehen[s] = true; return true; })
        .sort(function (p, q) { return String(p.datum).localeCompare(String(q.datum)); });
    });
    return r;
  }
  function vereinigen(a, b) {
    var r = [];
    (a || []).concat(b || []).forEach(function (x) { if (r.indexOf(x) < 0) r.push(x); });
    return r;
  }

  /* Shorten the state until it fits into cmi.suspend_data. */
  function kompakt(s) {
    var c = { v: 1, xp: s.xp, tage: (s.tage || []).slice(-60), k: s.k || {}, a: s.a || [], f: {} };
    Object.keys(s.f || {}).forEach(function (id) { c.f[id] = (s.f[id] || []).slice(-3); });
    var text = JSON.stringify(c);
    while (text.length > MAX_DATEN && c.tage.length > 7) { c.tage = c.tage.slice(-Math.floor(c.tage.length / 2)); text = JSON.stringify(c); }
    if (text.length > MAX_DATEN) {
      Object.keys(c.f).forEach(function (id) { c.f[id] = c.f[id].slice(-1).map(function (e) { return { datum: e.datum, woerter: e.woerter, stufen: e.stufen, note: e.note }; }); });
      text = JSON.stringify(c);
    }
    if (text.length > MAX_DATEN) { c.f = {}; text = JSON.stringify(c); }
    return text;
  }

  var startZeit = Date.now();
  var status = lesen('cmi.core.lesson_status');
  var bestanden = status === 'passed' || status === 'completed';
  if (!bestanden) schreiben('cmi.core.lesson_status', 'incomplete');

  // 1. Restore progress from the LMS before the course reads localStorage.
  var ausLms = null;
  try { ausLms = JSON.parse(lesen('cmi.suspend_data') || 'null'); } catch (e) { ausLms = null; }
  if (ausLms && ausLms.v !== 1) ausLms = null;
  var stand = zusammen(lokalLesen(), ausLms);
  if (stand) lokalSchreiben(stand);

  var zuletzt = '';
  function melden() {
    var s = lokalLesen();
    if (!s || !aktiv) return;
    var summe = 0, alle = true;
    KAPITEL.forEach(function (id) {
      var t = s.k && s.k[id] && typeof s.k[id].t === 'number' ? s.k[id].t : 0;
      summe += t;
      if (t < BESTANDEN) alle = false;
    });
    var daten = kompakt(s);
    var punkte = Math.round(summe / KAPITEL.length);
    var ort = '';
    try { ort = rahmen.contentWindow.location.hash || ''; } catch (e) { ort = ''; }
    var neu = daten + '|' + punkte + '|' + ort;
    if (neu === zuletzt) return;
    zuletzt = neu;
    schreiben('cmi.suspend_data', daten);
    schreiben('cmi.core.score.min', 0);
    schreiben('cmi.core.score.max', 100);
    schreiben('cmi.core.score.raw', punkte);
    if (ort) schreiben('cmi.core.lesson_location', ort.slice(0, 255));
    if (alle && !bestanden) { schreiben('cmi.core.lesson_status', 'passed'); bestanden = true; }
    speichern();
  }

  // 2. Start the course at the last page.
  var rahmen = document.getElementById('inhalt');
  var ziel = lesen('cmi.core.lesson_location');
  rahmen.src = 'index.html' + (/^#\/[\w\-\/]*$/.test(ziel) ? ziel : '');
  rahmen.addEventListener('load', function () {
    try { rahmen.contentWindow.addEventListener('hashchange', function () { setTimeout(melden, 300); }); } catch (e) { /* ignore */ }
  });
  // The course saves progress in localStorage; report changes every few seconds.
  setInterval(melden, 5000);
  window.addEventListener('storage', function (e) { if (e.key === SCHLUESSEL) melden(); });

  function dauer(ms) {
    var s = Math.floor(ms / 1000);
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    function zwei(n) { return (n < 10 ? '0' : '') + n; }
    return (h < 1000 ? ('000' + h).slice(-4) : String(h)) + ':' + zwei(m) + ':' + zwei(r);
  }

  var beendet = false;
  function beenden() {
    if (beendet || !aktiv) return;
    beendet = true;
    zuletzt = '';
    melden();
    schreiben('cmi.core.session_time', dauer(Date.now() - startZeit));
    schreiben('cmi.core.exit', 'suspend');
    speichern();
    try { api.LMSFinish(''); } catch (e) { /* ignore */ }
  }
  window.addEventListener('pagehide', beenden);
  window.addEventListener('beforeunload', beenden);
})();
