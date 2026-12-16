import type { Abschnitt, Aufgabe, AufgabeFehler, Kapitel, Schreibaufgabe } from '../types';
import { fehler, gaps, mc, standardTest, text, wahl } from './helfer';

// Chapter "Market Research & Surveys" – based on the course slides (Malhotra 2019, Kotler et al. 2021).

const abschnitte: Abschnitt[] = [
  {
    id: 'arten',
    titel: 'Types of market research',
    tabelle: {
      kopf: ['Type', 'Meaning', 'Examples'],
      zeilen: [
        ['**Secondary research** (desk research)', 'uses data that already exists', 'statistics (e.g. Statistik Austria), industry reports, internal company data'],
        ['**Primary research** (field research)', 'collects new data for a specific purpose', 'surveys, interviews, observations, experiments'],
        ['**Quantitative**', 'measures and counts: How many? How often?', 'standardized questionnaires, large samples, statistical analysis'],
        ['**Qualitative**', 'explores and understands: Why? How?', 'in-depth interviews, focus groups, small samples'],
      ],
    },
    merke: 'Start with secondary research – it is faster and cheaper. Collect primary data only for the questions that existing data cannot answer.',
  },
  {
    id: 'prozess',
    titel: 'The market research process',
    tabelle: {
      kopf: ['Step', ''],
      zeilen: [
        ['1', 'Define the problem and research objectives'],
        ['2', 'Develop the research design'],
        ['3', 'Select the sample'],
        ['4', 'Collect the data'],
        ['5', 'Analyze the data'],
        ['6', 'Report the findings'],
      ],
    },
    text: '*Source: own illustration based on Malhotra (2019) and Kotler et al. (2021).*',
    merke: 'Step 1 is decisive: a vague research question leads to useless data, however good the survey is.',
    achtung: ['Objective: to find out what students think about energy drinks.', 'Objective: to find out how much students aged 18–25 would pay for a sugar-free energy drink.'],
  },
  {
    id: 'fragetypen',
    titel: 'Question types',
    tabelle: {
      kopf: ['Question type', 'Example (Red Bull)', 'Data'],
      zeilen: [
        ['Dichotomous', '"Have you had an energy drink in the past 7 days?" (yes/no)', 'nominal'],
        ['Multiple choice', '"Which energy drink brands do you know? (Select all that apply)"', 'nominal'],
        ['Rating scale (Likert)', '"Red Bull fits my lifestyle." (1 = strongly disagree … 5 = strongly agree)', 'ordinal'],
        ['Ranking', '"Rank by importance: price, taste, brand, sugar content"', 'ordinal'],
        ['Open-ended', '"What comes to mind when you think of Red Bull?"', 'qualitative'],
      ],
    },
    merke: 'Rule of thumb: use mainly **closed questions** and open questions sparingly – they take longer to answer and to analyze.',
  },
  {
    id: 'fehler',
    titel: 'Question wording: common mistakes',
    tabelle: {
      kopf: ['Mistake', 'Poor example', 'Better'],
      zeilen: [
        ['Leading question', '"Don\'t you agree that Red Bull tastes great?"', '"How would you rate the taste of Red Bull?"'],
        ['Double-barreled', '"Is Red Bull tasty and affordable?"', 'two separate questions: taste and price'],
        ['Vague terms', '"Do you drink energy drinks regularly?"', '"How many energy drinks do you drink per week?"'],
        ['Overlapping options', 'Age: 18–20 / 20–25 / 25–30', 'Age: 18–20 / 21–25 / 26–30'],
        ['Jargon', '"How do you rate Red Bull\'s brand equity?"', '"How much do you trust the Red Bull brand?"'],
      ],
    },
    merke: 'Always run a **pretest**: three to five people from the target group reveal most of these problems. Also check that answer options are **exhaustive** (add "other" or "none").',
  },
  {
    id: 'aufbau',
    titel: 'From questionnaire to survey',
    text: '**Structure of a questionnaire**\n– Introduction: purpose, duration, anonymity\n– Screening questions to identify the target group\n– Easy questions first, sensitive ones later\n– From general to specific topics\n– Demographics at the end, then a thank-you\n\n**Conducting the survey**\n– Define the target group and the sample size\n– Pretest the questionnaire and revise it\n– Choose a channel: online, face-to-face, telephone\n– Comply with the GDPR: consent, anonymity, security\n– Monitor responses, send reminders, clean the data',
    merke: 'A clear structure increases response rates and data quality.',
  },
  {
    id: 'fragen',
    titel: 'Forming questions correctly',
    text: 'Questionnaires require perfect question grammar.\n\n– **Yes/no questions:** auxiliary + subject + verb: *Do you buy …? Have you ever tried …? Would you recommend …?*\n– **Wh-questions:** question word + auxiliary + subject + verb: *How often do you …? Where do you usually buy …?*\n– **Subject questions:** no do/does: *Which brand **tastes** best? Who **influences** your decision?*\n– **Polite indirect questions:** no inversion: *Could you tell us **how often you buy** energy drinks?*',
    achtung: ['How often you drink energy drinks?', 'How often do you drink energy drinks?'],
  },
  {
    id: 'ergebnisse',
    titel: 'Reporting survey results',
    tabelle: {
      kopf: ['Function', 'Useful phrases'],
      zeilen: [
        ['Proportions', 'the majority of / most respondents · almost half (48%) · a third of · a quarter of · only a small minority'],
        ['Comparing', 'more … than · twice as many … as · compared with … · whereas …'],
        ['Highlighting', 'It is striking that … · Interestingly, … · The most frequently mentioned reason was …'],
        ['Concluding', 'The results suggest that … · This indicates that … · Based on these findings, …'],
      ],
    },
    merke: '**respondents** = people who answer a survey · **response rate** = percentage who answered · **sample** = the group you ask · **data** is often used with a plural verb in formal writing: *the data show*.',
  },
];

const uebungen: Aufgabe[] = [
  {
    id: 'r1', typ: 'kategorien', frage: 'Primary or secondary research?',
    kategorien: ['primary research', 'secondary research'],
    elemente: [
      ['an online survey among 300 students', 0], ['a focus group with gamers', 0], ['observing shoppers in a supermarket', 0], ['testing two ad versions with customers', 0],
      ['data from Statistik Austria', 1], ['an industry report on drinks', 1], ['last year\'s internal sales figures', 1], ['a competitor\'s annual report', 1],
    ],
    erklaerung: 'Primary = new data for your purpose; secondary = existing data.', regel: 'arten',
  },
  {
    id: 'r2', typ: 'kategorien', frage: 'Quantitative or qualitative?',
    kategorien: ['quantitative', 'qualitative'],
    elemente: [
      ['How many students drink energy drinks?', 0], ['a standardized questionnaire with 500 respondents', 0], ['How often do customers visit the shop?', 0], ['statistical analysis', 0],
      ['Why do students choose a brand?', 1], ['in-depth interviews', 1], ['a focus group with 8 participants', 1], ['How do customers feel about the new design?', 1],
    ],
    erklaerung: 'Quantitative = how many/how often; qualitative = why/how.', regel: 'arten',
  },
  {
    id: 'r3', typ: 'reihenfolge', frage: 'Put the steps of the market research process in order.',
    elemente: ['Define the problem and research objectives', 'Develop the research design', 'Select the sample', 'Collect the data', 'Analyze the data', 'Report the findings'],
    erklaerung: 'Six steps after Malhotra (2019) and Kotler et al. (2021).', regel: 'prozess',
  },
  mc('r4', 'Which research objective is the best?', ['to find out how much students aged 18–25 would pay for a sugar-free energy drink', 'to find out what students think', 'to do some research about energy drinks', 'to see if our product is good'], 'A good objective is specific: target group, topic and what exactly you want to know.', 'prozess'),
  {
    id: 'r5', typ: 'zuordnen', frage: 'Match the question with its type.',
    paare: [
      ['Have you bought an energy drink this week? (yes/no)', 'dichotomous'],
      ['Which brands do you know? (select all that apply)', 'multiple choice'],
      ['"The price is fair." (1–5, strongly disagree – strongly agree)', 'Likert scale'],
      ['Rank these factors: price, taste, brand', 'ranking'],
      ['What do you like most about the product?', 'open-ended'],
    ],
    erklaerung: 'Different question types produce different kinds of data.', regel: 'fragetypen',
  },
  {
    id: 'r6', typ: 'zuordnen', frage: 'What is wrong with each question?',
    paare: [
      ['Don\'t you think our new flavor is delicious?', 'leading question'],
      ['Is the app fast and easy to use?', 'double-barreled'],
      ['Do you often shop online?', 'vague term'],
      ['Income: €0–1,000 / €1,000–2,000', 'overlapping options'],
      ['How do you rate our omnichannel touchpoints?', 'jargon'],
    ],
    erklaerung: 'The five classic wording mistakes from class.', regel: 'fehler',
  },
  mc('r7', 'Which is the best version of "Is our shop clean and friendly?"', ['Two questions: "How clean is our shop?" and "How friendly is our staff?"', '"Is our shop clean and also friendly?"', '"Don\'t you agree that our shop is clean and friendly?"', '"Is our shop clean, friendly and modern?"'], 'A double-barreled question asks about two things – split it.', 'fehler'),
  mc('r8', 'Which is the best replacement for "Do you exercise regularly?"', ['"On how many days per week do you exercise?"', '"Do you exercise often?"', '"Are you a sporty person?"', '"Don\'t you think exercise is important?"'], 'Replace vague terms with concrete, measurable options.', 'fehler'),
  mc('r9', 'Where should demographic questions (age, gender, income) usually go?', ['at the end', 'at the very beginning', 'in the middle', 'they should never be asked'], 'Demographics at the end – easy topic questions first.', 'aufbau'),
  {
    id: 'r10', typ: 'reihenfolge', frage: 'Put the parts of a questionnaire in a logical order.',
    elemente: ['introduction: purpose, duration, anonymity', 'screening question', 'easy general questions', 'specific questions', 'demographics', 'thank-you'],
    erklaerung: 'From general to specific, demographics at the end.', regel: 'aufbau',
  },
  {
    id: 'r11', typ: 'mehrfach', frage: 'What should the introduction of a questionnaire contain? Choose all that apply.',
    optionen: ['the purpose of the survey', 'how long it will take', 'that answers are anonymous', 'the respondent\'s income', 'the results of the survey'],
    loesungen: [0, 1, 2], erklaerung: 'Purpose, duration and anonymity build trust and increase the response rate.', regel: 'aufbau',
  },
  mc('r12', 'What is a pretest?', ['testing the questionnaire with 3–5 people from the target group before the survey', 'a test of the product before the launch', 'the first question of a questionnaire', 'a statistical analysis'], 'A pretest reveals unclear wording and missing options.', 'fehler'),
  text('q1', 'Correct the question.', '*How often you buy energy drinks?*', ['How often do you buy energy drinks'], 'Wh-question: question word + do + subject + verb.', 'fragen', 'How often …'),
  text('q2', 'Correct the question.', '*Where you usually buy your snacks?*', ['Where do you usually buy your snacks'], 'Wh-question needs do.', 'fragen', 'Where …'),
  text('q3', 'Correct the question.', '*Which brand does taste best in your opinion?*', ['Which brand tastes best in your opinion'], 'Subject question: no do/does.', 'fragen', 'Which brand …'),
  text('q4', 'Make the question polite and indirect.', '*How much do you spend on drinks per week?*\n\nCould you tell us …', ['Could you tell us how much you spend on drinks per week'], 'Indirect question: no inversion, no do.', 'fragen', 'Could you tell us …'),
  wahl('q5', '[Have you ever tried|Did you ever tried|Have you ever try] a sugar-free energy drink?', 'experience question: Have you ever + past participle.', 'fragen'),
  wahl('q6', '[Would you recommend|Would you recommended|Do you would recommend] our app to a friend?', 'would + base form.', 'fragen'),
  gaps('q7', 'Complete the survey report.', 'A total of 420 students [[took]] part in the survey. The [[majority]] of respondents (71%) prefer sugar-free drinks. Almost [[half]] (48%) would pay up to €1.50 per can. Interestingly, only 6% buy energy drinks online, [[whereas|while|but]] 68% buy them in supermarkets. The results [[suggest|indicate|show]] that supermarkets should be the main sales channel.', 'take part · the majority of · almost half · whereas · the results suggest.', 'ergebnisse'),
  wahl('q8', 'The [respondents|responders|answerers] were between 18 and 26 years old.', 'respondents = people who answer a survey.', 'ergebnisse'),
  wahl('q9', 'The survey had a response [rate|quote|quota] of 34%.', 'response rate.', 'ergebnisse'),
  mc('q10', 'Which data protection measure is required by the GDPR for an online survey?', ['Ask for consent and explain how the data is used.', 'Ask for the respondent\'s full name and address.', 'Store all answers on a USB stick.', 'Nothing – surveys are exempt.'], 'GDPR: consent, anonymity, security.', 'aufbau'),
];

const pool: Aufgabe[] = [
  wahl('t01', 'Using data from Statistik Austria is [secondary|primary|qualitative] research.', 'existing data → secondary.', 'arten'),
  wahl('t02', 'Conducting interviews with customers is [primary|secondary|desk] research.', 'new data → primary.', 'arten'),
  wahl('t03', 'Research that asks "How many?" is [quantitative|qualitative|secondary].', 'counting → quantitative.', 'arten'),
  wahl('t04', 'Research that asks "Why?" is [qualitative|quantitative|statistical].', 'understanding → qualitative.', 'arten'),
  wahl('t05', 'A focus group is a [qualitative|quantitative|secondary] method.', 'small group, in-depth → qualitative.', 'arten'),
  wahl('t06', 'Desk research is another term for [secondary|primary|field] research.', 'desk = existing data.', 'arten'),
  wahl('t07', 'A yes/no question is called [dichotomous|ranking|open-ended].', 'two options.', 'fragetypen'),
  wahl('t08', 'A scale from "strongly disagree" to "strongly agree" is a [Likert scale|ranking|dichotomous question].', 'Likert scale.', 'fragetypen'),
  wahl('t09', '"What do you like about our shop?" is an [open-ended|closed|ranking] question.', 'free answer → open-ended.', 'fragetypen'),
  wahl('t10', '"Don\'t you agree that our service is excellent?" is a [leading|double-barreled|vague] question.', 'suggests the answer.', 'fehler'),
  wahl('t11', '"Is the product cheap and good?" is a [double-barreled|leading|jargon] question.', 'two things at once.', 'fehler'),
  wahl('t12', '"Do you shop online frequently?" contains a [vague term|jargon|leading phrase].', '"frequently" means different things to different people.', 'fehler'),
  wahl('t13', 'Age groups 18–25 / 25–30 have [overlapping options|vague terms|jargon].', '25 appears twice.', 'fehler'),
  wahl('t14', '"How do you evaluate our CRM touchpoints?" contains [jargon|a leading question|overlapping options].', 'technical terms respondents may not know.', 'fehler'),
  wahl('t15', 'Demographic questions should come [at the end|at the beginning|in the middle].', 'demographics at the end.', 'aufbau'),
  wahl('t16', 'A [screening|demographic|ranking] question checks whether a person belongs to the target group.', 'screening question.', 'aufbau'),
  wahl('t17', 'Before you start the survey, you should run a [pretest|posttest|protest].', 'pretest with 3–5 people.', 'fehler'),
  wahl('t18', 'The most important step of the research process is defining the [research objective|sample size|channel].', 'step 1 is decisive.', 'prozess'),
  wahl('t19', 'The group of people who take part in a survey is the [sample|example|simple].', 'sample.', 'prozess'),
  wahl('t20', '[How often do you|How often you|How often are you] visit our website?', 'question word + do + subject + verb.', 'fragen'),
  wahl('t21', '[Which brand do you|Which brand you|Which brand are you] prefer?', 'Which + noun + do + subject + verb.', 'fragen'),
  wahl('t22', 'Who [influences|does influence|influence] your buying decisions most?', 'subject question: no do.', 'fragen'),
  wahl('t23', 'Could you tell us [how old you are|how old are you|how old you be]?', 'indirect question: no inversion.', 'fragen'),
  wahl('t24', '[Did you buy|Did you bought|Have you buy] anything in our shop last week?', 'did + base form.', 'fragen'),
  wahl('t25', '[Are you|Do you|Have you] satisfied with our service?', 'be satisfied → Are you …?', 'fragen'),
  wahl('t26', 'How likely [are you to|do you to|you are to] recommend us?', 'be likely to → are you likely to.', 'fragen'),
  wahl('t27', '[The majority of|The most of|Most of the majority] respondents were students.', 'the majority of / most respondents.', 'ergebnisse'),
  wahl('t28', '[Almost half|Almost the half|Nearly the half] of the respondents buy online.', 'almost half (no "the").', 'ergebnisse'),
  wahl('t29', 'The results [suggest|are suggesting to|suggest to] that price is the main factor.', 'The results suggest that …', 'ergebnisse'),
  wahl('t30', '[Twice as many|Two times more as|Double as many] women as men answered.', 'twice as many … as.', 'ergebnisse'),
  wahl('t31', '300 students [took part in|took part on|participated on] the survey.', 'take part in / participate in.', 'ergebnisse'),
  wahl('t32', 'We [carried out|carried on|made out] an online survey in May.', 'carry out / conduct a survey.', 'ergebnisse'),
  wahl('t33', 'According [to|of|after] the survey, 62% drink coffee daily.', 'according to.', 'ergebnisse'),
  wahl('t34', 'Your answers will be treated [anonymously|anonymous|anonymity].', 'adverb after verb.', 'aufbau'),
  wahl('t35', 'The survey will [take|need|last for take] about five minutes.', 'It will take five minutes.', 'aufbau'),
  wahl('t36', 'Thank you for [taking|take|to take] part in our survey!', 'thank you for + -ing.', 'aufbau'),
  wahl('t37', 'Under the GDPR, respondents must give their [consent|agreement to|permit].', 'consent.', 'aufbau'),
  wahl('t38', 'Use mainly [closed|open|leading] questions in a quantitative survey.', 'closed questions are faster to answer and analyze.', 'fragetypen'),
];

const korrektur: AufgabeFehler[] = [
  fehler('k1', 'Questionnaire draft: find the 6 grammar mistakes.', '1. How often {you drink|do you drink|Wh-question needs do} energy drinks? 2. {Did you ever tried|Have you ever tried|experience: Have you ever + past participle} a sugar-free energy drink? 3. Which brand {does taste|tastes|subject question: no do/does} best? 4. Where {you usually buy|do you usually buy|Wh-question needs do} them? 5. {Would you recommended|Would you recommend|would + base form} our drink to a friend? 6. Could you tell us how much {do you spend|you spend|indirect question: no inversion} per week?', 'Question grammar must be perfect in a questionnaire.', 'fragen'),
  fehler('k2', 'Survey introduction: find the 5 mistakes.', 'Dear student, we {make|are conducting|carry out / conduct a survey} a short survey about energy drinks. It will {need|take|It takes X minutes} about five minutes. Your answers will be treated {anonymous|anonymously|adverb after a verb}. Thank you for {take|taking|thank you for + -ing} part! The data {will used|will be used|passive: will be + past participle} for a student project only.', 'A good introduction: purpose, duration, anonymity, thanks.', 'aufbau'),
  fehler('k3', 'Survey report: find the 5 mistakes.', 'A total of 250 students took part {on|in|take part in} the survey. {The most|Most|Most respondents (no "the")} respondents prefer sugar-free drinks. {Almost the half|Almost half|no article: almost half} of them buy energy drinks every week. {According the|According to the|according to} results, price is the most important factor. The results {suggests|suggest|plural subject → suggest} that a price below €1.50 is essential.', 'Typical mistakes when reporting results.', 'ergebnisse'),
];

const training = { titel: 'Research drill', info: 'types, questions, wording', text: 'Classify research types and questions, spot wording mistakes and practice question grammar.', pool };

export const surveyAufgabe: Schreibaufgabe = {
  id: 'survey-invitation',
  textsorte: 'Survey invitation and questionnaire',
  thema: 'A mini survey on a new campus café concept',
  situation: 'The student union at your university wants to open a new **campus café**. Your project team has been asked to find out what students want. Write the **invitation e-mail** to all students and a **short questionnaire** (8 questions).',
  arbeitsauftraege: [
    'Write a short invitation e-mail: purpose, duration, anonymity, deadline and a thank-you.',
    'State one clear research objective at the top of the questionnaire.',
    'Write 8 questions using at least four different question types (incl. answer options).',
    'Avoid the typical wording mistakes (leading, double-barreled, vague, overlapping, jargon).',
    'Put the questions in a logical order: screening question first, demographics at the end.',
  ],
  woerter: [200, 280],
  minuten: 35,
  beilage: {
    titel: 'Notes from the student union meeting',
    quelle: 'Student union, minutes (fictional)',
    text: `– café planned in the main building, opening next winter semester
– open questions: opening hours, price level, food offer (vegan? warm meals?), seating/working places, payment options
– budget only allows one of these: longer opening hours OR warm meals
– target group: all students and staff; about 1,800 people on campus
– survey online via the university e-mail, deadline in two weeks
– GDPR: no names, no e-mail addresses collected`,
  },
  steckbrief: [
    { titel: 'Purpose', text: 'The invitation motivates people to take part; the questionnaire collects reliable data. Both must be short, clear and respectful of the respondents\' time.' },
    { titel: 'Structure', text: '**Invitation e-mail:** subject line · greeting · purpose · duration · anonymity/GDPR · deadline and link · thank-you\n\n**Questionnaire:** research objective · screening question · general → specific questions · demographics · thank-you' },
    { titel: 'Language', text: '– Correct question grammar: *How often do you …? Would you …? Which … do you prefer?*\n– Neutral wording – no leading questions\n– Concrete answer options that do not overlap\n– Friendly, semi-formal tone in the e-mail' },
  ],
  checkliste: [
    'The e-mail mentions purpose, duration, anonymity and the deadline.',
    'The research objective is specific.',
    'I use at least four question types (e.g. dichotomous, multiple choice, Likert, ranking, open).',
    'No question is leading or double-barreled.',
    'Answer options do not overlap and include "other" where needed.',
    'Demographics come at the end; no names or e-mail addresses are collected.',
    'Every question is grammatically correct (auxiliary + subject + verb).',
  ],
  formulierungshilfen: [
    { titel: 'Invitation e-mail', beispiele: ['Subject: Your campus café – 5-minute survey', 'We would like to know what you expect from …', 'The survey will take about five minutes.', 'All answers are anonymous and will only be used for …', 'Please complete the survey by …', 'Thank you for your help!'] },
    { titel: 'Questions', beispiele: ['How often do you buy food or drinks on campus? (never / once a week / 2–3 times / 4+ times)', 'Which of these would you buy? (select all that apply)', 'Please rate: "I need more places to work on campus." (1 = strongly disagree … 5 = strongly agree)', 'Please rank the following by importance: …', 'What else would you like to see in the café?'] },
  ],
  kriterien: [
    'Invitation e-mail contains purpose, duration, anonymity/GDPR, deadline and thanks.',
    'A specific research objective; questions that actually serve this objective (opening hours, prices, food, seating, payment, budget trade-off).',
    'At least four question types with appropriate, non-overlapping and exhaustive answer options.',
    'No leading, double-barreled, vague or jargon questions; logical order with demographics at the end.',
    'Correct question grammar and a friendly, semi-formal register.',
  ],
};

export const survey: Kapitel = {
  id: 'survey',
  titel: 'Market Research & Surveys',
  kurz: 'Research types, the research process, question types, wording mistakes',
  abzeichen: { symbol: '📋', name: 'Research Ace' },
  lernziel: 'You can distinguish types of market research, plan the research process, write correct and neutral questions of different types, structure a questionnaire and report survey results in English.',
  abschnitte,
  uebungen,
  training,
  korrektur,
  korrekturHinweis: 'Tap every mistake in the questions and texts – especially question grammar.',
  schreibaufgabe: 'survey-invitation',
  schreibHinweis: 'Now design your own **mini survey**: an invitation e-mail and a short, well-structured questionnaire.',
  testMinuten: 12,
  test: standardTest({ training, uebungen, korrektur }),
};
