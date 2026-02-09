
import React from 'react';
import { SERVICES } from '../constants';

interface ServicesProps {
  isPreview?: boolean;
  onNavigate: (page: any) => void;
}

const Services: React.FC<ServicesProps> = ({ isPreview = false, onNavigate }) => {
  return (
    <section id="services" className={`py-32 ${isPreview ? 'bg-[#0f1115]' : 'pt-48 bg-[#0f1115]'}`}>
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24">
          <div className="max-w-2xl">
            <span className="text-amber-500 font-black uppercase tracking-[0.5em] text-[10px] mb-6 block">Solutions</span>
            <h3 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
              A Symphony of <span className="text-amber-500 italic">Professionalism</span>
            </h3>
          </div>
          {isPreview && (
            <button 
              onClick={() => onNavigate('services')}
              className="text-gray-500 font-bold uppercase tracking-widest text-[10px] hover:text-amber-500 transition-all mt-8 md:mt-0 flex items-center gap-3"
            >
              All Capabilities <i className="fa-solid fa-plus-circle"></i>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {SERVICES.map((service, idx) => (
            <div key={idx} className="group relative p-12 bg-[#16181d] border border-gray-800 rounded-[2.5rem] transition-all duration-700 hover:-translate-y-4 overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 p-10 text-8xl text-gray-800/10 font-bold font-serif opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 duration-700">
                0{idx + 1}
              </div>
              
              <div className="w-20 h-20 bg-amber-600/5 rounded-3xl flex items-center justify-center mb-12 group-hover:scale-110 group-hover:bg-amber-600 transition-all duration-500 text-amber-500 group-hover:text-white">
                <i className={`fa-solid ${service.icon} text-3xl`}></i>
              </div>
              
              <h4 className="text-3xl font-serif font-bold text-white mb-6 tracking-wide group-hover:text-amber-500 transition-colors">
                {service.title}
              </h4>
              
              <p className="text-gray-500 leading-relaxed text-base mb-10 group-hover:text-gray-300 transition-colors">
                {service.description}
              </p>
              
              {!isPreview && (
                <ul className="space-y-4 mb-10 border-t border-gray-800 pt-8">
                  <li className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-gray-400">
                    <i className="fa-solid fa-check-circle text-amber-500 text-[10px]"></i> Bespoke Strategy
                  </li>
                  <li className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-gray-400">
                    <i className="fa-solid fa-check-circle text-amber-500 text-[10px]"></i> Priority Support
                  </li>
                  <li className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-gray-400">
                    <i className="fa-solid fa-check-circle text-amber-500 text-[10px]"></i> Infinite Refinement
                  </li>
                </ul>
              )}
              
              <button 
                onClick={() => onNavigate('contact')}
                className="flex items-center text-amber-500 text-[10px] font-black uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-all translate-x-[-20px] group-hover:translate-x-0"
              >
                Inquire Service <i className="fa-solid fa-arrow-right-long ml-3"></i>
              </button>
              
              <div className="absolute bottom-0 left-0 h-[4px] w-0 bg-amber-600 group-hover:w-full transition-all duration-1000"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
