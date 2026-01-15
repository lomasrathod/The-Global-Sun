
import React, { useState, useEffect, useCallback } from 'react';
import { Article, Category } from './types';
import { getArticles } from './services/newsData';
import Navbar from './components/Navbar';
import NewsGrid from './components/NewsGrid';
import ArticleDetail from './components/ArticleDetail';
import AIAssistant from './components/AIAssistant';
import Logo from './components/Logo';

const App: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [isUpdating, setIsUpdating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    const data = await getArticles();
    setArticles(data);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadData();

    const handleUpdate = () => {
      loadData();
      setIsUpdating(true);
      setTimeout(() => setIsUpdating(false), 2000);
    };

    window.addEventListener('news-updated', handleUpdate);
    return () => window.removeEventListener('news-updated', handleUpdate);
  }, [loadData]);

  const filteredArticles = activeCategory === 'All' 
    ? articles 
    : articles.filter(a => a.category === activeCategory);

  const featuredArticle = articles.find(a => a.isFeatured);

  return (
    <div className="min-h-screen relative bg-white">
      <Navbar 
        activeCategory={activeCategory} 
        onCategoryChange={setActiveCategory} 
      />
      
      {isUpdating && (
        <div className="fixed top-32 left-1/2 -translate-x-1/2 z-50 bg-red-600 text-white px-6 py-3 rounded-full shadow-2xl text-[10px] font-black uppercase tracking-widest animate-in fade-in slide-in-from-top-4">
          ✨ Live Pulse Updated
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 py-12 md:px-8 min-h-screen">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-96">
            <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="serif text-xl font-bold text-slate-400">Illuminating the news...</p>
          </div>
        ) : (
          <>
            {activeCategory === 'All' && featuredArticle && !selectedArticle && (
              <div 
                onClick={() => setSelectedArticle(featuredArticle)}
                className="group cursor-pointer mb-16 relative h-[600px] overflow-hidden shadow-2xl transition-all"
              >
                <img 
                  src={featuredArticle.imageUrl} 
                  alt={featuredArticle.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-0 p-8 md:p-16 max-w-4xl">
                  <span className="inline-block px-4 py-1 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-sm mb-6">
                    Featured Edition
                  </span>
                  <h1 className="serif text-5xl md:text-7xl text-white font-black leading-[1] mb-6">
                    {featuredArticle.title}
                  </h1>
                  <p className="text-slate-200 text-xl font-light line-clamp-2 mb-8 max-w-2xl">
                    {featuredArticle.summary}
                  </p>
                  <div className="flex items-center text-slate-400 text-xs font-bold uppercase tracking-widest">
                    <span>By {featuredArticle.author}</span>
                    <span className="mx-3 opacity-30">|</span>
                    <span>{featuredArticle.readTime}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedArticle ? (
              <ArticleDetail 
                article={selectedArticle} 
                onBack={() => setSelectedArticle(null)} 
              />
            ) : (
              <NewsGrid 
                articles={filteredArticles} 
                onSelectArticle={setSelectedArticle}
              />
            )}
          </>
        )}
      </main>

      <AIAssistant articles={articles} />

      <footer className="bg-black py-24 mt-20 text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-2">
            <div className="w-32 md:w-48 mb-10">
              <Logo variant="stacked" />
            </div>
            <p className="text-slate-500 max-w-sm text-sm leading-relaxed mb-8">
              The Global Sun provides rigorous, independent journalism across politics, culture, and innovation. Powering truth through technology.
            </p>
            <div className="flex gap-4">
               <a href="https://instagram.com/theglobalsun" target="_blank" rel="noreferrer" className="w-10 h-10 border border-slate-900 flex items-center justify-center hover:bg-red-600 hover:border-red-600 transition-all text-slate-400 hover:text-white">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://youtube.com/theglobalsun" target="_blank" rel="noreferrer" className="w-10 h-10 border border-slate-900 flex items-center justify-center hover:bg-red-600 hover:border-red-600 transition-all text-slate-400 hover:text-white">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z"/></svg>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] mb-8 text-red-500">Categories</h4>
            <ul className="space-y-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
              <li><a href="#" className="hover:text-white transition-colors">Politics</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bollywood</a></li>
              <li><a href="#" className="hover:text-white transition-colors">International</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tech Updates</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Indian News</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] mb-8 text-red-500">Company</h4>
            <ul className="space-y-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-700 font-bold uppercase tracking-widest">
          <div>© 2024 The Global Sun Editorial. All rights reserved.</div>
          <div className="mt-4 md:mt-0 italic tracking-normal text-slate-400 uppercase">Truth in Every Light.</div>
        </div>
      </footer>
    </div>
  );
};

export default App;
