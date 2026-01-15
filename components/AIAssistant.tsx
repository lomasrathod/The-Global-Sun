
import React, { useState, useRef, useEffect } from 'react';
import { Article, ChatMessage } from '../types';
import { askAboutNews } from '../services/geminiService';

interface AIAssistantProps {
  articles: Article[];
}

const AIAssistant: React.FC<AIAssistantProps> = ({ articles }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Greetings. I am the Global Sun Insight Engine. How can I assist you with today\'s reporting?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await askAboutNews(userMsg, articles);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Our systems are temporarily unavailable. Please try again shortly." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {isOpen && (
        <div className="absolute bottom-24 right-0 w-[380px] h-[550px] bg-white shadow-2xl border border-slate-100 flex flex-col animate-in fade-in slide-in-from-bottom-8">
          <div className="bg-slate-950 p-6 text-white flex justify-between items-center border-b border-red-600/30">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-900 flex items-center justify-center border border-slate-700">
                <span className="sun-star">✦</span>
              </div>
              <span className="text-xs font-black uppercase tracking-widest">Global Insight Engine</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:text-red-500 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide bg-slate-50/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] p-4 text-[13px] leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-red-600 text-white font-bold' 
                    : 'bg-white text-slate-700 border border-slate-200 font-medium'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 border border-slate-200">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-red-600 animate-pulse"></div>
                    <div className="w-2 h-2 bg-red-600 animate-pulse [animation-delay:0.2s]"></div>
                    <div className="w-2 h-2 bg-red-600 animate-pulse [animation-delay:0.4s]"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-100 flex gap-0">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Query the Global Insight Engine..."
              className="flex-1 bg-slate-50 border border-slate-200 px-4 py-3 text-xs focus:outline-none focus:border-red-600 transition-colors"
            />
            <button 
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-slate-950 text-white px-6 hover:bg-red-600 transition-colors disabled:opacity-50"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </form>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-slate-950 text-white shadow-2xl hover:bg-red-600 transition-all flex items-center justify-center border border-slate-800"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        ) : (
          <div className="relative">
            <span className="sun-star text-3xl">✦</span>
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-600 rounded-full animate-ping" />
          </div>
        )}
      </button>
    </div>
  );
};

export default AIAssistant;
