# Business English – PMPM

Live: https://businessenglish.achatz-consulting.at/ (also https://alexanderachatz87.github.io/english/)

E-learning for the Business English course in the Bachelor programme *Produktmarketing und Projektmanagement* (semester 1–2), target level C1.

- No account, no server: progress (XP, streak, badges, drafts, feedback history) is stored in the browser (`localStorage`).
- Writing lab: students type their text or upload a Word/PDF/text file (read entirely in the browser). The app builds an assessment prompt (task, input material, text-type criteria, C1/CEFR scale, chosen variety of English) that students paste into their own AI tool. The AI's `RESULT:` line can be pasted back to track progress.
- British and American English are both accepted; mixing them counts as a mistake.

## Development

```bash
npm ci
npm run dev      # local development
npm run build    # production build in dist/
```

Every push to `main` is deployed to GitHub Pages by `.github/workflows/pages.yml` (Settings → Pages → Source: GitHub Actions).

## Structure

| Path | Content |
|---|---|
| `src/content/kurs.ts` | Course structure: topics per semester. A topic without `kapitel` shows as "coming soon". |
| `src/content/<chapter>.ts` | One file per chapter (tenses, passive, pitch, swot, marketingmix, survey, marketingtopics, commercials, reading, wordformation): learning sections, practice tasks, drill pool, proofreading texts, writing task, chapter test. |
| `src/content/schreibaufgaben.ts` | Writing tasks for the writing lab. |
| `src/lib/prompt.ts` | AI assessment prompt and parser for the `RESULT:` line. |
| `src/lib/upload.ts` | Reading .docx (fflate), .pdf (pdf.js) and .txt files. |
| `src/lib/pruefen.ts` | Answer checking (case, punctuation and contractions are ignored). |
| `src/components/` | Pages and task components. |

## SCORM package for Moodle

Every deploy also publishes `business-english-scorm.zip` next to the site (`…/business-english-scorm.zip`).
Build it locally with `npm run build && python3 scorm/build.py` → `downloads/business-english-scorm.zip`.

- The package runs the course in a frame (`scorm/start.html`) and talks to Moodle via SCORM 1.2 (`scorm/scorm.js`).
- Progress is saved in Moodle (`cmi.suspend_data`) and restored on any device; the last page is remembered.
- Score = average of the best chapter test results (0–100, chapters without a test count as 0).
- Status: *incomplete* until every chapter test is passed (80 %), then *passed*.
- Without an LMS, the package works like the website.

## Commercials: suggesting videos

In `src/content/commercials.ts`, add the commercials used in class to `adAufgabe.video.vorschlaege`, e.g.
`vorschlaege: [{ titel: 'Brand – Title (2024)', url: 'https://www.youtube.com/watch?v=…' }]`.
They appear as one-click suggestions in the writing lab; students can also paste any YouTube link.

## Adding a chapter

1. Create `src/content/<topic>.ts` exporting a `Kapitel` (see `tenses.ts`).
2. Add `kapitel: <topic>` to the matching entry in `src/content/kurs.ts`.
3. For semester 2, add entries with `semester: 2` – the "coming soon" placeholder disappears automatically.

### Task types

| Type | Syntax |
|---|---|
| `mc`, `mehrfach` | options + index of the correct answer(s) |
| `text` | free text with a list of accepted answers |
| `gaps` | typed gaps: `[[answer|alternative]]` |
| `luecke` | choice gaps: `[correct|wrong|wrong]` |
| `grid` | verb grid: a string cell is a given example, a string array lists accepted answers |
| `fehler` | find the mistakes: `{wrong|correct|explanation}` |
| `zuordnen`, `kategorien`, `reihenfolge` | matching, sorting into categories, putting in order |
