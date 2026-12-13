import type { Schreibaufgabe } from '../types';
import { processAufgabe } from './passive';
import { pitchAufgabe } from './pitch';
import { swotAufgabe } from './swot';
import { mixAufgabe } from './marketingmix';
import { surveyAufgabe } from './survey';
import { blogAufgabe } from './marketingtopics';
import { adAufgabe } from './commercials';
import { summaryAufgabe } from './reading';
import { produktAufgabe } from './wordformation';

// Writing tasks for the writing lab. Companies, people and figures are fictional.

export const SCHREIBAUFGABEN: Schreibaufgabe[] = [
  {
    id: 'status-email',
    textsorte: 'Status e-mail',
    thema: 'Project LOOP – progress update for your manager',
    situation: 'You work as a project assistant in the marketing department of **Bergquell**, an Austrian beverage company. Bergquell is launching **LOOP**, a reusable drinking bottle with a refill app, in June. It is now mid-April. Your manager, **Laura Bennett** (Head of Marketing), is preparing for a board meeting and has asked you for a short written status update on the project.',
    arbeitsauftraege: [
      'Summarize what the team has completed so far.',
      'Describe the work that is currently in progress.',
      'Explain the problem with the influencer partner, its possible impact and your proposed solution.',
      'Outline the next steps and deadlines up to the launch.',
      'End with a clear request to your manager.',
    ],
    woerter: [180, 230],
    minuten: 30,
    beilage: {
      titel: 'Project LOOP – plan and status notes',
      untertitel: 'Your notes from the team meeting on April 14',
      quelle: 'Internal project plan, Bergquell marketing department',
      text: `**Phase 1 – Market research (January–February): DONE**
– online survey: 1,200 responses (target was 1,000)
– target group 18–35 confirmed; 64% would pay up to €25 for a reusable bottle
– 3 focus groups in Vienna, Graz and Linz

**Phase 2 – Campaign design (March–April): IN PROGRESS, about 70% done**
– key visual and slogan "Refill your day" approved on April 3
– video shoot: April 22–23
– social media teaser: planned for May 2 with influencer @alpine.anna (110k followers)
– PROBLEM: @alpine.anna canceled the partnership on April 10 (personal reasons). Without a replacement, the teaser will be delayed by about one week. Idea: two smaller influencers from our shortlist (approx. 40k followers each, same budget); need approval by April 25.

**Phase 3 – Ad testing (May)**
– A/B test of two video ads with 400 participants, May 6–17
– results to the board: May 28

**Phase 4 – Launch: June 15** – currently on schedule

**Budget:** €85,000 of €140,000 spent`,
    },
    steckbrief: [
      { titel: 'Purpose', text: 'A status e-mail tells the reader quickly where a project stands: what is **done**, what is **in progress**, what **problems** there are and what comes **next**. Busy managers often read only the first lines – so put the most important information first.' },
      { titel: 'Structure', text: '– **Subject line:** project name + "status update" + date or week\n– **Greeting:** *Dear Ms. Bennett,* (formal) or *Hi Laura,* (if you normally use first names)\n– **Opening:** one sentence on the purpose and the overall status (on track / delayed)\n– **Body:** done → in progress → problem + solution → next steps (short paragraphs or bullet points)\n– **Request / call to action:** what exactly you need, by when\n– **Closing:** *Best regards,* + your name' },
      { titel: 'Language', text: '– **Tenses:** present perfect / past simple for completed work, present continuous for current work, *going to* / present continuous / *will* for next steps\n– **Tone:** neutral to semi-formal, clear and polite; no slang, no emojis\n– **Short sentences**, concrete figures and dates\n– Polite requests: *Could you please …? I would appreciate it if …*' },
    ],
    checkliste: [
      'The subject line names the project and says it is a status update.',
      'The first paragraph tells the reader whether the project is on track.',
      'Completed work: present perfect (*we have completed*) or past simple with a date (*we finished in February*).',
      'Work in progress: present continuous (*we are finalizing*).',
      'The problem is explained neutrally, with its impact and a concrete solution.',
      'Next steps have dates and use suitable future forms.',
      'The request is clear: what, from whom, by when.',
      'I have used **one** variety of English consistently (e.g. *finalize/canceled* = American, *finalise/cancelled* = British).',
      'Word count: 180–230 words.',
    ],
    formulierungshilfen: [
      { titel: 'Opening', beispiele: ['I am writing to give you a brief update on Project LOOP.', 'Overall, the project is on track for the launch on June 15.', 'Here is a quick overview of where we stand.'] },
      { titel: 'Completed work', beispiele: ['We have completed the market research phase.', 'The survey has generated 1,200 responses, which is 20% above our target.', 'The key visual was approved on April 3.'] },
      { titel: 'Work in progress', beispiele: ['We are currently finalizing the campaign materials.', 'The video shoot is scheduled for April 22–23.', 'The team is working on …'] },
      { titel: 'Problems and solutions', beispiele: ['Unfortunately, we have run into an issue with …', 'This could delay the teaser by about a week.', 'To keep the campaign on schedule, I suggest …', 'This option would not increase the budget.'] },
      { titel: 'Next steps and requests', beispiele: ['Next, we are going to run an A/B test of two video ads.', 'We will present the results to the board on May 28.', 'Could you please approve the two new influencers by April 25?', 'I would be grateful if you could let me know by …', 'Please let me know if you need any further information.'] },
    ],
    kriterien: [
      'Format of a business e-mail: informative subject line, appropriate greeting and closing, short paragraphs (bullet points are acceptable for lists of steps).',
      'The overall status (on track / delayed) is clear from the first paragraph.',
      'All five instructions are covered: completed work, work in progress, problem + impact + solution, next steps with dates, clear request.',
      'Information from the input material is selected and summarized in the writer\'s own words, not copied as a list.',
      'Correct and purposeful use of tenses: present perfect / past simple for completed work, present continuous for current work, suitable future forms for plans, arrangements and schedules.',
      'Neutral to semi-formal, polite tone suitable for writing to a manager; concise and reader-friendly.',
    ],
  },
  processAufgabe, pitchAufgabe, swotAufgabe, mixAufgabe, surveyAufgabe, blogAufgabe, adAufgabe, summaryAufgabe, produktAufgabe,
];

export const schreibaufgabe = (id: string) => SCHREIBAUFGABEN.find((a) => a.id === id);
