
import React from 'react';
import { PERSONAL_INFO } from '../constants';

interface ContactProps {
  isFullPage?: boolean;
  onNavigate?: (page: any) => void;
}

const Contact: React.FC<ContactProps> = ({ isFullPage = false, onNavigate }) => {
  return (
    <section id="contact" className={`py-32 ${isFullPage ? 'pt-48 bg-[#0f1115] min-h-screen flex items-center' : 'bg-[#0f1115]'}`}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto bg-[#16181d] rounded-[3rem] shadow-3xl overflow-hidden flex flex-col lg:flex-row border border-white/5">
          <div className="lg:w-[40%] bg-amber-600 p-16 text-white relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-black/5 rounded-full"></div>
            <h3 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">A New Chapter <span className="block italic opacity-80">Begins Here</span></h3>
            <p className="mb-12 text-amber-100/70 text-lg leading-relaxed font-light">
              Whether you're looking for operational mastery, visual storytelling, or a soulful performance, let's discuss how I can bring excellence to your project.
            </p>
            
            <div className="space-y-10">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center transition-all group-hover:bg-white group-hover:text-amber-600 shadow-lg">
                  <i className="fa-solid fa-envelope text-xl"></i>
                </div>
                <div>
                  <span className="block text-[10px] font-black uppercase tracking-widest text-amber-200 mb-1">Direct Email</span>
                  <span className="text-lg font-medium">{PERSONAL_INFO.email}</span>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center transition-all group-hover:bg-white group-hover:text-amber-600 shadow-lg">
                  <i className="fa-solid fa-globe text-xl"></i>
                </div>
                <div>
                  <span className="block text-[10px] font-black uppercase tracking-widest text-amber-200 mb-1">Availability</span>
                  <span className="text-lg font-medium">Remote & Global Bookings</span>
                </div>
              </div>
            </div>

            <div className="mt-24 flex gap-6">
              <a href="#" className="w-12 h-12 border border-white/20 rounded-xl flex items-center justify-center hover:bg-white hover:text-amber-600 transition-all shadow-xl">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="#" className="w-12 h-12 border border-white/20 rounded-xl flex items-center justify-center hover:bg-white hover:text-amber-600 transition-all shadow-xl">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#" className="w-12 h-12 border border-white/20 rounded-xl flex items-center justify-center hover:bg-white hover:text-amber-600 transition-all shadow-xl">
                <i className="fa-brands fa-whatsapp"></i>
              </a>
            </div>
          </div>

          <div className="lg:w-[60%] p-16 bg-[#16181d]">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="block text-[10px] uppercase tracking-[0.3em] text-gray-500 font-black">Identity</label>
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    className="w-full bg-[#0f1115] border border-gray-800 rounded-2xl p-5 text-white focus:outline-none focus:border-amber-500 transition-all shadow-inner"
                  />
                </div>
                <div className="space-y-3">
                  <label className="block text-[10px] uppercase tracking-[0.3em] text-gray-500 font-black">Digital Reach</label>
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    className="w-full bg-[#0f1115] border border-gray-800 rounded-2xl p-5 text-white focus:outline-none focus:border-amber-500 transition-all shadow-inner"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="block text-[10px] uppercase tracking-[0.3em] text-gray-500 font-black">Core Inquiry</label>
                <select className="w-full bg-[#0f1115] border border-gray-800 rounded-2xl p-5 text-white focus:outline-none focus:border-amber-500 transition-all shadow-inner appearance-none cursor-pointer">
                  <option>Strategic Virtual Assistance</option>
                  <option>Bespoke Graphic Design</option>
                  <option>Saxophone Performance Engagement</option>
                  <option>Partnership / Collaboration</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="block text-[10px] uppercase tracking-[0.3em] text-gray-500 font-black">The Vision</label>
                <textarea 
                  rows={6} 
                  placeholder="Tell me about your project or event..."
                  className="w-full bg-[#0f1115] border border-gray-800 rounded-2xl p-5 text-white focus:outline-none focus:border-amber-500 transition-all shadow-inner resize-none"
                ></textarea>
              </div>
              <button className="group w-full py-6 bg-amber-600 text-white font-black uppercase tracking-[0.3em] text-xs rounded-2xl hover:bg-amber-500 transition-all shadow-2xl flex items-center justify-center gap-4">
                Execute Request <i className="fa-solid fa-paper-plane group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
