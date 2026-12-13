import type { Bereich, Kapitel } from '../types';
import { tenses } from './tenses';
import { passive } from './passive';
import { pitch } from './pitch';
import { swot } from './swot';
import { marketingMix } from './marketingmix';
import { survey } from './survey';
import { marketingTopics } from './marketingtopics';
import { commercials } from './commercials';
import { reading } from './reading';
import { wordFormation } from './wordformation';

// Course structure. A topic without `kapitel` is shown as "coming soon".
// Semester 2: add topics with semester: 2 as soon as the curriculum is final.

export const BEREICHE: Bereich[] = [
  { id: 'tenses', semester: 1, nummer: 1, symbol: '⏳', titel: 'Tenses', themen: 'The 12 tenses, key contrasts, future forms, tenses in status e-mails and reports', kapitel: tenses },
  { id: 'passive', semester: 1, nummer: 2, symbol: '🔁', titel: 'The Passive', themen: 'Active vs. passive, passive forms in all tenses, reports and e-mails, describing processes', kapitel: passive },
  { id: 'pitch', semester: 1, nummer: 3, symbol: '🎤', titel: 'Presentations & Pitching', themen: 'Presentation techniques, the 1-minute pitch, good pitch vs. bad pitch, record yourself, peer feedback', kapitel: pitch },
  { id: 'swot', semester: 1, nummer: 4, symbol: '🧭', titel: 'SWOT & PESTLE Analysis', themen: 'Strengths, weaknesses, opportunities, threats, TOWS matrix, the PESTLE factors', kapitel: swot },
  { id: 'marketing-mix', semester: 1, nummer: 5, symbol: '🧩', titel: 'The Marketing Mix', themen: 'Product, price, place, promotion – vocabulary and case studies', kapitel: marketingMix },
  { id: 'survey', semester: 1, nummer: 6, symbol: '📋', titel: 'Market Research & Surveys', themen: 'Types of research, question types, wording mistakes, building a questionnaire', kapitel: survey },
  { id: 'marketing-topics', semester: 1, nummer: 7, symbol: '📈', titel: 'Marketing Topics', themen: 'Branding, social media, influencer marketing, sustainability – vocabulary from the student presentations', kapitel: marketingTopics },
  { id: 'commercials', semester: 1, nummer: 8, symbol: '🎬', titel: 'Analyzing Commercials', themen: 'Watch real commercials, persuasive techniques, describing and evaluating ads', kapitel: commercials },
  { id: 'reading', semester: 1, nummer: 9, symbol: '📖', titel: 'Reading Skills', themen: 'Skimming, scanning, reading for detail, business articles', kapitel: reading },
  { id: 'word-formation', semester: 1, nummer: 10, symbol: '🔤', titel: 'Word Formation', themen: 'Prefixes, suffixes, word families – noun, verb, adjective, adverb', kapitel: wordFormation },
];

export const KAPITEL: Kapitel[] = BEREICHE.flatMap((b) => (b.kapitel ? [b.kapitel] : []));
export const kapitel = (id: string) => KAPITEL.find((k) => k.id === id);
