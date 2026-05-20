import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

// Optimized count-up component using requestAnimationFrame
function CountUp({ end, duration = 1.5, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!isInView) return;

    // Extract raw numeric value
    const numericTarget = parseInt(end.replace(/\D/g, ''), 10);
    const startTimestamp = performance.now();

    const updateCount = (now) => {
      const elapsed = (now - startTimestamp) / 1000; // in seconds
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease-out quad formula
      const easeProgress = progress * (2 - progress);
      const currentVal = Math.floor(easeProgress * numericTarget);

      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        setCount(numericTarget);
      }
    };

    requestAnimationFrame(updateCount);
  }, [isInView, end, duration]);

  const isThousands = end.includes('K');

  return (
    <span ref={ref} className="font-space font-bold tracking-tight">
      {count}
      {isThousands ? 'K' : ''}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const statsData = [
    { label: 'Projects Completed', value: '250', suffix: '+', color: 'border-cyber-blue/30 shadow-neon-blue' },
    { label: 'Global Clients', value: '120', suffix: '+', color: 'border-cyber-purple/30 shadow-neon-purple' },
    { label: 'AI Automations', value: '10', suffix: 'K+', color: 'border-cyber-teal/30 shadow-neon-teal' },
    { label: 'Core Developers', value: '25', suffix: '+', color: 'border-cyber-pink/30 shadow-neon-purple' },
  ];

  return (
    <section className="relative py-12 z-20 bg-space-dark/40 border-y border-space-border/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {statsData.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
              className={`p-6 rounded-2xl glassmorphism border ${stat.color} flex flex-col items-center justify-center text-center relative group overflow-hidden`}
            >
              {/* Animated corner light details */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20"></div>
              
              <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-2 font-space">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </div>
              <span className="font-sans font-semibold text-xs sm:text-sm text-slate-400 uppercase tracking-widest">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
