import type { Abschnitt, Aufgabe, AufgabeFehler, Kapitel, Schreibaufgabe } from '../types';
import { fehler, gaps, mc, standardTest, wahl } from './helfer';

// Chapter "SWOT & PESTLE Analysis" – based on the course slides (Red Bull examples, TOWS matrix after Weihrich 1982).

const abschnitte: Abschnitt[] = [
  {
    id: 'swot',
    titel: 'SWOT analysis: the basic framework',
    tabelle: {
      kopf: ['', 'Helpful', 'Harmful'],
      zeilen: [
        ['**Internal** (company)', '**S – Strengths:** internal resources and capabilities that create a competitive advantage', '**W – Weaknesses:** internal limitations that put the company at a disadvantage'],
        ['**External** (environment)', '**O – Opportunities:** external trends and developments that the company can exploit', '**T – Threats:** external factors that could harm the company\'s performance'],
      ],
    },
    merke: 'The key question: **Can the company control it?** Yes → internal (S or W). No → external (O or T). "Our brand is strong" is a strength; "the market for sugar-free drinks is growing" is an opportunity.',
  },
  {
    id: 'redbull',
    titel: 'SWOT example: Red Bull',
    tabelle: {
      kopf: ['Strengths', 'Weaknesses', 'Opportunities', 'Threats'],
      zeilen: [
        ['a leading global energy drink brand', 'strong dependence on the energy drink category', 'growing demand for sugar-free and functional drinks', 'intense competition, e.g. Monster and private labels'],
        ['13.97 billion cans sold in 178 countries (2025)', 'premium price excludes price-sensitive segments', 'gaming and e-sports as new target communities', 'stricter regulation, e.g. sales bans for minors'],
        ['distinctive content and event marketing', 'brand associated with sugar and caffeine', 'further growth in emerging markets', 'health-conscious consumers reduce consumption'],
      ],
    },
    text: '*Source: own illustration; company figures from Red Bull (n.d.).*',
  },
  {
    id: 'tows',
    titel: 'From analysis to strategy: the TOWS matrix',
    tabelle: {
      kopf: ['', 'Opportunities (O)', 'Threats (T)'],
      zeilen: [
        ['**Strengths (S)**', '**SO:** use strengths to exploit opportunities – *use event expertise to grow in e-sports*', '**ST:** use strengths to counter threats – *use brand loyalty to defend the premium price*'],
        ['**Weaknesses (W)**', '**WO:** overcome weaknesses via opportunities – *extend the sugar-free range to reach health-conscious consumers*', '**WT:** minimize weaknesses, avoid threats – *communicate responsible consumption proactively*'],
      ],
    },
    text: '*Source: own illustration based on Weihrich (1982).*',
    merke: 'A SWOT is only valuable if it leads to decisions.',
  },
  {
    id: 'praxis',
    titel: 'SWOT in daily marketing practice',
    text: '**Typical applications**\n– planning campaigns and annual marketing plans\n– assessing new products, markets or partnerships\n– preparing pitches, offers and client meetings\n– monitoring competitors on a regular basis\n\n**Common pitfalls**\n– vague statements without evidence (*"good quality"*)\n– confusing internal and external factors\n– no prioritization of the most relevant factors\n– treating SWOT as a one-off exercise instead of updating it',
    achtung: ['Strength: good products.', 'Strength: 4.7/5 average customer rating across 12,000 online reviews.'],
  },
  {
    id: 'pestle',
    titel: 'The six PESTLE dimensions',
    tabelle: {
      kopf: ['', 'Dimension', 'Examples'],
      zeilen: [
        ['**P**', 'Political', 'government policy, political stability, trade restrictions, tax policy'],
        ['**E**', 'Economic', 'inflation, interest rates, purchasing power, exchange rates'],
        ['**S**', 'Social', 'demographics, lifestyles, values, health awareness'],
        ['**T**', 'Technological', 'digitalization, AI, automation, new production methods'],
        ['**L**', 'Legal', 'consumer protection, labeling rules, data protection (GDPR), competition law'],
        ['**E**', 'Environmental', 'climate change, sustainability, packaging and recycling rules'],
      ],
    },
    merke: '**Political vs. legal:** political = what governments plan and debate (policy, taxes, stability). Legal = laws and regulations that are already in force and must be complied with.',
  },
  {
    id: 'pestle-rb',
    titel: 'PESTLE example: Red Bull in Europe',
    tabelle: {
      kopf: ['Dimension', 'Selected factor', 'Implication for marketing'],
      zeilen: [
        ['Political', 'debates on sugar taxes and youth protection', 'monitor policy; expand sugar-free range'],
        ['Economic', 'inflation reduces purchasing power', 'justify premium price through brand value'],
        ['Social', 'rising health awareness among young adults', 'promote sugar-free variants'],
        ['Technological', 'short-form video and streaming dominate media use', 'invest in video and creator content'],
        ['Legal', 'caffeine labeling duties; sales bans for minors in some countries', 'ensure compliance; never target minors'],
        ['Environmental', 'deposit system for cans in Austria since 2025', 'highlight the recyclability of cans'],
      ],
    },
    text: '*Source: own illustration (selected examples, not exhaustive).*',
  },
  {
    id: 'prozess',
    titel: 'PESTLE in four steps – and the link to SWOT',
    tabelle: {
      kopf: ['Step', 'What you do'],
      zeilen: [
        ['1 Scan', 'collect relevant macro-environmental factors'],
        ['2 Assess', 'evaluate the impact and probability of each factor'],
        ['3 Prioritize', 'focus on factors with high impact and high probability'],
        ['4 Act', 'translate them into opportunities, threats and marketing mix decisions'],
      ],
    },
    merke: '**Key link:** PESTLE describes the external environment. Its results feed directly into the **opportunities and threats** of a SWOT analysis.',
  },
  {
    id: 'sprache',
    titel: 'Language for analysis',
    tabelle: {
      kopf: ['Function', 'Useful phrases'],
      zeilen: [
        ['Describing strengths', 'X benefits from … · X has a strong position in … · One of X\'s key strengths is …'],
        ['Describing weaknesses', 'X relies heavily on … · X lacks … · A major weakness is …'],
        ['Opportunities', 'There is growing demand for … · X could tap into / capitalize on … · … offers considerable potential'],
        ['Threats', 'X faces intense competition from … · … poses a threat to … · X is vulnerable to …'],
        ['Cause and effect', 'As a result, … · This leads to … · Due to … · This means that …'],
        ['Hedging', 'is likely to … · may/might … · it seems that … · could potentially …'],
        ['Recommending', 'X should … · We recommend that X (should) … · It would be advisable to …'],
      ],
    },
  },
];

const uebungen: Aufgabe[] = [
  {
    id: 's1', typ: 'kategorien', frage: 'An Austrian organic juice brand: sort the factors into the SWOT.',
    kategorien: ['Strength', 'Weakness', 'Opportunity', 'Threat'],
    elemente: [
      ['loyal customers in Austria', 0], ['certified organic production', 0], ['small marketing budget', 1], ['only sold in Austria', 1],
      ['growing demand for organic food in Germany', 2], ['new organic sections in supermarkets', 2], ['rising prices for fruit after bad harvests', 3], ['cheap private-label juices', 3],
    ],
    erklaerung: 'Internal + helpful = S, internal + harmful = W, external + helpful = O, external + harmful = T.', regel: 'swot',
  },
  {
    id: 's2', typ: 'kategorien', frage: 'Red Bull: sort the factors into the SWOT.',
    kategorien: ['Strength', 'Weakness', 'Opportunity', 'Threat'],
    elemente: [
      ['distinctive event marketing', 0], ['global brand recognition', 0], ['dependence on one product category', 1], ['premium price excludes some customers', 1],
      ['gaming and e-sports communities', 2], ['growth in emerging markets', 2], ['sales bans for minors', 3], ['health-conscious consumers drink less', 3],
    ],
    erklaerung: 'See the Red Bull SWOT from class.', regel: 'redbull',
  },
  mc('s3', '"The market for sugar-free drinks is growing." Where does this belong in a SWOT?', ['Opportunity', 'Strength', 'Weakness', 'Threat'], 'It is an external trend the company can exploit → opportunity.', 'swot'),
  mc('s4', '"Our sales team has little experience with online channels." Where does this belong?', ['Weakness', 'Threat', 'Opportunity', 'Strength'], 'An internal limitation → weakness.', 'swot'),
  mc('s5', 'What is the key question to decide between internal and external factors?', ['Can the company control it?', 'Is it positive or negative?', 'Is it about the product?', 'Is it in the future?'], 'Internal = within the company\'s control; external = in the environment.', 'swot'),
  {
    id: 's6', typ: 'zuordnen', frage: 'Match the TOWS strategy type with its definition.',
    paare: [
      ['SO', 'use strengths to exploit opportunities'],
      ['ST', 'use strengths to counter threats'],
      ['WO', 'overcome weaknesses via opportunities'],
      ['WT', 'minimize weaknesses, avoid threats'],
    ],
    erklaerung: 'The TOWS matrix combines internal and external factors to derive strategies.', regel: 'tows',
  },
  {
    id: 's7', typ: 'zuordnen', frage: 'Red Bull: match the strategy with its TOWS type.',
    paare: [
      ['Use event expertise to grow in e-sports.', 'SO'],
      ['Use brand loyalty to defend the premium price.', 'ST'],
      ['Extend the sugar-free range to reach health-conscious consumers.', 'WO'],
      ['Communicate responsible consumption proactively.', 'WT'],
    ],
    erklaerung: 'SO, ST, WO and WT strategies from the slides.', regel: 'tows',
  },
  mc('s8', 'Which SWOT statement is best?', ['Strength: 4.7/5 average rating in 12,000 online reviews', 'Strength: good products', 'Strength: we are the best', 'Strength: customers like us'], 'Avoid vague statements – support each factor with evidence.', 'praxis'),
  {
    id: 's9', typ: 'mehrfach', frage: 'Which are common SWOT pitfalls? Choose all that apply.',
    optionen: ['vague statements without evidence', 'confusing internal and external factors', 'no prioritization', 'treating SWOT as a one-off exercise', 'deriving strategies from the matrix'],
    loesungen: [0, 1, 2, 3], erklaerung: 'Deriving strategies is the goal of a SWOT, not a pitfall.', regel: 'praxis',
  },
  {
    id: 'p1', typ: 'kategorien', frage: 'An Austrian e-bike manufacturer: sort the factors into PESTLE (part 1).',
    kategorien: ['Political', 'Economic', 'Social', 'Technological', 'Legal', 'Environmental'],
    elemente: [
      ['government subsidies for e-bikes', 0], ['rising interest rates make loans more expensive', 1], ['more people cycle to work', 2], ['better and cheaper batteries', 3],
      ['new EU safety standards for e-bikes', 4], ['cities want to reduce CO₂ emissions', 5],
    ],
    erklaerung: 'P = policy, E = economy, S = society, T = technology, L = laws in force, E = environment.', regel: 'pestle',
  },
  {
    id: 'p2', typ: 'kategorien', frage: 'Sort the factors into PESTLE (part 2).',
    kategorien: ['Political', 'Economic', 'Social', 'Technological', 'Legal', 'Environmental'],
    elemente: [
      ['debate about a sugar tax', 0], ['inflation reduces purchasing power', 1], ['ageing population', 2], ['AI-based customer service', 3],
      ['GDPR rules for customer data', 4], ['deposit system for cans and bottles', 5],
    ],
    erklaerung: 'A debate is political; a law in force is legal. Recycling and packaging rules are usually environmental factors.', regel: 'pestle',
  },
  mc('p3', 'A new law requires companies to label the caffeine content of drinks. Which PESTLE dimension?', ['Legal', 'Political', 'Social', 'Technological'], 'A law in force → legal.', 'pestle'),
  mc('p4', 'The government is discussing higher taxes on sugary drinks. Which PESTLE dimension?', ['Political', 'Legal', 'Economic', 'Environmental'], 'Policy and debates → political (once it is a law, it becomes legal).', 'pestle'),
  mc('p5', 'How are PESTLE and SWOT connected?', ['PESTLE results feed into the opportunities and threats of a SWOT.', 'PESTLE results feed into the strengths and weaknesses of a SWOT.', 'PESTLE replaces SWOT.', 'They are not connected.'], 'PESTLE scans the external environment → O and T.', 'prozess'),
  {
    id: 'p6', typ: 'reihenfolge', frage: 'Put the four PESTLE steps in the correct order.',
    elemente: ['Scan: collect relevant factors', 'Assess: evaluate impact and probability', 'Prioritize: focus on high impact and high probability', 'Act: translate into marketing decisions'],
    erklaerung: 'Scan → assess → prioritize → act.', regel: 'prozess',
  },
  mc('p7', 'Which factor should get the highest priority?', ['high impact, high probability', 'high impact, low probability', 'low impact, high probability', 'low impact, low probability'], 'Focus on factors with high impact and high probability.', 'prozess'),
  gaps('l1', 'Complete the SWOT summary.', 'Red Bull [[benefits]] from a strong global brand. However, the company relies [[heavily|strongly]] on one product category. There is growing [[demand]] for sugar-free drinks, which Red Bull could tap [[into]]. At the same time, it faces intense [[competition]] from Monster and private labels.', 'Typical collocations: benefit from, rely heavily on, growing demand for, tap into, face competition.', 'sprache'),
  gaps('l2', 'Complete the recommendation.', 'Due [[to]] rising health awareness, sales of classic energy drinks are [[likely]] to slow down. We therefore [[recommend|suggest]] that the company expand its sugar-free range. As a [[result|consequence]], it could reach new target groups.', 'due to · be likely to · recommend that · as a result.', 'sprache'),
  wahl('l3', 'Stricter regulation [poses|makes|does] a threat to energy drink brands.', 'pose a threat (collocation).', 'sprache'),
  wahl('l4', 'The company could [capitalize on|capitalize at|capitalize with] the e-sports trend.', 'capitalize on = use to your advantage.', 'sprache'),
  wahl('l5', 'Small brands are particularly [vulnerable to|vulnerable for|vulnerable at] price wars.', 'vulnerable to.', 'sprache'),
  wahl('l6', 'One of the company\'s key [strengths|strongs|strongnesses] is its loyal customer base.', 'strength – strengths.', 'sprache'),
];

const pool: Aufgabe[] = [
  wahl('t01', 'An experienced sales team is [a strength|an opportunity|a threat].', 'internal + helpful → strength.', 'swot'),
  wahl('t02', 'Outdated IT systems are [a weakness|a threat|an opportunity].', 'internal + harmful → weakness.', 'swot'),
  wahl('t03', 'A new competitor entering the market is [a threat|a weakness|a strength].', 'external + harmful → threat.', 'swot'),
  wahl('t04', 'Growing interest in vegan products is [an opportunity|a strength|a weakness] for a plant-based food brand.', 'external + helpful → opportunity.', 'swot'),
  wahl('t05', 'A strong patent portfolio is [a strength|an opportunity|a threat].', 'internal resource → strength.', 'swot'),
  wahl('t06', 'High staff turnover is [a weakness|a threat|an opportunity].', 'internal problem → weakness.', 'swot'),
  wahl('t07', 'A recession in the main export market is [a threat|a weakness|an opportunity].', 'external + harmful → threat.', 'swot'),
  wahl('t08', 'Falling prices for solar panels are [an opportunity|a strength|a weakness] for a company that wants to cut energy costs.', 'external trend that helps → opportunity.', 'swot'),
  wahl('t09', 'A trade restriction on imports is a [political|social|technological] factor.', 'trade policy → political.', 'pestle'),
  wahl('t10', 'Exchange rates are an [economic|environmental|legal] factor.', 'money and markets → economic.', 'pestle'),
  wahl('t11', 'Changing lifestyles are a [social|political|legal] factor.', 'people and values → social.', 'pestle'),
  wahl('t12', 'Automation in production is a [technological|economic|environmental] factor.', 'technology → technological.', 'pestle'),
  wahl('t13', 'Data protection rules (GDPR) are a [legal|political|social] factor.', 'law in force → legal.', 'pestle'),
  wahl('t14', 'Climate change is an [environmental|economic|social] factor.', 'nature and climate → environmental.', 'pestle'),
  wahl('t15', 'Political stability in a country is a [political|legal|social] factor.', 'government → political.', 'pestle'),
  wahl('t16', 'Purchasing power is an [economic|social|political] factor.', 'income and prices → economic.', 'pestle'),
  wahl('t17', 'Labeling rules for food are a [legal|technological|environmental] factor.', 'regulations → legal.', 'pestle'),
  wahl('t18', 'Health awareness among young adults is a [social|legal|technological] factor.', 'values and attitudes → social.', 'pestle'),
  wahl('t19', 'Recycling rules for packaging are an [environmental|economic|social] factor.', 'packaging/recycling → environmental.', 'pestle'),
  wahl('t20', 'Using strengths to exploit opportunities is an [SO|WT|WO] strategy.', 'S + O = SO.', 'tows'),
  wahl('t21', 'Overcoming weaknesses by using opportunities is a [WO|ST|SO] strategy.', 'W + O = WO.', 'tows'),
  wahl('t22', 'Minimizing weaknesses and avoiding threats is a [WT|SO|ST] strategy.', 'W + T = WT.', 'tows'),
  wahl('t23', 'Using strengths to counter threats is an [ST|WO|WT] strategy.', 'S + T = ST.', 'tows'),
  wahl('t24', 'The company [relies|relays|trusts] heavily on one supplier.', 'rely heavily on.', 'sprache'),
  wahl('t25', 'There is growing [demand for|demand of|demand after] sustainable packaging.', 'demand for.', 'sprache'),
  wahl('t26', 'Cheap imports [pose|put|place] a serious threat to local producers.', 'pose a threat.', 'sprache'),
  wahl('t27', 'The brand [benefits from|benefits of|benefits by] its long tradition.', 'benefit from.', 'sprache'),
  wahl('t28', 'The firm [faces|stands|makes] strong competition in Germany.', 'face competition.', 'sprache'),
  wahl('t29', 'Sales [are likely to|are likely|likely to] increase next year.', 'be likely to + base form.', 'sprache'),
  wahl('t30', 'We recommend that the company [enter|enters to|entering] the German market.', 'recommend that + subject + base form.', 'sprache'),
  wahl('t31', '[Due to|Because|Due of] rising costs, the company had to raise prices.', 'due to + noun.', 'sprache'),
  wahl('t32', 'The company [lacks|lacks of|is lacking of] digital expertise.', 'lack something (no "of" with the verb).', 'sprache'),
  wahl('t33', 'This trend offers [considerable|considerate|considering] potential.', 'considerable = large.', 'sprache'),
  wahl('t34', 'Rising energy prices [could|can to|would can] reduce profits.', 'hedging: could + base form.', 'sprache'),
  wahl('t35', 'PESTLE analyzes the [macro-environment|micro-environment|internal environment].', 'PESTLE = external macro-environment.', 'prozess'),
  wahl('t36', 'The results of a PESTLE analysis feed into the [opportunities and threats|strengths and weaknesses|4 Ps only].', 'external → O and T.', 'prozess'),
  wahl('t37', 'In a SWOT, "helpful" factors are strengths and [opportunities|threats|weaknesses].', 'helpful = S and O.', 'swot'),
  wahl('t38', 'In a SWOT, "internal" factors are strengths and [weaknesses|opportunities|threats].', 'internal = S and W.', 'swot'),
];

const korrektur: AufgabeFehler[] = [
  fehler('k1', 'SWOT draft for a coffee chain: find the 6 classification mistakes.', 'Strengths: 40 cafés in prime locations; {growing coffee culture in Eastern Europe|well-trained baristas|this is external → opportunity, not a strength}; loyal app users. Weaknesses: high rents in city centers; {new competitors from the US|limited seating capacity|competitors are external → threat}. Opportunities: {strong brand image|demand for plant-based milk|brand image is internal → strength}; delivery platforms; {old coffee machines|office coffee subscriptions|old machines are internal → weakness}. Threats: rising coffee bean prices; {an experienced management team|stricter rules on single-use cups|internal + helpful → strength}; {we have no online shop|economic downturn reduces spending|internal → weakness}.', 'Check every factor: internal or external? Helpful or harmful?', 'swot'),
  fehler('k2', 'PESTLE draft for an energy drink brand: find the 5 classification mistakes.', 'Political: debate on a sugar tax. Economic: {deposit system for cans|inflation reduces purchasing power|deposit rules are environmental}. Social: {GDPR rules for marketing data|rising health awareness|GDPR is legal}. Technological: {sales bans for minors|short-form video and streaming|sales bans are legal}. Legal: {more people do sport|caffeine labeling duties|lifestyle = social}. Environmental: {higher interest rates|stricter recycling targets|interest rates are economic}.', 'P = policy, E = economy, S = society, T = technology, L = law, E = environment.', 'pestle'),
  fehler('k3', 'SWOT report extract: find the 6 language mistakes.', 'The company {benefit|benefits|he/she/it → -s} from a strong brand. However, it relies heavily {of|on|rely on} one supplier. There is growing demand {of|for|demand for} sustainable products, which the company could tap {in|into|tap into}. At the same time, cheap imports {make|pose|pose a threat} a serious threat. We recommend that the company {expands|expand|recommend that + base form (subjunctive)} its online shop.', 'Typical collocations in analyses.', 'sprache'),
];

const training = { titel: 'SWOT & PESTLE sort', info: 'classify factors fast', text: 'Classify factors as S, W, O or T, as PESTLE dimensions or TOWS strategies – and practice the key collocations.', pool };

export const swotAufgabe: Schreibaufgabe = {
  id: 'swot-analysis',
  textsorte: 'SWOT analysis report',
  thema: 'Should Bergquell enter the German market?',
  situation: '**Bergquell** is an Austrian family company that produces organic iced teas. The management is considering entering the German market in 2027. As a marketing trainee, you have collected information (see input). Your manager asks you for a short report with a SWOT analysis and a recommendation.',
  arbeitsauftraege: [
    'Briefly introduce the purpose of the report.',
    'Present the most important strengths, weaknesses, opportunities and threats (two per quadrant, with evidence).',
    'Derive one SO strategy and one WT strategy.',
    'Give a clear recommendation: should Bergquell enter the German market? Justify it.',
  ],
  woerter: [220, 280],
  minuten: 35,
  beilage: {
    titel: 'Bergquell – fact sheet',
    quelle: 'Internal notes and market data (fictional)',
    text: `**Company**
– founded 1987, 85 employees, production in Upper Austria
– organic certified since 2010; 5 iced tea flavors, no artificial sweeteners
– market share in Austria (organic iced tea): 18%; strong in supermarkets, weak in gas stations
– marketing budget: €1.2 million/year (competitors: up to €10 million)
– no sales staff in Germany yet; production capacity can be increased by 30%

**German market**
– organic drinks: +9% per year (2022–2025)
– big supermarket chains are looking for regional organic brands
– strong competitors: large international brands, cheap private labels
– deposit system for single-use bottles (Pfand) already in place
– consumers prefer low-sugar drinks; sugar tax under discussion

**Customer feedback (Austria)**: 4.6/5 average rating; "too expensive" is the most common complaint`,
  },
  steckbrief: [
    { titel: 'Purpose', text: 'A SWOT report helps managers make a decision. It summarizes the internal and external situation and ends with **strategies and a recommendation** – not just a list.' },
    { titel: 'Structure', text: '– **Title**\n– **Introduction:** purpose of the report\n– **SWOT analysis:** S, W, O, T (headings or a short paragraph each)\n– **Strategic options:** SO and WT strategies\n– **Recommendation:** clear decision with reasons' },
    { titel: 'Language', text: '– Neutral, factual register; evidence and figures\n– Collocations: *benefit from, rely heavily on, growing demand for, pose a threat, face competition*\n– Hedging for predictions: *is likely to, could, may*\n– Recommending: *We recommend that Bergquell (should) …*' },
  ],
  checkliste: [
    'The introduction states the purpose of the report.',
    'Each SWOT factor is in the right quadrant (internal vs. external).',
    'Each factor is supported by evidence from the fact sheet.',
    'I have derived one SO and one WT strategy.',
    'My recommendation is clear and justified.',
    'I use headings or clear paragraphs.',
    'Word count: 220–280 words.',
  ],
  formulierungshilfen: [
    { titel: 'Introduction', beispiele: ['The purpose of this report is to assess whether …', 'This report analyzes … and makes a recommendation.'] },
    { titel: 'SWOT', beispiele: ['Bergquell benefits from …', 'A major weakness is …', 'There is growing demand for … in Germany.', '… poses a serious threat.'] },
    { titel: 'Strategies and recommendation', beispiele: ['An SO strategy would be to use … to …', 'To minimize …, Bergquell should …', 'Based on this analysis, we recommend that Bergquell …', 'However, this is only advisable if …'] },
  ],
  kriterien: [
    'Correct allocation of factors to S, W, O and T (internal vs. external) with evidence from the fact sheet.',
    'Strategies are derived logically from the matrix (one SO, one WT).',
    'Clear, justified recommendation.',
    'Report structure with headings or clear paragraphs; introduction and conclusion.',
    'Analytical language: collocations, cause and effect, hedging, recommendations; neutral register.',
  ],
};

export const swot: Kapitel = {
  id: 'swot',
  titel: 'SWOT & PESTLE Analysis',
  kurz: 'SWOT, TOWS matrix, PESTLE, the language of analysis',
  abzeichen: { symbol: '🧭', name: 'Strategy Scout' },
  lernziel: 'You can conduct a SWOT analysis, derive strategies with the TOWS matrix, scan the macro-environment with PESTLE, link PESTLE to SWOT and present your analysis in clear analytical English.',
  abschnitte,
  uebungen,
  training,
  korrektur,
  korrekturHinweis: 'Tap every factor that is in the wrong category – or every wrong word.',
  schreibaufgabe: 'swot-analysis',
  schreibHinweis: 'A **SWOT report** turns the analysis into a decision: factors with evidence, strategies and a clear recommendation.',
  testMinuten: 12,
  test: standardTest({ training, uebungen, korrektur }),
};
