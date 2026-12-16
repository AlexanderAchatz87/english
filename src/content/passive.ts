import type { Abschnitt, Aufgabe, AufgabeFehler, Kapitel, Schreibaufgabe } from '../types';
import { fehler, gaps, mc, standardTest, text, wahl } from './helfer';

// Chapter "The Passive" – based on Worksheet 1 "Passive Forms – Active/Passive · Reports and E-mails".

const abschnitte: Abschnitt[] = [
  {
    id: 'warum',
    titel: 'Active or passive?',
    text: 'In an **active** sentence, the subject *does* the action. In a **passive** sentence, the subject *receives* the action.\n\nWe use the passive when\n– the action or the result is more important than the person who does it\n– the doer is unknown, obvious or unimportant\n– we want to sound neutral and objective (reports, processes, official e-mails)\n– we want to avoid blaming someone: *Mistakes were made.*',
    beispiele: [
      ['Active: Our team **launched** the campaign in May.', 'focus on the team'],
      ['Passive: The campaign **was launched** in May.', 'focus on the campaign'],
      ['Passive with agent: The campaign was launched **by an external agency**.', 'by + agent only if it is important'],
    ],
    merke: 'Passive = a form of **be** + **past participle** (third column: *approved, written, sent*). The tense is shown by *be*.',
  },
  {
    id: 'formen',
    titel: 'Passive forms in all tenses',
    tabelle: {
      kopf: ['Tense', 'Active', 'Passive'],
      zeilen: [
        ['Present simple', 'They approve the budget.', 'The budget **is approved**.'],
        ['Present continuous', 'They are approving the budget.', 'The budget **is being approved**.'],
        ['Past simple', 'They approved the budget.', 'The budget **was approved**.'],
        ['Past continuous', 'They were approving the budget.', 'The budget **was being approved**.'],
        ['Present perfect', 'They have approved the budget.', 'The budget **has been approved**.'],
        ['Past perfect', 'They had approved the budget.', 'The budget **had been approved**.'],
        ['Future (will)', 'They will approve the budget.', 'The budget **will be approved**.'],
        ['going to', 'They are going to approve the budget.', 'The budget **is going to be approved**.'],
        ['Modal verbs', 'They must/can/should approve the budget.', 'The budget **must/can/should be approved**.'],
        ['Future perfect', 'They will have approved the budget.', 'The budget **will have been approved**.'],
      ],
    },
    achtung: ['The report was wrote by the intern.', 'The report was written by the intern.'],
  },
  {
    id: 'umformen',
    titel: 'From active to passive in three steps',
    text: '1. The **object** of the active sentence becomes the **subject** of the passive sentence.\n2. Use **be** in the same tense as the active verb + **past participle**.\n3. Add **by + agent** only if the agent is important or new information.',
    beispiele: [
      ['Our designer created the new logo. → The new logo **was created** by our designer.', 'past simple → was + past participle'],
      ['Someone has stolen the prototype. → The prototype **has been stolen**.', '"someone" is left out'],
      ['They will send the invoices tomorrow. → The invoices **will be sent** tomorrow.', 'subject "they" = unimportant'],
    ],
    merke: 'Only verbs with an object can be made passive. *The prices rose* cannot become passive. Verbs with two objects have two passives: *The client was sent the offer.* / *The offer was sent to the client.*',
  },
  {
    id: 'reporting',
    titel: 'Reporting passive: It is said that …',
    text: 'In reports and news, we often use the passive with verbs like **say, believe, expect, report, think, estimate, know**. There are two patterns:',
    tabelle: {
      kopf: ['Pattern', 'Example'],
      zeilen: [
        ['It + passive + that-clause', '**It is expected that** sales will rise by 5%.'],
        ['Subject + passive + to-infinitive', 'Sales **are expected to rise** by 5%.'],
        ['… + to have + past participle (past)', 'The company **is said to have lost** 2 million euros last year.'],
      ],
    },
    merke: 'The reporting passive sounds objective and careful – ideal when you are not 100% sure or do not want to name your source.',
  },
  {
    id: 'causative',
    titel: 'have/get something done',
    text: 'We use **have/get + object + past participle** when we arrange for someone else to do something for us (a service).\n\n*get* is a little more informal than *have*.',
    beispiele: [
      ['We **had our website redesigned** last year.', 'an agency did it for us'],
      ['You should **get the contract checked** by a lawyer.', 'arrange for an expert'],
      ['I\'m **having the brochures printed** this week.', 'continuous: in progress'],
    ],
    achtung: ['We had redesigned our website by an agency.', 'We had our website redesigned by an agency.'],
  },
  {
    id: 'stil',
    titel: 'The passive in business writing',
    tabelle: {
      kopf: ['Text type', 'Typical use', 'Example'],
      zeilen: [
        ['Report / minutes', 'objective, focus on results', '*It was decided that the launch will be postponed.*'],
        ['Process description', 'steps, the doer is not important', '*The bottles are filled, sealed and labeled.*'],
        ['Formal e-mail', 'polite, indirect, avoids blame', '*Your order has been dispatched.* / *The invoice was not paid on time.*'],
        ['Notices and rules', 'impersonal', '*Visitors are requested to sign in at reception.*'],
      ],
    },
    merke: 'Don\'t overuse it: in e-mails and presentations the **active** voice is usually clearer and more direct. Use the passive on purpose – for focus, objectivity or politeness.',
  },
  {
    id: 'prozess',
    titel: 'Describing a process',
    text: 'Process descriptions use the **present simple passive** and **sequencing words**.\n\n**Sequencing:** first, first of all, then, next, after that, once …, as soon as …, before/after -ing, finally\n\n**Useful verbs:** collect, check, approve, sign, send, store, process, analyze, test, pack, deliver, invoice',
    beispiele: [
      ['First, the order **is checked** by the sales team.', 'step 1'],
      ['Once it **has been approved**, it **is forwarded** to the warehouse.', 'present perfect passive in a time clause'],
      ['Finally, the goods **are packed** and **delivered** within 48 hours.', 'be is not repeated'],
    ],
  },
];

const uebungen: Aufgabe[] = [
  // Worksheet task 1: active or passive?
  {
    id: 'ap1', typ: 'kategorien', frage: 'Active or passive? Sort the sentences.',
    kategorien: ['active', 'passive'],
    elemente: [
      ['The new app was developed in Graz.', 1], ['Our customers love the new design.', 0], ['The figures are being checked right now.', 1],
      ['We have hired two new designers.', 0], ['The meeting has been postponed.', 1], ['The CEO will present the results.', 0],
      ['All invoices must be paid within 30 days.', 1], ['Sales rose by 8% last year.', 0],
    ],
    erklaerung: 'Passive = be + past participle. *Sales rose* is active – *rise* has no object.', regel: 'warum',
  },
  mc('ap2', 'Which sentence is passive?', ['The samples were sent to the lab yesterday.', 'The lab sent the samples yesterday.', 'The samples arrived at the lab yesterday.', 'The lab has received the samples.'], 'were + past participle (sent) = past simple passive.', 'warum'),
  // Worksheet task 2: passive grid "approve"
  {
    id: 'grid1', typ: 'grid', frage: 'Complete the passive forms of "approve" (subject: the budget).',
    angabe: 'Write complete forms, e.g. *the budget is approved*. Contractions are accepted.',
    spalten: ['Affirmative', 'Negative', 'Question'],
    zeilen: [
      { label: 'Present simple', zellen: ['the budget is approved', 'the budget isn\'t approved', 'is the budget approved?'] },
      { label: 'Past simple', zellen: [['the budget was approved'], ['the budget was not approved', 'the budget wasn\'t approved'], ['was the budget approved']] },
      { label: 'Present perfect', zellen: [['the budget has been approved', 'the budget\'s been approved'], ['the budget has not been approved', 'the budget hasn\'t been approved'], ['has the budget been approved']] },
      { label: 'Future (will)', zellen: [['the budget will be approved', 'the budget\'ll be approved'], ['the budget will not be approved', 'the budget won\'t be approved'], ['will the budget be approved']] },
    ],
    erklaerung: 'Only *be* changes; the past participle *approved* stays the same. In questions, the first auxiliary goes before the subject.', regel: 'formen',
  },
  {
    id: 'grid2', typ: 'grid', frage: 'Complete the passive forms of "approve" (subject: the budget).',
    spalten: ['Affirmative', 'Negative', 'Question'],
    zeilen: [
      { label: 'Present continuous', zellen: ['the budget is being approved', 'the budget isn\'t being approved', 'is the budget being approved?'] },
      { label: 'Past perfect', zellen: [['the budget had been approved'], ['the budget had not been approved', 'the budget hadn\'t been approved'], ['had the budget been approved']] },
      { label: 'Modal: must', zellen: [['the budget must be approved'], ['the budget must not be approved', 'the budget mustn\'t be approved'], ['must the budget be approved']] },
      { label: 'going to', zellen: [['the budget is going to be approved', 'the budget\'s going to be approved'], ['the budget is not going to be approved', 'the budget isn\'t going to be approved'], ['is the budget going to be approved']] },
    ],
    erklaerung: 'Continuous passive: being + past participle. Modal passive: modal + be + past participle.', regel: 'formen',
  },
  // Worksheet task 3: active → passive
  text('rw1', 'Rewrite the sentence in the passive. Leave out the agent.', '*Someone has hacked our Instagram account.*', ['Our Instagram account has been hacked', 'Our Instagram account\'s been hacked'], 'present perfect → has been + past participle; "someone" is left out.', 'umformen', 'Our Instagram account …'),
  text('rw2', 'Rewrite the sentence in the passive. Leave out the agent.', '*They are renovating the showroom this month.*', ['The showroom is being renovated this month'], 'present continuous → is being + past participle.', 'umformen', 'The showroom …'),
  text('rw3', 'Rewrite the sentence in the passive. Leave out the agent.', '*We will deliver your order within 48 hours.*', ['Your order will be delivered within 48 hours'], 'will → will be + past participle.', 'umformen', 'Your order …'),
  text('rw4', 'Rewrite the sentence in the passive. Keep the agent.', '*An external agency wrote the press release.*', ['The press release was written by an external agency'], 'past simple → was + past participle; by + agent.', 'umformen', 'The press release …'),
  text('rw5', 'Rewrite the sentence in the passive. Leave out the agent.', '*You must sign the contract before the start date.*', ['The contract must be signed before the start date', 'The contract has to be signed before the start date'], 'modal + be + past participle.', 'umformen', 'The contract …'),
  text('rw6', 'Rewrite the sentence in the passive. Leave out the agent.', '*They had already shipped the goods when the customer canceled the order.*', ['The goods had already been shipped when the customer canceled the order', 'The goods had already been shipped when the customer cancelled the order'], 'past perfect → had been + past participle. The second clause stays active.', 'umformen', 'The goods …'),
  gaps('g1', 'Put the verbs into the correct passive form.', 'Our new energy drink [[is produced]] (produce) in Austria. Since last year, more than two million cans [[have been sold]] (sell). At the moment, a new sugar-free version [[is being tested]] (test). It [[will be launched|is going to be launched|is being launched]] (launch) next spring.', 'present simple → is produced · since → have been sold · at the moment → is being tested · future → will be launched.', 'formen'),
  gaps('g2', 'Put the verbs into the correct passive form.', 'The campaign [[was created]] (create) by a small agency in 2024. Before it [[was published]] (publish), it [[had been tested|was tested]] (test) with 300 customers. The results [[were presented]] (present) to the board in May.', 'Past events → past simple passive; before another past event → past perfect passive.', 'formen'),
  // Reporting passive
  wahl('rp1', 'Sales [are expected to rise|are expected rising|expect to rise] by 5% next year.', 'subject + passive + to-infinitive.', 'reporting'),
  wahl('rp2', '[It is believed|It believes|It is believing] that the merger will create 300 jobs.', 'It + passive + that-clause.', 'reporting'),
  text('rp3', 'Rewrite the sentence starting with the words given.', '*People say that the company lost two million euros last year.*\n\nThe company is said …', ['The company is said to have lost two million euros last year'], 'Past event → to have + past participle.', 'reporting', 'The company is said …'),
  text('rp4', 'Rewrite the sentence starting with the words given.', '*Experts estimate that the market will grow by 12%.*\n\nThe market is estimated …', ['The market is estimated to grow by 12%'], 'subject + is estimated + to-infinitive.', 'reporting', 'The market is estimated …'),
  // have/get something done
  mc('cs1', 'Which sentence means that an agency did the work for us?', ['We had our logo redesigned.', 'We redesigned our logo.', 'We had redesigned our logo.', 'Our logo had redesigned.'], 'have + object + past participle = someone else did it for us.', 'causative'),
  text('cs2', 'Complete with have/get something done.', '*A printing company is printing our flyers this week.*\n\nWe are …', ['We are having our flyers printed this week', 'We are getting our flyers printed this week'], 'are having + object + past participle.', 'causative', 'We are …'),
  wahl('cs3', 'You should [get your presentation checked|get checked your presentation|get your presentation check] by a native speaker.', 'get + object + past participle.', 'causative'),
  // Process
  {
    id: 'pr1', typ: 'reihenfolge', frage: 'Put the steps of the order process in a logical order.',
    elemente: [
      'First, the order is received by the online shop.',
      'Then the payment is checked.',
      'After that, the goods are picked and packed in the warehouse.',
      'Next, the parcel is handed over to the delivery service.',
      'Finally, the invoice is sent to the customer by e-mail.',
    ],
    erklaerung: 'Process descriptions: present simple passive + sequencing words (first, then, after that, next, finally).', regel: 'prozess',
  },
  gaps('pr2', 'Describe the approval process. Use the present simple passive.', 'First, a project proposal [[is written]] (write) by the project manager. Then it [[is reviewed]] (review) by the finance department. If any changes [[are needed]] (need), the proposal [[is sent]] (send) back. Once it [[has been approved|is approved]] (approve), the budget [[is released]] (release).', 'Each step uses is/are + past participle; after once → present perfect passive (or present simple).', 'prozess'),
  mc('st1', 'Which sentence is the most suitable for an official e-mail to a customer?', ['Your order has been dispatched and will be delivered on Friday.', 'We have dispatched your order and our driver Mike will deliver it on Friday.', 'Mike dispatched your order and somebody will bring it on Friday.', 'Your order dispatched and delivers on Friday.'], 'The passive keeps the focus on the customer\'s order and sounds professional.', 'stil'),
  mc('st2', 'Which sentence avoids blaming a person?', ['A mistake was made in the calculation.', 'Tom made a mistake in the calculation.', 'Tom has made a mistake in the calculation.', 'The calculation made a mistake.'], 'The passive without agent is neutral and diplomatic.', 'stil'),
  {
    id: 'pp1', typ: 'zuordnen', frage: 'Match the base form with the past participle.',
    paare: [['write', 'written'], ['send', 'sent'], ['choose', 'chosen'], ['pay', 'paid'], ['give', 'given'], ['make', 'made']],
    erklaerung: 'Irregular past participles must be learned – they are the key to correct passive forms.', regel: 'formen',
  },
];

const pool: Aufgabe[] = [
  wahl('t01', 'The new product [was launched|was launch|launched] last month.', 'past simple passive: was + past participle.', 'formen'),
  wahl('t02', 'The offer [has been accepted|has accepted|has being accepted] by the client.', 'present perfect passive: has been + past participle.', 'formen'),
  wahl('t03', 'The figures [are being checked|are checking|are been checked] at the moment.', 'present continuous passive: are being + past participle.', 'formen'),
  wahl('t04', 'The invoice [will be sent|will sent|will be send] tomorrow.', 'will be + past participle.', 'formen'),
  wahl('t05', 'All visitors [must be registered|must registered|must be register] at reception.', 'modal + be + past participle.', 'formen'),
  wahl('t06', 'The report [was written|was wrote|was writed] by our intern.', 'write – wrote – written.', 'formen'),
  wahl('t07', 'The decision [had been made|had made|has been made] before the meeting started.', 'before a past event → past perfect passive.', 'formen'),
  wahl('t08', 'The prices [rose|were risen|were rose] by 4% in 2025.', 'rise has no object → no passive.', 'umformen'),
  wahl('t09', 'Our products [are sold|are sell|sold] in 20 countries.', 'present simple passive.', 'formen'),
  wahl('t10', 'The meeting [has been postponed|has postponed|is postponing] until next week.', 'The meeting doesn\'t postpone itself → passive.', 'warum'),
  wahl('t11', 'The new website [is going to be launched|is going to launched|is going to be launch] in June.', 'going to be + past participle.', 'formen'),
  wahl('t12', 'English [is spoken|is speaking|speaks] at all our locations.', 'present simple passive.', 'formen'),
  wahl('t13', 'Sales [are expected to increase|are expecting to increase|expect to increase] in the fourth quarter.', 'reporting passive: be expected to.', 'reporting'),
  wahl('t14', '[It is said|It says|It is saying] that the CEO will resign.', 'It is said that …', 'reporting'),
  wahl('t15', 'The company is thought [to have made|to make|having made] a loss last year.', 'past event → to have + past participle.', 'reporting'),
  wahl('t16', 'We [had our offices cleaned|had cleaned our offices|our offices had cleaned] by an external company.', 'have + object + past participle.', 'causative'),
  wahl('t17', 'I need to [get my laptop repaired|get repaired my laptop|get my laptop repair] before the trip.', 'get + object + past participle.', 'causative'),
  wahl('t18', 'The parcels [were being loaded|were loading|were be loaded] when the truck arrived.', 'past continuous passive: were being + past participle.', 'formen'),
  wahl('t19', 'By the end of the year, 10,000 units [will have been sold|will have sold|will been sold].', 'future perfect passive.', 'formen'),
  wahl('t20', 'The samples [should be stored|should store|should stored] at 4 °C.', 'modal passive.', 'formen'),
  wahl('t21', 'The contract [was signed|signed|has signed] on March 3.', 'past simple passive with a date.', 'formen'),
  wahl('t22', 'Our employees [are trained|are train|train] every six months.', 'present simple passive.', 'formen'),
  wahl('t23', 'The goods [were delivered|delivered|were deliver] to the wrong address.', 'The goods don\'t deliver themselves → passive.', 'warum'),
  wahl('t24', 'The survey results [have not been analyzed|have not analyzed|are not analyze] yet.', 'yet → present perfect passive.', 'formen'),
  wahl('t25', '[Was the order confirmed|Did the order confirmed|Was the order confirm] by e-mail?', 'question: Was + subject + past participle.', 'formen'),
  wahl('t26', 'The logo [was designed by|was designed from|designed by] a student.', 'agent with by.', 'umformen'),
  wahl('t27', 'Yesterday, the client [was sent|was send|were sent] a new offer by our sales team.', 'two objects: the client was sent the offer.', 'umformen'),
  wahl('t28', 'Each application [is checked|checks|is checking] by two members of staff.', 'present simple passive in a process.', 'prozess'),
  wahl('t29', 'Once the order [has been approved|has approved|is approving], it is forwarded to the warehouse.', 'time clause: present perfect passive.', 'prozess'),
  wahl('t30', 'The bottles are filled, sealed and [labeled|are label|labeling].', 'be is not repeated: are filled, sealed and labeled.', 'prozess'),
  wahl('t31', 'Mistakes [were made|were maked|made] in the last report.', 'make – made – made.', 'stil'),
  wahl('t32', 'The building [is being renovated|is renovating|is been renovated], so the entrance is closed.', 'in progress now → is being + past participle.', 'formen'),
  wahl('t33', 'The product [was chosen|was choosed|chose] as "Product of the Year".', 'choose – chose – chosen.', 'formen'),
  wahl('t34', 'The data [is stored|stores|is storing] on servers in the EU.', 'present simple passive.', 'formen'),
  wahl('t35', 'The new manager [is known|knows|is knowing] to be very demanding.', 'reporting passive: be known to.', 'reporting'),
  wahl('t36', 'The guests [will be met|will meet|will be meet] at the airport by our driver.', 'will be + past participle.', 'formen'),
  wahl('t37', 'A new branch [was opened|has been opened|is opened] in Linz in 2023.', 'in 2023 = finished time → past simple passive.', 'formen'),
  wahl('t38', 'The machine [can be controlled|can controlled|can be control] via an app.', 'modal passive.', 'formen'),
  wahl('t39', 'The problem [happened|was happened|has been happened] during the update.', 'happen has no object → no passive.', 'umformen'),
  wahl('t40', 'Our profits [are estimated to be|are estimating to be|estimate to be] 15% higher than last year.', 'reporting passive.', 'reporting'),
  wahl('t41', 'We\'re [having the brochures printed|having printed the brochures|printing the brochures by a printer] this week.', 'have + object + past participle.', 'causative'),
  wahl('t42', 'The figures [were given|were gave|were give] to the journalists in advance.', 'give – gave – given.', 'formen'),
];

const korrektur: AufgabeFehler[] = [
  fehler('k1', 'Customer e-mail: find the 6 mistakes.', 'Dear Mr. Lang, thank you for your order. We are pleased to inform you that your goods {was|were|plural subject (goods) → were} shipped yesterday. The parcel {is been|is being|continuous passive: is being + past participle} delivered by DPD and should {arrived|arrive|after should → base form (or: should be delivered)} on Thursday. Unfortunately, one item {has not be|has not been|present perfect passive: has been} included because it {is sell|is sold|passive: be + past participle (sold)} out. It will be {send|sent|past participle of send: sent} to you as soon as possible. Kind regards, Customer Service', 'Passive forms: be (in the right tense) + past participle.', 'formen'),
  fehler('k2', 'Process description: find the 6 mistakes.', 'How our coffee is produced: First, the beans {are harvest|are harvested|past participle: harvested} by hand. Then they {dried|are dried|the beans don\'t dry themselves here → passive} in the sun for two weeks. After that, the beans {is roasted|are roasted|plural → are} in our roastery in Vienna. Once they {have checked|have been checked|the beans are checked by someone → passive}, they are {pack|packed|past participle: packed} in recyclable bags. Finally, the bags {are deliver|are delivered|past participle: delivered} to cafés all over Austria.', 'Process descriptions: present simple passive (is/are + past participle).', 'prozess'),
  fehler('k3', 'Meeting minutes: find the 5 mistakes.', 'Minutes of the marketing meeting, 12 May. The meeting {opened|was opened|someone opened it → passive} by the head of marketing at 9 a.m. It {decided|was decided|It was decided that … = reporting passive} that the launch will be postponed. The new budget {has approve|has been approved|present perfect passive} by the CFO. The final designs {will presented|will be presented|will be + past participle} next week. It {is expect|is expected|reporting passive: is expected} that the campaign will start in July.', 'Minutes use the passive to sound objective.', 'stil'),
];

const training = { titel: 'Passive drill', info: 'forms in all tenses', text: 'Each task practices one passive form – tense, past participle, reporting passive or have something done.', pool };

export const processAufgabe: Schreibaufgabe = {
  id: 'process-description',
  textsorte: 'Process description',
  thema: 'How a customer complaint is handled',
  situation: 'You work in the customer service department of **Alpenrad**, an Austrian e-bike manufacturer. New employees often ask how customer complaints are handled. Your team leader has asked you to write a short process description for the internal onboarding handbook, based on the flowchart below.',
  arbeitsauftraege: [
    'Introduce the purpose of the process in one or two sentences.',
    'Describe each step of the process in a logical order, using the passive where the doer is not important.',
    'Explain what happens if the complaint cannot be solved within five working days.',
    'End with a short note on why this process matters for the company.',
  ],
  woerter: [150, 200],
  minuten: 25,
  beilage: {
    titel: 'Complaint handling – flowchart',
    quelle: 'Alpenrad customer service, internal process documentation',
    text: `**1. Receive** – complaint arrives by phone, e-mail or web form → entered in the CRM system within 2 hours
**2. Confirm** – automatic confirmation e-mail with case number
**3. Check** – case checked by a service agent: warranty? photos/serial number available?
**4. Decide**
– simple case (e.g. missing part): solved directly, part shipped within 48 h
– technical case: forwarded to the technical team; e-bike may be collected by a courier
**5. Escalate** – not solved within 5 working days → case passed to the team leader, customer informed by phone
**6. Close** – solution confirmed by the customer, case closed in the CRM, short satisfaction survey sent

Goal: 90% of all cases solved within 5 working days (2025: 84%)`,
  },
  steckbrief: [
    { titel: 'Purpose', text: 'A process description explains **how something is done**, step by step, so that a reader can understand or follow it. The focus is on the actions, not on the people.' },
    { titel: 'Structure', text: '– **Title** and a short introduction (what the process is for)\n– **Steps** in chronological order, one paragraph or numbered list\n– **Special cases / exceptions**\n– **Conclusion:** result, goal or importance' },
    { titel: 'Language', text: '– **Present simple passive:** *The complaint is entered in the system.*\n– **Sequencing words:** first, then, next, after that, once …, as soon as …, finally\n– **Conditions:** if …, in case of …, otherwise …\n– Neutral, clear and precise; no personal opinions' },
  ],
  checkliste: [
    'The introduction says what the process is for.',
    'All six steps from the flowchart are included in the right order.',
    'I use the **present simple passive** for steps where the doer is not important (*is entered, is checked, is forwarded*).',
    'I vary the sequencing words (*first, then, once, after that, finally*).',
    'The escalation case (more than 5 working days) is explained.',
    'I have written full sentences, not just copied the bullet points.',
    'Word count: 150–200 words.',
  ],
  formulierungshilfen: [
    { titel: 'Introduction', beispiele: ['This document describes how customer complaints are handled at Alpenrad.', 'The aim of the process is to solve every complaint quickly and fairly.'] },
    { titel: 'Steps', beispiele: ['First, the complaint is entered in the CRM system.', 'Once the case has been checked, …', 'If the case is technical, it is forwarded to …', 'After that, the customer is sent …'] },
    { titel: 'Exceptions and conclusion', beispiele: ['If a case cannot be solved within five working days, …', 'In this case, the customer is informed by phone.', 'This process ensures that …', 'Our goal is to solve 90% of all cases within …'] },
  ],
  kriterien: [
    'Clear introduction, all steps from the flowchart in logical order, exception (escalation) and a short conclusion.',
    'Correct and purposeful use of the passive (present simple passive, also present perfect passive in time clauses, modal passive), but not mechanically in every sentence.',
    'Varied sequencing words and conditional linkers.',
    'Information from the flowchart is turned into full, connected sentences in the writer\'s own words.',
    'Neutral, precise register suitable for an internal handbook.',
  ],
};

export const passive: Kapitel = {
  id: 'passive',
  titel: 'The Passive',
  kurz: 'Passive forms, reporting passive, have something done, processes',
  abzeichen: { symbol: '🔁', name: 'Passive Pro' },
  lernziel: 'You can form the passive in all tenses, decide when the passive is the better choice, use the reporting passive and have/get something done, and describe processes in reports and e-mails.',
  abschnitte,
  uebungen,
  training,
  korrektur,
  korrekturHinweis: 'Tap every wrong verb form – missing *be*, wrong past participle, active instead of passive.',
  schreibaufgabe: 'process-description',
  schreibHinweis: 'A **process description** is the classic text type for the passive: the steps matter, not the people.',
  testMinuten: 12,
  test: standardTest({ training, uebungen, korrektur }),
};
