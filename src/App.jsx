import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ParticlesBg from './components/ParticlesBg';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Sci-fi Diagnostic Pre-Loader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader onFinished={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Production Workspace */}
      {!isLoading && (
        <div className="relative min-h-screen bg-[#030014] text-white overflow-hidden font-sans">
          
          {/* Full-viewport Drifting 3D Particles */}
          <ParticlesBg />

          {/* Floating Blurry Glass Navbar */}
          <Navbar />

          {/* Content Segments */}
          <main>
            <Hero />
            <Stats />
            <Features />
            <About />
            <Projects />
            <Contact />
          </main>

          {/* Premium Sci-Fi Footer */}
          <footer className="relative py-12 border-t border-space-border/20 bg-space-dark/90 z-20 font-space">
            {/* Ambient subtle lighting */}
            <div className="absolute top-0 left-[10%] w-[80%] h-[1px] bg-gradient-to-r from-transparent via-cyber-blue/30 to-transparent"></div>
            
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
              
              {/* Brand Footer Info */}
              <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                <span className="font-extrabold text-xl tracking-widest text-white text-glow-white">
                  Auronix
                </span>
              </div>
              
              {/* Technical Secure Hash Tag */}
              <p className="text-[10px] text-slate-500 tracking-widest text-center font-mono">
                where innovation meets impact
              </p>
              
            </div>
          </footer>
          
        </div>
      )}
    </>
  );
}
