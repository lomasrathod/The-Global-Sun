
export type Category = 
  | 'Politics' 
  | 'Arts and Entertainment - Bollywood' 
  | 'International news' 
  | 'Tech updates' 
  | 'Indian News';

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  author: string;
  category: Category;
  imageUrl: string;
  publishedAt: string;
  readTime: string;
  isFeatured?: boolean;
}

export interface AISummary {
  id: string;
  brief: string;
  keyPoints: string[];
  context: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
