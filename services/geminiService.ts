
import { GoogleGenAI, Type } from "@google/genai";
import { Article, AISummary } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getArticleSummary = async (article: Article): Promise<AISummary> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the following news article and provide a professional summary:
    Title: ${article.title}
    Content: ${article.content}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          brief: { type: Type.STRING, description: 'A one-sentence impact statement.' },
          keyPoints: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: '3-5 bullet points of crucial information.' 
          },
          context: { type: Type.STRING, description: 'Brief historical or industry context.' }
        },
        required: ["brief", "keyPoints", "context"]
      }
    }
  });

  return JSON.parse(response.text) as AISummary;
};

export const askAboutNews = async (query: string, articles: Article[]) => {
  const context = articles.map(a => `${a.title}: ${a.summary}`).join('\n\n');
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are an expert news analyst. Based on our current headlines below, answer the user query concisely and intelligently.
    Current News:
    ${context}
    
    User Query: ${query}`,
    config: {
      systemInstruction: "You are Nova, the AI assistant for NovaNews. You are sophisticated, articulate, and objective. Limit your response to 150 words."
    }
  });

  return response.text;
};
