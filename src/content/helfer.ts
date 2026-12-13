import type { Aufgabe, AufgabeFehler, Kapitel } from '../types';
import { auswahl, mischen } from '../lib/zufall';

// Short helpers for writing chapter content.

/** Choice gap: [correct|wrong|wrong] */
export const wahl = (id: string, text: string, erklaerung: string, regel?: string, frage = 'Choose the correct option.'): Aufgabe =>
  ({ id, typ: 'luecke', frage, text, erklaerung, regel });

/** Multiple choice; the first option is correct (options are shuffled on display). */
export const mc = (id: string, frage: string, optionen: string[], erklaerung: string, regel?: string, angabe?: string): Aufgabe =>
  ({ id, typ: 'mc', frage, angabe, optionen, loesung: 0, erklaerung, regel });

/** Typed gaps: [[answer|alternative]] */
export const gaps = (id: string, frage: string, text: string, erklaerung: string, regel?: string, angabe?: string): Aufgabe =>
  ({ id, typ: 'gaps', frage, text, erklaerung, regel, angabe });

/** Free text with accepted answers. */
export const text = (id: string, frage: string, angabe: string, loesungen: string[], erklaerung: string, regel?: string, platzhalter?: string): Aufgabe =>
  ({ id, typ: 'text', frage, angabe, loesungen, erklaerung, regel, platzhalter });

/** Proofreading text: {wrong|correct|explanation} */
export const fehler = (id: string, frage: string, text: string, erklaerung: string, regel?: string): AufgabeFehler =>
  ({ id, typ: 'fehler', frage, text, erklaerung, regel });

/** Standard chapter test: 6 drill + 6 practice + 1 proofreading text. */
export const standardTest = (k: Pick<Kapitel, 'training' | 'uebungen' | 'korrektur'>) => () => mischen([
  ...auswahl(k.training.pool, 6),
  ...auswahl(k.uebungen, 6),
  ...auswahl(k.korrektur, 1),
]);
