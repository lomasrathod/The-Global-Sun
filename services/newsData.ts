
import { Article } from '../types';

/**
 * 🔗 FINAL STEP: THE CONNECTION IS READY!
 * 
 * Your screenshot shows the connection is perfect. Now just do this:
 * 1. Double-click your 'Webhook' node in n8n.
 * 2. Click the 'Webhooks' tab at the top.
 * 3. Copy the 'Production URL'.
 * 4. Paste it between the quotes below.
 */
const REMOTE_FEED_URL: string = 'https://lomas.app.n8n.cloud/webhook/news-feed'; 

const INITIAL_ARTICLES: Article[] = [
  {
    id: 'setup-guide-1',
    title: "Connection Success! Final Step Below",
    summary: "Your n8n nodes are connected perfectly. You are just one copy-paste away from a live AI news feed.",
    content: "Your workflow is set up correctly! Here is how to finish:\n\n1. **Get the URL:** In your n8n Webhook node, copy the **Production URL**. It usually looks like `https://.../webhook/...`.\n\n2. **Paste it:** Paste that link into the `REMOTE_FEED_URL` variable in the code editor (right here in this file on line 13).\n\n3. **Deploy & Activate:** Make sure you click **'Deploy'** and ensure the workflow is **'Active'** (toggle in the top right of n8n).\n\n4. **Refresh:** Save the code and refresh this website. The AI will start generating real articles immediately!\n\n**What happens next?**\nEvery time you refresh this page, the website 'pokes' your n8n agent. The agent uses Gemini to find the latest global news, formats it as JSON, and sends it back here. It's completely automated!",
    author: "The Global Sun Tech Team",
    category: "Indian News",
    imageUrl: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=1200",
    publishedAt: new Date().toISOString(),
    readTime: "2 min read",
    isFeatured: true
  }
];

export const getArticles = async (): Promise<Article[]> => {
  if (REMOTE_FEED_URL && REMOTE_FEED_URL.startsWith('http')) {
    try {
      const url = new URL(REMOTE_FEED_URL);
      // This sends the instruction to your AI Agent via the {{ $json.chatInput }} variable.
      url.searchParams.append('chatInput', 'Generate 6 high-quality, diverse news articles for the Global Sun website. Return ONLY a raw JSON array of objects with these keys: id, title, summary, content, author, category, imageUrl, publishedAt, readTime, isFeatured (boolean).');
      
      const response = await fetch(url.toString(), { 
        method: 'GET',
        cache: 'no-store',
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        const rawData = await response.json();
        let articles: Article[] = [];
        
        // n8n returns data in various nested formats depending on node output
        if (Array.isArray(rawData)) {
          articles = rawData;
        } else if (rawData.output && Array.isArray(rawData.output)) {
          articles = rawData.output;
        } else if (rawData.text) {
          try {
            const cleanText = rawData.text.replace(/```json|```/g, '').trim();
            const parsed = JSON.parse(cleanText);
            if (Array.isArray(parsed)) articles = parsed;
          } catch (e) {
            console.error("AI text was not a JSON array", e);
          }
        } else if (rawData[0]?.json) {
            const possibleArray = rawData[0].json;
            if (Array.isArray(possibleArray)) {
              articles = possibleArray;
            } else if (possibleArray.output && Array.isArray(possibleArray.output)) {
              articles = possibleArray.output;
            }
        }

        if (articles.length > 0) {
          // Add IDs if missing
          articles = articles.map((a, i) => ({ ...a, id: a.id || `news-${Date.now()}-${i}` }));
          saveArticles(articles); 
          return articles;
        }
      }
    } catch (e) {
      console.error("Fetch failed. Please check if your n8n workflow is 'Active'.", e);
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
