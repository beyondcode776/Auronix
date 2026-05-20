import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import logo from '../assets/Auronix.png';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Dynamic Scroll Spy
      const sections = ['home', 'services', 'projects', 'about', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Projects', id: 'projects' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      const elPosition = elRect - bodyRect;
      const offsetPosition = elPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'py-3.5 bg-space-dark/70 backdrop-blur-md border-b border-space-border/40 shadow-glass' 
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <img 
            src={logo} 
            alt="Auronix Logo" 
            className="w-9 h-9 transition-transform duration-500 group-hover:rotate-[360deg] filter drop-shadow-[0_0_8px_rgba(0,240,255,0.4)]" 
          />
          <span className="font-space font-bold text-2xl tracking-widest bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent group-hover:from-cyber-blue group-hover:to-cyber-purple transition-all duration-300">
            AURONIX
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`font-space font-medium text-sm tracking-widest uppercase transition-all duration-300 relative py-1 text-glow-white ${
                activeSection === link.id ? 'text-cyber-blue' : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyber-blue to-cyber-purple"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Desktop Button */}
        <div className="hidden md:flex items-center">
          <button 
            onClick={() => handleNavClick('contact')}
            className="glow-btn border border-cyber-blue/30 text-slate-300 hover:text-white px-5 py-2.5 rounded-full font-space text-xs font-bold tracking-wider hover:border-cyber-blue hover:shadow-neon-blue flex items-center gap-2 transition-all duration-300"
          >
            LAUNCH CONSOLE
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Hamburger toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-300 hover:text-white transition-colors p-1"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Links */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden w-full bg-space-dark/95 border-b border-space-border/50 backdrop-blur-xl absolute top-full left-0 overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col gap-5 py-8 px-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`font-space font-medium text-lg tracking-wide text-left transition-all duration-300 ${
                    activeSection === link.id ? 'text-cyber-blue translate-x-2' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <button 
                onClick={() => handleNavClick('contact')}
                className="glow-btn bg-gradient-to-r from-cyber-blue to-cyber-purple text-black font-space font-bold py-3.5 px-6 rounded-lg text-center tracking-wider hover:shadow-neon-blue flex justify-center items-center gap-1.5 transition-all duration-300"
              >
                LAUNCH CONSOLE
                <ArrowUpRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
