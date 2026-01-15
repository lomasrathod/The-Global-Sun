
import { Article } from '../types';

const REMOTE_FEED_URL = ''; 

const INITIAL_ARTICLES: Article[] = [
  {
    id: '1',
    title: "India's Tech Corridor: The New Global Silicon Valley",
    summary: "From Bangalore to Hyderabad, India's digital infrastructure is now rivaling global hubs, attracting record-breaking venture capital.",
    content: "The landscape of global technology is shifting eastward. With massive investments in semiconductor manufacturing and a workforce that is increasingly focused on high-end AI development, India is positioning itself as more than just a service hub. New government initiatives and private sector synergy are creating an ecosystem where innovation is the primary export. Industry leaders predict that by 2030, the Indian tech sector will account for a significant portion of global software breakthroughs.",
    author: "Arjun Mehta",
    category: "Indian News",
    imageUrl: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=1200",
    publishedAt: new Date().toISOString(),
    readTime: "6 min read",
    isFeatured: true
  },
  {
    id: '2',
    title: "Bollywood's Narrative Shift: The Rise of the Indie Blockbuster",
    summary: "A new wave of storytellers is challenging traditional Masala tropes, finding massive success with grounded, character-driven cinema.",
    content: "The Hindi film industry is undergoing a metamorphosis. While the big-budget spectacle still holds its place, there is a burgeoning market for smaller, high-concept films that resonate with a global audience. This shift is being driven by streaming platforms and a more discerning domestic viewership. Directors are now exploring themes previously considered niche, and these films are breaking box office records once reserved for traditional superstars.",
    author: "Priya Sharma",
    category: "Arts and Entertainment - Bollywood",
    imageUrl: "https://images.unsplash.com/photo-1514533212735-5df27d970db0?auto=format&fit=crop&q=80&w=800",
    publishedAt: new Date(Date.now() - 3600000).toISOString(),
    readTime: "5 min read"
  },
  {
    id: '3',
    title: "Global Geopolitics: Navigating the New Multipolar World",
    summary: "As traditional alliances shift, mid-level powers are taking a more assertive role in international diplomacy and trade.",
    content: "The era of a unipolar world is fading. We are entering a complex, multipolar reality where diverse nations are forging new alliances based on regional interests and technological interdependency. This report examines how these shifts are impacting global supply chains and the future of international peacekeeping efforts.",
    author: "Dr. Julian Vance",
    category: "International news",
    imageUrl: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&q=80&w=800",
    publishedAt: new Date(Date.now() - 7200000).toISOString(),
    readTime: "8 min read"
  }
];

export const getArticles = async (): Promise<Article[]> => {
  if (REMOTE_FEED_URL) {
    try {
      const response = await fetch(REMOTE_FEED_URL, { cache: 'no-store' });
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data)) {
          saveArticles(data); 
          return data;
        }
      }
    } catch (e) {
      console.error("Could not reach n8n data source:", e);
    }
  }

  const saved = localStorage.getItem('the_global_sun_articles');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      return INITIAL_ARTICLES;
    }
  }
  return INITIAL_ARTICLES;
};

export const saveArticles = (articles: Article[]) => {
  localStorage.setItem('the_global_sun_articles', JSON.stringify(articles));
};

export const updateNewsData = (newArticles: Article[]) => {
  saveArticles(newArticles);
  window.dispatchEvent(new Event('news-updated'));
};
