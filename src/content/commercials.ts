import type { Abschnitt, Aufgabe, AufgabeFehler, Kapitel, Schreibaufgabe } from '../types';
import { fehler, gaps, mc, standardTest, wahl } from './helfer';

// Chapter "Analyzing Commercials". The ad scripts in the exercises are fictional.
// Real commercials are watched in the writing lab: students paste a YouTube link (lecturer suggestions can be added in commercialsAufgabe.video.vorschlaege).

const abschnitte: Abschnitt[] = [
  {
    id: 'aida',
    titel: 'How ads work: the AIDA model',
    tabelle: {
      kopf: ['Stage', 'Goal', 'Typical means'],
      zeilen: [
        ['**Attention**', 'stop the viewer from scrolling or switching', 'surprising image, sound, question, humor, famous face'],
        ['**Interest**', 'make the viewer want to see more', 'story, problem the audience knows, curiosity'],
        ['**Desire**', 'make the viewer want the product', 'benefits, emotions, lifestyle, social proof'],
        ['**Action**', 'make the viewer do something', 'call to action, offer, deadline, link, QR code'],
      ],
    },
    merke: 'AIDA is also a great structure for your own pitches and social media posts.',
  },
  {
    id: 'techniken',
    titel: 'Persuasive techniques',
    tabelle: {
      kopf: ['Technique', 'How it works', 'Example'],
      zeilen: [
        ['emotional appeal', 'creates feelings: joy, nostalgia, pride, love', 'a family Christmas reunion'],
        ['humor', 'makes the ad memorable and likeable', 'an absurd situation with a twist'],
        ['fear appeal', 'shows a risk the product helps to avoid', 'a burglary – then the alarm system'],
        ['celebrity endorsement', 'a famous person uses or recommends the product', 'a top athlete in a sports drink ad'],
        ['testimonial', 'ordinary users report their experience', '"Since I use X, I sleep better."'],
        ['bandwagon / social proof', '"everybody is doing it"', '"Join 2 million happy customers."'],
        ['scarcity / urgency', 'limited time or quantity', '"Only until Sunday!"'],
        ['problem – solution', 'shows a problem, then the product solves it', 'stained shirt → detergent'],
        ['comparison', 'compares with competitors or "before/after"', '"40% more battery life than the leading brand"'],
        ['storytelling', 'a mini story with characters and a turning point', 'a lonely old man and his new neighbor'],
      ],
    },
  },
  {
    id: 'film',
    titel: 'Film language: describing what you see and hear',
    tabelle: {
      kopf: ['Element', 'Vocabulary'],
      zeilen: [
        ['Camera', 'close-up, wide shot, slow motion, fast cuts, aerial shot (drone), point-of-view shot'],
        ['Setting', 'The ad is set in … · The scene takes place in …'],
        ['Characters', 'protagonist, actors, voice-over (narrator), celebrity, ordinary people'],
        ['Sound', 'soundtrack, background music, jingle, sound effects, silence'],
        ['Text', 'slogan, tagline, on-screen text, subtitles, logo, packshot (final image of the product)'],
        ['Mood', 'upbeat, emotional, nostalgic, dramatic, humorous, calm, energetic'],
      ],
    },
    merke: 'A **slogan / tagline** is the short, memorable phrase linked to the brand: *"Red Bull gives you wiiings"*, *"Just do it."*',
  },
  {
    id: 'analyse',
    titel: 'Structure of an ad analysis',
    text: '1. **Introduction:** brand, product, title, year, length, where it was shown\n2. **Description:** what happens (setting, characters, story, music, slogan) – in the **present simple**\n3. **Analysis:** target group, message, persuasive techniques, AIDA\n4. **Evaluation:** Is it effective? Why (not)? Strengths and weaknesses\n5. **Conclusion:** overall judgment',
    beispiele: [
      ['The commercial **opens with** a close-up of a runner\'s face.', 'describing the beginning'],
      ['**In the next scene**, we see … · **Then** the music changes.', 'describing the sequence'],
      ['The ad **is aimed at** young urban professionals.', 'target group'],
      ['**The message seems to be** that …', 'interpreting'],
      ['The ad **appeals to** our desire for freedom.', 'persuasive technique'],
      ['**In my opinion**, the ad is highly effective **because** …', 'evaluating'],
    ],
    merke: 'Describe the ad in the **present simple** (*the woman opens the door*), like a story you are watching right now.',
  },
  {
    id: 'bewerten',
    titel: 'Evaluating an ad',
    tabelle: {
      kopf: ['Positive', 'Negative', 'Hedging'],
      zeilen: [
        ['memorable, eye-catching, catchy, clever, original, touching, convincing', 'confusing, boring, clichéd, misleading, over the top, forgettable', 'seems to, appears to, might, tends to, to some extent'],
      ],
    },
    beispiele: [
      ['The slogan is **catchy** and easy to remember.', 'catchy = easy to remember (songs, slogans)'],
      ['The story is touching, **but** the product **only appears** in the last two seconds.', 'balanced evaluation'],
      ['**Although** the ad is funny, it **may not** reach older viewers.', 'contrast + hedging'],
    ],
  },
  {
    id: 'adjektive',
    titel: 'Strong adjectives and false friends',
    tabelle: {
      kopf: ['Instead of …', 'say …'],
      zeilen: [
        ['very good', 'outstanding, excellent, impressive, powerful'],
        ['very bad', 'poor, weak, disappointing'],
        ['very funny', 'hilarious'],
        ['very sad', 'heartbreaking, moving'],
        ['interesting', 'thought-provoking, intriguing'],
      ],
    },
    achtung: ['The spot is very sympathic and the reclame is genial.', 'The ad is very likeable and the campaign is brilliant.'],
    merke: '**False friends:** *Reklame* → advertisement/ad (not "reclame") · *sympathisch* → likeable, pleasant (not "sympathetic" = mitfühlend) · *genial* → brilliant (English "genial" = friendly) · *Spot* → commercial (TV spot is possible, but "commercial" is more common).',
  },
];

const uebungen: Aufgabe[] = [
  {
    id: 'c1', typ: 'zuordnen', frage: 'Match the AIDA stage with the scene from a sneaker ad.',
    paare: [
      ['Attention', 'A runner bursts through a wall of paper.'],
      ['Interest', 'She is training for her first marathon after an injury.'],
      ['Desire', 'Slow motion shows the light, cushioned sole – she runs effortlessly.'],
      ['Action', '"Available now. Find your pair at the link below."'],
    ],
    erklaerung: 'Attention → Interest → Desire → Action.', regel: 'aida',
  },
  {
    id: 'c2', typ: 'zuordnen', frage: 'Which persuasive technique is used?',
    paare: [
      ['"Join over 3 million satisfied customers."', 'bandwagon / social proof'],
      ['A famous tennis player drinks the juice before a match.', 'celebrity endorsement'],
      ['"Offer ends at midnight!"', 'scarcity / urgency'],
      ['"Since I switched to this app, I save €50 a month," says Anna, 34.', 'testimonial'],
      ['A house burns down – then we see the smoke detector.', 'fear appeal'],
    ],
    erklaerung: 'Each technique targets a different motive.', regel: 'techniken',
  },
  mc('c3', 'An ad shows a grandfather and grandson rebuilding an old bicycle together. Which technique is mainly used?', ['emotional appeal / storytelling', 'comparison', 'scarcity', 'fear appeal'], 'A touching story creates emotions that are linked to the brand.', 'techniken', '*Script: Grandpa finds his old bike in the garage. Over a weekend, he and his grandson repair it. Final scene: they ride side by side. Slogan: "Some things are worth keeping." – Logo of a hardware store.*'),
  mc('c4', 'What is the target group of this ad most likely?', ['young parents', 'retired people', 'teenage gamers', 'business travelers'], 'Setting, characters and problem point to young parents.', 'analyse', '*Script: 3 a.m. A baby is crying. A tired father tries to find a clean bottle in a chaotic kitchen. Voice-over: "Nights are hard enough." The new dishwasher finishes in 30 minutes. Final shot: father and baby asleep on the sofa.*'),
  mc('c5', 'What is a "packshot"?', ['the final image showing the product and logo', 'a fast camera movement', 'the background music', 'a shot from a drone'], 'Packshot = final product shot, often with logo and slogan.', 'film'),
  {
    id: 'c6', typ: 'kategorien', frage: 'Camera, sound or text?',
    kategorien: ['camera', 'sound', 'text'],
    elemente: [['close-up', 0], ['slow motion', 0], ['aerial shot', 0], ['jingle', 1], ['voice-over', 1], ['soundtrack', 1], ['slogan', 2], ['subtitles', 2], ['on-screen text', 2]],
    erklaerung: 'Film language: what we see (camera), what we hear (sound), what we read (text).', regel: 'film',
  },
  {
    id: 'c7', typ: 'reihenfolge', frage: 'Put the parts of an ad analysis in a logical order.',
    elemente: ['Introduction: brand, product, year, length', 'Description: setting, characters, story, music', 'Analysis: target group, message, techniques', 'Evaluation: strengths and weaknesses', 'Conclusion: overall judgment'],
    erklaerung: 'Describe first, then analyze, then evaluate.', regel: 'analyse',
  },
  gaps('c8', 'Complete the description of an ad. Use the present simple.', 'The commercial [[opens|starts|begins]] with a close-up of a cyclist\'s face. In the next [[scene]], we [[see]] her racing through a rainy city. Upbeat music [[plays]] in the background. At the end, the slogan "Ride your way" [[appears]] on the screen.', 'Descriptions of ads use the present simple; opens with · in the next scene · appears on the screen.', 'analyse'),
  wahl('c9', 'The ad [is aimed at|aims to|is aiming] young professionals.', 'be aimed at = target.', 'analyse'),
  wahl('c10', 'The commercial [appeals to|appeals at|appeals for] our wish for freedom.', 'appeal to = attract, address.', 'analyse'),
  wahl('c11', 'The slogan is [catchy|catching|caught] and easy to remember.', 'catchy = easy to remember.', 'bewerten'),
  wahl('c12', 'The ad is set [in|on|at the] a small mountain village.', 'set in.', 'film'),
  mc('c13', 'Which sentence is a balanced evaluation?', ['"The story is touching, but the product only appears in the last two seconds, so viewers may not remember the brand."', '"The ad is good."', '"I like it because I like it."', '"It is the worst ad ever."'], 'Give reasons and weigh strengths and weaknesses.', 'bewerten'),
  {
    id: 'c14', typ: 'zuordnen', frage: 'False friends: match the German word with the correct English word.',
    paare: [['Reklame / Werbung', 'advertisement / advertising'], ['sympathisch', 'likeable'], ['genial', 'brilliant'], ['Werbespot', 'commercial'], ['eventuell', 'possibly']],
    erklaerung: '"sympathetic" means mitfühlend; "genial" means freundlich; "eventually" means schließlich.', regel: 'adjektive',
  },
  wahl('c15', 'The main actor is very [likeable|sympathetic|sympathic].', 'sympathisch = likeable.', 'adjektive'),
  wahl('c16', 'The ending is absolutely [brilliant|genial|genius-like].', 'genial (German) = brilliant.', 'adjektive'),
  wahl('c17', 'The ad was so funny – it was [hilarious|very hilarious|hilariously].', 'hilarious is already extreme – no "very".', 'adjektive'),
  mc('c18', 'An ad says: "New formula – 30% more cleaning power than before." Which technique?', ['comparison', 'celebrity endorsement', 'bandwagon', 'storytelling'], 'Before/after or competitor comparison.', 'techniken'),
  mc('c19', 'Which tense do you normally use to describe what happens in a commercial?', ['present simple', 'past simple', 'present perfect', 'future'], 'Describe the ad as if you are watching it now.', 'analyse'),
  gaps('c20', 'Complete the evaluation.', '[[Although]] the commercial is very entertaining, it [[may|might]] not be effective. The product [[only]] appears in the last second, and many viewers [[might|may]] not remember the brand. [[In]] my opinion, a clearer packshot would make the ad more convincing.', 'although · may/might (hedging) · only appears · in my opinion.', 'bewerten'),
];

const pool: Aufgabe[] = [
  wahl('t01', '"Only 100 pieces available!" is an example of [scarcity|testimonial|humor].', 'limited quantity → scarcity.', 'techniken'),
  wahl('t02', 'A famous actor recommends the product: [celebrity endorsement|bandwagon|fear appeal].', 'celebrity endorsement.', 'techniken'),
  wahl('t03', '"Everyone is switching to X!" is the [bandwagon|scarcity|comparison] technique.', 'bandwagon = social proof.', 'techniken'),
  wahl('t04', 'A customer tells their personal experience: [testimonial|endorsement by celebrity|jingle].', 'testimonial.', 'techniken'),
  wahl('t05', 'Showing a car accident to sell tires is a [fear appeal|humor appeal|bandwagon].', 'fear appeal.', 'techniken'),
  wahl('t06', 'A short melody linked to a brand is a [jingle|slogan|packshot].', 'jingle.', 'film'),
  wahl('t07', 'The voice we hear but don\'t see is the [voice-over|soundtrack|sound effect].', 'voice-over.', 'film'),
  wahl('t08', 'A very near shot of a face is a [close-up|wide shot|aerial shot].', 'close-up.', 'film'),
  wahl('t09', 'A shot from a drone high above is an [aerial shot|close-up|POV shot].', 'aerial shot.', 'film'),
  wahl('t10', 'The final image of the product with logo is the [packshot|close-up|teaser].', 'packshot.', 'film'),
  wahl('t11', 'The first stage of AIDA is [attention|action|awareness].', 'Attention.', 'aida'),
  wahl('t12', 'The last stage of AIDA is [action|attention|desire].', 'Action.', 'aida'),
  wahl('t13', 'Making the viewer want the product is the [desire|interest|action] stage.', 'Desire.', 'aida'),
  wahl('t14', 'The commercial [opens with|opens by|opens at] a shot of a city at night.', 'open with.', 'analyse'),
  wahl('t15', 'In the next scene, a woman [opens|opened|is opening to] the door.', 'present simple in descriptions.', 'analyse'),
  wahl('t16', 'The ad [is set in|is set at in|sets in] a futuristic city.', 'be set in.', 'analyse'),
  wahl('t17', 'The ad is clearly aimed [at|to|for] teenagers.', 'aimed at.', 'analyse'),
  wahl('t18', 'The ad appeals [to|at|on] our sense of humor.', 'appeal to.', 'analyse'),
  wahl('t19', 'The message [seems to be|seems being|is seeming] that you can achieve anything.', 'seem to be.', 'analyse'),
  wahl('t20', 'The slogan is short and [catchy|catching|catched].', 'catchy.', 'bewerten'),
  wahl('t21', 'The ad is very [eye-catching|eye-caught|eyes-catching].', 'eye-catching.', 'bewerten'),
  wahl('t22', 'The end of the ad is really [moving|moved|move].', 'moving = emotional.', 'bewerten'),
  wahl('t23', 'Some viewers might find the ad [misleading|misled|mislead].', 'misleading = gives a false impression.', 'bewerten'),
  wahl('t24', '[Although|Despite|However] the ad is funny, the message is unclear.', 'although + clause.', 'bewerten'),
  wahl('t25', '[Despite|Although|Even] its high budget, the ad is forgettable.', 'despite + noun.', 'bewerten'),
  wahl('t26', 'The new [advertisement|reclame|advertising] was shown during the Super Bowl.', 'an advertisement (countable).', 'adjektive'),
  wahl('t27', 'The main character is very [likeable|sympathetic|sympathic].', 'sympathisch = likeable.', 'adjektive'),
  wahl('t28', 'The idea is [brilliant|genial|geniale].', 'genial = brilliant.', 'adjektive'),
  wahl('t29', 'The scene with the dog is [hilarious|very hilarious|hilarity].', 'hilarious.', 'adjektive'),
  wahl('t30', 'The ad might [eventually|possibly|eventual] win an award. (= in the end, after a long time)', 'eventually = in the end (German: schließlich).', 'adjektive'),
  wahl('t31', 'The music [creates|makes up|does] a nostalgic mood.', 'create a mood.', 'film'),
  wahl('t32', 'At the end, the logo [appears|appear|is appear] on the screen.', 'he/she/it + -s.', 'analyse'),
  wahl('t33', 'We [hear|listen|are hearing to] a calm voice-over.', 'hear = perceive.', 'analyse'),
  wahl('t34', 'The ad uses fast [cuts|cutting|cuttings] to create energy.', 'fast cuts.', 'film'),
  wahl('t35', 'Overall, I think the ad is highly [effective|efficient|effectual] because people remember the brand.', 'effective = achieves its goal.', 'bewerten'),
  wahl('t36', 'In my [opinion|meaning|view of] the ad is too long.', 'In my opinion (German Meinung ≠ meaning).', 'bewerten'),
];

const korrektur: AufgabeFehler[] = [
  fehler('k1', 'Ad description: find the 6 mistakes.', 'The commercial {opened|opens|describe ads in the present simple} with a close-up of a young woman. She {stand|stands|he/she/it → -s} on a mountain top at sunrise. In the next scene, we {are hearing|hear|hear is a state verb here} a calm voice-over. The ad is clearly aimed {to|at|aimed at} young urban professionals. It appeals {at|to|appeal to} their wish for freedom. At the end, the slogan "Find your peak" {appear|appears|he/she/it → -s} on the screen.', 'Present simple and correct prepositions in descriptions.', 'analyse'),
  fehler('k2', 'Ad evaluation: find the 5 false friends and word choice mistakes.', 'In my {meaning|opinion|Meinung = opinion}, the {reclame|advertisement|Reklame = advertisement} is very effective. The main actor is {sympathic|likeable|sympathisch = likeable}, and the idea with the talking dog is {genial|brilliant|genial = brilliant}. {Eventually|Possibly|eventuell = possibly; eventually = in the end} it could also work in other countries.', 'False friends are the most common mistakes in ad reviews.', 'adjektive'),
  fehler('k3', 'Ad analysis: find the 5 mistakes.', 'The ad uses a {celebrity endorsment|celebrity endorsement|spelling} by a famous footballer. The music is {energetically|energetic|adjective after be} and the cuts are fast. {Despite|Although|although + clause} the ad is entertaining, the message is not clear. The slogan is {catching|catchy|catchy = easy to remember}, but the product only appears {in the end of|at the end of|at the end of} the ad.', 'Spelling, adjectives and linking words.', 'bewerten'),
];

const training = { titel: 'Ad analysis drill', info: 'techniques & film language', text: 'Identify persuasive techniques and film language and practice the phrases for describing and evaluating ads.', pool };

export const adAufgabe: Schreibaufgabe = {
  id: 'ad-review',
  textsorte: 'Ad analysis',
  thema: 'Analyze a commercial of your choice',
  situation: 'For the class blog "Ads we love – and hate", every student analyzes one commercial. Choose a commercial from YouTube (ideally one discussed in class or one from a well-known brand), paste the link in the writing tab and watch it at least twice. Then write your analysis.',
  arbeitsauftraege: [
    'Introduce the commercial: brand, product, year (if known), length.',
    'Describe what happens: setting, characters, story, music, slogan.',
    'Analyze the target group, the message and at least two persuasive techniques (you may use AIDA).',
    'Evaluate the commercial: is it effective? Give reasons, including one weakness.',
    'End with a short conclusion.',
  ],
  woerter: [250, 320],
  minuten: 40,
  beilage: {
    titel: 'Analysis grid',
    quelle: 'Business English 1 | PMPM',
    text: `**Facts:** brand · product · year · length · channel (TV, YouTube, social media)

**Description:** setting · characters · story · camera (close-ups, slow motion …) · music/sound · on-screen text · slogan · packshot

**Analysis:** target group · core message · persuasive techniques (emotional appeal, humor, fear, celebrity, testimonial, bandwagon, scarcity, problem–solution, comparison, storytelling) · AIDA

**Evaluation:** memorable? convincing? fits the brand? weaknesses? would you buy the product?`,
  },
  steckbrief: [
    { titel: 'Purpose', text: 'An ad analysis explains **how** a commercial tries to persuade its audience and evaluates **how well** it works. Description is only the basis – the focus is on analysis and evaluation.' },
    { titel: 'Structure', text: '– **Introduction:** facts about the ad\n– **Description:** what we see and hear (present simple)\n– **Analysis:** target group, message, techniques\n– **Evaluation:** strengths and weaknesses with reasons\n– **Conclusion:** overall judgment' },
    { titel: 'Language', text: '– Describing: *The commercial opens with …, In the next scene …, The ad is set in …*\n– Analyzing: *is aimed at, appeals to, the message seems to be, uses … to …*\n– Evaluating: *catchy, eye-catching, convincing, misleading; although, however; in my opinion*\n– Avoid false friends: *likeable* (not sympathic), *brilliant* (not genial), *advertisement* (not reclame)' },
  ],
  checkliste: [
    'I have pasted the YouTube link of my commercial.',
    'The introduction names brand, product and (if known) the year.',
    'The description is in the present simple.',
    'I name the target group and the core message.',
    'I analyze at least two persuasive techniques with examples from the ad.',
    'My evaluation includes reasons and at least one weakness.',
    'No false friends (sympathic, genial, reclame).',
    'Word count: 250–320 words.',
  ],
  formulierungshilfen: [
    { titel: 'Introduction and description', beispiele: ['The commercial for … was released in … and is … seconds long.', 'It opens with …', 'In the next scene, we see …', 'The ad ends with a packshot and the slogan "…".'] },
    { titel: 'Analysis', beispiele: ['The ad is clearly aimed at …', 'The core message seems to be that …', 'It appeals to our desire for …', 'By using a celebrity, the brand …'] },
    { titel: 'Evaluation', beispiele: ['In my opinion, the ad is highly effective because …', 'One weakness is that …', 'Although the story is touching, …', 'Overall, …'] },
  ],
  kriterien: [
    'Clear structure: introduction, description, analysis, evaluation, conclusion.',
    'Description in the present simple; analysis goes beyond description (target group, message, at least two persuasive techniques with evidence).',
    'Evaluation is reasoned and balanced, including a weakness.',
    'Precise vocabulary for film language and persuasion; no false friends.',
    'Only assess what the student describes – the assessor may not have seen the video.',
  ],
  video: { vorschlaege: [] },
};

export const commercials: Kapitel = {
  id: 'commercials',
  titel: 'Analyzing Commercials',
  kurz: 'AIDA, persuasive techniques, film language, describing and evaluating ads',
  abzeichen: { symbol: '🎬', name: 'Ad Critic' },
  lernziel: 'You can describe a commercial precisely, identify its target group, message and persuasive techniques, and evaluate its effectiveness in well-structured English – without false friends.',
  abschnitte,
  uebungen,
  training,
  korrektur,
  korrekturHinweis: 'Tap every mistake – tenses, prepositions, false friends, adjectives.',
  schreibaufgabe: 'ad-review',
  schreibHinweis: 'Choose a real **commercial on YouTube** – it is embedded right next to your text – and write your **ad analysis**.',
  testMinuten: 12,
  test: standardTest({ training, uebungen, korrektur }),
};
