
import React from 'react';
import { Category } from '../types';
import Logo from './Logo';

interface NavbarProps {
  activeCategory: Category | 'All';
  onCategoryChange: (category: Category | 'All') => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeCategory, onCategoryChange }) => {
  const categories: (Category | 'All')[] = [
    'All', 
    'Politics', 
    'Arts and Entertainment - Bollywood', 
    'International news', 
    'Tech updates', 
    'Indian News'
  ];

  return (
    <nav className="sticky top-0 z-40 bg-black border-b border-slate-900 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 h-24 md:h-32 flex items-center justify-between">
        {/* Horizontal Logo Variant */}
        <div 
          onClick={() => onCategoryChange('All')}
          className="flex items-center cursor-pointer h-16 md:h-20"
        >
          <Logo variant="horizontal" className="h-full w-auto" />
        </div>
        
        <div className="hidden lg:flex items-center gap-6">
          {categories.slice(1).map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`text-[10px] font-bold uppercase tracking-widest transition-all px-2 py-1 ${
                activeCategory === cat 
                  ? 'text-red-500 border-b border-red-500' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cat === 'Arts and Entertainment - Bollywood' ? 'Bollywood' : 
               cat === 'International news' ? 'International' : 
               cat === 'Tech updates' ? 'Tech' : cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-4 border-r border-slate-800 pr-6">
            <a href="https://instagram.com/theglobalsun" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="https://youtube.com/theglobalsun" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z"/></svg>
            </a>
          </div>
          <button className="bg-red-600 text-white px-5 py-2 text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20">
            Subscribe
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className="lg:hidden flex overflow-x-auto scrollbar-hide border-t border-slate-900 px-4 py-4 gap-6 bg-black">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-colors ${
              activeCategory === cat ? 'text-red-500' : 'text-slate-600'
            }`}
          >
            {cat === 'Arts and Entertainment - Bollywood' ? 'Bollywood' : 
             cat === 'International news' ? 'International' : 
             cat === 'Tech updates' ? 'Tech' : cat}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
