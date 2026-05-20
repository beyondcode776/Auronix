import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import HeroOrb from './HeroOrb';
import useMouse from '../hooks/useMouse';

export default function Hero() {
  const { x, y } = useMouse();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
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
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden grid-bg">
      {/* Interactive Cursor Spotlight */}
      <div 
        className="fixed pointer-events-none z-10 w-[550px] h-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.07)_0%,rgba(189,0,255,0.04)_40%,transparent_70%)] blur-[35px] transition-transform duration-100 ease-out hidden md:block"
        style={{
          left: `${x}px`,
          top: `${y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Background neon ambient highlights */}
      <div className="absolute top-[20%] right-[-15%] w-[500px] h-[500px] rounded-full bg-cyber-purple/10 blur-[140px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-[10%] left-[-15%] w-[500px] h-[500px] rounded-full bg-cyber-blue/10 blur-[140px] pointer-events-none animate-glow-pulse"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20">
        
        {/* Left column copywriting content */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 text-left space-y-6 sm:space-y-8"
        >
          {/* Premium tag pill */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glassmorphism border border-cyber-blue/20 text-[11px] font-bold uppercase tracking-widest text-cyber-blue text-glow-blue"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Where Innovation Meets Impact</span>
          </motion.div>

          {/* Hero Main Heading */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight font-space leading-[1.08] text-gradient-slate">
              Architecting the <br />
              <span className="text-gradient-neon font-black">Digital Frontier</span>
            </h1>
          </motion.div>

          {/* Short value statement */}
          <motion.p 
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed max-w-xl"
          >
            Building next-generation digital products powered by intelligent AI, high-velocity automation, advanced web engineering, and smart SaaS structures.
          </motion.p>

          {/* Action CTAs */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button 
              onClick={() => handleScrollTo('services')}
              className="glow-btn glow-btn-blue font-space font-bold text-xs tracking-widest uppercase px-8 py-4 rounded-full flex items-center gap-2 group transition-all duration-300 shadow-neon-blue"
            >
              EXPLORE SERVICES
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button 
              onClick={() => handleScrollTo('contact')}
              className="glow-btn border border-white/8 hover:border-cyber-purple/40 bg-white/5 hover:bg-space-dark/70 text-slate-200 font-space font-bold text-xs tracking-widest uppercase px-8 py-4 rounded-full flex items-center gap-2 transition-all duration-300 hover:shadow-neon-purple hover:text-white"
            >
              BOOK A CALL
              <Calendar className="w-4 h-4 text-cyber-purple" />
            </button>
          </motion.div>
        </motion.div>

        {/* Right column 3D canvas object */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          <HeroOrb />
        </motion.div>
        
      </div>
    </section>
  );
}
