import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Brain, Workflow, Share2, Layers, Wifi } from 'lucide-react';

function FeatureCard({ icon: Icon, title, description, glowColor, hoverGlow }) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({ transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)' });
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Relative positions (-0.5 to 0.5)
    const x = (e.clientX - rect.left) / width - 0.5;
    const y = (e.clientY - rect.top) / height - 0.5;

    // Set 3D tilting coordinates (max tilt angle of 12 deg)
    const rotateX = -y * 12;
    const rotateY = x * 12;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    });

    // Spot-glow hover relative coordinates
    const glowX = e.clientX - rect.left;
    const glowY = e.clientY - rect.top;
    setGlowPos({ x: glowX, y: glowY, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
      transition: 'transform 0.5s cubic-bezier(0.165, 0.84, 0.44, 1)'
    });
    setGlowPos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className={`glassmorphism-card ${hoverGlow} p-8 rounded-2xl border border-white/5 relative overflow-hidden group select-none cursor-pointer h-full flex flex-col justify-between`}
    >
      {/* Light card glow highlight overlay */}
      <div 
        className="absolute pointer-events-none rounded-full w-56 h-56 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 blur-[50px]"
        style={{
          left: `${glowPos.x}px`,
          top: `${glowPos.y}px`,
          opacity: glowPos.opacity,
          background: glowColor,
        }}
      />

      {/* Futuristic Corner Tech Accents */}
      <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white/10 group-hover:border-cyber-blue/30 transition-colors"></div>
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white/10 group-hover:border-cyber-blue/30 transition-colors"></div>

      <div>
        {/* Dynamic Glowing Icon Wrapper */}
        <div className="mb-6 inline-flex items-center justify-center p-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-cyber-blue/40 group-hover:text-cyber-blue transition-all duration-300 shadow-inner">
          <Icon className="w-7 h-7" />
        </div>

        {/* Feature Title */}
        <h3 className="text-xl font-bold font-space text-white mb-3 group-hover:text-glow-blue transition-colors">
          {title}
        </h3>

        {/* Feature Copy */}
        <p className="text-sm text-slate-400 font-sans leading-relaxed">
          {description}
        </p>
      </div>

      {/* Fine-line edge glowing border */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mt-6 group-hover:via-cyber-blue/30 transition-all duration-500" />
    </div>
  );
}

export default function Features() {
  const featuresData = [
    {
      icon: Code2,
      title: 'Web Development',
      description: 'Designing highly customized, responsive, hyper-fast, and secure web ecosystems integrated with modern tech stacks.',
      glowColor: 'rgba(0, 240, 255, 0.12)',
      hoverGlow: 'hover:border-cyber-blue/20 hover:shadow-neon-blue'
    },
    {
      icon: Brain,
      title: 'AI & Machine Learning',
      description: 'Deploying neural language processors, autonomous decision architectures, predictive engines, and AI agents.',
      glowColor: 'rgba(189, 0, 255, 0.12)',
      hoverGlow: 'glassmorphism-card-purple hover:border-cyber-purple/20 hover:shadow-neon-purple'
    },
    {
      icon: Workflow,
      title: 'Intelligent Automation',
      description: 'Streamlining operations by engineering high-velocity software robots, database automation pipelines, and API networks.',
      glowColor: 'rgba(0, 255, 216, 0.12)',
      hoverGlow: 'hover:border-cyber-teal/20 hover:shadow-neon-teal'
    },
    {
      icon: Share2,
      title: 'Social Media Management',
      description: 'Deploying smart auto-scheduling systems, AI copywriting tools, and real-time social performance data monitors.',
      glowColor: 'rgba(255, 0, 127, 0.12)',
      hoverGlow: 'glassmorphism-card-purple hover:border-cyber-pink/20 hover:shadow-neon-purple'
    },
    {
      icon: Layers,
      title: 'SaaS Architecture',
      description: 'Developing multi-tenant subscription products, billing dashboards, user authentication layers, and web consoles.',
      glowColor: 'rgba(0, 240, 255, 0.12)',
      hoverGlow: 'hover:border-cyber-blue/20 hover:shadow-neon-blue'
    },
    {
      icon: Wifi,
      title: 'IoT System Solutions',
      description: 'Building machine-to-machine sensor controllers, embedded network systems, and real-time data sync telemetry.',
      glowColor: 'rgba(189, 0, 255, 0.12)',
      hoverGlow: 'glassmorphism-card-purple hover:border-cyber-purple/20 hover:shadow-neon-purple'
    },
  ];

  return (
    <section id="services" className="relative py-24 md:py-32 z-20 overflow-hidden bg-[#030014]">
      {/* Soft ambient backdrops */}
      <div className="absolute top-[35%] left-[-10%] w-[450px] h-[450px] rounded-full bg-cyber-blue/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold tracking-widest text-cyber-blue uppercase bg-cyber-blue/10 px-4 py-1.5 rounded-full border border-cyber-blue/20 text-glow-blue"
          >
            INTELLIGENT SUITE
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-space text-gradient-slate leading-tight"
          >
            Architecting Next-Gen <br />
            Digital Solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base text-slate-400 font-sans leading-relaxed max-w-xl mx-auto"
          >
            Explore our collection of AI-driven SaaS frameworks, advanced telemetry integrations, and automation pipelines engineered for absolute scale.
          </motion.p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featuresData.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
