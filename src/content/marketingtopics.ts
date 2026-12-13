import type { Abschnitt, Aufgabe, AufgabeFehler, Kapitel, Schreibaufgabe } from '../types';
import { fehler, gaps, mc, standardTest, wahl } from './helfer';

// Chapter "Marketing Topics" – key vocabulary for the student presentations on general marketing topics.

const abschnitte: Abschnitt[] = [
  {
    id: 'branding',
    titel: 'Branding',
    text: 'A **brand** is more than a logo: it is the sum of all impressions and associations people have of a company or product.',
    tabelle: {
      kopf: ['Term', 'Meaning'],
      zeilen: [
        ['brand identity', 'how the company wants to be seen (name, logo, colors, values, tone of voice)'],
        ['brand image', 'how customers actually see the brand'],
        ['brand awareness', 'how well people know the brand'],
        ['brand loyalty', 'customers buy the brand again and again'],
        ['brand equity', 'the value a brand adds to a product'],
        ['brand positioning', 'the place a brand wants to occupy in customers\' minds compared with competitors'],
        ['rebranding', 'changing a brand\'s name, logo or image'],
      ],
    },
    beispiele: [['Patagonia has built a strong brand identity around environmental activism.', 'identity based on values'], ['After the scandal, the brand image suffered.', 'image = perception']],
  },
  {
    id: 'social',
    titel: 'Social media marketing',
    tabelle: {
      kopf: ['Term', 'Meaning'],
      zeilen: [
        ['organic reach', 'people who see a post without paid promotion'],
        ['paid reach', 'people reached through ads'],
        ['engagement (rate)', 'likes, comments, shares and saves in relation to reach or followers'],
        ['impressions', 'how often content was displayed'],
        ['user-generated content (UGC)', 'content created by customers, e.g. reviews or photos'],
        ['community management', 'interacting with followers, answering comments and messages'],
        ['to go viral', 'to spread very quickly online'],
        ['algorithm', 'the system that decides which content users see'],
      ],
    },
    achtung: ['We posted it on Instagram and it went virus.', 'We posted it on Instagram and it went viral.'],
  },
  {
    id: 'influencer',
    titel: 'Influencer marketing',
    text: 'Companies work with people who have a large and engaged following.\n\n– **mega-influencers:** over 1 million followers (celebrities)\n– **macro-influencers:** 100,000 – 1 million\n– **micro-influencers:** 10,000 – 100,000 – often higher engagement and credibility\n– **nano-influencers:** under 10,000 – very close relationship with their community\n\n**Key terms:** sponsored post, brand ambassador, collaboration, affiliate link, discount code, authenticity, credibility, target audience',
    merke: 'Paid cooperations must be **labeled as advertising** (e.g. "ad", "sponsored", "paid partnership"). Hidden advertising is illegal in the EU.',
  },
  {
    id: 'content',
    titel: 'Content marketing and storytelling',
    text: '**Content marketing** means creating useful or entertaining content (videos, blog articles, podcasts, guides) instead of pushing direct advertising. The goal is to attract and keep customers by offering value.\n\n**Storytelling** turns a message into a story with a hero, a challenge and a solution – people remember stories much better than facts.',
    beispiele: [
      ['Red Bull Media House produces films, magazines and live streams about extreme sports.', 'content marketing'],
      ['The ad tells the story of a grandmother who learns to use video calls to talk to her grandchildren.', 'storytelling'],
    ],
  },
  {
    id: 'journey',
    titel: 'The customer journey',
    tabelle: {
      kopf: ['Stage', 'What the customer does', 'Marketing goal'],
      zeilen: [
        ['Awareness', 'becomes aware of a need and of the brand', 'reach, visibility'],
        ['Consideration', 'compares options, reads reviews', 'information, trust'],
        ['Purchase (conversion)', 'decides and buys', 'easy buying process'],
        ['Retention', 'uses the product, contacts service', 'satisfaction, loyalty'],
        ['Advocacy', 'recommends the brand to others', 'reviews, word of mouth'],
      ],
    },
    text: 'Every contact between a customer and a brand is a **touchpoint** – an ad, a website, a shop, a call to customer service.',
  },
  {
    id: 'nachhaltig',
    titel: 'Sustainability and greenwashing',
    text: '**Sustainable marketing** promotes products and practices that are good for the environment and society in the long term.\n\n**Greenwashing** means making a product or company look more environmentally friendly than it really is – for example with vague claims ("eco", "natural", "green"), irrelevant claims or hidden trade-offs.\n\n**Key terms:** carbon footprint, carbon-neutral, recyclable, biodegradable, circular economy, fair trade, corporate social responsibility (CSR), transparency',
    achtung: ['Our bottle is 100% eco.', 'Our bottle is made from 100% recycled plastic and can be recycled again.'],
    merke: 'Since September 2026, EU rules (Directive (EU) 2024/825) ban generic environmental claims like "eco-friendly" or "green" unless they can be proven. Concrete, verifiable facts build trust.',
  },
  {
    id: 'kpis',
    titel: 'Measuring success: KPIs',
    tabelle: {
      kopf: ['KPI', 'Meaning'],
      zeilen: [
        ['reach', 'number of people who saw the content'],
        ['click-through rate (CTR)', 'clicks ÷ impressions'],
        ['conversion rate', 'percentage of visitors who buy or sign up'],
        ['cost per click (CPC)', 'what you pay for one click on an ad'],
        ['customer acquisition cost (CAC)', 'what it costs to win one new customer'],
        ['customer lifetime value (CLV)', 'total revenue a customer brings over time'],
        ['return on investment (ROI)', 'profit compared with the money invested'],
      ],
    },
  },
  {
    id: 'trends',
    titel: 'Describing trends',
    tabelle: {
      kopf: ['Up', 'Down', 'No change', 'How much / how fast'],
      zeilen: [
        ['rise, increase, grow, go up, climb', 'fall, drop, decrease, decline, go down', 'remain stable, stay the same, level off', 'sharply, significantly, steadily, slightly, gradually'],
        ['a rise, an increase, growth', 'a fall, a drop, a decrease, a decline', 'a period of stability', 'a sharp rise, a slight drop, steady growth'],
      ],
    },
    beispiele: [
      ['Engagement **rose sharply** after the campaign.', 'verb + adverb'],
      ['There was a **slight drop in** sales in May.', 'adjective + noun; drop in'],
      ['Sales increased **by** 12% **to** €4.5 million.', 'by = difference, to = final value'],
    ],
    achtung: ['The sales have raised by 10%.', 'Sales have risen by 10%. (rise – rose – risen, no object)'],
  },
];

const uebungen: Aufgabe[] = [
  {
    id: 'v1', typ: 'zuordnen', frage: 'Match the branding term with its meaning.',
    paare: [
      ['brand awareness', 'how well people know the brand'],
      ['brand image', 'how customers actually see the brand'],
      ['brand identity', 'how the company wants to be seen'],
      ['brand loyalty', 'customers buy the brand again and again'],
      ['rebranding', 'changing name, logo or image'],
    ],
    erklaerung: 'Identity = what the company sends, image = what customers receive.', regel: 'branding',
  },
  {
    id: 'v2', typ: 'zuordnen', frage: 'Match the social media term with its meaning.',
    paare: [
      ['organic reach', 'people who see a post without paid promotion'],
      ['engagement', 'likes, comments, shares and saves'],
      ['user-generated content', 'content created by customers'],
      ['to go viral', 'to spread very quickly online'],
      ['impressions', 'how often content was displayed'],
    ],
    erklaerung: 'Key metrics and terms of social media marketing.', regel: 'social',
  },
  {
    id: 'v3', typ: 'reihenfolge', frage: 'Put the stages of the customer journey in order.',
    elemente: ['awareness', 'consideration', 'purchase', 'retention', 'advocacy'],
    erklaerung: 'Awareness → consideration → purchase → retention → advocacy.', regel: 'journey',
  },
  {
    id: 'v4', typ: 'kategorien', frage: 'Which stage of the customer journey?',
    kategorien: ['awareness', 'consideration', 'purchase', 'retention', 'advocacy'],
    elemente: [
      ['sees an ad on YouTube', 0], ['reads online reviews', 1], ['compares prices', 1], ['pays in the online shop', 2],
      ['receives a thank-you e-mail and tips for use', 3], ['writes a 5-star review', 4],
    ],
    erklaerung: 'Each touchpoint belongs to a stage.', regel: 'journey',
  },
  {
    id: 'v5', typ: 'zuordnen', frage: 'Match the influencer type with the follower count.',
    paare: [['nano-influencer', 'under 10,000'], ['micro-influencer', '10,000 – 100,000'], ['macro-influencer', '100,000 – 1 million'], ['mega-influencer', 'over 1 million']],
    erklaerung: 'Smaller influencers often have higher engagement and credibility.', regel: 'influencer',
  },
  mc('v6', 'Why do many brands prefer micro-influencers?', ['They often have higher engagement and more credibility with their community.', 'They always have more followers.', 'They never need to label sponsored posts.', 'They are always free.'], 'Micro-influencers: smaller but more engaged and trusted communities.', 'influencer'),
  mc('v7', 'What must an influencer do with a paid cooperation in the EU?', ['label it clearly as advertising', 'keep it secret', 'post it only in stories', 'mention the price'], 'Hidden advertising is illegal.', 'influencer'),
  {
    id: 'v8', typ: 'kategorien', frage: 'Concrete claim or possible greenwashing?',
    kategorien: ['concrete, verifiable claim', 'possible greenwashing'],
    elemente: [
      ['made from 80% recycled plastic', 0], ['certified Fairtrade cotton', 0], ['CO₂ emissions reduced by 30% since 2020 (audited)', 0], ['refill station in every store', 0],
      ['100% eco', 1], ['natural and green', 1], ['planet-friendly formula', 1], ['climate-conscious brand', 1],
    ],
    erklaerung: 'Vague, unproven claims are a sign of greenwashing; concrete facts build trust.', regel: 'nachhaltig',
  },
  mc('v9', 'What is content marketing?', ['creating useful or entertaining content to attract and keep customers', 'paying for as many ads as possible', 'sending the same e-mail to everybody', 'selling content to other companies'], 'Value first, selling second.', 'content'),
  {
    id: 'v10', typ: 'zuordnen', frage: 'Match the KPI with its meaning.',
    paare: [
      ['conversion rate', 'percentage of visitors who buy or sign up'],
      ['click-through rate', 'clicks divided by impressions'],
      ['customer acquisition cost', 'what it costs to win one new customer'],
      ['return on investment', 'profit compared with the money invested'],
    ],
    erklaerung: 'KPIs measure the success of marketing activities.', regel: 'kpis',
  },
  mc('v11', 'An ad was shown 20,000 times and clicked 400 times. What is the click-through rate?', ['2%', '0.2%', '20%', '5%'], '400 ÷ 20,000 = 0.02 = 2%.', 'kpis'),
  gaps('v12', 'Describe the chart.', 'Our Instagram followers [[rose|increased|grew]] steadily from 5,000 in January [[to]] 8,000 in June. In July there was a slight [[drop|fall|decrease|decline]] in engagement, but it recovered in August. Overall, our reach grew [[by]] 60% in the first half of the year.', 'rise/increase … to (final value) · a slight drop · grow by (difference).', 'trends'),
  wahl('v13', 'Sales [rose|raised|have raised] by 15% last year.', 'rise (no object): rise – rose – risen. raise needs an object: raise prices.', 'trends'),
  wahl('v14', 'We have decided to [raise|rise|arise] our prices.', 'raise + object.', 'trends'),
  wahl('v15', 'There was a sharp increase [in|of|at] online sales.', 'an increase in something.', 'trends'),
  wahl('v16', 'Engagement grew [significantly|significant|significance] after the campaign.', 'verb + adverb.', 'trends'),
  wahl('v17', 'There was a [steady|steadily|steadiness] rise in followers.', 'noun + adjective.', 'trends'),
  gaps('v18', 'Complete the text about Patagonia.', 'Patagonia has a very strong brand [[identity|image]] based on environmental values. The company is known for its [[transparency]]: it publishes where and how its products are made. Customers show high brand [[loyalty]] and often recommend the brand – a perfect example of word of [[mouth]].', 'brand identity/image · transparency · brand loyalty · word of mouth.', 'branding'),
  wahl('v19', 'The campaign [went viral|went virus|made viral] within two days.', 'go viral.', 'social'),
  wahl('v20', 'We need to increase brand [awareness|knowledge|knowing] among young people.', 'brand awareness.', 'branding'),
  mc('v21', 'Which is an example of user-generated content?', ['customers post photos of their new sneakers with a brand hashtag', 'the brand posts a professional product video', 'the CEO gives a TV interview', 'the brand pays for a billboard'], 'UGC is created by customers, not by the brand.', 'social'),
];

const pool: Aufgabe[] = [
  wahl('t01', 'How customers see a brand is its brand [image|identity|equity].', 'image = perception.', 'branding'),
  wahl('t02', 'How well people know a brand is brand [awareness|loyalty|identity].', 'awareness.', 'branding'),
  wahl('t03', 'Customers who buy the same brand again and again show brand [loyalty|awareness|image].', 'loyalty.', 'branding'),
  wahl('t04', 'Changing a brand\'s name and logo is called [rebranding|rebuying|relaunching a name].', 'rebranding.', 'branding'),
  wahl('t05', 'The place a brand wants to occupy in customers\' minds is its [positioning|position paper|placement].', 'brand positioning.', 'branding'),
  wahl('t06', 'People who see a post without paid promotion are its [organic|paid|natural] reach.', 'organic reach.', 'social'),
  wahl('t07', 'Likes, comments and shares are measured as [engagement|impressions|conversions].', 'engagement.', 'social'),
  wahl('t08', 'Photos posted by customers are [user-generated|customer-made|self-produced] content.', 'user-generated content (UGC).', 'social'),
  wahl('t09', 'Answering comments and messages is called community [management|leading|handling].', 'community management.', 'social'),
  wahl('t10', 'A video that spreads extremely fast [goes viral|goes virus|becomes viral spread].', 'go viral.', 'social'),
  wahl('t11', 'Influencers with 10,000–100,000 followers are [micro|macro|mega]-influencers.', 'micro.', 'influencer'),
  wahl('t12', 'A person who represents a brand long-term is a brand [ambassador|embassy|representer].', 'brand ambassador.', 'influencer'),
  wahl('t13', 'Paid posts must be [labeled|hidden|deleted] as advertising.', 'labeled as advertising.', 'influencer'),
  wahl('t14', 'Customers who recommend a brand to friends create word of [mouth|month|speech].', 'word of mouth.', 'journey'),
  wahl('t15', 'Every contact between a customer and a brand is a [touchpoint|meeting point|contact spot].', 'touchpoint.', 'journey'),
  wahl('t16', 'When customers compare options, they are in the [consideration|awareness|retention] stage.', 'consideration.', 'journey'),
  wahl('t17', 'Keeping existing customers is called customer [retention|detention|attention].', 'retention.', 'journey'),
  wahl('t18', 'Making a product look greener than it is is called [greenwashing|greenwishing|green marketing].', 'greenwashing.', 'nachhaltig'),
  wahl('t19', 'The total greenhouse gas emissions of a product are its carbon [footprint|fingerprint|trace].', 'carbon footprint.', 'nachhaltig'),
  wahl('t20', 'A material that breaks down naturally is [biodegradable|recyclable|reusable].', 'biodegradable.', 'nachhaltig'),
  wahl('t21', 'A company\'s responsibility for society and the environment is called [CSR|CRM|CTR].', 'corporate social responsibility.', 'nachhaltig'),
  wahl('t22', 'The percentage of visitors who buy is the [conversion|click-through|bounce] rate.', 'conversion rate.', 'kpis'),
  wahl('t23', 'Clicks divided by impressions is the [click-through rate|conversion rate|reach].', 'CTR.', 'kpis'),
  wahl('t24', 'What it costs to win a new customer is the customer [acquisition cost|lifetime value|retention rate].', 'CAC.', 'kpis'),
  wahl('t25', 'Profit compared with the money invested is the [return on investment|cost per click|reach].', 'ROI.', 'kpis'),
  wahl('t26', 'Sales [rose|raised|arose] by 8% in the third quarter.', 'rise – rose – risen.', 'trends'),
  wahl('t27', 'The company [raised|rose|risen] its prices in January.', 'raise + object.', 'trends'),
  wahl('t28', 'Followers increased [by|with|for] 2,000 last month.', 'increase by (difference).', 'trends'),
  wahl('t29', 'Revenue grew from €2 million [to|until|by] €3 million.', 'from … to (final value).', 'trends'),
  wahl('t30', 'There was a sharp [drop|dropped|dropping] in traffic in August.', 'noun: a drop.', 'trends'),
  wahl('t31', 'Engagement rose [sharply|sharp|sharper] after the giveaway.', 'adverb after verb.', 'trends'),
  wahl('t32', 'Sales remained [stable|stably|stability] in the winter months.', 'remain + adjective.', 'trends'),
  wahl('t33', 'There was a [gradual|gradually|graduated] decline in print advertising.', 'adjective before noun.', 'trends'),
  wahl('t34', 'Red Bull is a good example [of|for|to] content marketing.', 'an example of.', 'content'),
  wahl('t35', 'People remember [stories|histories|storys] better than facts.', 'story – stories.', 'content'),
  wahl('t36', 'The brand is [known for|known as for|known by] its sustainable products.', 'be known for.', 'branding'),
];

const korrektur: AufgabeFehler[] = [
  fehler('k1', 'Presentation summary on influencer marketing: find the 6 mistakes.', 'Influencer marketing has {raised|risen|rise – rose – risen (no object)} sharply in recent years. Many brands now prefer {micro-influencer|micro-influencers|plural} because they have higher engagement. A good example {for|of|an example of} this is a small Austrian skincare brand. Its campaign {went virus|went viral|go viral} within a week, and sales increased {with|by|increase by} 40%. However, all paid posts must be {hidden|labeled|labeled as advertising} as advertising.', 'Typical mistakes in presentations on marketing topics.', 'influencer'),
  fehler('k2', 'Sustainability claims: find the 5 problems.', 'Our new sneaker is {100% eco|made from 70% recycled polyester|vague claim → concrete fact}. The sole is {natural|made from natural rubber|vague → specific}, and the box is {planet-friendly|made from recycled cardboard|vague → specific}. We are a {green|carbon-neutral certified|vague → verifiable} brand. Our carbon {fingerprint|footprint|carbon footprint} is published on our website.', 'Replace vague claims with concrete, verifiable facts.', 'nachhaltig'),
  fehler('k3', 'Social media report: find the 5 mistakes.', 'In the second quarter, our Instagram reach grew {from 12,000 until 18,000|from 12,000 to 18,000|from … to}. There was a {steadily|steady|adjective before a noun} increase in followers. Engagement {raised|rose|rise (no object)} by 25%, mainly because of user-generated {contents|content|content is uncountable here}. Our brand {knowing|awareness|brand awareness} among students has improved significantly.', 'Describing trends and social media results.', 'trends'),
];

const training = { titel: 'Marketing vocabulary', info: 'key terms & trends', text: 'Practice the key terms of branding, social media, influencer marketing, sustainability and KPIs.', pool };

export const blogAufgabe: Schreibaufgabe = {
  id: 'trend-article',
  textsorte: 'Blog article',
  thema: 'A marketing trend that will shape the next five years',
  situation: 'The marketing blog of your study program publishes short articles by students. This month\'s topic is **"Marketing trends"**. Choose one trend – e.g. influencer marketing, short-form video, sustainability marketing, AI in marketing or user-generated content – and write an article for students and young professionals.',
  arbeitsauftraege: [
    'Give your article a catchy title and start with an engaging introduction.',
    'Explain what the trend is and why it is growing (use at least one figure from the input or your presentation).',
    'Illustrate it with a real or realistic company example.',
    'Discuss one risk or limitation of the trend.',
    'End with a conclusion and a tip for young marketers.',
  ],
  woerter: [250, 320],
  minuten: 40,
  beilage: {
    titel: 'Marketing trends – facts for your article',
    quelle: 'Collected by the blog team (rounded figures, for practice purposes)',
    text: `**Short-form video:** TikTok, Instagram Reels and YouTube Shorts are among the most-used content formats; many marketers say short videos bring the highest engagement of all formats.

**Influencer marketing:** global market value has more than tripled since 2019; micro-influencers often reach higher engagement rates than mega-influencers.

**Sustainability:** a majority of young consumers say they prefer sustainable brands – but only a minority regularly pays more for them ("attitude-behavior gap"). The EU is tightening the rules on environmental claims.

**AI in marketing:** AI tools are used for texts, images, personalization and customer service; questions about quality, transparency and copyright remain.

**User-generated content:** consumers trust recommendations from other customers more than brand advertising.`,
  },
  steckbrief: [
    { titel: 'Purpose', text: 'A blog article informs and engages. It is more personal and lively than a report, but still well-structured and based on facts.' },
    { titel: 'Structure', text: '– **Catchy title**\n– **Introduction:** hook (question, fact, short scene) and what the article is about\n– **Body:** what the trend is · why it is growing · example · risk/limitation (one paragraph each, optional subheadings)\n– **Conclusion:** summary and a tip or question for the readers' },
    { titel: 'Language', text: '– Semi-formal, lively: direct address (*you*), rhetorical questions, vivid examples\n– Marketing vocabulary used precisely\n– Describing trends: *rise sharply, grow steadily, a significant increase in …*\n– Linking: *however, as a result, for example, on the other hand*' },
  ],
  checkliste: [
    'My title makes people want to read the article.',
    'The introduction starts with a hook.',
    'I explain the trend and why it is growing, with at least one figure.',
    'I give a concrete company example.',
    'I discuss at least one risk or limitation.',
    'The conclusion contains a tip for young marketers.',
    'I use marketing vocabulary and trend language correctly (rise/raise!).',
    'Word count: 250–320 words.',
  ],
  formulierungshilfen: [
    { titel: 'Hooks and introduction', beispiele: ['Have you ever bought something because of a 15-second video?', 'Five years ago, hardly anyone had heard of …', 'In this article, I will look at …'] },
    { titel: 'Explaining and illustrating', beispiele: ['The reason for this is that …', 'A good example of this is …', 'This trend has grown significantly since …', 'According to …, …'] },
    { titel: 'Risks and conclusion', beispiele: ['However, there is a downside: …', 'Critics argue that …', 'All in all, …', 'My tip for young marketers: …'] },
  ],
  kriterien: [
    'Engaging title and hook; clear blog structure with introduction, body paragraphs and conclusion.',
    'Trend explained, reasons given, supported by at least one figure and a concrete example.',
    'A risk or limitation is discussed – balanced, not just promotional.',
    'Lively but appropriate semi-formal register for a student/professional audience.',
    'Precise marketing vocabulary and correct trend language.',
  ],
};

export const marketingTopics: Kapitel = {
  id: 'marketing-topics',
  titel: 'Marketing Topics',
  kurz: 'Branding, social media, influencers, content, customer journey, sustainability, KPIs',
  abzeichen: { symbol: '📈', name: 'Trend Spotter' },
  lernziel: 'You can talk and write about current marketing topics with precise vocabulary – branding, social media, influencer and content marketing, the customer journey, sustainability and KPIs – and describe trends and figures correctly.',
  abschnitte,
  uebungen,
  training,
  korrektur,
  korrekturHinweis: 'Tap every mistake – wrong vocabulary, wrong trend verbs, vague claims.',
  schreibaufgabe: 'trend-article',
  schreibHinweis: 'Use the vocabulary from your **presentations** in a **blog article** about a marketing trend.',
  testMinuten: 12,
  test: standardTest({ training, uebungen, korrektur }),
};
