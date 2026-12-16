import type { Abschnitt, Aufgabe, AufgabeFehler, Kapitel, Schreibaufgabe } from '../types';
import { fehler, gaps, mc, standardTest, wahl } from './helfer';

// Chapter "Presentations & Pitching" – based on the course slides "Presentation Skills, Strategic Analysis and Market Research" (part 1).

const abschnitte: Abschnitt[] = [
  {
    id: 'saeulen',
    titel: 'Three pillars of a successful presentation',
    tabelle: {
      kopf: ['Pillar', 'Guiding question', 'What it means'],
      zeilen: [
        ['**Message**', 'What should the audience remember?', 'one clear core message · primacy and recency effect · tailored to the audience · supported by evidence and examples'],
        ['**Structure**', 'How do you guide the audience?', 'an opening that captures attention · a logical sequence with clear signposting · a closing with a summary and a call to action'],
        ['**Delivery**', 'How do you come across?', 'voice, pace and pauses · open body language and eye contact · visual aids that support, not replace, you'],
      ],
    },
    merke: '**Primacy and recency effect:** people remember the beginning and the end best. Put your core message in both.',
  },
  {
    id: 'vorbereitung',
    titel: 'Preparing your presentation',
    text: '**Key questions**\n– Who is my audience, and what do they already know?\n– Is my purpose to inform, to persuade or to inspire?\n– What should the audience think, feel or do afterward?\n– Can I state my core message in a single sentence?\n\n**Practical checklist**\n– Check the time limit and plan for about 10% less.\n– Check the room, the equipment and file compatibility.\n– Rehearse out loud at least twice, ideally in front of others.\n– Anticipate likely questions and prepare answers.',
    merke: 'Good preparation is the best remedy for nervousness.',
  },
  {
    id: 'struktur',
    titel: 'Structuring your presentation',
    tabelle: {
      kopf: ['Part', 'Share', 'Content'],
      zeilen: [
        ['**Opening**', 'approx. 10–15%', 'hook (a question, a surprising fact or a short story) · purpose and overview · credibility'],
        ['**Main part**', 'approx. 70–80%', 'three key points ("rule of three") · signposting · evidence or examples for each point'],
        ['**Closing**', 'approx. 10%', 'summary of key points · core message repeated · clear call to action – not "That\'s it"'],
      ],
    },
  },
  {
    id: 'signposting',
    titel: 'Signposting language',
    text: 'Signposts tell your audience where you are in the presentation. They are especially important in English presentations, because listeners cannot scroll back.',
    tabelle: {
      kopf: ['Function', 'Useful phrases'],
      zeilen: [
        ['Welcoming', 'Good morning, everyone. Thank you for coming. · Let me introduce myself – I\'m …'],
        ['Stating the purpose', 'Today I\'d like to show you … · The aim of this presentation is to …'],
        ['Giving an overview', 'I\'ve divided my talk into three parts. · First, I\'ll …, then …, and finally …'],
        ['Starting a new point', 'Let\'s move on to … · This leads us to … · Turning now to …'],
        ['Referring to visuals', 'As you can see on this slide, … · Let\'s have a look at this chart. · This graph shows …'],
        ['Giving examples', 'For example, … · Take Red Bull, for instance. · A good example of this is …'],
        ['Summarizing', 'To sum up, … · Let me briefly summarize the main points.'],
        ['Call to action', 'So my request to you is … · I\'d like to invite you to … · Let\'s …'],
        ['Inviting questions', 'I\'d be happy to answer any questions. · Are there any questions?'],
      ],
    },
    achtung: ['That\'s it. Thank you.', 'To sum up, … So I\'d like you to … Thank you for your attention.'],
  },
  {
    id: 'delivery',
    titel: 'Effective delivery',
    beispiele: [
      ['**Voice:** vary pace, volume and pitch; use deliberate pauses.', 'a pause is more powerful than "um"'],
      ['**Eye contact:** address individuals for 3–5 seconds each.', 'not the slides, not the floor'],
      ['**Posture:** stand upright, grounded and facing the audience.', ''],
      ['**Gestures:** keep them open, purposeful and visible.', ''],
      ['**Movement:** move with intention and avoid pacing.', ''],
      ['**Filler words:** replace "um" and "like" with a short pause.', ''],
    ],
  },
  {
    id: 'visuals',
    titel: 'Using visual aids effectively',
    tabelle: {
      kopf: ['Do', 'Avoid'],
      zeilen: [
        ['one key idea per slide', 'reading your slides aloud word for word'],
        ['keywords instead of full sentences', 'overloaded slides and long bullet lists'],
        ['font sizes that are legible from the back row', 'distracting animations and transitions'],
        ['high-quality images and simple charts', 'turning your back to the audience'],
        ['a consistent design, e.g. the corporate template', 'low-resolution images or missing sources'],
      ],
    },
  },
  {
    id: 'qa',
    titel: 'Nerves and questions',
    text: '**Handling questions**\n– Listen to the entire question and pause briefly.\n– Paraphrase the question so that everyone can hear it.\n– Answer concisely and stay on topic.\n– If you do not know the answer, say so and offer to follow up.\n\n**Managing nerves**\n– Accept nervousness as normal; it shows that you care.\n– Breathe slowly and deeply before you start.\n– Memorize your first two sentences.\n– Focus on your message and your audience, not on yourself.',
    beispiele: [
      ['That\'s a good question. If I understand you correctly, you\'re asking whether …', 'paraphrasing'],
      ['I\'m afraid I don\'t have the exact figures with me, but I\'ll send them to you by Friday.', 'not knowing the answer'],
      ['I think that goes a bit beyond today\'s topic – could we discuss it after the presentation?', 'staying on topic'],
    ],
  },
  {
    id: 'pitch',
    titel: 'Anatomy of a 1-minute pitch',
    tabelle: {
      kopf: ['Step', 'Time', 'Content'],
      zeilen: [
        ['**Hook**', '0–10 s', 'Grab attention with a question, a fact or a story.'],
        ['**Problem**', '10–20 s', 'Which need or pain point does your target group have?'],
        ['**Solution**', '20–35 s', 'Present your product, service or idea.'],
        ['**Value & USP**', '35–50 s', 'Why is it better than existing alternatives?'],
        ['**Call to action**', '50–60 s', 'What should the audience do next?'],
      ],
    },
    merke: 'Write your pitch out in full, then reduce it to keywords. Rehearse it with a timer: 60 seconds pass faster than you think. Spoken English: about 130–150 words per minute.',
  },
  {
    id: 'gutschlecht',
    titel: 'Good pitch vs. bad pitch',
    tabelle: {
      kopf: ['Bad pitch', 'Good pitch'],
      zeilen: [
        ['"Hi, um, so we\'re going to talk about our app."', '"How many minutes did you spend looking for a parking space this week?"'],
        ['lists every feature', 'focuses on one problem and one clear benefit'],
        ['vague: "It\'s really good and cheap."', 'concrete: "It saves commuters 20 minutes a day for €3 a month."'],
        ['no target group', '"for students who commute to Wieselburg"'],
        ['ends with "That\'s it."', 'ends with a call to action: "Download the beta today – the QR code is on the screen."'],
        ['reads from notes, no eye contact', 'speaks freely, looks at the audience, pauses'],
        ['runs over time', 'stays within 60 seconds'],
      ],
    },
  },
  {
    id: 'feedback',
    titel: 'Peer feedback criteria',
    tabelle: {
      kopf: ['Criterion', 'Guiding question'],
      zeilen: [
        ['Hook', 'Did the opening capture attention immediately?'],
        ['Clarity', 'Was the core message clear and memorable?'],
        ['Structure', 'Did the pitch follow a logical sequence?'],
        ['Delivery', 'Were voice, eye contact and body language convincing?'],
        ['Timing', 'Did the group stay within 60 seconds?'],
        ['Call to action', 'Was it clear what the audience should do next?'],
      ],
    },
    merke: '**Feedback rule:** first name one strength, then one concrete suggestion for improvement. *I really liked your hook because … One thing you could improve is …*',
  },
];

const uebungen: Aufgabe[] = [
  {
    id: 'p1', typ: 'reihenfolge', frage: 'Put the five steps of a 1-minute pitch in the correct order.',
    elemente: ['Hook', 'Problem', 'Solution', 'Value & USP', 'Call to action'],
    erklaerung: 'Hook → problem → solution → value & USP → call to action.', regel: 'pitch',
  },
  {
    id: 'p2', typ: 'zuordnen', frage: 'Match each sentence from a pitch with its step.',
    paare: [
      ['Did you know that 40% of food in Austria ends up in the trash?', 'Hook'],
      ['Students want to eat healthily, but they have little time and money.', 'Problem'],
      ['MealMate plans your week and creates one shopping list.', 'Solution'],
      ['Unlike recipe apps, it uses what is already in your fridge.', 'Value & USP'],
      ['Scan the QR code and try it free for a month.', 'Call to action'],
    ],
    erklaerung: 'Each sentence has one function in the pitch.', regel: 'pitch',
  },
  {
    id: 'p3', typ: 'kategorien', frage: 'Good pitch or bad pitch? Sort the features.',
    kategorien: ['good pitch', 'bad pitch'],
    elemente: [
      ['starts with a surprising fact', 0], ['names a clear target group', 0], ['gives concrete numbers', 0], ['ends with a call to action', 0],
      ['starts with "Um, so …"', 1], ['lists every single feature', 1], ['ends with "That\'s it."', 1], ['takes 90 seconds', 1],
    ],
    erklaerung: 'A good pitch is short, concrete, audience-focused and ends with a call to action.', regel: 'gutschlecht',
  },
  mc('p4', 'Which is the strongest hook for a pitch about a bike-sharing app?', ['"How much time did you lose in traffic this week?"', '"Hello, my name is Lisa and this is our app."', '"Today we want to present our app to you."', '"Our app is about bikes."'], 'A hook makes the audience think or feel something in the first seconds – a question or surprising fact works well.', 'pitch'),
  mc('p5', 'Which sentence is the best call to action?', ['"Download the app today – the QR code is on the screen."', '"That\'s it. Thank you."', '"So, yes, that was our pitch."', '"Any questions? No? OK."'], 'A call to action tells the audience exactly what to do next.', 'pitch'),
  mc('p6', 'Which statement describes a USP?', ['"It\'s the only charger that works with every e-bike brand."', '"It\'s a good product."', '"Many people need chargers."', '"We are a team of four students."'], 'USP = unique selling proposition: what makes you better than the alternatives.', 'pitch'),
  {
    id: 'p7', typ: 'zuordnen', frage: 'Match the phrase with its function.',
    paare: [
      ['I\'ve divided my talk into three parts.', 'giving an overview'],
      ['Let\'s move on to the costs.', 'starting a new point'],
      ['As you can see on this chart, …', 'referring to visuals'],
      ['To sum up, …', 'summarizing'],
      ['I\'d be happy to answer any questions.', 'inviting questions'],
    ],
    erklaerung: 'Signposting tells the audience where you are.', regel: 'signposting',
  },
  gaps('p8', 'Complete the opening of a presentation.', 'Good morning, everyone, and thank you for [[coming]]. The [[aim|purpose|goal]] of my presentation is to show you how we can reduce packaging waste. I\'ve [[divided]] my talk into three parts. [[First|Firstly|First of all]], I\'ll look at the problem. Then I\'ll present our solution, and [[finally|lastly]], I\'ll talk about the costs.', 'Standard opening phrases: thank you for coming · the aim of … · I\'ve divided my talk into … · first, then, finally.', 'signposting'),
  gaps('p9', 'Complete the closing of a presentation.', 'To [[sum]] up, our new packaging is cheaper, lighter and fully recyclable. So my [[request|recommendation|suggestion]] to you is to approve a test run in three stores. Thank you for your [[attention]]. I\'d be happy to [[answer|take]] any questions.', 'Closing: summary + call to action + thanks + questions.', 'signposting'),
  wahl('p10', 'Let\'s [move on to|move to on|go further with] the next point.', 'move on to = start a new point.', 'signposting'),
  wahl('p11', 'As you can [see|look|watch] on this slide, sales have doubled.', 'As you can see …', 'signposting'),
  wahl('p12', 'This [leads us to|brings us at|goes us to] our final point: the budget.', 'This leads us to …', 'signposting'),
  wahl('p13', '[Take|Make|Give] Red Bull, for instance.', 'Take X, for instance/for example.', 'signposting'),
  mc('p14', 'Someone asks a question you cannot answer. What is the best reaction?', ['"I don\'t have the exact figures with me, but I\'ll send them to you by Friday."', '"That\'s not important."', '"Hmm … maybe 20%? Or 30%?"', '"Next question, please."'], 'Be honest and offer to follow up – never guess.', 'qa'),
  mc('p15', 'What is the first step when you receive a question from the audience?', ['Listen to the entire question and pause briefly.', 'Start answering as soon as you know what it\'s about.', 'Look at your slides.', 'Thank the person five times.'], 'Listen, pause, paraphrase, then answer concisely.', 'qa'),
  {
    id: 'p16', typ: 'kategorien', frage: 'Visual aids: do or avoid?',
    kategorien: ['do', 'avoid'],
    elemente: [['one key idea per slide', 0], ['keywords instead of full sentences', 0], ['simple charts', 0], ['a consistent template', 0], ['reading slides aloud', 1], ['long bullet lists', 1], ['flying animations', 1], ['images without sources', 1]],
    erklaerung: 'Slides support you – they don\'t replace you.', regel: 'visuals',
  },
  {
    id: 'p17', typ: 'mehrfach', frage: 'Which tips help against nervousness? Choose all that apply.',
    optionen: ['Memorize your first two sentences.', 'Breathe slowly and deeply before you start.', 'Rehearse out loud at least twice.', 'Read the whole presentation from your notes.', 'Avoid looking at the audience.'],
    loesungen: [0, 1, 2], erklaerung: 'Preparation, breathing and a well-rehearsed start reduce nerves; reading and avoiding eye contact make it worse.', regel: 'qa',
  },
  mc('p18', 'Your presentation slot is 10 minutes. How long should you plan your talk?', ['about 9 minutes', 'exactly 10 minutes', '12 minutes – you can speak faster', '5 minutes'], 'Plan for about 10% less than the time limit.', 'vorbereitung'),
  mc('p19', 'How much time should the opening take in a 10-minute presentation?', ['about 1–1.5 minutes', 'about 4 minutes', 'about 10 seconds', 'about half of the time'], 'Opening ≈ 10–15%, main part ≈ 70–80%, closing ≈ 10%.', 'struktur'),
  mc('p20', 'Which is the most constructive peer feedback?', ['"Your hook was really strong because the question made me think. One thing you could improve is eye contact – you mostly looked at the screen."', '"It was bad."', '"Everything was perfect."', '"You said um a lot and your slides were ugly."'], 'Feedback rule: first one strength, then one concrete suggestion.', 'feedback'),
  wahl('p21', 'If I [understand|am understanding|understood] you correctly, you\'re asking about the delivery time.', 'Paraphrasing a question: If I understand you correctly, …', 'qa'),
  mc('p22', 'Roughly how many words fit into a 60-second spoken pitch?', ['about 130–150', 'about 50', 'about 300', 'about 500'], 'Spoken English: about 130–150 words per minute – including pauses.', 'pitch'),
];

const pool: Aufgabe[] = [
  wahl('t01', 'Good morning, everyone. Thank you for [coming|come|to come].', 'thank you for + -ing.', 'signposting'),
  wahl('t02', 'The [aim|goal to|reason why] of this presentation is to show you our new concept.', 'The aim of this presentation is to …', 'signposting'),
  wahl('t03', 'I\'ve divided my talk [into|in|on] three parts.', 'divide into.', 'signposting'),
  wahl('t04', '[First|At first|Firstly of all], I\'ll give you some background.', 'First / First of all / Firstly – not "At first" (= in the beginning, later things changed).', 'signposting'),
  wahl('t05', 'Let\'s now [turn to|turn at|turn for] the financial side.', 'turn to = move to a new topic.', 'signposting'),
  wahl('t06', 'As you can see [on|in|at] this slide, sales have doubled.', 'on this slide.', 'signposting'),
  wahl('t07', 'This chart [shows|is showing to|shows to] our market share in 2025.', 'This chart shows …', 'signposting'),
  wahl('t08', 'To [sum up|sum it|summary], we need a bigger budget.', 'To sum up, …', 'signposting'),
  wahl('t09', 'I\'d be happy to [answer|respond|reply] any questions.', 'answer questions (respond/reply to questions).', 'signposting'),
  wahl('t10', 'That brings me to the [end|finish|stop] of my presentation.', 'the end of my presentation.', 'signposting'),
  wahl('t11', 'Let me [give|make|do] you an example.', 'give an example.', 'signposting'),
  wahl('t12', 'I\'ll [go into|go in|go on] more detail later.', 'go into detail.', 'signposting'),
  wahl('t13', 'Feel free to [interrupt|interrupting|interrupted] me if you have any questions.', 'feel free to + base form.', 'signposting'),
  wahl('t14', 'Thank you very much for your [attention|attendance|attentiveness].', 'Thank you for your attention.', 'signposting'),
  wahl('t15', 'Have you ever wondered [why|why do|why are] so many start-ups fail?', 'indirect question: why + subject + verb.', 'pitch'),
  wahl('t16', 'Our app [solves|solve|is solving to] this problem in three clicks.', 'he/she/it + -s.', 'pitch'),
  wahl('t17', 'Unlike other apps, ours [works|work|is work] offline.', 'present simple for facts.', 'pitch'),
  wahl('t18', 'Scan the QR code and [try|trying|to try] it for free.', 'imperative: Scan … and try …', 'pitch'),
  wahl('t19', 'Imagine you [could|can to|would can] save two hours every week.', 'Imagine you could …', 'pitch'),
  wahl('t20', 'Our target group [is|are being|be] students who commute every day.', 'target group + is (singular).', 'pitch'),
  wahl('t21', 'It\'s [cheaper|more cheap|cheapper] than any other solution on the market.', 'cheap – cheaper.', 'pitch'),
  wahl('t22', 'It\'s the [most reliable|reliablest|more reliable] charger we have ever tested.', 'superlative of long adjectives: the most …', 'pitch'),
  wahl('t23', 'We are looking [for|after|about] investors who share our vision.', 'look for = search.', 'pitch'),
  wahl('t24', 'Join us and [be|being|to be] part of the change!', 'imperative.', 'pitch'),
  wahl('t25', 'That\'s a very good [question|ask|asking].', 'a good question.', 'qa'),
  wahl('t26', 'I\'m afraid I don\'t know the exact figure, but I\'ll [find out|find|find it out it] and get back to you.', 'find out = discover information.', 'qa'),
  wahl('t27', 'Could you [repeat|repeat again|say again] the question, please?', 'repeat (not "repeat again").', 'qa'),
  wahl('t28', 'If I understand you correctly, you [want to know|want know|are wanting to know] whether it\'s safe.', 'want to know whether …', 'qa'),
  wahl('t29', 'Maybe we could [discuss|discuss about|talk over about] that after the presentation.', 'discuss something (no "about").', 'qa'),
  wahl('t30', 'Can everybody [hear|listen|hearing] me at the back?', 'hear = perceive sound.', 'delivery'),
  wahl('t31', 'On the next slide, you can see [an|a|the an] overview of our costs.', 'overview starts with a vowel sound → an.', 'signposting'),
  wahl('t32', 'I\'d like to [start|starting|started] with a short story.', 'I\'d like to + base form.', 'signposting'),
  wahl('t33', 'This leads [us|to us|for us] to the most important point.', 'This leads us to …', 'signposting'),
  wahl('t34', 'Let me briefly [summarize|summary|summarizing] the main points.', 'let me + base form.', 'signposting'),
  wahl('t35', 'Our main competitor [has|have|is having] 40% of the market.', 'he/she/it has.', 'pitch'),
  wahl('t36', 'So, what\'s in it [for|to|by] you?', 'What\'s in it for you? = what is your benefit.', 'pitch'),
  wahl('t37', 'The figures [speak|tell|say] for themselves.', 'The figures speak for themselves.', 'signposting'),
  wahl('t38', 'I\'m going to [talk about|talk|discuss about] three key benefits.', 'talk about / discuss.', 'signposting'),
];

const korrektur: AufgabeFehler[] = [
  fehler('k1', 'Pitch script: find the 6 language mistakes.', 'Have you ever {wonder|wondered|present perfect: have + past participle} how much food you throw away? In Austria, every household {waste|wastes|he/she/it → -s} around 130 kilos of food per year. Our app FreshCheck {help|helps|he/she/it → -s} you to use what is already in your fridge. Unlike other apps, it {work|works|he/she/it → -s} without registration. It\'s {more cheap|cheaper|short adjective → -er} than a single pizza: only €1 a month. So please {scanning|scan|imperative → base form} the QR code and try it today!', 'In a pitch, small grammar mistakes cost credibility.', 'pitch'),
  fehler('k2', 'Presentation opening: find the 5 mistakes.', 'Good morning, everyone, and thank you for {come|coming|thank you for + -ing}. My name is Jana and I {works|work|I → base form without -s} as a junior marketing manager at Alpenquell. {At first|First|At first = in the beginning (contrast); for a sequence: First}, I will talk about our market. Then I will {explain you|explain to you|explain something to somebody} our new strategy. Feel free to {asking|ask|feel free to + base form} questions at any time.', 'Typical German-speaker mistakes in presentations.', 'signposting'),
  fehler('k3', 'Presentation closing: find the 5 mistakes.', 'To {summary|sum up|To sum up = to summarize}, our campaign reached 2 million people. As you can {look|see|As you can see} on this slide, sales {raised|rose|rise – rose – risen (no object)} by 12%. My {recommend|recommendation|noun needed: recommendation} is to continue the campaign. Thank you for your {attendance|attention|Thank you for your attention}. I am happy to answer any questions.', 'A strong closing: summary, recommendation, thanks, questions.', 'signposting'),
];


const training = { titel: 'Presentation phrases', info: 'signposting & pitch language', text: 'Each task practices a phrase you can use in presentations, pitches and Q&A.', pool };

export const pitchAufgabe: Schreibaufgabe = {
  id: 'pitch-script',
  textsorte: 'Pitch script',
  thema: 'Your 1-minute pitch',
  situation: 'The FH Wieselburg start-up competition invites students to pitch a product, service or business idea in **exactly 60 seconds**. The jury consists of two lecturers, a bank representative and a regional entrepreneur. You can choose your idea freely – or use one of the ideas below.',
  arbeitsauftraege: [
    'Start with a hook that grabs the jury\'s attention.',
    'Describe the problem or need of your target group.',
    'Present your solution.',
    'Explain your value and USP – why it is better than existing alternatives.',
    'End with a clear call to action.',
    'Then record yourself and check your timing (max. 60 seconds).',
  ],
  woerter: [110, 150],
  minuten: 20,
  beilage: {
    titel: 'Ideas you can use',
    quelle: 'Start-up competition, FH Wieselburg (fictional)',
    text: `**RideShare Wieselburg** – an app that matches students who commute by car from the same region; costs are split automatically.

**ReCup Campus** – a deposit cup system for all cafés on campus; €1 deposit, return at any partner café.

**StudyBox** – a monthly box with healthy snacks from regional farmers, delivered to student flats.

**LabelCheck** – a browser extension that shows the carbon footprint of products in online shops.

Jury criteria: hook · clarity · structure · delivery · timing · call to action`,
  },
  steckbrief: [
    { titel: 'Purpose', text: 'A pitch condenses an idea into 60 seconds, from hook to call to action. The goal is not to explain everything but to make the audience **want to know more**.' },
    { titel: 'Structure', text: '– **Hook** (0–10 s): question, surprising fact or story\n– **Problem** (10–20 s): need or pain point of the target group\n– **Solution** (20–35 s): your product, service or idea\n– **Value & USP** (35–50 s): why it is better\n– **Call to action** (50–60 s): what should the audience do next?' },
    { titel: 'Language', text: '– Short, simple sentences – it is written to be **spoken**\n– Address the audience directly: *you, imagine, have you ever …?*\n– Concrete numbers instead of vague adjectives\n– Present simple for facts, imperative for the call to action\n– About 130–150 words for 60 seconds' },
  ],
  checkliste: [
    'My first sentence is a hook (question, fact or story) – not "Hello, my name is …".',
    'The target group and their problem are clear.',
    'I name one clear benefit and a USP.',
    'I use at least one concrete number.',
    'My pitch ends with a call to action, not with "That\'s it".',
    'Sentences are short enough to say in one breath.',
    'I have recorded myself and stayed within 60 seconds.',
  ],
  formulierungshilfen: [
    { titel: 'Hook', beispiele: ['Have you ever …?', 'Did you know that …?', 'Imagine you could …', 'Last Monday, I spent 25 minutes looking for a parking space.'] },
    { titel: 'Problem and solution', beispiele: ['The problem is that …', 'Many students struggle with …', 'That\'s why we developed …', 'With X, you can …'] },
    { titel: 'Value & USP', beispiele: ['Unlike other solutions, …', 'It\'s the only … that …', 'It saves you … minutes/euros a week.', 'What makes it different is …'] },
    { titel: 'Call to action', beispiele: ['Download the app today.', 'Scan the QR code and try it for free.', 'Join our pilot project next semester.', 'Vote for us!'] },
  ],
  kriterien: [
    'Follows the five-step pitch structure: hook, problem, solution, value & USP, call to action.',
    'Length suitable for 60 seconds of speaking (about 110–150 words).',
    'Strong opening hook and a concrete, action-oriented call to action.',
    'Clear target group and concrete benefits (numbers, examples) instead of vague claims.',
    'Written for speaking: short sentences, direct address, persuasive but credible language.',
  ],
  aufnahme: {
    sekunden: 60,
    kriterien: [
      ['Hook', 'Did the opening capture attention immediately?'],
      ['Clarity', 'Was the core message clear and memorable?'],
      ['Structure', 'Did the pitch follow a logical sequence?'],
      ['Delivery', 'Were voice, eye contact and body language convincing?'],
      ['Timing', 'Did you stay within 60 seconds?'],
      ['Call to action', 'Was it clear what the audience should do next?'],
    ],
  },
};

export const pitch: Kapitel = {
  id: 'pitch',
  titel: 'Presentations & Pitching',
  kurz: 'Message, structure, delivery, signposting, the 1-minute pitch',
  abzeichen: { symbol: '🎤', name: 'Pitch Perfect' },
  lernziel: 'You can structure and deliver a convincing presentation, use signposting language, handle questions, give constructive peer feedback and deliver a 1-minute pitch from hook to call to action.',
  abschnitte,
  uebungen,
  training,
  korrektur,
  korrekturHinweis: 'Tap every language mistake – verb forms, comparatives, wrong phrases.',
  schreibaufgabe: 'pitch-script',
  schreibHinweis: 'Write your **pitch script**, get AI feedback on the text – then **record yourself** and check your timing and delivery.',
  testMinuten: 12,
  test: standardTest({ training, uebungen, korrektur }),
};
