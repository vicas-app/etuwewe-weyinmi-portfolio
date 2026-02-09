
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: any) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'home', label: 'Home' },
    { name: 'about', label: 'About' },
    { name: 'services', label: 'Services' },
    { name: 'portfolio', label: 'Portfolio' },
    { name: 'contact', label: 'Contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-[#0f1115]/95 backdrop-blur-xl py-4 shadow-2xl border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <button 
          onClick={() => onNavigate('home')} 
          className="text-2xl font-serif font-bold text-amber-500 tracking-wider uppercase group"
        >
          Etuwewe <span className="text-white group-hover:text-amber-400 transition-colors">Weyinmi</span>
        </button>
        <div className="hidden md:flex space-x-10 text-[11px] font-bold uppercase tracking-[0.3em] text-gray-500">
          {navLinks.map(link => (
            <button 
              key={link.name}
              onClick={() => onNavigate(link.name)} 
              className={`hover:text-amber-500 transition-all relative py-2 ${currentPage === link.name ? 'text-amber-500' : ''}`}
            >
              {link.label}
              {currentPage === link.name && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-amber-500"></span>
              )}
            </button>
          ))}
        </div>
        <button onClick={() => onNavigate('contact')} className="md:hidden text-amber-500">
          <i className="fa-solid fa-bars-staggered text-xl"></i>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
