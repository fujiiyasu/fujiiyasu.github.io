import portfolio from './publications-portfolio.json';

export const categories = {
  journal: '学術論文誌',
  international: '国際会議',
  domestic: '国内学会',
  article: '総説・解説',
  preprint: 'プレプリント',
  thesis: '学位論文',
} as const;

export type Publication = {
  id: string;
  year: number;
  month?: number;
  category: keyof typeof categories;
  language: 'ja' | 'en';
  title: string;
  authors: string;
  venue: string;
  doi?: string;
  pdfUrl?: string;
  note?: string;
  peerReviewed?: boolean;
  coauthor?: boolean;
};

export const publications = portfolio as Publication[];