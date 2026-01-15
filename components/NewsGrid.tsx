
import React from 'react';
import { Article } from '../types';

interface NewsGridProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
}

const NewsGrid: React.FC<NewsGridProps> = ({ articles, onSelectArticle }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
      {articles.map((article, index) => {
        if (article.isFeatured && articles.length > 3) return null;

        return (
          <article 
            key={article.id}
            onClick={() => onSelectArticle(article)}
            className="group cursor-pointer flex flex-col h-full bg-white p-4 transition-all hover:shadow-xl hover:-translate-y-1"
          >
            <div className="relative aspect-[16/10] overflow-hidden mb-6">
              <img 
                src={article.imageUrl} 
                alt={article.title}
                className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute top-0 right-0">
                <span className="bg-slate-900 text-white px-3 py-1 text-[8px] font-black uppercase tracking-widest">
                  {article.category === 'Arts and Entertainment - Bollywood' ? 'Bollywood' : article.category}
                </span>
              </div>
            </div>
            
            <h2 className="serif text-2xl font-bold text-slate-900 mb-4 group-hover:text-red-600 transition-colors leading-[1.2]">
              {article.title}
            </h2>
            
            <p className="text-slate-500 text-sm line-clamp-3 mb-6 leading-relaxed">
              {article.summary}
            </p>

            <div className="mt-auto flex items-center justify-between text-[9px] font-bold uppercase tracking-widest text-slate-400 border-t border-slate-100 pt-4">
              <span className="text-slate-900 group-hover:text-red-600 transition-colors">Read Full Story</span>
              <span>{article.readTime}</span>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default NewsGrid;
