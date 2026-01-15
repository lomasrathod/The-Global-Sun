
import React, { useState, useEffect } from 'react';
import { Article, AISummary } from '../types';
import { getArticleSummary } from '../services/geminiService';

interface ArticleDetailProps {
  article: Article;
  onBack: () => void;
}

const ArticleDetail: React.FC<ArticleDetailProps> = ({ article, onBack }) => {
  const [aiSummary, setAiSummary] = useState<AISummary | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [article]);

  const generateAIInsight = async () => {
    setLoadingAI(true);
    try {
      const summary = await getArticleSummary(article);
      setAiSummary(summary);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center text-slate-400 font-bold uppercase tracking-widest text-[10px] hover:text-red-600 transition-colors mb-12 group"
      >
        <svg className="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
        </svg>
        Return to Newsroom
      </button>

      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <span className="text-red-600 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">
            {article.category}
          </span>
          <h1 className="serif text-5xl md:text-7xl font-black text-slate-900 leading-[1.05] mb-8">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
            <span className="text-slate-900 underline decoration-red-600 underline-offset-4 decoration-2">Reported by {article.author}</span>
            <span className="opacity-30">•</span>
            <span>{new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            <span className="opacity-30">•</span>
            <span>{article.readTime}</span>
          </div>
        </div>

        <img 
          src={article.imageUrl} 
          alt={article.title}
          className="w-full h-[500px] object-cover shadow-2xl mb-16 border-b-8 border-red-600"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <p className="text-2xl text-slate-700 leading-relaxed font-light mb-12 italic border-l-4 border-slate-200 pl-8">
              {article.summary}
            </p>
            <div className="space-y-8 text-slate-600 text-lg leading-[1.9] first-letter:text-7xl first-letter:font-black first-letter:text-slate-900 first-letter:mr-3 first-letter:float-left">
              {article.content.split('\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-slate-50 border border-slate-100 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-black flex items-center justify-center">
                   <svg viewBox="0 0 100 100" className="w-5 h-5 text-red-600 fill-current">
                    <path d="M40,40 L45,10 L50,40 L80,45 L50,50 L45,80 L40,50 L10,45 Z" />
                   </svg>
                </div>
                <h3 className="font-black text-xs uppercase tracking-widest text-slate-900">AI Intelligence</h3>
              </div>

              {!aiSummary ? (
                <div>
                  <p className="text-xs text-slate-500 mb-8 leading-relaxed font-bold uppercase tracking-tighter">
                    Request an algorithmic breakdown of geopolitical impact and historical data.
                  </p>
                  <button 
                    onClick={generateAIInsight}
                    disabled={loadingAI}
                    className="w-full bg-black text-white py-4 text-[10px] font-black uppercase tracking-widest hover:bg-red-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-3"
                  >
                    {loadingAI ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Synthesizing...
                      </>
                    ) : 'Generate AI Brief'}
                  </button>
                </div>
              ) : (
                <div className="space-y-8 animate-in fade-in duration-1000">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-black text-red-500 mb-3 underline underline-offset-4 decoration-1">The Gist</h4>
                    <p className="text-sm text-slate-900 font-bold leading-relaxed italic">"{aiSummary.brief}"</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-black text-red-500 mb-3 underline underline-offset-4 decoration-1">Key Pillars</h4>
                    <ul className="space-y-4">
                      {aiSummary.keyPoints.map((point, i) => (
                        <li key={i} className="flex gap-3 text-xs text-slate-700 font-bold leading-relaxed">
                          <span className="text-red-600 font-bold">✦</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-black text-red-500 mb-3 underline underline-offset-4 decoration-1">Historical Context</h4>
                    <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                      {aiSummary.context}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;
