
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Experience from './components/Experience';
import Contact from './components/Contact';
import PortfolioDetail from './components/PortfolioDetail';

type Page = 'home' | 'about' | 'services' | 'portfolio' | 'contact';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Smooth scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero onNavigate={setCurrentPage} />
            <div className="bg-[#0f1115]">
               <About isPreview onNavigate={setCurrentPage} />
               <Services isPreview onNavigate={setCurrentPage} />
               <Experience />
               <Contact />
            </div>
          </>
        );
      case 'about':
        return <About onNavigate={setCurrentPage} />;
      case 'services':
        return <Services onNavigate={setCurrentPage} />;
      case 'portfolio':
        return <PortfolioDetail onNavigate={setCurrentPage} />;
      case 'contact':
        return <Contact isFullPage onNavigate={setCurrentPage} />;
      default:
        return <Hero onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1115]">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="transition-all duration-500">
        {renderPage()}
      </main>
      
      <footer className="py-16 bg-[#0f1115] border-t border-gray-900">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl font-serif font-bold text-amber-500 mb-6 uppercase tracking-widest">
            Etuwewe Weyinmi
          </h2>
          <div className="flex justify-center space-x-8 mb-10 text-gray-500 text-sm uppercase tracking-widest font-medium">
            <button onClick={() => setCurrentPage('home')} className="hover:text-amber-500 transition-colors">Home</button>
            <button onClick={() => setCurrentPage('about')} className="hover:text-amber-500 transition-colors">About</button>
            <button onClick={() => setCurrentPage('portfolio')} className="hover:text-amber-500 transition-colors">Portfolio</button>
            <button onClick={() => setCurrentPage('contact')} className="hover:text-amber-500 transition-colors">Contact</button>
          </div>
          <p className="text-gray-600 text-xs tracking-[0.3em] font-medium">
            &copy; {new Date().getFullYear()} ETUWEWE WEYINMI. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
