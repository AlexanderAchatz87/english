import type { Abschnitt, Aufgabe, AufgabeFehler, Kapitel, Schreibaufgabe } from '../types';
import { fehler, gaps, mc, standardTest, text, wahl } from './helfer';

// Chapter "Word Formation": prefixes, suffixes, word families.

const abschnitte: Abschnitt[] = [
  {
    id: 'wortarten',
    titel: 'Word families: one root, many words',
    tabelle: {
      kopf: ['Verb', 'Noun (thing)', 'Noun (person)', 'Adjective', 'Adverb'],
      zeilen: [
        ['produce', 'product, production, productivity', 'producer', 'productive', 'productively'],
        ['compete', 'competition', 'competitor', 'competitive', 'competitively'],
        ['succeed', 'success', '–', 'successful', 'successfully'],
        ['analyze (BE analyse)', 'analysis', 'analyst', 'analytical', 'analytically'],
        ['employ', 'employment', 'employer, employee', 'employable', '–'],
        ['decide', 'decision', '–', 'decisive', 'decisively'],
        ['grow', 'growth', '–', 'growing', '–'],
        ['profit', 'profit, profitability', '–', 'profitable', 'profitably'],
      ],
    },
    merke: 'First decide **which word class** the gap needs: after *the/a* → noun; after *be/become* → adjective; before a verb or at the end → often adverb.',
  },
  {
    id: 'suffixe-n',
    titel: 'Noun suffixes',
    tabelle: {
      kopf: ['Suffix', 'Meaning', 'Examples'],
      zeilen: [
        ['-tion / -sion', 'action or result', 'production, decision, expansion'],
        ['-ment', 'action or result', 'development, investment, management'],
        ['-ance / -ence', 'state, quality', 'performance, maintenance, independence'],
        ['-ity', 'quality', 'productivity, flexibility, availability'],
        ['-ness', 'quality', 'awareness, effectiveness, readiness'],
        ['-er / -or', 'person or thing that does', 'manager, investor, supplier'],
        ['-ee', 'person who receives', 'employee, trainee, interviewee'],
        ['-ist / -ant', 'person', 'analyst, specialist, consultant, applicant'],
      ],
    },
  },
  {
    id: 'suffixe-a',
    titel: 'Adjective and adverb suffixes',
    tabelle: {
      kopf: ['Suffix', 'Examples'],
      zeilen: [
        ['-able / -ible', 'profitable, reliable, flexible, responsible'],
        ['-ful / -less', 'successful, useful · useless, careless'],
        ['-ive', 'competitive, innovative, effective, expensive'],
        ['-al', 'financial, digital, environmental, international'],
        ['-ous', 'ambitious, various, dangerous'],
        ['-ic', 'economic, strategic, realistic'],
        ['-ly (adverb)', 'quickly, significantly, successfully, slightly'],
      ],
    },
    achtung: ['The new product was very success.', 'The new product was very successful.'],
    merke: '**economic** = related to the economy (*economic growth*) – **economical** = saving money (*an economical car*).',
  },
  {
    id: 'praefixe',
    titel: 'Prefixes',
    tabelle: {
      kopf: ['Prefix', 'Meaning', 'Examples'],
      zeilen: [
        ['un-', 'not', 'unprofitable, unreliable, unemployed'],
        ['in- / im- / il- / ir-', 'not', 'inefficient, impossible, illegal, irresponsible'],
        ['dis-', 'not / opposite', 'dissatisfied, disadvantage, disagree'],
        ['mis-', 'wrongly', 'misunderstand, mismanagement, misleading'],
        ['over- / under-', 'too much / too little', 'overpriced, underestimate, understaffed'],
        ['re-', 'again', 'relaunch, rebrand, restructure'],
        ['co-', 'together', 'co-founder, cooperate'],
        ['pre- / post-', 'before / after', 'pre-order, post-sales service'],
      ],
    },
    merke: '**im-** before b, m, p (impossible, impractical) · **il-** before l (illegal) · **ir-** before r (irregular).',
  },
  {
    id: 'verben',
    titel: 'Forming verbs',
    tabelle: {
      kopf: ['Pattern', 'Examples'],
      zeilen: [
        ['-ize / -ise', 'digitalize, prioritize, minimize (BE also -ise: prioritise)'],
        ['-en', 'strengthen, widen, shorten, lengthen'],
        ['-ify', 'simplify, clarify, diversify'],
        ['en-', 'enable, enlarge, ensure'],
      ],
    },
    merke: 'British English accepts **-ise** and **-ize** – but stay consistent. American English uses only **-ize**. Do not mix.',
  },
];

const uebungen: Aufgabe[] = [
  {
    id: 'w1', typ: 'kategorien', frage: 'Noun, adjective or adverb?',
    kategorien: ['noun', 'adjective', 'adverb'],
    elemente: [['competition', 0], ['competitive', 1], ['competitively', 2], ['growth', 0], ['reliable', 1], ['significantly', 2], ['awareness', 0], ['financial', 1], ['slightly', 2]],
    erklaerung: 'Suffixes show the word class.', regel: 'wortarten',
  },
  gaps('w2', 'Complete with the correct form of the word in brackets.', 'Our main (COMPETE) [[competitor]] has lowered its prices. To stay (COMPETE) [[competitive]], we must improve our (PRODUCE) [[productivity]]. Last year, the (GROW) [[growth]] of the company was impressive, and the new product was very (SUCCEED) [[successful]].', 'Person → competitor; be + adjective → competitive; noun → productivity, growth; adjective → successful.', 'wortarten'),
  gaps('w3', 'Complete with the correct form of the word in brackets.', 'The (MANAGE) [[management]] team made a quick (DECIDE) [[decision]]. Sales rose (SIGNIFICANT) [[significantly]] after the (LAUNCH) [[launch]]. The project was (PROFIT) [[profitable]] from the start.', 'Noun after "the"; adverb after a verb; adjective after "was".', 'wortarten'),
  gaps('w4', 'Add the correct negative prefix.', 'The plan is [[im]]possible. The supplier is [[un]]reliable. The customers were [[dis|un]]satisfied. Using the logo without permission is [[il]]legal. His behavior was [[ir]]responsible.', 'im- before p; il- before l; ir- before r.', 'praefixe'),
  {
    id: 'w5', typ: 'zuordnen', frage: 'Match the prefix with its meaning.',
    paare: [['mis-', 'wrongly'], ['over-', 'too much'], ['re-', 'again'], ['co-', 'together'], ['pre-', 'before']],
    erklaerung: 'misunderstand, overpriced, relaunch, co-founder, pre-order.', regel: 'praefixe',
  },
  wahl('w6', 'The [employee|employer|employment] received a bonus from her boss.', '-ee = person who receives (the employer gives).', 'suffixe-n'),
  wahl('w7', 'The [employer|employee|employable] pays the salaries.', '-er = person who does.', 'suffixe-n'),
  wahl('w8', 'Austria\'s [economic|economical|economy] growth slowed down.', 'economic = related to the economy.', 'suffixe-a'),
  wahl('w9', 'This car is very [economical|economic|economics] – it uses only 4 liters.', 'economical = saving money.', 'suffixe-a'),
  wahl('w10', 'The launch was very [successful|success|successfully].', 'be + adjective.', 'suffixe-a'),
  wahl('w11', 'She presented the results [clearly|clear|clearness].', 'adverb describes the verb.', 'suffixe-a'),
  text('w12', 'Write the noun.', '*analyze → the …*', ['analysis'], 'analyze → analysis (person: analyst).', 'wortarten', 'noun'),
  text('w13', 'Write the noun.', '*available → …*', ['availability'], '-able → -ability.', 'suffixe-n', 'noun'),
  text('w14', 'Write the noun.', '*aware → …*', ['awareness'], '-ness.', 'suffixe-n', 'noun'),
  text('w15', 'Write the opposite with a prefix.', '*efficient → …*', ['inefficient'], 'in- = not.', 'praefixe', 'opposite'),
  text('w16', 'Write the verb.', '*simple → …*', ['simplify'], '-ify.', 'verben', 'verb'),
  text('w17', 'Write the verb.', '*strong → …*', ['strengthen'], '-en.', 'verben', 'verb'),
  mc('w18', 'Which sentence is consistent American English?', ['We need to prioritize and digitalize our processes.', 'We need to prioritise and digitalize our processes.', 'We need to prioritize and digitalise our processes.', 'We need to prioritise and digitalize our processes and analyse them.'], 'AE uses only -ize. Mixing -ise and -ize is an error.', 'verben'),
  {
    id: 'w19', typ: 'grid', frage: 'Complete the word families.',
    spalten: ['Verb', 'Noun', 'Adjective'],
    zeilen: [
      { label: '1', zellen: ['innovate', 'innovation', 'innovative'] },
      { label: '2', zellen: ['expand', 'expansion', ['expansive', 'expanding']] },
      { label: '3', zellen: ['rely', ['reliability', 'reliance'], 'reliable'] },
      { label: '4', zellen: ['respond', ['response', 'responsiveness'], 'responsive'] },
    ],
    erklaerung: 'innovate – innovation – innovative · expand – expansion – expansive · rely – reliability – reliable · respond – response – responsive.', regel: 'wortarten',
  },
  gaps('w20', 'Word formation in context: complete the product description.', 'The new e-bike is (RELY) [[reliable]] and (ENVIRONMENT) [[environmentally]] friendly. Its battery has been (SIGNIFICANT) [[significantly]] (STRONG) [[strengthened|improved]], and the bike is (AFFORD) [[affordable]] for students.', 'reliable (adj), environmentally (adv + adj), significantly (adv), strengthened (verb), affordable (adj).', 'suffixe-a'),
];

const pool: Aufgabe[] = [
  wahl('t01', 'We need to increase our [productivity|productive|produce].', 'noun after "our".', 'wortarten'),
  wahl('t02', 'The team is very [productive|productivity|production].', 'be + adjective.', 'wortarten'),
  wahl('t03', 'Our main [competitor|competition|competitive] is from Germany.', 'person/company → competitor.', 'wortarten'),
  wahl('t04', 'The market is highly [competitive|competition|competitor].', 'adjective.', 'wortarten'),
  wahl('t05', 'The [growth|grow|growing] of online sales is impressive.', 'noun after "the".', 'wortarten'),
  wahl('t06', 'She made an important [decision|decide|decisive].', 'noun.', 'wortarten'),
  wahl('t07', 'The [analysis|analyst|analyze] shows a drop in sales.', 'the thing → analysis.', 'wortarten'),
  wahl('t08', 'The [analyst|analysis|analytic] presented the report.', 'person → analyst.', 'wortarten'),
  wahl('t09', 'The project was a great [success|successful|succeed].', 'noun after "a great".', 'wortarten'),
  wahl('t10', 'They [successfully|successful|success] launched the app.', 'adverb before verb.', 'suffixe-a'),
  wahl('t11', 'Prices rose [slightly|slight|slightness].', 'adverb.', 'suffixe-a'),
  wahl('t12', 'The new model is [unreliable|disreliable|inreliable].', 'un-reliable.', 'praefixe'),
  wahl('t13', 'Customers were [dissatisfied|insatisfied|missatisfied] with the service.', 'dis- + satisfied (unsatisfied also exists, but dissatisfied is the usual business word).', 'praefixe'),
  wahl('t14', 'That plan is [impossible|unpossible|inpossible].', 'im- before p.', 'praefixe'),
  wahl('t15', 'Copying the design is [illegal|unlegal|inlegal].', 'il- before l.', 'praefixe'),
  wahl('t16', 'The results were [irregular|unregular|inregular].', 'ir- before r.', 'praefixe'),
  wahl('t17', 'The process is [inefficient|unefficient|disefficient].', 'in-efficient.', 'praefixe'),
  wahl('t18', 'I think we [underestimated|misestimated|overestimated less] the costs. (= thought they were lower than they are)', 'under- = too little.', 'praefixe'),
  wahl('t19', 'The jacket is [overpriced|overpriceful|underpriced] – nobody buys it at €400.', 'over- = too much.', 'praefixe'),
  wahl('t20', 'The headline is [misleading|disleading|unleading].', 'mis- = wrongly.', 'praefixe'),
  wahl('t21', 'The company will [relaunch|prelaunch|unlaunch] the product with a new design.', 're- = again.', 'praefixe'),
  wahl('t22', 'She is the [co-founder|re-founder|pre-founder] of the start-up.', 'co- = together.', 'praefixe'),
  wahl('t23', 'Every new [employee|employer|employment] gets a laptop.', '-ee.', 'suffixe-n'),
  wahl('t24', 'The [applicant|application|apply] has five years of experience.', 'person → applicant.', 'suffixe-n'),
  wahl('t25', 'Please send your [application|applicant|applying] by Friday.', 'thing → application.', 'suffixe-n'),
  wahl('t26', 'Regular [maintenance|maintainment|maintaining] prevents breakdowns.', 'maintain → maintenance.', 'suffixe-n'),
  wahl('t27', 'Brand [awareness|awarity|awaring] rose by 20 percent.', 'aware → awareness.', 'suffixe-n'),
  wahl('t28', 'We offer great [flexibility|flexibleness|flexible].', '-ible → -ibility.', 'suffixe-n'),
  wahl('t29', 'The [financial|finance|financially] results are good.', 'adjective before noun.', 'suffixe-a'),
  wahl('t30', 'The company is [financially|financial|finance] stable.', 'adverb before adjective.', 'suffixe-a'),
  wahl('t31', 'This is an [environmentally|environmental|environment] friendly product.', 'adverb + adjective.', 'suffixe-a'),
  wahl('t32', 'The [economic|economical|economically] situation is difficult.', 'economic = economy.', 'suffixe-a'),
  wahl('t33', 'We must [simplify|simplicate|simplize] the process.', '-ify.', 'verben'),
  wahl('t34', 'The new rules [strengthen|strongen|strengthify] our position.', 'strength + -en.', 'verben'),
  wahl('t35', 'The app [enables|ables|unables] users to pay by phone.', 'en- + able.', 'verben'),
  wahl('t36', 'We want to [diversify|diversize|diversen] our product range.', 'diverse → diversify.', 'verben'),
  wahl('t37', 'Our goal is to [minimize|minimify|minimen] costs.', 'minimum → minimize.', 'verben'),
  wahl('t38', 'The new website is very [user-friendly|user-friendlily|user-friendness].', 'compound adjective.', 'suffixe-a'),
];

const korrektur: AufgabeFehler[] = [
  fehler('k1', 'Product description: find the 6 mistakes.', 'The new SolarBox is an {innovation|innovative|adjective before noun} power bank for outdoor fans. It is extremely {rely|reliable|adjective after be} and charges {quick|quickly|adverb describes the verb}. Thanks to its {compactness|compact|adjective before a noun} design, it fits in every backpack. The SolarBox is {environmental|environmentally|adverb + adjective} friendly and {afford|affordable|adjective after be} for students.', 'Word class: noun, adjective or adverb?', 'wortarten'),
  fehler('k2', 'Report: find the 5 mistakes.', 'Last year was very {success|successful|be + adjective} for our company. Sales grew {significant|significantly|adverb after verb}, and our {competitive|competitors|noun: the companies we compete with} lost market share. However, the {grow|growth|noun after the} of costs is a problem, and some customers are {insatisfied|dissatisfied|dis- + satisfied}.', 'Word families and prefixes.', 'wortarten'),
  fehler('k3', 'E-mail (American English): find the 4 mistakes.', 'We need to {prioritise|prioritize|AE uses -ize – do not mix} the new project. The current process is {unefficient|inefficient|in- + efficient}, so we will {simplicate|simplify|-ify} it. The {economical|economic|economic = related to the economy} situation makes this even more important.', 'Spelling variety, prefixes, verb formation, economic vs economical.', 'verben'),
];

const training = { titel: 'Word formation drill', info: 'prefixes, suffixes, word families', text: 'Choose the right word form – noun, adjective, adverb or verb – and the right prefix.', pool };

export const produktAufgabe: Schreibaufgabe = {
  id: 'product-description',
  textsorte: 'Product description',
  thema: 'Write a product description for an online shop',
  situation: 'You work for the Austrian start-up FreshDesk, which sells a height-adjustable desk made from Austrian wood with an integrated wireless charger and a quiet motor. Write the product description for the company\'s online shop. The target group are students and young professionals who work from home.',
  arbeitsauftraege: [
    'Start with a short, catchy headline and a one-sentence introduction.',
    'Describe the main features and explain the benefit of each feature for the customer.',
    'Mention sustainability and the price (€649) in a convincing way.',
    'End with a call to action.',
    'Use a variety of word forms (e.g. reliable, reliably, reliability) and avoid repeating the same adjectives.',
  ],
  woerter: [160, 220],
  minuten: 30,
  beilage: {
    titel: 'Product facts',
    quelle: 'FreshDesk product sheet (fictional)',
    text: `– Material: oak from Austrian forests, certified (PEFC)
– Height: 65–130 cm, adjustable at the push of a button, 4 memory positions
– Motor: under 40 dB (quieter than a fridge)
– Integrated wireless charger for smartphones
– Desktop: 140 × 70 cm, maximum load 100 kg
– Delivery: 5 working days, assembly in 15 minutes
– Warranty: 10 years
– Price: €649`,
  },
  steckbrief: [
    { titel: 'Purpose', text: 'A product description **sells**: it turns features into **benefits** (*The motor is quiet → you can adjust your desk during a video call*).' },
    { titel: 'Structure', text: '– **Headline:** short and catchy\n– **Intro:** who is it for, what problem does it solve?\n– **Features + benefits:** 3–5 points, bullet points are fine\n– **Sustainability / price**\n– **Call to action**' },
    { titel: 'Language', text: '– Strong adjectives: *reliable, durable, sustainable, effortless, sleek*\n– Adverbs: *quietly, easily, effortlessly*\n– *you*-focus: *You can … · Enjoy … · Thanks to …, you …*' },
  ],
  checkliste: [
    'Headline and short introduction for the target group.',
    'Each feature is linked to a benefit.',
    'Sustainability and price are mentioned positively.',
    'Call to action at the end.',
    'Correct word forms (noun/adjective/adverb), no mixing of BE and AE spellings.',
    'Word count: 160–220 words.',
  ],
  formulierungshilfen: [
    { titel: 'Features and benefits', beispiele: ['Thanks to …, you can …', 'With its …, the desk …', 'Simply press a button to …', 'Whether you … or …, FreshDesk …'] },
    { titel: 'Call to action', beispiele: ['Order now and …', 'Upgrade your home office today.', 'Free delivery within five working days.'] },
  ],
  kriterien: [
    'Features are turned into benefits for the target group; persuasive but accurate (only facts from the product sheet).',
    'Clear structure with headline, intro, features/benefits, sustainability/price and call to action.',
    'Range and accuracy of word formation (nouns, adjectives, adverbs, prefixes); avoids repetition.',
  ],
};

export const wordFormation: Kapitel = {
  id: 'word-formation',
  titel: 'Word Formation',
  kurz: 'Prefixes, suffixes, word families, economic vs economical',
  abzeichen: { symbol: '🧱', name: 'Word Builder' },
  lernziel: 'You can form nouns, adjectives, adverbs and verbs from a root word, use negative prefixes correctly and choose the right word class in context – a key skill for C1 exams and precise business writing.',
  abschnitte,
  uebungen,
  training,
  korrektur,
  korrekturHinweis: 'Tap every wrong word form.',
  schreibaufgabe: 'product-description',
  schreibHinweis: 'Write a **product description** that turns features into benefits.',
  testMinuten: 12,
  test: standardTest({ training, uebungen, korrektur }),
};
