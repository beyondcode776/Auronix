import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, Rocket } from 'lucide-react';

export default function About() {
  const pipelineSteps = [
    {
      icon: ShieldCheck,
      step: '01',
      title: 'Deep Tech Discovery',
      description: 'We conduct a comprehensive digital audit, isolating workflow bottlenecks and mapping custom AI/automation vectors tailored to your operations.',
      color: 'border-cyber-blue/30 text-cyber-blue shadow-neon-blue',
      bgColor: 'bg-cyber-blue/5'
    },
    {
      icon: Cpu,
      step: '02',
      title: 'Intelligent Automation',
      description: 'Our specialized developers deploy custom software agents, robust database systems, scalable SaaS structures, and responsive user platforms.',
      color: 'border-cyber-purple/30 text-cyber-purple shadow-neon-purple',
      bgColor: 'bg-cyber-purple/5'
    },
    {
      icon: Rocket,
      step: '03',
      title: 'Hyper Scale Execution',
      description: 'We integrate your core architecture into a single unified workspace, increasing operational speed by up to 10x with zero data latency.',
      color: 'border-cyber-teal/30 text-cyber-teal shadow-neon-teal',
      bgColor: 'bg-cyber-teal/5'
    }
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 z-20 overflow-hidden bg-space-dark grid-bg">
      {/* Decorative neon backdrops */}
      <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] rounded-full bg-cyber-purple/5 blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-cyber-blue/5 blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column - Copywriting & Branding */}
          <div className="lg:col-span-6 space-y-6 md:space-y-8">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-xs font-bold tracking-widest text-cyber-purple uppercase bg-cyber-purple/10 px-4 py-1.5 rounded-full border border-cyber-purple/20 text-glow-purple"
            >
              NEXT-GEN CORE
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-space text-gradient-slate leading-tight"
            >
              Where Innovation <br />
              Meets Absolute Impact
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base text-slate-300 font-sans leading-relaxed"
            >
              Auronix is a global technology powerhouse built for the modern era. We empower startups and high-growth enterprises to automate repetitive processes, build next-level custom software, and scale operations through deep integrations.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base text-slate-400 font-sans leading-relaxed"
            >
              By fusing advanced data pipelines, high-fidelity responsive websites, intelligent software agents, and smart IoT controllers, we build digital infrastructure that transforms technology from an operating expense into a massive competitive multiplier.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 rounded-2xl glassmorphism border border-cyber-blue/15 shadow-neon-blue flex items-center gap-5"
            >
              <div className="w-12 h-12 rounded-xl bg-cyber-blue/10 flex items-center justify-center text-cyber-blue border border-cyber-blue/20">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-space font-bold text-white text-base">Enterprise Grade Security</h4>
                <p className="font-sans text-xs text-slate-400">All data pipelines and web consoles are guarded with banking-tier 256-bit encryption layers.</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Intelligent Process Pipeline Diagram */}
          <div className="lg:col-span-6 space-y-6 relative">
            <div className="absolute top-12 left-10 w-[2px] h-[78%] bg-gradient-to-b from-cyber-blue via-cyber-purple to-cyber-teal opacity-25 z-0 hidden sm:block"></div>
            
            {pipelineSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col sm:flex-row items-start gap-6 p-6 rounded-2xl glassmorphism-card border border-white/5 relative z-10 hover:border-white/10 group transition-all duration-300"
                >
                  {/* Step Icon with Glowing Neon Rings */}
                  <div className={`w-12 h-12 rounded-xl border ${step.color} ${step.bgColor} flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 relative z-20`}>
                    <Icon className="w-5 h-5" />
                    <span className="absolute -top-2 -right-2 text-[9px] font-space font-bold px-1.5 py-0.5 rounded bg-space-dark border border-white/10 text-slate-300">
                      {step.step}
                    </span>
                  </div>

                  {/* Step Details */}
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold font-space text-white group-hover:text-glow-blue transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
