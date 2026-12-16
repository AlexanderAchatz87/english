import type { Abschnitt, Aufgabe, AufgabeFehler, Kapitel } from '../types';
import { auswahl, mischen } from '../lib/zufall';

// Chapter "Tenses" – based on the course slides "English Tenses Overview" (Units 1–3) and Worksheet 1
// "Form and Recognition". All examples use American English, like the slides.

const abschnitte: Abschnitt[] = [
  {
    id: 'system',
    titel: 'The tense system at a glance',
    text: 'English has **three times** (past, present, future) and **four aspects** (simple, continuous, perfect, perfect continuous). Three times four makes **twelve tenses**. The time tells you *when*; the aspect tells you *how* the speaker sees the action – as a fact, as something in progress, or as something connected to a later point.',
    tabelle: {
      kopf: ['', 'Simple', 'Continuous', 'Perfect', 'Perfect continuous'],
      zeilen: [
        ['**Present**', 'they launch', 'they are launching', 'they have launched', 'they have been launching'],
        ['**Past**', 'they launched', 'they were launching', 'they had launched', 'they had been launching'],
        ['**Future**', 'they will launch', 'they will be launching', 'they will have launched', 'they will have been launching'],
      ],
    },
    merke: 'Continuous = **be + -ing**. Perfect = **have + past participle**. Perfect continuous = **have been + -ing**. The first auxiliary shows the time: *is/was/will be*, *has/had/will have*.',
  },
  {
    id: 'aspekte',
    titel: 'What the four aspects mean',
    tabelle: {
      kopf: ['Aspect', 'Focus', 'Example'],
      zeilen: [
        ['Simple', 'facts, routines, completed actions – the action as a whole', 'IKEA *sells* furniture in over 60 countries.'],
        ['Continuous', 'an action in progress, temporary, unfinished', 'Our team *is redesigning* the website this month.'],
        ['Perfect', 'an action before another point in time – the result matters', 'We *have reached* 10,000 followers.'],
        ['Perfect continuous', 'duration of an activity up to a point', 'We *have been testing* the app for six weeks.'],
      ],
    },
  },
  {
    id: 'present-simple',
    titel: 'Present simple',
    text: '**Form:** base form; *he/she/it* + **-s**. Questions and negatives with *do/does*: *Does she work here? – She doesn\'t work here.*\n\n**Use:**\n– facts and general truths\n– routines and habits\n– company profiles and permanent situations\n– timetables and schedules (also for the future)\n\n**Signal words:** always, usually, often, sometimes, never, every day/week/year, on Mondays',
    beispiele: [
      ['Spotify streams music to millions of users.', 'fact about a company'],
      ['Our sales team meets every Monday at 9.', 'routine'],
      ['The conference starts at 10 a.m. tomorrow.', 'timetable – future meaning'],
    ],
    achtung: ['The company produce sustainable packaging.', 'The company produces sustainable packaging.'],
  },
  {
    id: 'present-continuous',
    titel: 'Present continuous',
    text: '**Form:** am/is/are + -ing.\n\n**Use:**\n– actions happening now or around now\n– temporary situations and projects\n– changing trends\n– fixed arrangements in the future (with a time expression)\n\n**Signal words:** now, right now, at the moment, currently, this week/month, these days',
    beispiele: [
      ['We are currently testing two versions of the ad.', 'in progress around now'],
      ['Online sales are growing faster than in-store sales.', 'changing trend'],
      ['We are meeting the agency on Thursday.', 'fixed arrangement'],
    ],
    merke: '**State verbs** are normally not used in the continuous: *know, believe, understand, want, need, prefer, like, own, belong, cost, seem, mean*. Say *We need more data*, not ~~We are needing~~. Some verbs change meaning: *I think it\'s a good idea* (opinion) vs. *I\'m thinking about it* (considering).',
  },
  {
    id: 'present-perfect',
    titel: 'Present perfect',
    text: '**Form:** have/has + past participle (*launched, grown, taken*).\n\n**Use:** the past is connected to **now** – the time is unfinished or not stated, or the result matters now.\n– experience: *Have you ever worked abroad?*\n– recent news and results: *We have just signed the contract.*\n– unfinished time: *this year, so far, up to now*\n– duration with *for/since* (mostly with state verbs): *I have known her since 2019.*\n\n**Signal words:** ever, never, already, yet, just, so far, up to now, recently, since, for',
    beispiele: [
      ['LEGO has become one of the world\'s most valuable toy brands.', 'result relevant now'],
      ['Sales have increased by 12% so far this year.', 'unfinished time period'],
      ['We haven\'t received the figures yet.', 'yet in negatives and questions'],
    ],
    achtung: ['I work here since 2021.', 'I have worked here since 2021.'],
  },
  {
    id: 'present-perfect-continuous',
    titel: 'Present perfect continuous',
    text: '**Form:** have/has been + -ing.\n\n**Use:** an activity that started in the past and continues up to now – or has just stopped with a visible result. The focus is on the **duration** or the **activity itself**, not on the result.\n\n**Signal words:** for, since, all day/morning, how long, lately, recently',
    beispiele: [
      ['We have been working on this campaign for three months.', 'duration up to now'],
      ['The team looks tired – they have been preparing the pitch all night.', 'activity with a visible result'],
      ['We have written five drafts. (not: have been writing five drafts)', 'number/result → present perfect simple'],
    ],
  },
  {
    id: 'past-simple',
    titel: 'Past simple',
    text: '**Form:** regular verbs + **-ed**; irregular verbs (*grow – grew, make – made, buy – bought*). Questions and negatives with *did* + base form: *Did they launch it? – They didn\'t launch it.*\n\n**Use:** completed actions at a **finished time** in the past – often with a date or time expression. It is the main tense of stories, reports and company histories.\n\n**Signal words:** yesterday, last week/month/year, in 2019, two years ago, when …?',
    beispiele: [
      ['Starbucks opened its first store in Seattle in 1971.', 'finished time: in 1971'],
      ['We launched the campaign three weeks ago.', 'ago → past simple'],
      ['When did you start your internship?', 'when-questions → past simple'],
    ],
    achtung: ['We have launched the app last year.', 'We launched the app last year.'],
  },
  {
    id: 'past-continuous',
    titel: 'Past continuous',
    text: '**Form:** was/were + -ing.\n\n**Use:**\n– an action in progress at a certain time in the past\n– a background action that is interrupted by a shorter action (past simple)\n– two actions in progress at the same time (*while*)\n\n**Signal words:** while, when, at that time, at 3 p.m. yesterday, all day',
    beispiele: [
      ['We were preparing the presentation when the client called.', 'background + interruption'],
      ['While the designers were working on the logo, the copywriters were writing the slogan.', 'parallel actions'],
    ],
  },
  {
    id: 'past-perfect',
    titel: 'Past perfect (simple and continuous)',
    text: '**Past perfect:** had + past participle. It shows that something happened **before another past event** – "the past of the past".\n\n**Past perfect continuous:** had been + -ing. It shows how long an activity had been going on before a past event.\n\n**Signal words:** before, after, by the time, already, when, until, for, since',
    beispiele: [
      ['By the time the designs arrived, we had already printed the brochures.', 'first printed, then designs arrived'],
      ['The project had been running for two years before it made a profit.', 'duration before a past point'],
    ],
    merke: 'Use the past perfect only when the order of events is important and not already clear. *After we finished the survey, we analyzed the data* is fine – *after* already shows the order.',
  },
  {
    id: 'used-to',
    titel: 'used to and would – then and now',
    text: '**used to + base form** describes past habits and past states that are no longer true. Negative: *didn\'t use to*; question: *Did you use to …?*\n\n**would + base form** can also describe repeated past actions (not states) in stories.\n\nDo not confuse it with **be used to + -ing** (= be accustomed to): *I\'m used to working with tight deadlines.*',
    beispiele: [
      ['Netflix used to send DVDs by mail.', 'past habit – no longer true'],
      ['Most companies didn\'t use to have a social media manager.', 'negative'],
      ['Every Friday, the founders would meet in the garage to plan the week.', 'repeated action in a story'],
    ],
    achtung: ['Apple would be a computer company.', 'Apple used to be a computer company. (state → only used to)'],
  },
  {
    id: 'future',
    titel: 'Future forms',
    tabelle: {
      kopf: ['Form', 'Use', 'Example'],
      zeilen: [
        ['will + base form', 'spontaneous decisions, promises, offers, predictions based on opinion', 'I\'ll send you the file right away. – I think the market will grow.'],
        ['be going to', 'plans and intentions decided before; predictions based on evidence', 'We\'re going to expand into Germany. – Look at the figures: we\'re going to miss the target.'],
        ['present continuous', 'fixed arrangements with people, time and place', 'We\'re meeting the investors on Friday at 2.'],
        ['present simple', 'timetables, schedules, programs', 'The trade fair opens on May 4.'],
        ['future continuous', 'an action in progress at a future time', 'This time next week, I\'ll be presenting our results in Berlin.'],
        ['future perfect', 'an action completed before a future time (by …)', 'By the end of June, we will have completed the market research.'],
      ],
    },
    merke: 'After **when, as soon as, before, after, until, if** we use the **present** tense, not *will*: *As soon as I receive the figures, I\'ll send you the report.*',
  },
  {
    id: 'kontraste',
    titel: 'Key contrasts',
    tabelle: {
      kopf: ['Contrast', 'Rule of thumb', 'Example'],
      zeilen: [
        ['present simple vs. present continuous', 'permanent/routine vs. temporary/now', 'She *works* in finance. – This month she *is working* on the audit.'],
        ['present perfect vs. past simple', 'unfinished/unstated time vs. finished time', 'We *have hired* three people this year. – We *hired* three people last year.'],
        ['present perfect simple vs. continuous', 'result/how many vs. activity/how long', 'I *have written* four e-mails. – I *have been writing* e-mails all morning.'],
        ['past simple vs. past continuous', 'completed action vs. background in progress', 'The power *went* out while we *were presenting*.'],
        ['will vs. going to', 'decided now vs. decided before', 'OK, I\'*ll call* them. – I\'*m going to call* them after lunch – it\'s on my list.'],
      ],
    },
  },
  {
    id: 'since-for',
    titel: 'since, for, ago',
    tabelle: {
      kopf: ['Word', 'Used with', 'Example'],
      zeilen: [
        ['for', 'a period of time', 'for three years, for six months, for a long time'],
        ['since', 'a point in time', 'since 2019, since March, since I joined the company'],
        ['ago', 'finished time → past simple', 'two years ago, a week ago'],
      ],
    },
    achtung: ['We are working on this project since January.', 'We have been working on this project since January.'],
  },
  {
    id: 'mistakes',
    titel: 'Five typical mistakes of German speakers',
    beispiele: [
      ['I have worked here for five years. (not: I work here since five years.)', 'German "seit" → present perfect + for/since'],
      ['We finished the project last month. (not: We have finished the project last month.)', 'finished time → past simple, even if German uses Perfekt'],
      ['I\'ll call you when I arrive. (not: when I will arrive)', 'time clauses → present tense'],
      ['We need more time. (not: We are needing more time.)', 'state verbs → no continuous'],
      ['How long have you been studying here? (not: How long do you study here?)', 'duration up to now → present perfect (continuous)'],
    ],
  },
  {
    id: 'business',
    titel: 'Tenses in business documents',
    tabelle: {
      kopf: ['Document', 'Main tenses', 'Why'],
      zeilen: [
        ['Company profile', 'present simple, present perfect', 'facts about the company; achievements up to now'],
        ['Status e-mail / progress report', 'present perfect, present continuous, future forms', 'what is done, what is in progress, what comes next'],
        ['Project story / case study', 'past simple, past continuous, past perfect', 'telling what happened in order'],
        ['Project plan / timeline', 'future forms, present simple (schedule)', 'plans, arrangements, deadlines'],
        ['CV / LinkedIn profile', 'past simple (former jobs), present simple (current job)', 'finished vs. current positions'],
      ],
    },
    merke: 'A good status e-mail follows the timeline: **done** (present perfect / past simple with dates) → **in progress** (present continuous) → **next** (going to / will / present continuous) → **request**.',
  },
];

const regel = (id: string) => id;

/* ---------- Practice (worksheet tasks and more) ---------- */

const NAME_TENSE = ['present simple', 'present continuous', 'present perfect', 'present perfect continuous', 'past simple', 'past continuous', 'past perfect', 'future (will)'];
const nameTense = (id: string, satz: string, richtig: string, andere: string[], erklaerung: string, r: string): Aufgabe => ({
  id, typ: 'mc', frage: 'Which tense is used?', angabe: `*${satz}*`, optionen: [richtig, ...andere], loesung: 0, erklaerung, regel: r,
});

const uebungen: Aufgabe[] = [
  // Worksheet 1 – Task 1: name the tense
  nameTense('nt1', 'Spotify has added more than 100 million tracks to its library.', NAME_TENSE[2], [NAME_TENSE[4], NAME_TENSE[3], NAME_TENSE[6]], 'has + past participle = present perfect.', 'present-perfect'),
  nameTense('nt2', 'Our team is analyzing the survey results this week.', NAME_TENSE[1], [NAME_TENSE[0], NAME_TENSE[5], NAME_TENSE[3]], 'is + -ing = present continuous.', 'present-continuous'),
  nameTense('nt3', 'IKEA opened its first store in Sweden in 1958.', NAME_TENSE[4], [NAME_TENSE[2], NAME_TENSE[6], NAME_TENSE[0]], 'Regular verb + -ed with a finished time = past simple.', 'past-simple'),
  nameTense('nt4', 'We had already booked the venue when the client canceled the event.', NAME_TENSE[6], [NAME_TENSE[2], NAME_TENSE[4], NAME_TENSE[5]], 'had + past participle = past perfect.', 'past-perfect'),
  nameTense('nt5', 'The marketing department has been planning the relaunch since January.', NAME_TENSE[3], [NAME_TENSE[2], NAME_TENSE[1], NAME_TENSE[6]], 'has been + -ing = present perfect continuous.', 'present-perfect-continuous'),
  nameTense('nt6', 'Nike sponsors hundreds of professional athletes.', NAME_TENSE[0], [NAME_TENSE[1], NAME_TENSE[4], NAME_TENSE[2]], 'Base form + -s = present simple (a fact).', 'present-simple'),
  nameTense('nt7', 'The CEO was giving an interview when the news broke.', NAME_TENSE[5], [NAME_TENSE[4], NAME_TENSE[1], NAME_TENSE[6]], 'was + -ing = past continuous.', 'past-continuous'),
  nameTense('nt8', 'I think the new product will sell well.', NAME_TENSE[7], [NAME_TENSE[0], NAME_TENSE[1], NAME_TENSE[2]], 'will + base form = future simple (prediction based on opinion).', 'future'),

  // Worksheet 1 – Task 2: verb grid "launch"
  {
    id: 'grid1', typ: 'grid', frage: 'Complete the verb grid for "launch" (subject: they).',
    angabe: 'Write questions with a question mark if you like – punctuation and contractions (*don\'t = do not*) are both accepted.',
    spalten: ['Affirmative', 'Negative', 'Question'],
    zeilen: [
      { label: 'Present simple', zellen: ['they launch', 'they don\'t launch', 'do they launch?'] },
      { label: 'Present continuous', zellen: [['they are launching', 'they\'re launching'], ['they are not launching', 'they aren\'t launching'], ['are they launching']] },
      { label: 'Present perfect', zellen: [['they have launched', 'they\'ve launched'], ['they have not launched', 'they haven\'t launched'], ['have they launched']] },
      { label: 'Past simple', zellen: [['they launched'], ['they did not launch', 'they didn\'t launch'], ['did they launch']] },
    ],
    erklaerung: 'Continuous: be + -ing. Perfect: have + past participle. Past simple: did in negatives and questions, followed by the base form.', regel: regel('system'),
  },
  {
    id: 'grid2', typ: 'grid', frage: 'Complete the verb grid for "launch" (subject: they).',
    spalten: ['Affirmative', 'Negative', 'Question'],
    zeilen: [
      { label: 'Past continuous', zellen: ['they were launching', 'they weren\'t launching', 'were they launching?'] },
      { label: 'Past perfect continuous', zellen: [['they had been launching', 'they\'d been launching'], ['they had not been launching', 'they hadn\'t been launching'], ['had they been launching']] },
      { label: 'Future simple', zellen: [['they will launch', 'they\'ll launch'], ['they will not launch', 'they won\'t launch'], ['will they launch']] },
      { label: 'Future perfect', zellen: [['they will have launched', 'they\'ll have launched'], ['they will not have launched', 'they won\'t have launched'], ['will they have launched']] },
    ],
    erklaerung: 'The first auxiliary carries the time (had/will) and moves before the subject in questions; *not* follows the first auxiliary.', regel: regel('system'),
  },

  // Worksheet 1 – Task 3: fill in the gaps
  {
    id: 'gap1', typ: 'gaps', frage: 'Put the verbs in brackets into the correct tense.',
    text: 'Our company [[was founded]] (found) in 2012. Since then, we [[have opened|\'ve opened]] (open) twelve stores in Austria. At the moment, we [[are expanding|\'re expanding]] (expand) into Germany, and next spring we [[are going to launch|\'re going to launch|will launch|are launching|\'re launching|\'ll launch]] (launch) our first online shop. Last year, our revenue [[rose]] (rise) by 18%.',
    erklaerung: 'was founded – finished time (in 2012), passive · have opened – since then → present perfect · are expanding – at the moment · going to / will / present continuous – future plan · rose – last year → past simple.', regel: regel('business'),
  },
  {
    id: 'gap2', typ: 'gaps', frage: 'Put the verbs in brackets into the correct tense.',
    text: 'When I [[joined]] (join) the team two years ago, we [[had]] (have) only 500 customers. Now we [[serve|are serving|\'re serving]] (serve) more than 4,000. I [[have been working|\'ve been working|have worked|\'ve worked]] (work) as a project assistant since last fall, and I [[am currently preparing|\'m currently preparing]] (currently / prepare) my first product launch.',
    erklaerung: 'joined, had – two years ago → past simple · serve – a fact now → present simple · have been working – since last fall → present perfect (continuous) · am currently preparing – in progress now.', regel: regel('kontraste'),
  },

  // Worksheet 1 – Task 4: signal words
  {
    id: 'sig1', typ: 'kategorien', frage: 'Which tense do these signal words usually go with?',
    kategorien: ['present simple', 'present continuous', 'present perfect', 'past simple'],
    elemente: [['usually', 0], ['every Monday', 0], ['right now', 1], ['at the moment', 1], ['so far', 2], ['yet', 2], ['last year', 3], ['three weeks ago', 3]],
    erklaerung: 'Frequency → present simple · now → present continuous · up to now → present perfect · finished time → past simple.', regel: regel('kontraste'),
  },
  {
    id: 'sig2', typ: 'kategorien', frage: 'Which tense do these signal words usually go with?',
    kategorien: ['present simple', 'present continuous', 'present perfect', 'past simple'],
    elemente: [['never (as a habit)', 0], ['on Fridays', 0], ['currently', 1], ['this week (temporary)', 1], ['already', 2], ['ever', 2], ['in 2019', 3], ['yesterday', 3]],
    erklaerung: 'A point in the past (in 2019, yesterday) needs the past simple; *ever* and *already* connect the past with now.', regel: regel('kontraste'),
  },

  // Worksheet 1 – Task 5: Have you ever …?
  {
    id: 'ever1', typ: 'gaps', frage: 'Complete the networking conversation.',
    text: 'A: [[Have you ever worked]] (you / ever / work) for an international company?\nB: Yes, I [[have]]. I [[did]] (do) an internship at a PR agency in Dublin in 2023.\nA: Really? What [[did you do]] (you / do) there?\nB: I mainly [[wrote]] (write) press releases. I [[have never learned|\'ve never learned|have never learnt|\'ve never learnt|never learned|never learnt]] (never / learn) so much in such a short time!',
    erklaerung: 'Experience question → present perfect; as soon as you give details with a finished time (in 2023, there), switch to the past simple. In the last sentence, both *I\'ve never learned* (life experience up to now) and *I never learned* (during the internship) are correct.', regel: regel('present-perfect'),
  },
  {
    id: 'ever2', typ: 'mc', frage: 'Which answer to "Have you ever given a presentation in English?" is correct?',
    optionen: ['Yes, I have. I gave one at a trade fair last spring.', 'Yes, I have. I have given one at a trade fair last spring.', 'Yes, I did. I have given one at a trade fair last spring.', 'Yes, I gave. I gave one at a trade fair last spring.'],
    loesung: 0, erklaerung: 'Short answer with the same auxiliary (have) – then details with a finished time in the past simple.', regel: regel('present-perfect'),
  },

  // Worksheet 2 style: contrasts (MC)
  {
    id: 'mc1', typ: 'mc', frage: 'Choose the correct sentence.',
    optionen: ['I have worked for this company since 2021.', 'I work for this company since 2021.', 'I am working for this company since 2021.', 'I worked for this company since 2021.'],
    loesung: 0, erklaerung: 'since + point in time and the situation continues → present perfect.', regel: regel('since-for'),
  },
  {
    id: 'mc2', typ: 'mc', frage: 'Choose the correct sentence.',
    optionen: ['We sent the offer to the client last Tuesday.', 'We have sent the offer to the client last Tuesday.', 'We have been sending the offer to the client last Tuesday.', 'We had sent the offer to the client last Tuesday.'],
    loesung: 0, erklaerung: 'last Tuesday = finished time → past simple.', regel: regel('past-simple'),
  },
  {
    id: 'mc3', typ: 'mc', frage: 'Choose the best option.', angabe: '*"Can you help me with the slides?" – "Sure, I ___ you after the meeting."*',
    optionen: ['\'ll help', '\'m helping', 'help', '\'ve helped'],
    loesung: 0, erklaerung: 'An offer or spontaneous decision → will.', regel: regel('future'),
  },
  {
    id: 'mc4', typ: 'mc', frage: 'Choose the best option.', angabe: '*Our sales figures are terrible. We ___ our annual target.*',
    optionen: ['are going to miss', 'miss', 'were missing', 'had missed'],
    loesung: 0, erklaerung: 'A prediction based on present evidence → going to.', regel: regel('future'),
  },
  {
    id: 'mc5', typ: 'mc', frage: 'Choose the best option.', angabe: '*I can\'t come to the workshop on Thursday – I ___ a supplier in Graz.*',
    optionen: ['\'m visiting', 'visit', '\'ll have visited', 'visited'],
    loesung: 0, erklaerung: 'A fixed arrangement in your calendar → present continuous.', regel: regel('future'),
  },
  {
    id: 'mc6', typ: 'mc', frage: 'Which sentence is correct?',
    optionen: ['We need a bigger budget for the campaign.', 'We are needing a bigger budget for the campaign.', 'We have been needing a bigger budget for the campaign.', 'We needing a bigger budget for the campaign.'],
    loesung: 0, erklaerung: '*need* is a state verb – no continuous form.', regel: regel('present-continuous'),
  },
  {
    id: 'mc7', typ: 'mc', frage: 'Which sentence is correct?',
    optionen: ['I\'ll call you as soon as I get the results.', 'I\'ll call you as soon as I will get the results.', 'I call you as soon as I will get the results.', 'I\'m calling you as soon as I got the results.'],
    loesung: 0, erklaerung: 'After *as soon as, when, before, after, until, if* → present tense for the future.', regel: regel('future'),
  },
  {
    id: 'mc8', typ: 'mc', frage: 'Choose the best option.', angabe: '*I ___ e-mails all morning, and I still haven\'t finished.*',
    optionen: ['have been answering', 'have answered', 'answered', 'am answering'],
    loesung: 0, erklaerung: 'Activity with duration up to now (all morning, not finished) → present perfect continuous.', regel: regel('present-perfect-continuous'),
  },
  {
    id: 'mc9', typ: 'mc', frage: 'Choose the best option.', angabe: '*So far this quarter, we ___ 3,500 units.*',
    optionen: ['have sold', 'have been selling', 'sold', 'are selling'],
    loesung: 0, erklaerung: 'A number/result up to now → present perfect simple (not continuous).', regel: regel('present-perfect-continuous'),
  },
  {
    id: 'mc10', typ: 'mc', frage: 'Choose the best option.', angabe: '*By the end of the year, we ___ five new markets.*',
    optionen: ['will have entered', 'will enter', 'are entering', 'enter'],
    loesung: 0, erklaerung: '*by* + future time, completed before that point → future perfect.', regel: regel('future'),
  },
  {
    id: 'mm1', typ: 'mehrfach', frage: 'Which sentences are correct? Choose all that apply.',
    optionen: ['How long have you been working on the report?', 'Two years ago we have moved to a bigger office.', 'This product belongs to our premium range.', 'I am knowing the client very well.', 'We were discussing the budget when the CEO walked in.'],
    loesungen: [0, 2, 4], erklaerung: '*ago* needs the past simple (we moved); *know* is a state verb (I know the client).', regel: regel('mistakes'),
  },

  // Worksheet 2 style: project story (Sydney Opera House)
  {
    id: 'story1', typ: 'gaps', frage: 'Project story: put the verbs into the correct past tense.',
    angabe: 'The Sydney Opera House is a famous example of a project that went far over time and budget.',
    text: 'In 1957, the Danish architect Jørn Utzon [[won]] (win) an international design competition. Construction [[began]] (begin) in 1959. While the builders [[were working]] (work) on the foundations, the engineers still [[did not know|didn\'t know]] (not know) how to build the famous roof shells. By 1966, the costs [[had risen]] (rise) dramatically, and Utzon [[left]] (leave) the project. The building finally [[opened]] (open) in 1973 – ten years later than planned.',
    erklaerung: 'Main events → past simple · background in progress → past continuous · "before another past point" (by 1966) → past perfect.', regel: regel('past-perfect'),
  },
  {
    id: 'story2', typ: 'luecke', frage: 'Choose the correct forms in the project story.',
    text: 'The original budget [was|has been] 7 million Australian dollars. When the building was finished, the project [had cost|has cost|cost had] 102 million. The engineers [had been looking|have been looking] for a solution for four years before they finally [found|had found] one.',
    erklaerung: 'The past perfect (continuous) shows what had happened – or how long something had been going on – before another past event.', regel: regel('past-perfect'),
  },

  // Rewrite with a key word
  {
    id: 'rw1', typ: 'text', frage: 'Rewrite the sentence using the word in brackets. Keep the meaning.',
    angabe: '*I started working here three years ago.* (**for**)\n\nI have …', platzhalter: 'I have …',
    loesungen: ['I have worked here for three years', 'I have been working here for three years', 'I\'ve worked here for three years', 'I\'ve been working here for three years'],
    erklaerung: '*ago* + past simple ↔ present perfect + *for* + period.', regel: regel('since-for'),
  },
  {
    id: 'rw2', typ: 'text', frage: 'Rewrite the sentence using the word in brackets. Keep the meaning.',
    angabe: '*We last updated the website in March.* (**since**)\n\nWe haven\'t …', platzhalter: 'We haven\'t …',
    loesungen: ['We haven\'t updated the website since March', 'We have not updated the website since March'],
    erklaerung: '*last … in March* ↔ *haven\'t … since March*.', regel: regel('since-for'),
  },
  {
    id: 'rw3', typ: 'text', frage: 'Rewrite the sentence using the word in brackets. Keep the meaning.',
    angabe: '*This is the first time I have worked with an influencer.* (**never**)\n\nI have …', platzhalter: 'I have …',
    loesungen: ['I have never worked with an influencer before', 'I\'ve never worked with an influencer before', 'I have never worked with an influencer', 'I\'ve never worked with an influencer'],
    erklaerung: '*the first time* ↔ *never … before* – both with the present perfect.', regel: regel('present-perfect'),
  },
  {
    id: 'rw4', typ: 'text', frage: 'Rewrite the sentence using the word in brackets. Keep the meaning.',
    angabe: '*In the past, the company printed all its catalogs. Now it doesn\'t.* (**used**)\n\nThe company …', platzhalter: 'The company …',
    loesungen: ['The company used to print all its catalogs', 'The company used to print all of its catalogs', 'The company used to print all its catalogues'],
    erklaerung: 'A past habit that is no longer true → used to + base form.', regel: regel('used-to'),
  },

  // Then and now
  {
    id: 'used1', typ: 'luecke', frage: 'Then and now: choose the correct forms.',
    text: 'Twenty years ago, most people [used to buy|were used to buy|use to buy] music on CDs. Streaming services [didn\'t use to|didn\'t used to|don\'t use to] exist. Today, listeners [are used to streaming|used to stream|are used to stream] everything on their phones.',
    erklaerung: '*used to + base form* = past habit; *didn\'t use to* in negatives; *be used to + -ing* = be accustomed to.', regel: regel('used-to'),
  },
  {
    id: 'used2', typ: 'mc', frage: 'Which sentence is NOT correct?',
    optionen: ['Apple would be a computer company.', 'Apple used to be a computer company.', 'Netflix used to send DVDs by mail.', 'Customers would often wait weeks for their DVDs.'],
    loesung: 0, erklaerung: '*would* only works for repeated actions, not for states (be, have, know …).', regel: regel('used-to'),
  },

  // Future forms (worksheet 3 style)
  {
    id: 'fut1', typ: 'zuordnen', frage: 'Match the sentence with the reason for the future form.',
    paare: [
      ['The trade fair opens on May 4.', 'timetable'],
      ['We\'re meeting the investors on Friday.', 'fixed arrangement'],
      ['We\'re going to hire two new designers.', 'plan decided before'],
      ['I\'ll forward you the e-mail right now.', 'spontaneous decision'],
      ['By June, we\'ll have finished the tests.', 'completed before a future time'],
    ],
    erklaerung: 'The choice of future form depends on how the speaker sees the event.', regel: regel('future'),
  },
  {
    id: 'fut2', typ: 'gaps', frage: 'Status update from a project plan: complete with a suitable future form.',
    text: 'Our timeline is clear: the ad test [[starts|will start|is starting]] (start) on May 6 – it\'s in the schedule. We [[are going to present|\'re going to present|are presenting|\'re presenting|will present|\'ll present]] (present) the results to the board on May 28. By the launch date, we [[will have trained|\'ll have trained]] (train) all sales staff.',
    erklaerung: 'Schedule → present simple (also will/present continuous) · plan/arrangement → going to or present continuous · by + future time → future perfect.', regel: regel('future'),
  },
  {
    id: 'ord1', typ: 'reihenfolge', frage: 'Put the parts of a status e-mail in a logical order.',
    elemente: [
      'Subject: Project LOOP – status update (week 15)',
      'Dear Ms. Bennett,',
      'We have completed the market research and analyzed 1,200 responses.',
      'We are currently finalizing the campaign visuals.',
      'Next week, we are going to start the ad test.',
      'Could you please approve the revised budget by Friday?',
      'Best regards,',
    ],
    erklaerung: 'Done (present perfect) → in progress (present continuous) → next steps (future) → request.', regel: regel('business'),
  },
];

/* ---------- Drill: tense contrasts ---------- */

const l = (id: string, text: string, erklaerung: string, r: string): Aufgabe => ({ id, typ: 'luecke', frage: 'Choose the correct form.', text, erklaerung, regel: r });

const training: Aufgabe[] = [
  l('t01', 'Our team [is working|works] on the new campaign at the moment.', 'at the moment → present continuous.', 'present-continuous'),
  l('t02', 'The CEO usually [travels|is traveling] to New York twice a year.', 'usually / twice a year → routine → present simple.', 'present-simple'),
  l('t03', 'We [launched|have launched] the app in March 2024.', 'in March 2024 = finished time → past simple.', 'past-simple'),
  l('t04', 'Sales [have increased|increased] by 15% so far this year.', 'so far this year → present perfect.', 'present-perfect'),
  l('t05', 'I [have known|know|am knowing] our main supplier since 2019.', 'since + state verb (know) → present perfect simple.', 'since-for'),
  l('t06', 'She [has been working|is working|works] here for six years.', 'for + period up to now → present perfect continuous.', 'present-perfect-continuous'),
  l('t07', 'This product [belongs|is belonging] to our premium range.', 'belong is a state verb → no continuous.', 'present-continuous'),
  l('t08', 'We [need|are needing] more data before we decide.', 'need is a state verb → no continuous.', 'present-continuous'),
  l('t09', 'When the client called, I [was still preparing|still prepared|have still prepared] the presentation, so I asked her to call back later.', 'background action interrupted → past continuous.', 'past-continuous'),
  l('t10', 'By the time the agency delivered the designs, we [had already printed|already printed|have already printed] the brochures.', 'earlier past action → past perfect.', 'past-perfect'),
  l('t11', 'Spotify [started|has started] in Sweden in 2006.', 'in 2006 → past simple.', 'past-simple'),
  l('t12', 'Look at these figures – with only two weeks left, we [are going to miss|miss|have been missing] our target.', 'prediction based on evidence → going to.', 'future'),
  l('t13', 'It\'s decided: next year we [are going to open|will have opened|open] an office in Munich.', 'a plan decided before → going to.', 'future'),
  l('t14', '"The phone is ringing." – "Don\'t worry, [I\'ll get|I\'m getting|I get] it."', 'spontaneous decision → will.', 'future'),
  l('t15', 'We [are meeting|meet] the client at 10 a.m. tomorrow – it\'s in my calendar.', 'fixed arrangement → present continuous.', 'future'),
  l('t17', 'By the end of June, we [will have completed|will be completing|complete] the market research.', 'by + future time, completed → future perfect.', 'future'),
  l('t18', 'This time next week, I [will be presenting|present|will have presented] our results in Berlin.', 'in progress at a future time → future continuous.', 'future'),
  l('t19', 'When I was a trainee, I [used to write|use to write|was used to write] all the meeting minutes.', 'past habit → used to + base form.', 'used-to'),
  l('t20', 'We [didn\'t use to|didn\'t used to|don\'t use to] have a marketing team.', 'negative: didn\'t use to (without -d).', 'used-to'),
  l('t21', 'I\'ve worked here [since|for|from] 2021.', 'point in time → since.', 'since-for'),
  l('t22', 'We\'ve been waiting for the approval [for|since|during] three weeks.', 'period → for.', 'since-for'),
  l('t23', '[How long have you worked|How long do you work|How long are you working] for this company?', 'duration up to now → present perfect.', 'mistakes'),
  l('t24', 'I [haven\'t finished|don\'t finish|am not finishing] the report yet.', 'yet → present perfect.', 'present-perfect'),
  l('t25', '[Did you send|Have you sent] the invoice yesterday?', 'yesterday → past simple.', 'past-simple'),
  l('t26', 'LEGO [has made|made|is making] plastic bricks since 1949.', 'since → present perfect.', 'since-for'),
  l('t28', 'Last quarter, our revenue [rose|has risen|rises] by 8%.', 'last quarter → past simple.', 'past-simple'),
  l('t29', 'I [have never worked|am never working|never work] with an influencer before.', 'experience up to now → present perfect.', 'present-perfect'),
  l('t30', 'The designers [were still working|still worked|still work] on the logo when the client changed the brief.', 'in progress when interrupted → past continuous.', 'past-continuous'),
  l('t31', 'The project [had been running|has been running|is running] for two years before it finally made a profit.', 'duration before a past event → past perfect continuous.', 'past-perfect'),
  l('t32', 'The sales team [has been calling|calls|called] customers all morning – they look exhausted.', 'activity up to now with a visible result → present perfect continuous.', 'present-perfect-continuous'),
  l('t33', 'I [am thinking|think] about changing the supplier, but I haven\'t decided yet.', 'think = consider → continuous possible.', 'present-continuous'),
  l('t34', 'I [think|am thinking] this slogan is too long.', 'think = opinion → state verb, present simple.', 'present-continuous'),
  l('t35', 'Online prices [are rising|rise|have risen] at the moment.', 'at the moment, changing trend → present continuous.', 'present-continuous'),
  l('t36', 'Most customers [compare|are comparing] prices online before they buy.', 'general truth → present simple.', 'present-simple'),
  l('t37', 'Apple [releases|is releasing] a new iPhone every September.', 'every September → routine → present simple.', 'present-simple'),
  l('t39', 'If the test results are positive, we [will launch|launch|are launching] the product in June.', 'main clause of a first conditional → will.', 'future'),
  l('t40', 'As soon as I [receive|will receive|received] the figures, I\'ll send you the report.', 'time clause → present simple.', 'future'),
  l('t41', 'Before the 2020 campaign, we [had never seen|have never seen|never see] such high demand.', 'before a past point → past perfect.', 'past-perfect'),
  l('t42', 'Once the client [had approved|has approved|approves] the budget, we started production.', 'first approved, then started → past perfect.', 'past-perfect'),
  l('t43', 'Nike [has sponsored|sponsors|sponsored] athletes for decades.', 'for decades up to now → present perfect.', 'since-for'),
  l('t44', 'Starbucks [opened|has opened|opens] its first store in Seattle in 1971.', 'in 1971 → past simple.', 'past-simple'),
  l('t45', 'Up to now, we [have received|received|receive] 240 survey responses.', 'up to now → present perfect.', 'present-perfect'),
  l('t46', 'Sorry I\'m late. [Have you been waiting|Do you wait|Are you waiting] long?', 'duration up to now → present perfect continuous.', 'present-perfect-continuous'),
  l('t47', 'I [am staying|stay] at a hotel near the office this week while my apartment is being renovated.', 'temporary situation → present continuous.', 'present-continuous'),
  l('t48', 'She [works|is working] in the finance department – she\'s been there for years.', 'permanent situation → present simple.', 'present-simple'),
  l('t50', 'Two years ago, we [didn\'t have|haven\'t had|don\'t have] an online shop.', 'ago → past simple.', 'past-simple'),
  l('t51', 'When did you [start|started|have started] your internship?', 'did + base form.', 'past-simple'),
  l('t52', 'I think we [will need|are needing|needed] more staff next year.', 'prediction based on opinion (I think) → will.', 'future'),
  l('t53', 'I promise I [will send|send|sent] you the slides tonight.', 'promise → will.', 'future'),
  l('t54', 'I can\'t meet on Friday – I [am flying|have flown|will have flown] to Madrid that morning.', 'arrangement → present continuous.', 'future'),
  l('t55', 'By 2030, the company [will have reduced|reduces|is reducing] its emissions by 50%.', 'by + future time → future perfect.', 'future'),
  l('t56', 'The figures [didn\'t look|haven\'t looked|don\'t look] good last year.', 'last year → past simple.', 'past-simple'),
  l('t57', 'I [have been trying|try|tried] to reach the supplier since 9 a.m.', 'since + activity up to now → present perfect continuous.', 'present-perfect-continuous'),
  l('t58', 'How many units [have we sold|did we sell|do we sell] so far this month?', 'so far this month → present perfect.', 'present-perfect'),
  l('t59', 'The campaign was a success because we [had tested|have tested|test] it carefully beforehand.', 'earlier past action → past perfect.', 'past-perfect'),
  l('t60', 'Before Instagram became popular, brands [used to rely|use to rely|were used to rely] on print ads.', 'past habit → used to + base form.', 'used-to'),
  l('t61', 'While I [was waiting|am waiting|have waited] for the train, I checked the presentation one more time.', 'while + action in progress → past continuous.', 'past-continuous'),
  l('t62', 'We [have just signed|just have signed|have signed just] the contract with our new distributor.', 'just goes between have and the past participle.', 'present-perfect'),
  l('t63', 'Our competitor [has already launched|had already launched|already launches] a similar product, so we need to act fast.', 'result relevant now (so we need to act) → present perfect.', 'present-perfect'),
  l('t64', 'I [will call|call|am calling] you when I [arrive|will arrive|am arriving] at the airport.', 'main clause will + time clause present.', 'future'),
];

/* ---------- Proofreading texts ---------- */

const korrektur: AufgabeFehler[] = [
  {
    id: 'k1', typ: 'fehler', frage: 'Status e-mail: find the 8 tense mistakes.',
    text: 'Dear Ms. Bennett, I am writing to update you on Project LOOP. We {finish|finished|in February = finished time → past simple} the market research in February. Since then, we {are receiving|have received|since then = result up to now → present perfect} 1,200 pre-orders. At the moment, the design team {works|is working|at the moment → present continuous} on the key visuals. Unfortunately, our influencer partner {has canceled|canceled|last week = finished time → past simple} last week, so we {look|are looking|temporary activity now → present continuous} for a replacement. We know the agency well because we {work|have worked|since 2022 → present perfect} with them since 2022. The ad test will start on May 6 as planned. I will send you the final budget as soon as I {will get|get|time clause after as soon as → present simple} the figures from finance. If you {will have|have|if-clause → present simple} any questions, please let me know. Best regards, Julia',
    erklaerung: 'In a status e-mail: done → present perfect/past simple, in progress → present continuous, plans → future forms; after *as soon as/if* → present tense.', regel: regel('business'),
  },
  {
    id: 'k2', typ: 'fehler', frage: 'Company profile: find the 6 tense mistakes.',
    text: 'GreenThread is a sustainable fashion brand from Linz. Two friends {have founded|founded|in 2016 = finished time → past simple} the company in 2016. Since then, GreenThread {grew|has grown|since then → present perfect} to 45 employees. Today the company {sold|sells|today, permanent fact → present simple} its products in eight countries and {is owning|owns|own is a state verb} three flagship stores. Every collection {is containing|contains|contain is a state verb} only recycled materials. At the moment, the team {develops|is developing|at the moment → present continuous} a new line of outdoor jackets.',
    erklaerung: 'Company profiles use the present simple for facts, the past simple for the history and the present perfect for achievements up to now.', regel: regel('business'),
  },
  {
    id: 'k3', typ: 'fehler', frage: 'Project story: find the 6 tense mistakes.',
    text: 'Last year our team {has organized|organized|last year → past simple} a pop-up store in Vienna. We {were planning|had been planning|duration before a past event → past perfect continuous} the event for three months before it finally opened. On the first day, while we {decorate|were decorating|background action in a past story → past continuous} the shop window, the first customers already came in. By noon we {sold|had sold|before another past point (by noon) → past perfect} half of our stock. Unfortunately, it {is starting|started|past story → past simple} to rain in the afternoon, so fewer people came. In the end, the event {has been|was|finished event → past simple} a big success.',
    erklaerung: 'Stories: past simple for the main events, past continuous for background, past perfect for what happened before.', regel: regel('past-perfect'),
  },
  {
    id: 'k4', typ: 'fehler', frage: 'LinkedIn post: find the 6 tense mistakes.',
    text: 'Exciting news! After two years at BrightAds, I {started|am starting|next month = future arrangement → present continuous} a new position as Junior Brand Manager next month. I {work|have worked|duration up to now → present perfect} at BrightAds since 2024, and I have learned so much. Last year I {have managed|managed|last year → past simple} my first campaign. Before I joined BrightAds, I {have never written|had never written|before a past event → past perfect} a media plan. I {am believing|believe|believe is a state verb} that great teams make great campaigns. Thank you to everyone who {had supported|has supported|support up to now → present perfect, not past perfect} me on this journey!',
    erklaerung: 'Personal updates combine many tenses – check each verb against its time expression.', regel: regel('kontraste'),
  },
];

export const tenses: Kapitel = {
  id: 'tenses',
  titel: 'Tenses',
  kurz: 'The 12 tenses, contrasts, future forms, tenses in business documents',
  abzeichen: { symbol: '⏳', name: 'Time Master' },
  lernziel: 'You can form all twelve tenses, choose the right tense for the situation, avoid typical German-speaker mistakes and use tenses confidently in status e-mails, reports and company profiles.',
  abschnitte,
  uebungen,
  training: {
    titel: 'Tense drill',
    info: 'tense contrasts',
    text: 'Each task tests one typical contrast – simple vs. continuous, present perfect vs. past simple, future forms.',
    pool: training,
  },
  korrektur,
  korrekturHinweis: 'Tap every verb form that is in the wrong tense.',
  schreibaufgabe: 'status-email',
  schreibHinweis: 'The **status e-mail** is the text type where tenses matter most: what is **done** (present perfect / past simple), what is **in progress** (present continuous) and what comes **next** (future forms).',
  testMinuten: 12,
  test: () => mischen([
    ...auswahl(training, 6),
    ...auswahl(uebungen, 6),
    ...auswahl(korrektur, 1),
  ]),
};
