
import React from 'react';
import { EXPERIENCES } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-32 bg-[#16181d]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-amber-500 uppercase tracking-[0.3em] font-bold text-xs mb-4">Professional Path</h2>
            <h3 className="text-5xl font-serif font-bold text-white">Experience Timeline</h3>
          </div>
          
          <div className="relative space-y-16">
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-amber-500/50 via-gray-800 to-transparent transform md:-translate-x-1/2 hidden sm:block"></div>
            
            {EXPERIENCES.map((exp, idx) => (
              <div key={idx} className={`relative flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="absolute left-0 md:left-1/2 top-8 w-4 h-4 bg-amber-500 rounded-full border-4 border-[#16181d] transform md:-translate-x-1/2 z-10"></div>
                
                <div className="w-full md:w-1/2">
                  <div className={`p-8 bg-[#0f1115] border border-gray-800 rounded-2xl hover:border-amber-500/30 transition-all ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <span className="text-amber-500 font-bold text-xs tracking-widest uppercase mb-2 block">
                      {exp.role === 'Biology Educator' ? 'Education & Science' : 'Operations & Admin'}
                    </span>
                    <h4 className="text-3xl font-serif font-bold text-white mb-2">{exp.role}</h4>
                    <p className="text-amber-500/60 font-semibold mb-6 uppercase text-[10px] tracking-widest">{exp.company}</p>
                    <p className="text-gray-400 leading-relaxed text-sm">
                      {exp.description}
                    </p>
                  </div>
                </div>
                <div className="hidden md:block w-1/2"></div>
              </div>
            ))}
          </div>

          <div className="mt-20 p-8 bg-amber-600/5 border border-amber-600/20 rounded-2xl text-center">
            <p className="text-gray-400 italic text-sm">
              "Driven by the philosophy that efficiency is the foundation of creativity."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
