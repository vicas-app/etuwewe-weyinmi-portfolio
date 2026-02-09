
import React, { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../constants';

interface PortfolioDetailProps {
  onNavigate: (page: any) => void;
}

const PortfolioDetail: React.FC<PortfolioDetailProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Graphic Design', 'Saxophone', 'Virtual Assistance'];

  const filteredItems = filter === 'All' 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === filter);

  return (
    <div className="pt-48 pb-32 bg-[#0f1115]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <span className="text-amber-500 font-black uppercase tracking-[0.5em] text-[10px] mb-6 block">Showcase</span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-10 leading-tight">
            Curated <span className="text-amber-500 italic">Excellence</span>
          </h1>
          
          <div className="flex flex-wrap justify-center gap-6 mt-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all border ${
                  filter === cat 
                    ? 'bg-amber-600 border-amber-600 text-white shadow-xl shadow-amber-900/20' 
                    : 'bg-transparent border-gray-800 text-gray-500 hover:border-amber-500/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredItems.map(item => (
            <div key={item.id} className="group relative bg-[#16181d] rounded-3xl overflow-hidden border border-gray-800 transition-all hover:-translate-y-3 hover:shadow-3xl hover:shadow-black">
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                />
              </div>
              <div className="p-8">
                <span className="text-amber-500 text-[9px] font-black uppercase tracking-[0.3em] mb-3 block">
                  {item.category}
                </span>
                <h3 className="text-2xl font-serif font-bold text-white mb-4">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
                <button className="text-[10px] font-bold uppercase tracking-widest text-white/50 group-hover:text-amber-500 flex items-center gap-2 transition-colors">
                  View Case Study <i className="fa-solid fa-arrow-right text-[8px]"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 text-center p-20 bg-gradient-to-r from-amber-600/10 via-transparent to-amber-600/10 rounded-3xl border border-white/5">
          <h3 className="text-3xl font-serif font-bold text-white mb-6">Inspired by my work?</h3>
          <p className="text-gray-400 mb-10 max-w-lg mx-auto leading-relaxed">
            I am always open to new high-level collaborations, whether you need a virtual right-hand or a world-class soundtrack for your event.
          </p>
          <button 
            onClick={() => onNavigate('contact')}
            className="px-12 py-5 bg-white text-black font-black uppercase tracking-[0.2em] text-[11px] rounded-full hover:bg-amber-500 hover:text-white transition-all shadow-2xl"
          >
            Start a Conversation
          </button>
        </div>
      </div>
    </div>
  );
};

export default PortfolioDetail;
