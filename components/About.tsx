
import React, { useEffect, useState } from 'react';
import { PERSONAL_INFO, SKILLS } from '../constants';
import { generateBioInsight } from '../services/geminiService';

interface AboutProps {
  isPreview?: boolean;
  onNavigate: (page: any) => void;
}

const About: React.FC<AboutProps> = ({ isPreview = false, onNavigate }) => {
  const [refinedBio, setRefinedBio] = useState<string>(PERSONAL_INFO.bio);

  useEffect(() => {
    generateBioInsight(PERSONAL_INFO.bio).then((text) => {
      const cleanText = text.replace(/Option \d:.*$/is, '').replace(/Here are.*:$/is, '').trim();
      setRefinedBio(cleanText || PERSONAL_INFO.bio);
    });
  }, []);

  return (
    <section id="about" className={`py-32 ${isPreview ? 'bg-[#0f1115]' : 'pt-48 bg-[#0f1115]'}`}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative group">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl relative z-10 border border-white/5">
              <img 
                src="https://res.cloudinary.com/dhojhfbsz/image/upload/v1769698354/profile_w5pgcp.jpg" 
                alt="Profile" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-105"
              />
            </div>
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-amber-600/5 rounded-full blur-[120px]"></div>
            <div className="absolute -bottom-10 -right-10 bg-[#16181d] p-10 rounded-2xl shadow-3xl border border-gray-800 z-20 hidden md:block backdrop-blur-sm">
              <div className="flex items-center gap-5 mb-4">
                <i className="fa-solid fa-dna text-amber-500 text-2xl"></i>
                <span className="text-white font-bold tracking-tight text-lg">Academic Edge</span>
              </div>
              <p className="text-gray-400 text-sm max-w-[220px] leading-relaxed">
                {PERSONAL_INFO.education} — Bringing analytical environmental frameworks to business strategy.
              </p>
            </div>
          </div>

          <div>
            <span className="text-amber-500 font-black uppercase tracking-[0.5em] text-[10px] mb-6 block">Biography</span>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-10 leading-tight">
              Precision in <span className="text-amber-500">Service</span>, <br />
              Art in <span className="text-amber-500 italic underline decoration-1 underline-offset-8">Execution</span>.
            </h2>
            
            <p className="text-gray-400 text-xl leading-relaxed mb-12 italic border-l-4 border-amber-600/30 pl-8">
              {refinedBio}
            </p>

            {!isPreview && (
              <div className="space-y-12 mb-16">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="p-8 bg-[#16181d] border border-gray-800 rounded-2xl">
                    <h4 className="text-amber-500 font-bold mb-4 uppercase text-xs tracking-widest">Philosophy</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">Efficiency is the heartbeat of creativity. My biological background taught me that systems must be balanced to thrive, a principle I apply to every administrative and design challenge.</p>
                  </div>
                  <div className="p-8 bg-[#16181d] border border-gray-800 rounded-2xl">
                    <h4 className="text-amber-500 font-bold mb-4 uppercase text-xs tracking-widest">Global Reach</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">Based in Nigeria but serving clients globally, I specialize in the "remote-first" workflow, ensuring that distance is never a barrier to excellence.</p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-4 mb-12">
              {SKILLS.map((skill, idx) => (
                <div key={idx} className="px-5 py-2.5 bg-[#16181d] border border-gray-800 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-400 hover:border-amber-500/50 hover:text-white transition-all cursor-default">
                  {skill.name}
                </div>
              ))}
            </div>

            {isPreview && (
               <button 
                onClick={() => onNavigate('about')}
                className="group flex items-center gap-4 text-amber-500 font-bold uppercase tracking-widest text-[11px] hover:text-white transition-all"
              >
                Read Full Story <i className="fa-solid fa-arrow-right-long group-hover:translate-x-2 transition-transform"></i>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
