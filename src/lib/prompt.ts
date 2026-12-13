import type { Schreibaufgabe } from '../types';

/** CEFR bands used for feedback: index 0–4. */
export const STUFEN = [
  { kurz: 'below B1', lang: 'below B1 – the target level is clearly not reached' },
  { kurz: 'B1', lang: 'B1 – threshold' },
  { kurz: 'B2', lang: 'B2 – vantage' },
  { kurz: 'C1', lang: 'C1 – effective operational proficiency (target level)' },
  { kurz: 'C2', lang: 'C2 – mastery' },
] as const;
export const BAND_KURZ = STUFEN.map((s) => s.kurz);

export const DIMENSIONEN = ['Task achievement', 'Organization', 'Vocabulary & register', 'Grammar & accuracy'] as const;

export type Variante = 'auto' | 'british' | 'american';
export const VARIANTEN: Record<Variante, string> = {
  auto: 'Let the AI detect it',
  british: 'British English',
  american: 'American English',
};

const RASTER = `## Assessment scale (based on the CEFR, target level C1)
Rate each of the four criteria with one band: below B1 · B1 · B2 · C1 · C2.

### 1 Task achievement
- B1: covers the task partly; some content points missing or unclear; purpose and reader only partly considered
- B2: covers all content points, some only briefly; purpose and reader generally clear; mostly appropriate format
- C1: covers all content points fully and precisely, with relevant detail; clearly reader-oriented; format and conventions of the text type used confidently
- C2: covers everything with ease and precision; the text fully achieves its purpose and would work in a real business context without changes

### 2 Organization & coherence
- B1: a simple linear sequence; basic linkers (and, but, because); paragraphing weak
- B2: clear paragraphs; a range of linking devices, sometimes mechanical; logical overall
- C1: clear, well-structured text; controlled use of organizational patterns, connectors and cohesive devices; effective paragraphing
- C2: coherent, cohesive text that guides the reader effortlessly; structure is fully appropriate and sometimes elegant

### 3 Vocabulary & register
- B1: everyday vocabulary, limited range; frequent repetition; register sometimes inappropriate (too informal)
- B2: good range for familiar business topics; some collocation errors and word-choice problems; register mostly appropriate
- C1: broad lexical repertoire incl. business vocabulary and idiomatic collocations; occasional minor slips; consistent, appropriate register and tone
- C2: precise, natural and idiomatic vocabulary; fine shades of meaning; register always fully appropriate

### 4 Grammar & accuracy (incl. spelling and punctuation)
- B1: reasonable accuracy in simple structures; errors with more complex ones sometimes obscure meaning
- B2: good control; some errors (e.g. tenses, articles, prepositions) but they rarely cause misunderstanding; some complex structures
- C1: consistently high degree of accuracy; errors are rare, hard to spot and usually self-corrected; wide range of complex structures
- C2: consistent grammatical control of complex language; errors are extremely rare

### Error categories
- Sp = spelling (incl. inconsistent British/American spelling)
- P = punctuation (incl. comma use, apostrophes, capitalisation)
- G = grammar (tenses, aspect, passive, articles, prepositions after verbs/adjectives, word order, subject-verb agreement, countable/uncountable)
- V = vocabulary (wrong word, false friends, wrong collocation, German interference, e.g. "*make a photo", "*until now we have" for "so far")
- St = style & register (too informal/too stiff, unclear sentences, repetition, overlong sentences)`;

export interface PromptOptionen { text: string; variante: Variante; pruefungsmodus: boolean; minuten?: number; video?: string }

const VARIANTE_REGEL: Record<Variante, string> = {
  auto: 'Both British and American English are accepted. Determine which variety I use (from spelling and vocabulary) and tell me. Every word that does not match this variety counts as a spelling (Sp) or vocabulary (V) error – mixing the two varieties is NOT accepted.',
  british: 'I have chosen **British English**. Every American spelling or vocabulary item (e.g. "color", "center", "traveled", "catalog", "practice" as a verb) counts as an error, because mixing varieties is not accepted. Exception: -ize spellings (organize, realize) are acceptable in British English (Oxford spelling) if I use them consistently.',
  american: 'I have chosen **American English**. Every British spelling or vocabulary item (e.g. "colour", "centre", "travelled", "organisation", "programme") counts as an error, because mixing varieties is not accepted.',
};

/** Builds the assessment prompt that students paste into their own AI tool. */
export function kiPrompt(a: Schreibaufgabe, o: PromptOptionen): string {
  const [min, max] = a.woerter;
  const teile: string[] = [];
  teile.push(`# Your role
You are an experienced Business English lecturer at an Austrian university of applied sciences (Bachelor programme in product marketing and project management). My first language is German. The target level of the course is **C1** (CEFR). Assess my practice text strictly and honestly, then give me concrete, encouraging feedback that helps me improve. Write your feedback in English and address me as "you".`);

  teile.push(`# The task
Text type: ${a.textsorte}
Topic: ${a.thema}
Situation: ${a.situation.replace(/\*/g, '')}
Instructions:
${a.arbeitsauftraege.map((x) => '- ' + x).join('\n')}
Length: ${min}–${max} words${o.pruefungsmodus ? `\nConditions: I wrote the text in exam mode (${o.minuten ?? a.minuten} minutes, no help).` : ''}`);

  teile.push(`# Input material
"${a.beilage.titel}"${a.beilage.untertitel ? ' – ' + a.beilage.untertitel : ''}
${a.beilage.autor ? a.beilage.autor + '. ' : ''}${a.beilage.quelle}

${a.beilage.text.replace(/\*/g, '')}`);

  if (o.video) teile.push(`# The commercial I analyzed\n${o.video}\n(You may not be able to watch it. Assess my text on the basis of what I describe; do not invent details about the video.)`);
  if (a.aufnahme) teile.push(`# Note\nThis is the script of a spoken pitch of max. ${a.aufnahme.sekunden} seconds (about ${Math.round(a.aufnahme.sekunden * 2.3)} words when spoken). Also assess whether it works when spoken aloud: short sentences, signposting, a strong hook and a clear call to action.`);

  teile.push(`# Criteria for this text type (${a.textsorte})
${a.kriterien.map((x) => '- ' + x).join('\n')}`);

  teile.push(RASTER);

  teile.push(`# Important rules for your assessment
- Variety of English: ${VARIANTE_REGEL[o.variante]}
- Count the words yourself. If the text is clearly outside ${min}–${max} words (more than 10% off), say so and take it into account for task achievement.
- List ALL language errors. If there are very many, list the 25 most important ones and describe which kinds of error occur most often.
- Point out typical mistakes of German speakers (false friends, word order, tense choice such as present perfect vs. past simple, "since/for", missing articles).
- Do NOT rewrite my whole text. Rewrite single sentences only as examples.
- Be honest: an assessment that is too generous does not help me.`);

  teile.push(`# Structure of your answer
1. **Word count** (counted by you) and the **variety of English** I used (British/American/mixed)
2. **Overall impression** in 2–3 sentences
3. **Table** with the four criteria (Task achievement, Organization & coherence, Vocabulary & register, Grammar & accuracy): band (below B1/B1/B2/C1/C2) and a reason with quotes from my text; for task achievement, comment on each instruction separately
4. **Error list**, grouped by Sp, P, G, V, St: quote from my text → correction → the rule in one sentence
5. **What you did well:** 2–3 concrete strengths
6. **How to improve your text:** 3 concrete tips, each with one of my sentences rewritten at C1 level
7. **Useful language:** 5 phrases or collocations that would have made this text stronger
8. **Overall level** (below B1/B1/B2/C1/C2) with a short reason, and what I need to do to reach or secure C1
9. At the very end, exactly ONE line in this format (for my learning app; bands as numbers: 0 = below B1, 1 = B1, 2 = B2, 3 = C1, 4 = C2):
RESULT: Task=<0-4>; Organization=<0-4>; Vocabulary=<0-4>; Grammar=<0-4>; Overall=<0-4>; Words=<number>`);

  teile.push(`# My text
"""
${o.text.trim()}
"""`);
  return teile.join('\n\n');
}

/** Reads the RESULT line from the AI answer. Accepts numbers 0–4 or band names (B2, C1 …). */
export function ergebnisLesen(antwort: string): { stufen: [number, number, number, number]; note: number; woerter?: number } | null {
  const zeile = antwort.split('\n').reverse().find((z) => /RESULT\s*:/i.test(z));
  if (!zeile) return null;
  const wert = (name: string) => {
    const m = zeile.match(new RegExp(name + '\\s*=\\s*\\**\\s*(below\\s*B1|[ABC][12]|\\d+)', 'i'));
    if (!m) return NaN;
    const v = m[1].toUpperCase().replace(/\s+/g, ' ');
    if (/^\d+$/.test(v)) return Number(v);
    return { 'BELOW B1': 0, A1: 0, A2: 0, B1: 1, B2: 2, C1: 3, C2: 4 }[v] ?? NaN;
  };
  const stufen = [wert('Task'), wert('Organi[sz]ation'), wert('Vocabulary'), wert('Grammar')] as [number, number, number, number];
  const note = wert('Overall');
  if ([...stufen, note].some((s) => !(s >= 0 && s <= 4))) return null;
  const w = zeile.match(/Words\s*=\s*(\d+)/i);
  return { stufen, note, woerter: w ? Number(w[1]) : undefined };
}
