import type { Abschnitt, Aufgabe, AufgabeFehler, Kapitel, Schreibaufgabe } from '../types';
import { fehler, gaps, mc, standardTest, wahl } from './helfer';

// Chapter "The Marketing Mix" – based on the course slides (4 Ps after McCarthy 1960, 7 Ps after Booms & Bitner 1981, Red Bull example).

const abschnitte: Abschnitt[] = [
  {
    id: 'vierp',
    titel: 'The 4 Ps of the marketing mix',
    tabelle: {
      kopf: ['P', 'Guiding question', 'Decisions'],
      zeilen: [
        ['**Product**', 'What do we offer?', 'quality, features, design, brand, packaging, services'],
        ['**Price**', 'What will customers pay?', 'pricing strategy, discounts, payment terms, positioning'],
        ['**Place**', 'How does it reach customers?', 'distribution channels, coverage, logistics, online vs. offline'],
        ['**Promotion**', 'How do we communicate?', 'advertising, PR, social media, sales promotion, sponsorship'],
      ],
    },
    text: '*Source: McCarthy (1960); for services extended to 7 Ps (people, process, physical evidence) by Booms and Bitner (1981).*',
    merke: 'All analyses – SWOT, PESTLE, market research – ultimately inform decisions on the 4 Ps. And the Ps depend on each other: a price increase affects product perception, the choice of retailers and the message of your promotion.',
  },
  {
    id: 'redbull',
    titel: 'The 4 Ps in practice: Red Bull',
    tabelle: {
      kopf: ['Product', 'Price', 'Place', 'Promotion'],
      zeilen: [
        ['Red Bull Energy Drink as core product', 'premium pricing above most competitors', 'distribution in 178 countries', '"Red Bull gives you wiiings"'],
        ['Sugarfree, Zero and flavored Editions', 'consistent price positioning signals quality', 'retail, gas stations, bars, clubs and vending', 'content via Red Bull Media House'],
        ['iconic slim blue-silver can', 'few price promotions', 'strong presence at events', 'extreme sports events, sponsorships, student brand ambassadors'],
      ],
    },
    text: '*Source: own illustration; figures from Red Bull (n.d.).*',
  },
  {
    id: 'product',
    titel: 'Product',
    text: 'A product is more than the physical item: it includes the **core benefit** (what the customer really buys), the **actual product** (features, design, quality, brand, packaging) and the **augmented product** (warranty, delivery, service).\n\n**Key vocabulary:** product range/line, product features, unique selling proposition (USP), brand, packaging, product life cycle (introduction – growth – maturity – decline), product launch, line extension',
    beispiele: [
      ['Red Bull **extended its product line** with sugar-free variants.', 'line extension'],
      ['The **packaging** is part of the brand: the slim can is recognized everywhere.', 'packaging'],
      ['Smartphones are in the **maturity stage** of the product life cycle.', 'product life cycle'],
    ],
  },
  {
    id: 'price',
    titel: 'Price',
    tabelle: {
      kopf: ['Pricing strategy', 'Meaning', 'Example'],
      zeilen: [
        ['premium pricing', 'high price to signal quality and exclusivity', 'Red Bull, Apple'],
        ['penetration pricing', 'low introductory price to win market share quickly', 'a new streaming service: first 3 months for €1'],
        ['price skimming', 'high price at launch, lowered over time', 'new game consoles'],
        ['economy pricing', 'low price, low costs, basic product', 'private labels in supermarkets'],
        ['psychological pricing', 'prices that seem lower', '€9.99 instead of €10'],
        ['bundle pricing', 'several products together at a lower price', 'menu deals, software packages'],
      ],
    },
    merke: '**price** (noun) = what something costs; **prize** = what you win in a competition; **cost** = what a company spends; **charge** (verb) = ask a price: *We charge €5 for delivery.*',
  },
  {
    id: 'place',
    titel: 'Place (distribution)',
    text: '**Distribution channels**\n– **direct:** producer → customer (own online shop, own stores, direct sales)\n– **indirect:** producer → wholesaler → retailer → customer\n\n**Coverage**\n– **intensive:** as many outlets as possible (soft drinks, snacks)\n– **selective:** a limited number of chosen retailers (sports equipment, cosmetics)\n– **exclusive:** very few outlets, often one per region (luxury cars, designer fashion)\n\n**Key vocabulary:** retailer, wholesaler, distributor, outlet, point of sale (POS), e-commerce, omnichannel, logistics, stock/inventory',
    achtung: ['We sell our products in the internet.', 'We sell our products on the internet / online.'],
  },
  {
    id: 'promotion',
    titel: 'Promotion',
    tabelle: {
      kopf: ['Tool', 'Meaning', 'Example'],
      zeilen: [
        ['advertising', 'paid messages in media', 'TV commercial, online banner, billboard'],
        ['public relations (PR)', 'building a good public image, earned media', 'press release, events, interviews'],
        ['social media marketing', 'content and interaction on platforms', 'Instagram reels, TikTok, LinkedIn posts'],
        ['influencer marketing', 'cooperation with people who have a large following', 'a fitness creator presents the product'],
        ['sales promotion', 'short-term incentives to buy', 'discounts, coupons, free samples, 2 for 1'],
        ['sponsorship', 'financial support in exchange for visibility', 'Red Bull sponsors extreme sports events'],
        ['direct marketing', 'personal communication to individuals', 'newsletter, personalized e-mails'],
      ],
    },
    merke: '**advertisement / ad** = one single advert · **advertising** = the activity (uncountable) · **commercial** = an ad on TV/video.',
  },
  {
    id: 'siebenp',
    titel: 'The 7 Ps for services',
    tabelle: {
      kopf: ['Additional P', 'Meaning', 'Example (hotel)'],
      zeilen: [
        ['**People**', 'everyone who is in contact with customers', 'friendly, well-trained reception staff'],
        ['**Process**', 'how the service is delivered', 'online check-in, fast checkout'],
        ['**Physical evidence**', 'what customers can see and touch', 'design of the lobby, clean rooms, website, reviews'],
      ],
    },
    text: 'Services are intangible – customers cannot test them before buying. That is why people, process and physical evidence are so important for trust.',
  },
  {
    id: 'zusammenhang',
    titel: 'How the Ps affect each other',
    beispiele: [
      ['If Red Bull **raises its price**, the product must feel even more premium (product), retailers may sell fewer cans (place) and the promotion must justify the price (promotion).', 'price → all other Ps'],
      ['A **luxury product** sold in discount supermarkets damages the brand.', 'product ↔ place'],
      ['A **penetration price** needs strong promotion to make the offer known quickly.', 'price ↔ promotion'],
    ],
    merke: 'The 4 Ps must be **consistent** – they all send one message about the brand.',
  },
];

const uebungen: Aufgabe[] = [
  {
    id: 'm1', typ: 'kategorien', frage: 'Sort the marketing decisions into the 4 Ps.',
    kategorien: ['Product', 'Price', 'Place', 'Promotion'],
    elemente: [
      ['a new sugar-free variant', 0], ['a recyclable can', 0], ['a 10% student discount', 1], ['€9.99 instead of €10', 1],
      ['selling at gas stations', 2], ['launching an online shop', 2], ['sponsoring a ski race', 3], ['an Instagram campaign', 3],
    ],
    erklaerung: 'Product = what we offer; price = what customers pay; place = how it reaches them; promotion = how we communicate.', regel: 'vierp',
  },
  {
    id: 'm2', typ: 'kategorien', frage: 'Red Bull: which P does each fact belong to?',
    kategorien: ['Product', 'Price', 'Place', 'Promotion'],
    elemente: [
      ['iconic slim blue-silver can', 0], ['flavored Editions', 0], ['premium pricing', 1], ['few price promotions', 1],
      ['178 countries', 2], ['vending machines and clubs', 2], ['"gives you wiiings"', 3], ['student brand ambassadors', 3],
    ],
    erklaerung: 'See the Red Bull 4 Ps from class.', regel: 'redbull',
  },
  {
    id: 'm3', typ: 'zuordnen', frage: 'Match the pricing strategy with the example.',
    paare: [
      ['premium pricing', 'a luxury watch that costs much more than its competitors'],
      ['penetration pricing', 'a new app costs €0.99 for the first three months'],
      ['price skimming', 'a new console is €599 at launch and €449 a year later'],
      ['psychological pricing', 'a T-shirt for €19.99'],
      ['bundle pricing', 'burger, fries and drink for €8.50'],
    ],
    erklaerung: 'Each strategy has a different goal: image, market share, maximum early revenue, perception or higher basket value.', regel: 'price',
  },
  {
    id: 'm4', typ: 'zuordnen', frage: 'Match the distribution type with the product.',
    paare: [['intensive distribution', 'chewing gum'], ['selective distribution', 'premium running shoes'], ['exclusive distribution', 'luxury sports cars']],
    erklaerung: 'The more exclusive the product, the fewer outlets.', regel: 'place',
  },
  {
    id: 'm5', typ: 'zuordnen', frage: 'Match the promotion tool with the example.',
    paare: [
      ['advertising', 'a 30-second commercial on TV'],
      ['public relations', 'a press release about a new factory'],
      ['sales promotion', 'buy two, get one free'],
      ['sponsorship', 'the company\'s logo on a football team\'s shirts'],
      ['direct marketing', 'a personalized newsletter'],
    ],
    erklaerung: 'Promotion is more than advertising.', regel: 'promotion',
  },
  mc('m6', 'Which is an example of the "augmented product"?', ['a two-year warranty and free delivery', 'the core benefit of staying awake', 'the color of the can', 'the price'], 'Augmented product = additional services around the product.', 'product'),
  mc('m7', 'What happens to a product in the decline stage of the life cycle?', ['Sales and profits fall.', 'Sales grow quickly.', 'The product is launched.', 'Sales are stable at a high level.'], 'Introduction – growth – maturity – decline.', 'product'),
  {
    id: 'm8', typ: 'reihenfolge', frage: 'Put the stages of the product life cycle in order.',
    elemente: ['introduction', 'growth', 'maturity', 'decline'],
    erklaerung: 'The product life cycle has four stages.', regel: 'product',
  },
  mc('m9', 'Which three Ps are added for services?', ['people, process, physical evidence', 'people, packaging, positioning', 'process, profit, partnership', 'physical evidence, price, product'], 'Booms and Bitner (1981): people, process, physical evidence.', 'siebenp'),
  {
    id: 'm10', typ: 'kategorien', frage: 'A hotel: which of the additional service Ps?',
    kategorien: ['People', 'Process', 'Physical evidence'],
    elemente: [['friendly reception staff', 0], ['trained housekeeping team', 0], ['online check-in', 1], ['fast checkout', 1], ['design of the lobby', 2], ['online reviews and photos', 2]],
    erklaerung: 'People = staff, process = how the service is delivered, physical evidence = what customers can see.', regel: 'siebenp',
  },
  mc('m11', 'Red Bull raises its price by 20%. Which consequence is most likely?', ['The brand must strengthen its premium image to justify the price.', 'Nothing changes for the other Ps.', 'Red Bull must sell in more discount stores.', 'Red Bull should stop all promotion.'], 'A price change affects product perception, place and promotion.', 'zusammenhang'),
  mc('m12', 'Which combination is NOT consistent?', ['a luxury perfume sold in discount supermarkets', 'a premium energy drink with event sponsoring', 'a private-label product with economy pricing', 'a new streaming service with penetration pricing and a big ad campaign'], 'Luxury products need exclusive or selective distribution.', 'zusammenhang'),
  wahl('m13', 'We [charge|cost|price] €4.90 for delivery.', 'charge = ask a price.', 'price'),
  wahl('m14', 'She won first [prize|price|praise] in the design competition.', 'prize = what you win.', 'price'),
  wahl('m15', 'Our production [costs|prices|prizes] have risen by 8%.', 'cost = what a company spends.', 'price'),
  wahl('m16', 'We sell our products [online|in the internet|at internet].', 'online / on the internet.', 'place'),
  wahl('m17', 'We need more [advertising|advertisings|an advertising] to reach young people.', 'advertising is uncountable.', 'promotion'),
  wahl('m18', 'Did you see the new Red Bull [commercial|advertising|reclame] on YouTube?', 'commercial = an ad on TV/video. ("Reklame" is a false friend.)', 'promotion'),
  gaps('m19', 'Complete the product description of a new energy drink.', 'Our new energy drink is aimed at gamers. The product [[range|line]] includes three flavors. The can has a matte black [[design]] and is fully recyclable. It is sold at a [[premium]] price of €2.49 and is available in supermarkets, gas stations and our online [[shop|store]]. We [[promote|advertise|market]] it through e-sports sponsorships and Twitch streamers.', 'product range/line · design · premium price · online shop · promote/advertise.', 'vierp'),
  gaps('m20', 'Complete with distribution vocabulary.', 'We don\'t sell directly to customers. Our products go from the factory to a [[wholesaler]], who supplies supermarkets and other [[retailers|shops|stores]]. Recently, we also opened our own [[online|e-commerce]] shop, so customers can order directly. This combination of online and offline channels is called [[omnichannel|multichannel]] distribution.', 'wholesaler → retailer → customer; omnichannel = all channels connected.', 'place'),
];

const pool: Aufgabe[] = [
  wahl('t01', 'Packaging is part of the [product|place|price].', 'packaging → product.', 'vierp'),
  wahl('t02', 'Permanent volume discounts for retailers are part of the [price|promotion|product].', 'discounts, payment terms → price. (Short-term sales promotions like coupons → promotion.)', 'vierp'),
  wahl('t03', 'Logistics is part of [place|product|price].', 'logistics, channels → place.', 'vierp'),
  wahl('t04', 'Sponsorship is part of [promotion|place|price].', 'communication → promotion.', 'vierp'),
  wahl('t05', 'The brand name is part of the [product|promotion|place].', 'brand → product.', 'vierp'),
  wahl('t06', 'Choosing retailers is part of [place|promotion|product].', 'distribution → place.', 'vierp'),
  wahl('t07', 'Payment terms are part of the [price|place|product].', 'payment terms → price.', 'vierp'),
  wahl('t08', 'A press release is part of [promotion|place|price].', 'PR → promotion.', 'vierp'),
  wahl('t09', 'A low introductory price to win market share is called [penetration pricing|price skimming|premium pricing].', 'penetration = getting into the market.', 'price'),
  wahl('t10', 'Starting with a high price and lowering it later is called [price skimming|penetration pricing|economy pricing].', 'skimming = "taking the cream off the top".', 'price'),
  wahl('t11', '€4.99 instead of €5 is an example of [psychological pricing|bundle pricing|premium pricing].', 'prices that seem lower.', 'price'),
  wahl('t12', 'Snacks and soft drinks usually use [intensive|exclusive|selective] distribution.', 'as many outlets as possible.', 'place'),
  wahl('t13', 'Luxury sports cars usually use [exclusive|intensive|selective] distribution.', 'very few outlets.', 'place'),
  wahl('t14', 'A company that buys large quantities and sells to shops is a [wholesaler|retailer|consumer].', 'wholesaler → retailer.', 'place'),
  wahl('t15', 'A shop that sells to the final customer is a [retailer|wholesaler|supplier].', 'retail = selling to consumers.', 'place'),
  wahl('t16', '"Buy one, get one free" is an example of [sales promotion|public relations|sponsorship].', 'short-term incentive → sales promotion.', 'promotion'),
  wahl('t17', 'Building a good public image through the media is called [public relations|direct marketing|advertising].', 'PR.', 'promotion'),
  wahl('t18', 'A personalized newsletter is an example of [direct marketing|sponsorship|PR].', 'personal communication.', 'promotion'),
  wahl('t19', 'In the [growth|decline|introduction] stage, sales increase quickly.', 'growth = rapid sales increase.', 'product'),
  wahl('t20', 'In the [maturity|introduction|growth] stage, sales are high but stable.', 'maturity = saturated market.', 'product'),
  wahl('t21', 'Friendly staff in a restaurant belong to the P [people|process|physical evidence].', 'staff → people.', 'siebenp'),
  wahl('t22', 'The design of a hotel lobby belongs to [physical evidence|process|people].', 'what customers see.', 'siebenp'),
  wahl('t23', 'Online check-in belongs to [process|people|product].', 'how the service is delivered.', 'siebenp'),
  wahl('t24', 'What is the [price|prize|cost] of this jacket?', 'price = what the customer pays.', 'price'),
  wahl('t25', 'The [costs|prices|prizes] of raw materials have increased.', 'costs = what a company spends.', 'price'),
  wahl('t26', 'We [charge|cost|pay] a small fee for express delivery.', 'charge a fee.', 'price'),
  wahl('t27', 'The company spends millions on [advertising|advertisings|advertisement] every year.', 'uncountable: advertising.', 'promotion'),
  wahl('t28', 'This product is [aimed at|aimed to|aimed for] young professionals.', 'be aimed at = target.', 'product'),
  wahl('t29', 'Our products are [available|availably|avaiable] in over 2,000 stores.', 'available.', 'place'),
  wahl('t30', 'We plan to [launch|lunch|launching] the product in spring.', 'launch = introduce a product.', 'product'),
  wahl('t31', 'The new flavor is a line [extension|expansion|extending].', 'line extension.', 'product'),
  wahl('t32', 'Red Bull positions itself in the [premium|cheap|low-cost] segment.', 'premium positioning.', 'redbull'),
  wahl('t33', 'The 4 Ps were introduced by [McCarthy|Kotler|Weihrich] in 1960.', 'McCarthy (1960).', 'vierp'),
  wahl('t34', 'The products are sold at the point of [sale|sell|sales].', 'point of sale (POS).', 'place'),
  wahl('t35', 'A free sample is a [sales promotion|sponsorship|PR] tool.', 'free samples → sales promotion.', 'promotion'),
  wahl('t36', 'The 4 Ps should send [a consistent|an independent|a different] message.', 'consistency.', 'zusammenhang'),
];

const korrektur: AufgabeFehler[] = [
  fehler('k1', 'Marketing mix summary: find the 6 mistakes.', 'Our new protein bar is {aimed to|aimed at|be aimed at} students and young professionals. We will sell it {in the internet|online|online / on the internet} and in selected gyms. To win market share quickly, we use {price skimming|penetration pricing|low introductory price = penetration pricing}: the bar costs only €0.99 in the first month. We will invest heavily in {advertisings|advertising|uncountable noun} on Instagram and TikTok. The {price|prize|prize = what you win} for our online competition is a one-year gym membership. We {cost|charge|charge = ask a price} €2.49 after the introductory period.', 'Typical vocabulary mistakes in marketing texts.', 'vierp'),
  fehler('k2', '4P analysis of a coffee brand: find the 5 classification mistakes.', 'Product: organic coffee beans, three blends, {a 10% discount for subscribers|compostable capsules|discount → price}. Price: premium positioning, {a podcast about coffee culture|free shipping above €40|podcast → promotion}. Place: own online shop, {fair-trade certification|selected delicatessen stores|certification → product}. Promotion: barista workshops, {delivery within 24 hours|influencer cooperations|delivery → place}, {a new decaf blend|a loyalty newsletter|new blend → product}.', 'Each decision belongs to exactly one P.', 'vierp'),
  fehler('k3', 'Product description: find the 5 mistakes.', 'The FreshBottle is a reusable water bottle with a built-in filter. It is {avaiable|available|spelling} in five colors and can be personalized. We {lunch|launch|launch = introduce} it in March. Every bottle comes with a two-year {waranty|warranty|spelling}. Customers can buy it in our online shop and at selected sports {retailer|retailers|plural after "selected"}. The bottle {save|saves|he/she/it → -s} up to 150 plastic bottles per year.', 'Spelling and grammar in product texts.', 'product'),
];

const training = { titel: '4P drill', info: 'classify & vocabulary', text: 'Classify decisions into the Ps and practice the key vocabulary of product, price, place and promotion.', pool };

export const mixAufgabe: Schreibaufgabe = {
  id: 'marketing-mix-proposal',
  textsorte: 'Marketing mix proposal',
  thema: 'Launching a sugar-free energy drink for students',
  situation: 'Your team works for **VoltUp**, a small Austrian drinks company. VoltUp wants to launch **VoltUp Zero**, a sugar-free energy drink for students, in Austria in the next winter semester. Your manager asks you to write a short proposal for the marketing mix (4 Ps), based on the research results below.',
  arbeitsauftraege: [
    'Briefly describe the product idea and the target group.',
    'Make concrete proposals for all 4 Ps (product, price, place, promotion).',
    'Justify each proposal with information from the research results.',
    'Explain how the 4 Ps work together to send one consistent message.',
  ],
  woerter: [220, 280],
  minuten: 35,
  beilage: {
    titel: 'VoltUp Zero – survey results',
    untertitel: 'Online survey among 420 students at Austrian universities (fictional)',
    text: `– 62% drink energy drinks at least once a week, mainly during exam periods
– 71% prefer sugar-free drinks; 54% say most energy drinks "taste too artificial"
– maximum price they would pay per 250 ml can: up to €1.50 (48%), €1.51–2.00 (37%), more than €2.00 (15%)
– where they buy: supermarket (68%), campus vending machines (41%), gas stations (22%), online (6%)
– main information sources: Instagram (64%), TikTok (52%), friends (49%), campus events (31%)
– 58% would like a recyclable or refillable packaging
– competitors: Red Bull (€1.79–2.29), Monster (€1.99), private labels (€0.69)`,
    quelle: 'VoltUp market research team',
  },
  steckbrief: [
    { titel: 'Purpose', text: 'A proposal recommends concrete actions and convinces the reader that they are the right ones. Every recommendation needs a **reason**, ideally based on data.' },
    { titel: 'Structure', text: '– **Title**\n– **Introduction:** product idea, target group, purpose\n– **Product – Price – Place – Promotion** (one paragraph or heading each)\n– **Conclusion:** how the Ps fit together, next step' },
    { titel: 'Language', text: '– Recommending: *We propose/recommend …, VoltUp should …*\n– Justifying: *since/as …, according to the survey …, this is supported by …*\n– Figures: *62% of the respondents …, almost half of …*\n– Semi-formal, persuasive, concise' },
  ],
  checkliste: [
    'The introduction names the product and the target group.',
    'I make concrete proposals for all 4 Ps.',
    'Each proposal is justified with data from the survey.',
    'I mention the competitors when I discuss the price.',
    'I explain how the 4 Ps fit together.',
    'I use marketing vocabulary correctly (price/prize/cost, advertising, retailer …).',
    'Word count: 220–280 words.',
  ],
  formulierungshilfen: [
    { titel: 'Proposals', beispiele: ['We propose a price of … per can.', 'VoltUp Zero should be sold …', 'We recommend focusing on …', 'In terms of promotion, …'] },
    { titel: 'Justifying with data', beispiele: ['According to the survey, 71% of students …', 'This is supported by the fact that …', 'Since almost two thirds of respondents …', 'As most students buy …'] },
    { titel: 'Consistency and conclusion', beispiele: ['All four Ps send the same message: …', 'Together, these measures position VoltUp Zero as …', 'As a next step, we suggest …'] },
  ],
  kriterien: [
    'Concrete, realistic proposals for all 4 Ps.',
    'Each proposal is justified with data from the survey (figures interpreted, not just copied).',
    'Price is discussed in relation to competitors and willingness to pay.',
    'The consistency of the marketing mix is explained.',
    'Correct marketing vocabulary and persuasive, semi-formal register.',
  ],
};

export const marketingMix: Kapitel = {
  id: 'marketing-mix',
  titel: 'The Marketing Mix',
  kurz: 'The 4 Ps and 7 Ps, pricing strategies, distribution, promotion tools',
  abzeichen: { symbol: '🧩', name: 'Mix Master' },
  lernziel: 'You can describe a company\'s marketing mix with the 4 Ps (and 7 Ps for services), use the key vocabulary of product, price, place and promotion correctly and explain how the Ps influence each other.',
  abschnitte,
  uebungen,
  training,
  korrektur,
  korrekturHinweis: 'Tap every mistake – wrong vocabulary, wrong P or spelling.',
  schreibaufgabe: 'marketing-mix-proposal',
  schreibHinweis: 'In the **marketing mix proposal** you turn survey data into concrete decisions on the 4 Ps.',
  testMinuten: 12,
  test: standardTest({ training, uebungen, korrektur }),
};
