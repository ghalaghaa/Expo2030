export interface EventInfo { openingDate: string; closingDate: string; }
export interface Stat { id: number; value: string; label: string; }
export interface Theme { id: number; title: string; description: string; color: string; }
export interface ParticipationOption { id: number; title: string; description: string; imageUrl: string; }
export interface StoryChapter { id: number; figure: string; title: string; text: string; imageUrl: string; }
export interface FaqItem { id: number; question: string; answer: string; }
export interface NewsArticle {
  id: number; title: string; category: string; categoryLabel: string;
  publishedOn: string; imageUrl: string;
}
