import type { Abschnitt, Aufgabe, AufgabeFehler, Kapitel, Schreibaufgabe } from '../types';
import { fehler, gaps, mc, standardTest, text, wahl } from './helfer';

// Chapter "Reading Skills". All articles are fictional and were written for this course.

const ARTIKEL_A = `**Alpine start-up bets on refillable shampoo**

*Innsbruck.* When Lisa Moser founded Klarwerk in 2023, her idea seemed modest: shampoo sold in aluminium bottles that customers refill at partner shops. Today, the company is available in 340 drugstores across Austria and southern Germany. Its revenue rose to €4.2 million in 2025 – almost three times the figure for 2024.

The growth has not been painless. Last spring, a supplier in Italy went bankrupt, and Klarwerk could not deliver for six weeks. "We lost some of our most loyal customers," Moser admits. Since then, the company has worked with two suppliers instead of one.

Price remains the biggest obstacle. A 300 ml refill costs €7.90, roughly twice as much as a conventional supermarket brand. Klarwerk argues that customers save money in the long run because the bottle is reused up to 50 times, but market researchers are sceptical. "Most consumers say they want sustainable products, yet very few are willing to pay a premium of more than 20 percent," says Thomas Gruber of the Vienna-based consultancy Marktblick.

Moser is undeterred. In autumn, Klarwerk plans to launch a cheaper 1-litre "family refill" and to enter the Swiss market.`;

const ARTIKEL_B = `**Four-day week: what a Styrian manufacturer learned**

*Graz.* For six months, the 85 employees of Hollerbau, a manufacturer of wooden windows, worked 34 hours over four days instead of 38.5 hours over five – without a cut in pay. The trial ended in March, and the results were presented last week.

Productivity per hour rose by 9 percent, while sick days fell from an average of 11 to 7 per employee. Applications for open positions doubled. However, the company also reported problems: customer service was harder to organize on Fridays, and two large orders were delivered late.

Managing director Karin Hollerer has decided to make the four-day week permanent for production staff only. Office employees will work a flexible model instead. "One size does not fit all," she explains. Trade unions welcomed the decision, but the regional chamber of commerce warned that small companies could not simply copy the model.`;

const abschnitte: Abschnitt[] = [
  {
    id: 'strategien',
    titel: 'Three reading strategies',
    tabelle: {
      kopf: ['Strategy', 'Goal', 'How'],
      zeilen: [
        ['**Skimming**', 'get the gist (main idea)', 'read headline, first and last paragraph, first sentence of each paragraph – fast'],
        ['**Scanning**', 'find specific information (numbers, names, dates)', 'move your eyes quickly and look only for the key word or number'],
        ['**Reading for detail**', 'understand everything exactly, e.g. opinions, reasons, implications', 'read slowly, sentence by sentence, check linking words'],
      ],
    },
    merke: 'Choose the strategy **before** you start reading: What do I need – the main idea, one fact or full understanding?',
  },
  {
    id: 'aufbau',
    titel: 'How business articles are built',
    text: '– **Headline:** the topic, often with a play on words\n– **Lead (first paragraph):** who, what, where, when – the most important facts\n– **Body:** background, figures, quotes from experts or managers, problems\n– **Ending:** outlook, next steps or a final quote\n\nJournalists use the **inverted pyramid**: the most important information comes first.',
  },
  {
    id: 'signal',
    titel: 'Signal words help you follow the argument',
    tabelle: {
      kopf: ['Function', 'Signal words'],
      zeilen: [
        ['contrast', 'however, but, yet, although, while, whereas, on the other hand, despite'],
        ['addition', 'moreover, in addition, furthermore, also, as well as'],
        ['cause / result', 'because, since, due to, as a result, therefore, consequently'],
        ['example', 'for example, for instance, such as'],
        ['time / sequence', 'since then, initially, later, eventually, in the long run'],
      ],
    },
    merke: 'After **however / yet / but**, the important information usually follows – exam questions love these sentences.',
  },
  {
    id: 'meinung',
    titel: 'Fact or opinion? Reading between the lines',
    beispiele: [
      ['Revenue rose to €4.2 million.', 'fact – can be checked'],
      ['Market researchers are **sceptical**.', 'attitude of a source'],
      ['Moser is **undeterred**.', 'the journalist\'s interpretation'],
      ['"One size does not fit all."', 'opinion in a quote'],
    ],
    merke: 'Ask: **Who** says this? Is it the journalist, a manager or an expert? Words like *admits, argues, warns, claims* show the attitude.',
  },
  {
    id: 'mc-tipps',
    titel: 'Typical traps in reading tasks',
    text: '– **Word match:** the option uses the same words as the text but says something different.\n– **Too strong:** the text says *some*, the option says *all*; the text says *may*, the option says *will*.\n– **True but not answered:** the option is correct, but not an answer to the question.\n– **Not in the text:** the option sounds logical but the text does not say it.',
    merke: 'Find the line in the text that proves your answer. No line – no answer.',
  },
  {
    id: 'zusammenfassen',
    titel: 'Summarizing an article',
    text: '1. Name the source and topic: *The article "…" from … reports on …*\n2. Give the main points in your **own words** – no quotes, no details\n3. Use the **present simple** and reporting verbs\n4. Keep it **neutral** – your opinion only if the task asks for it\n5. Length: about a third of the original or less',
    beispiele: [
      ['The article **reports on / deals with / focuses on** …', 'introducing the topic'],
      ['According to the article, …', 'giving information'],
      ['The managing director **explains / points out / admits** that …', 'reporting verbs'],
      ['Experts, **however**, **doubt** whether …', 'contrast'],
    ],
  },
];

const uebungen: Aufgabe[] = [
  {
    id: 'r1', typ: 'zuordnen', frage: 'Which strategy do you need?',
    paare: [
      ['You want to know what the article is generally about.', 'skimming'],
      ['You need the revenue figure for 2025.', 'scanning'],
      ['You want to understand why experts doubt the business model.', 'reading for detail'],
    ],
    erklaerung: 'Gist → skimming; one fact → scanning; reasons and opinions → detail.', regel: 'strategien',
  },
  mc('r2', 'Skim the article. What is it mainly about?', ['a growing start-up and the challenges it faces', 'why aluminium bottles are better than plastic', 'the bankruptcy of an Italian supplier', 'how to start a company in Tyrol'], 'Headline + first and last paragraph: growth, problems, plans.', 'strategien', ARTIKEL_A),
  text('r3', 'Scan the article: in how many drugstores is Klarwerk available? (number only)', ARTIKEL_A, ['340'], 'Paragraph 1: "available in 340 drugstores".', 'strategien', 'number'),
  text('r4', 'Scan the article: how much does a 300 ml refill cost? (e.g. €5.50)', ARTIKEL_A, ['€7.90', '7.90', '7,90', '€7,90', '7.90 euros', 'EUR 7.90'], 'Paragraph 3: €7.90.', 'strategien', '€…'),
  mc('r5', 'Why did Klarwerk lose loyal customers?', ['It could not deliver for six weeks.', 'Its prices went up.', 'It changed its bottle design.', 'It entered the Swiss market.'], 'Paragraph 2: the supplier went bankrupt → no delivery for six weeks.', 'mc-tipps', ARTIKEL_A),
  mc('r6', 'What does Thomas Gruber suggest?', ['Few customers will pay much more for sustainable products.', 'Klarwerk should lower its price by 20 percent.', 'Consumers do not care about sustainability.', 'Refill systems will never work.'], '"Most consumers say they want sustainable products, yet very few are willing to pay a premium of more than 20 percent." The other options are too strong or not in the text.', 'mc-tipps', ARTIKEL_A),
  mc('r7', 'How has Klarwerk reacted to the supply problem?', ['It now works with two suppliers.', 'It now produces the shampoo itself.', 'It moved production to Austria.', 'It stopped working with partner shops.'], '"Since then, the company has worked with two suppliers instead of one."', 'mc-tipps', ARTIKEL_A),
  {
    id: 'r8', typ: 'kategorien', frage: 'True, false or not given (according to article A)?', angabe: ARTIKEL_A,
    kategorien: ['true', 'false', 'not given'],
    elemente: [
      ['Klarwerk\'s revenue nearly tripled compared with 2024.', 0],
      ['Klarwerk was founded in 2020.', 1],
      ['A bottle can be reused up to 50 times.', 0],
      ['Klarwerk\'s shampoo is cheaper than supermarket brands.', 1],
      ['Lisa Moser studied chemistry.', 2],
      ['Klarwerk will open its own shops in Switzerland.', 2],
    ],
    erklaerung: '"Not given" = the text says nothing about it. Klarwerk plans to enter the Swiss market – but the text does not say how.', regel: 'mc-tipps',
  },
  mc('r9', 'The word "undeterred" (last paragraph) means …', ['not discouraged', 'very worried', 'unsure', 'disappointed'], 'Moser is undeterred → she continues with new plans despite the problems.', 'meinung', ARTIKEL_A),
  mc('r10', 'Skim article B. What is the main message?', ['A four-day week brought clear benefits but also some problems, so it was introduced only partly.', 'The four-day week failed and was stopped.', 'All Austrian companies should introduce a four-day week.', 'Employees of Hollerbau earn less now.'], 'Benefits + problems → permanent for production only.', 'strategien', ARTIKEL_B),
  text('r11', 'Scan article B: by what percentage did productivity per hour rise? (number only)', ARTIKEL_B, ['9', '9%', '9 percent', 'nine'], 'Paragraph 2: "rose by 9 percent".', 'strategien', 'number'),
  mc('r12', 'Which statement about article B is correct?', ['Office staff will not work a four-day week.', 'Sick days rose during the trial.', 'Employees earned less during the trial.', 'The chamber of commerce recommends the model for all companies.'], 'Office employees "will work a flexible model instead".', 'mc-tipps', ARTIKEL_B),
  mc('r13', 'What does "one size does not fit all" mean in article B?', ['One solution is not right for every group of employees.', 'The company produces windows in different sizes.', 'Not all employees wanted the trial.', 'The trial was too small to be useful.'], 'Idiom: different groups need different solutions.', 'meinung', ARTIKEL_B),
  {
    id: 'r14', typ: 'kategorien', frage: 'Fact or opinion/attitude?',
    kategorien: ['fact', 'opinion / attitude'],
    elemente: [
      ['Sick days fell from 11 to 7 per employee.', 0],
      ['Applications for open positions doubled.', 0],
      ['Small companies could not simply copy the model.', 1],
      ['"One size does not fit all."', 1],
      ['The trial ended in March.', 0],
      ['Market researchers are sceptical.', 1],
    ],
    erklaerung: 'Facts can be checked; warnings, beliefs and judgments are opinions.', regel: 'meinung',
  },
  {
    id: 'r15', typ: 'zuordnen', frage: 'Match the signal word with its function.',
    paare: [['however', 'contrast'], ['moreover', 'addition'], ['as a result', 'result'], ['for instance', 'example'], ['since then', 'time']],
    erklaerung: 'Signal words show how ideas are connected.', regel: 'signal',
  },
  wahl('r16', 'Most consumers want green products, [yet|so|because] few pay a premium.', 'yet = but (contrast).', 'signal'),
  wahl('r17', 'The supplier went bankrupt. [As a result|However|For example], deliveries stopped.', 'result.', 'signal'),
  {
    id: 'r18', typ: 'reihenfolge', frage: 'Put the parts of a business article in the usual order.',
    elemente: ['headline', 'lead with the key facts', 'background and figures', 'quotes and problems', 'outlook / next steps'],
    erklaerung: 'Inverted pyramid: most important information first.', regel: 'aufbau',
  },
  mc('r19', 'Which sentence is the best start for a summary of article A?', ['The article "Alpine start-up bets on refillable shampoo" reports on the growth and challenges of the Austrian company Klarwerk.', 'I think Klarwerk is a great company.', 'When Lisa Moser founded Klarwerk in 2023, her idea seemed modest.', 'Shampoo is important for everyone.'], 'Source + topic, neutral, own words.', 'zusammenfassen'),
  gaps('r20', 'Complete the summary of article B.', 'The article [[reports|focuses]] on a six-month trial of a four-day week at Hollerbau. [[According]] to the company, productivity rose and sick days fell. [[However|But]], customer service was difficult on Fridays. The managing director [[explains|points out|says]] that one model does not fit all employees.', 'reports on · according to · however · reporting verb in the present simple.', 'zusammenfassen', ARTIKEL_B),
];

const pool: Aufgabe[] = [
  wahl('t01', 'Reading quickly to get the main idea is called [skimming|scanning|reading for detail].', 'skimming.', 'strategien'),
  wahl('t02', 'Looking for a specific number or name is called [scanning|skimming|summarizing].', 'scanning.', 'strategien'),
  wahl('t03', 'To understand an expert\'s reasons, you need [reading for detail|scanning|skimming].', 'reading for detail.', 'strategien'),
  wahl('t04', 'When you skim, read the [first and last paragraph|whole text slowly|footnotes].', 'skimming technique.', 'strategien'),
  wahl('t05', 'The first paragraph of a news article is called the [lead|tail|abstract].', 'lead (also "lede").', 'aufbau'),
  wahl('t06', 'In the inverted pyramid, the most important facts come [first|last|in the middle].', 'first.', 'aufbau'),
  wahl('t07', '"However" signals [contrast|addition|example].', 'contrast.', 'signal'),
  wahl('t08', '"Moreover" signals [addition|contrast|result].', 'addition.', 'signal'),
  wahl('t09', '"Consequently" signals [result|contrast|example].', 'result.', 'signal'),
  wahl('t10', '"For instance" signals [example|contrast|time].', 'example.', 'signal'),
  wahl('t11', '"Whereas" signals [contrast|addition|result].', 'contrast.', 'signal'),
  wahl('t12', '"Due to" is followed by a [noun|clause|verb].', 'due to the strike.', 'signal'),
  wahl('t13', 'Prices rose [due to|because|although] higher energy costs.', 'due to + noun.', 'signal'),
  wahl('t14', 'Sales rose, [whereas|due to|moreover] profits fell.', 'whereas = contrast between two clauses.', 'signal'),
  wahl('t15', 'If the text says nothing about a statement, the answer is [not given|false|true].', 'not given.', 'mc-tipps'),
  wahl('t16', 'The text says "some customers"; the option says "all customers". The option is [too strong|correct|not given].', 'too strong.', 'mc-tipps'),
  wahl('t17', '"The CEO admits that …" shows that the CEO [accepts something negative|is proud|is angry].', 'admit = accept something unpleasant is true.', 'meinung'),
  wahl('t18', '"Experts warn that …" introduces a [possible danger|success|fact].', 'warn.', 'meinung'),
  wahl('t19', '"The company claims that …" suggests that the writer [is not sure it is true|agrees completely|has checked it].', 'claim = say without proof.', 'meinung'),
  wahl('t20', '"Revenue doubled to €8 million" is a [fact|opinion|prediction].', 'fact.', 'meinung'),
  wahl('t21', '"The plan is likely to fail" is a [prediction / opinion|fact|quote].', 'prediction.', 'meinung'),
  wahl('t22', 'A summary is written in the [present simple|past perfect|future].', 'present simple.', 'zusammenfassen'),
  wahl('t23', 'The article [deals with|deals about|is dealing of] remote work.', 'deal with.', 'zusammenfassen'),
  wahl('t24', 'The article focuses [on|in|about] the energy market.', 'focus on.', 'zusammenfassen'),
  wahl('t25', '[According to|According|Accordingly to] the author, prices will rise.', 'according to.', 'zusammenfassen'),
  wahl('t26', 'The CEO points [out|at|to] that costs are too high.', 'point out that.', 'zusammenfassen'),
  wahl('t27', 'A good summary contains [the main points in your own words|many direct quotes|your personal opinion].', 'own words.', 'zusammenfassen'),
  wahl('t28', 'A summary should be [neutral|emotional|funny].', 'neutral.', 'zusammenfassen'),
  wahl('t29', '"Revenue" means [Umsatz|Gewinn|Kosten].', 'revenue = Umsatz; profit = Gewinn.', 'strategien'),
  wahl('t30', '"Profit" means [Gewinn|Umsatz|Steuer].', 'profit = Gewinn.', 'strategien'),
  wahl('t31', 'A company that cannot pay its debts goes [bankrupt|broken|bankrupted].', 'go bankrupt.', 'strategien'),
  wahl('t32', '"Sceptical" (BE) is spelled [skeptical|sceptic|skeptic] in AE.', 'BE sceptical – AE skeptical.', 'strategien'),
  wahl('t33', 'A "premium" in "pay a premium" is [an extra amount|a prize|an insurance].', 'pay a premium = pay more.', 'strategien'),
  wahl('t34', '"In the long run" means [over a long period|in a long race|immediately].', 'in the long run.', 'signal'),
  wahl('t35', 'The key question when you choose an answer: Where is the [proof in the text|longest option|first option]?', 'proof line.', 'mc-tipps'),
  wahl('t36', '"Undeterred" means [not discouraged|very scared|uninterested].', 'undeterred.', 'meinung'),
];

const korrektur: AufgabeFehler[] = [
  fehler('k1', 'Summary: find the 5 mistakes.', 'The article "Alpine start-up bets on refillable shampoo" {report|reports|he/she/it → -s} on the Austrian company Klarwerk. {According the article|According to the article|according to}, revenue has almost tripled. {Despite|However|however + new sentence}, the company had problems with a supplier. Experts are {sceptic|skeptical|adjective: skeptical (AE) – sceptic is not an adjective} that customers will pay much more. The article focuses {about|on|focus on} price as the biggest obstacle.', 'Present simple, according to, linking words, prepositions.', 'zusammenfassen'),
  fehler('k2', 'Summary: find the 5 mistakes.', 'The text {deals about|deals with|deal with} a four-day week trial at Hollerbau. Productivity rose by 9 percent and sick days {fell down|fell|fall, not fall down}. {In addition|However|contrast follows}, customer service was difficult on Fridays. The managing director {explained|explains|summaries in the present simple} that one size does not fit all. The chamber of commerce warns that small companies {can|cannot|the text says they could not copy it} simply copy the model.', 'Prepositions, contrast, tense and accuracy of content.', 'zusammenfassen'),
  fehler('k3', 'Reading notes: find the 4 mistakes.', 'Skimming means reading {slowly|quickly|skimming is fast} to get the main idea. Scanning means looking for {the main idea|specific information|scanning = specific facts}. Klarwerk\'s {benefit|revenue|Umsatz = revenue} was €4.2 million in 2025. Last spring, its Italian supplier went {broken|bankrupt|go bankrupt}.', 'Strategies and business vocabulary.', 'strategien'),
];

const training = { titel: 'Reading drill', info: 'strategies, signal words, attitude', text: 'Practice reading strategies, signal words, reporting verbs and the language of summaries.', pool };

export const summaryAufgabe: Schreibaufgabe = {
  id: 'article-summary',
  textsorte: 'Summary and comment',
  thema: 'Summarize a business article and comment on it',
  situation: 'Your manager has no time to read the article below. Write a short summary for the team newsletter, followed by a brief comment on whether the idea could work for your own company or industry.',
  arbeitsauftraege: [
    'Introduce the article (title, topic).',
    'Summarize the main points in your own words (results, problems, decision).',
    'Keep the summary neutral and use the present simple and reporting verbs.',
    'In a separate paragraph, comment on whether a four-day week could work in your company or industry – with reasons.',
  ],
  woerter: [200, 260],
  minuten: 35,
  beilage: { titel: 'Four-day week: what a Styrian manufacturer learned', quelle: 'fictional article, Business English 1 | PMPM', text: ARTIKEL_B.replace(/^\*\*.*\*\*\n\n/, '') },
  steckbrief: [
    { titel: 'Purpose', text: 'A summary gives a reader who has **not** read the original the main points quickly and neutrally. A comment then adds your opinion – clearly separated.' },
    { titel: 'Structure', text: '– **Introduction:** title, source, topic in one sentence\n– **Main points:** 3–5 key facts in your own words\n– **Comment:** your opinion with reasons (separate paragraph)' },
    { titel: 'Language', text: '– *The article reports on / deals with / focuses on …*\n– *According to the article, …*\n– Reporting verbs: *explains, points out, admits, warns, argues*\n– Linking: *however, in addition, as a result*' },
  ],
  checkliste: [
    'The first sentence names the article and its topic.',
    'The summary uses my own words – no copied sentences.',
    'Summary in the present simple with reporting verbs.',
    'No details that are not important (no exact quotes, few numbers).',
    'My opinion appears only in the comment paragraph.',
    'Word count: 200–260 words.',
  ],
  formulierungshilfen: [
    { titel: 'Summary', beispiele: ['The article "…" reports on …', 'According to the company, …', 'The managing director explains that …', 'However, the trial also revealed …'] },
    { titel: 'Comment', beispiele: ['In my view, a similar model could / could not work in … because …', 'One advantage would be …, whereas …', 'It would therefore make sense to …'] },
  ],
  kriterien: [
    'Summary: correct main points (results, problems, decision), neutral, in the student\'s own words, no copied sentences.',
    'Present simple and reporting verbs; clear separation of summary and comment.',
    'Comment: reasoned opinion related to a company or industry.',
  ],
};

export const reading: Kapitel = {
  id: 'reading',
  titel: 'Reading Skills',
  kurz: 'Skimming, scanning, reading for detail, business articles, summaries',
  abzeichen: { symbol: '📰', name: 'Smart Reader' },
  lernziel: 'You can choose the right reading strategy, understand business articles in detail, tell facts from opinions, avoid typical traps in reading tasks and summarize an article in your own words.',
  abschnitte,
  uebungen,
  training,
  korrektur,
  korrekturHinweis: 'Tap every mistake – language and content.',
  schreibaufgabe: 'article-summary',
  schreibHinweis: 'Summarize a **business article** and add a short comment.',
  testMinuten: 15,
  test: standardTest({ training, uebungen, korrektur }),
};
