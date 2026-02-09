
import React, { useEffect, useState } from 'react';
import { PERSONAL_INFO } from '../constants';
import { generateWelcomeMessage } from '../services/geminiService';

interface HeroProps {
  onNavigate: (page: any) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [welcome, setWelcome] = useState<string>("Merging administrative precision with creative artistry...");

  useEffect(() => {
    generateWelcomeMessage(PERSONAL_INFO.name, PERSONAL_INFO.roles).then(setWelcome);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Updated Background Image URL */}
      <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dhojhfbsz/image/upload/v1769698354/profile_w5pgcp.jpg')] bg-cover bg-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f1115]/30 via-[#0f1115]/85 to-[#0f1115]"></div>
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <div className="inline-block mb-8 px-5 py-1.5 border border-amber-500/30 rounded-full bg-amber-500/10 backdrop-blur-md">
          <span className="text-amber-500 uppercase tracking-[0.5em] font-black text-[9px]">
            Executive Creative Partner
          </span>
        </div>
        
        <h1 className="text-7xl md:text-[10rem] font-serif font-bold text-white mb-8 leading-[0.85] tracking-tighter">
          Etuwewe <br />
          <span className="text-amber-500 italic drop-shadow-2xl">Weyinmi</span>
        </h1>
        
        <p className="text-gray-200 text-lg md:text-xl font-light mb-14 max-w-3xl mx-auto leading-relaxed border-l-2 border-amber-600/50 pl-8 italic opacity-95">
          {welcome}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
          <button 
            onClick={() => onNavigate('portfolio')}
            className="group relative px-12 py-5 overflow-hidden rounded-full bg-amber-600 font-bold uppercase tracking-[0.2em] text-[11px] text-white transition-all hover:bg-amber-500 shadow-2xl shadow-amber-900/40"
          >
            <span className="relative z-10">Explore Portfolio</span>
            <div className="absolute inset-0 -translate-x-full bg-white/20 transition-transform group-hover:translate-x-0"></div>
          </button>
          <button 
            onClick={() => onNavigate('contact')}
            className="px-12 py-5 border border-white/20 text-white font-bold uppercase tracking-[0.2em] text-[11px] rounded-full hover:bg-white hover:text-[#0f1115] transition-all backdrop-blur-md"
          >
            Work With Me
          </button>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-30">
        <span className="text-[9px] uppercase tracking-[0.4em] font-bold">Discover</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-amber-500 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
