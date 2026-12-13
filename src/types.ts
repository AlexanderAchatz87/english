// Datenmodell des Kurses. Inhalte stehen in src/content/.

/** Eine Tabelle in einem Lernabschnitt; erste Zeile = Kopfzeile. */
export interface Tabelle { kopf: string[]; zeilen: string[][]; titel?: string }

export interface Abschnitt {
  id: string;
  titel: string;
  /** Fließtext; **fett**, *kursiv*, Absätze mit Leerzeile, Listen mit „– “. */
  text?: string;
  tabelle?: Tabelle;
  /** Beispielsätze: [richtig, Erklärung] – werden als „So geht's“-Liste gezeigt. */
  beispiele?: [string, string][];
  /** Merksatz im farbigen Kasten. */
  merke?: string;
  /** Typischer Fehler im roten Kasten: [falsch, richtig]. */
  achtung?: [string, string];
}

interface AufgabeBasis {
  id: string;
  frage: string;
  /** Zusatz unter der Frage (Fließtext-Format). */
  angabe?: string;
  tabelle?: Tabelle;
  erklaerung?: string;
  /** Regel-Abschnitt (Abschnitt.id), auf den die Rückmeldung verweist. */
  regel?: string;
}
export interface AufgabeMC extends AufgabeBasis { typ: 'mc'; optionen: string[]; loesung: number; fest?: boolean }
/** Mehrfachauswahl: alle richtigen Optionen müssen gewählt werden. */
export interface AufgabeMehrfach extends AufgabeBasis { typ: 'mehrfach'; optionen: string[]; loesungen: number[] }
/** Freitext; Groß-/Kleinschreibung, Kurzformen und Satzzeichen zählen nicht. */
export interface AufgabeText extends AufgabeBasis { typ: 'text'; loesungen: string[]; platzhalter?: string }
export interface AufgabeZuordnen extends AufgabeBasis { typ: 'zuordnen'; paare: [string, string][] }
/** Elemente in Kategorien einsortieren. */
export interface AufgabeKategorien extends AufgabeBasis { typ: 'kategorien'; kategorien: string[]; elemente: [string, number][] }
/** Elemente in die richtige Reihenfolge bringen (angegeben in richtiger Reihenfolge). */
export interface AufgabeReihenfolge extends AufgabeBasis { typ: 'reihenfolge'; elemente: string[] }
/**
 * Lücken zum Eintippen: `text` enthält [[richtig|Alternative]] – jede Lücke wird ein Eingabefeld.
 * Groß-/Kleinschreibung, Kurzformen (don't = do not) und Satzzeichen zählen nicht.
 */
export interface AufgabeGaps extends AufgabeBasis { typ: 'gaps'; text: string }
/**
 * Verb-Raster wie auf den Arbeitsblättern: Zeilen × Spalten.
 * Eine Zelle als string ist vorgegeben (Beispiel), als string[] sind es die akzeptierten Lösungen.
 */
export interface AufgabeGrid extends AufgabeBasis { typ: 'grid'; spalten: string[]; zeilen: { label: string; zellen: (string | string[])[] }[] }
/**
 * Fehler finden: Fehlerstellen stehen als {falsch|richtig} oder {falsch|richtig|Erklärung} im Text.
 * Gezeigt wird die falsche Version; jedes Wort ist antippbar.
 */
export interface AufgabeFehler extends AufgabeBasis { typ: 'fehler'; text: string }
/** Lückentext: [richtig|falsch|falsch] – die erste Option ist die richtige. */
export interface AufgabeLuecke extends AufgabeBasis { typ: 'luecke'; text: string }

export type Aufgabe =
  | AufgabeMC | AufgabeMehrfach | AufgabeText | AufgabeZuordnen | AufgabeKategorien | AufgabeReihenfolge
  | AufgabeGaps | AufgabeGrid | AufgabeFehler | AufgabeLuecke;

export type SchrittId = 'lernen' | 'ueben' | 'training' | 'korrektur' | 'schreiben' | 'test';

export interface Kapitel {
  id: string;
  titel: string;
  kurz: string;
  /** Abzeichen, das man für den bestandenen Kapiteltest bekommt. */
  abzeichen: { symbol: string; name: string };
  lernziel: string;
  abschnitte: Abschnitt[];
  /** Gemischte Übungen (MC, Lücke, Kategorien …). */
  uebungen: Aufgabe[];
  /** Schnelltraining mit zufälligen Runden (z. B. Komma-Training). */
  training: { titel: string; info: string; text: string; pool: Aufgabe[] };
  /** Längere Texte zur Fehlersuche/Textkorrektur. */
  korrektur: AufgabeFehler[];
  /** Worauf bei der Textkorrektur zu achten ist. */
  korrekturHinweis: string;
  /** Id der Schreibaufgabe in der Schreibwerkstatt. */
  schreibaufgabe?: string;
  /** Einleitung zum Schreibschritt: Wie hängt das Kapitel mit dem Schreiben zusammen? */
  schreibHinweis?: string;
  /** Erzeugt einen neuen Kapiteltest. */
  test: () => Aufgabe[];
  /** Zeitlimit des Kapiteltests im Prüfungsmodus (Minuten). */
  testMinuten: number;
}

/** Ein Themenbereich des Kurses; `kapitel` fehlt, solange er in Vorbereitung ist. */
export interface Bereich { id: string; semester: 1 | 2; nummer: number; titel: string; themen: string; symbol: string; kapitel?: Kapitel }

export interface Textbeilage {
  titel: string;
  untertitel?: string;
  quelle: string;
  autor?: string;
  /** Absätze durch Leerzeile. */
  text: string;
}

export interface Schreibaufgabe {
  id: string;
  textsorte: string;
  thema: string;
  /** Situationsbeschreibung (Fließtext). */
  situation: string;
  arbeitsauftraege: string[];
  woerter: [number, number];
  /** Vorgeschlagene Zeit im Prüfungsmodus (Minuten). */
  minuten: number;
  beilage: Textbeilage;
  /** Kurzporträt der Textsorte (Zweck, Aufbau, Sprache). */
  steckbrief: { titel: string; text: string }[];
  /** Selbst-Check vor dem Abgeben. */
  checkliste: string[];
  formulierungshilfen: { titel: string; beispiele: string[] }[];
  /** Textsortenspezifische Kriterien für den KI-Prompt. */
  kriterien: string[];
  /** Pitch: Aufnahme im Browser (Audio/Video) mit Zeitlimit und Selbstcheck. */
  aufnahme?: { sekunden: number; kriterien: [string, string][] };
  /** Werbespot-Analyse: Link zu einem YouTube-Video einbetten (Vorschläge optional). */
  video?: { vorschlaege?: { titel: string; url: string }[] };
}

/** Gespeichertes KI-Feedback (selbst eingetragen). */
export interface Feedback {
  datum: string;
  woerter: number;
  /** Band 0–4 je Kriterium (0 = below B1, 1 = B1, 2 = B2, 3 = C1, 4 = C2). */
  stufen: [number, number, number, number];
  /** Gesamteinschätzung als Band 0–4 (CEFR). */
  note: number;
  notiz?: string;
}

/** Fortschritt eines Kapitels: s = erledigte Schritte, t = bestes Testergebnis in %. */
export interface KapitelStand { s: SchrittId[]; t?: number }

export interface Stand {
  v: 1;
  /** XP gesamt */
  xp: number;
  /** Lerntage (YYYY-MM-DD) für die Serie. */
  tage: string[];
  k: Record<string, KapitelStand>;
  /** Freigeschaltete Abzeichen. */
  a: string[];
  /** Feedback-Verlauf je Schreibaufgabe. */
  f: Record<string, Feedback[]>;
}
