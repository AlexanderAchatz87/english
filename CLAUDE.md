# CLAUDE.md – Business English (PMPM)

This project is the **reference implementation (benchmark)** for Alexander's e-learning apps.
New learning apps should follow the same architecture, quality bar and workflow unless he decides otherwise.

## Communication
- Talk to Alexander in **German**; keep explanations short and concrete. No gender-neutral forms in German texts.
- The app UI and content are in the target language of the course (here: English, consistently American spelling in the UI; British and American English are both accepted in student answers, mixing is an error).
- Ask before decisions that are his (didactics, scope, design direction); otherwise act and report.

## Architecture (keep for new apps)
- React 19 + TypeScript + Vite, **hash routing**, `base: './'` (works on GitHub Pages and the custom domain).
- **No server, no login, no API keys.** Progress lives in `localStorage` (`business-english-progress`, drafts `business-english-draft-<id>`).
- AI feedback = **copyable prompt** (`src/lib/prompt.ts`) with CEFR bands and a `RESULT:` line that students paste back.
- Uploads (.docx via fflate, .pdf via pdf.js, .txt) are read entirely in the browser; nothing is uploaded.
- Media: YouTube via `youtube-nocookie` embeds; recordings (MediaRecorder) stay on the device.
- No FH logos or colors without permission. Accent color navy `#1d3a75`.

## Content structure
- One file per chapter in `src/content/<chapter>.ts`, registered in `kurs.ts` (`kapitel:`) and its writing task in `schreibaufgaben.ts`.
- Chapter steps: Learn → Practice → Drill → Proofreading → Write → Chapter test (13 items, pass at 80 %, exam mode with timer).
- Quality bar per chapter: ≥ 20 practice tasks with varied task types, drill pool ≈ 36–40, 3 proofreading texts (`find the N` in the question must match the number of `{wrong|correct|explanation}` marks), a writing task with situation, input material, text-type profile, checklist, useful phrases and assessment criteria, and a badge.
- Use the helpers in `src/content/helfer.ts` (`wahl`, `mc` – first option correct, `gaps`, `text`, `fehler`, `standardTest`).
- Every explanation points to a learning section via `regel`. All case studies and articles are fictional; no real persons, no unverified video IDs.

## Quality checks (run before every push)
```bash
npx tsc --noEmit
npm run check     # content validator: ids, rule refs, mistake counts, gaps, grids, test draws, prompts, parsers
npm run build
npx vite preview --port 4180   # in a second terminal / background
npm run e2e       # Playwright, desktop + iPhone 13: all chapters, drill, grid, gaps, proofreading, exam mode, uploads, video, recorder UI, no horizontal scroll
```
Screenshots and temporary files go to `qa-output/` (ignored by git).

## Deployment
- Every push to `main` deploys via `.github/workflows/pages.yml` (Pages source: GitHub Actions).
- Live: https://businessenglish.achatz-consulting.at/ (custom domain, Let's Encrypt certificate, also reachable via alexanderachatz87.github.io/english/).
- If a deploy fails with "Deployment failed, try again later", a re-run of the same commit is often cancelled (deployment id = commit SHA) – push a new commit instead.
- After pushing, verify the live bundle name matches `dist/assets/index-*.js`.
- The workflow also builds the SCORM 1.2 package (`scorm/build.py`) and publishes it as `business-english-scorm.zip` on the site. Test SCORM changes with a mock LMS (window.API in a parent frame) before pushing.

## Privacy
- Never put personal e-mail addresses or other personal data in files, prompts or requests to external services.
- Commits use Alexander's name; push only to `main` of this repo when he has asked for it or the task clearly includes deploying.
