import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import Origin from './components/Origin';
import Craftsmanship from './components/Craftsmanship';
import Nutrition from './components/Nutrition';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import MapPage from './components/MapPage';
import MidAutumnCover from './components/MidAutumnCover';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <BrowserRouter>
      <div className="bg-light text-dark min-h-screen relative overflow-hidden">
        {/* 装饰性背景元素 */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full -ml-48 -mt-48"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary/5 rounded-full -mr-40 -mb-40"></div>
        
        <Routes>
          <Route path="/" element={<MidAutumnCover />} />
          <Route path="/home" element={
            <>
              <Navbar isScrolled={isScrolled} />
              <Hero />
              <div className="container mx-auto px-4 py-12 relative z-10">
                <Introduction />
                <div id="origin" className="mb-16">
                  <Origin />
                </div>
                <div id="craftsmanship" className="mb-16">
                  <Craftsmanship />
                </div>

                <div id="nutrition" className="mb-16">
                  <Nutrition />
                </div>
              </div>
              <Footer />
              <BackToTop show={showBackToTop} />
            </>
          } />
          <Route path="/map" element={<MapPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;