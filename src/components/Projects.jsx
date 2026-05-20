import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Terminal, Cpu, Cloud, Radio, Activity } from 'lucide-react';

function MacWindowHeader({ title }) {
  return (
    <div className="flex items-center justify-between px-4 py-2 bg-slate-950 border-b border-white/5 rounded-t-xl">
      <div className="flex gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
      </div>
      <span className="font-space text-[10px] text-slate-500 tracking-wider font-semibold">{title}</span>
      <div className="w-10"></div> {/* Spacer to center title */}
    </div>
  );
}

export default function Projects() {
  const projectsData = [
    {
      title: 'NovaOS Cloud Console',
      category: 'SaaS Architecture',
      description: 'A multi-tenant cloud virtualization dashboard hosting automated server deployment scripts, real-time node health monitoring, and enterprise auth.',
      icon: Cloud,
      color: 'from-cyber-blue to-cyber-indigo',
      glowColor: 'rgba(0, 240, 255, 0.15)',
      mockup: (
        <div className="w-full h-full bg-slate-900/90 rounded-xl border border-white/5 shadow-2xl flex flex-col font-mono text-[10px]">
          <MacWindowHeader title="nova-os-console" />
          <div className="p-4 flex-1 flex flex-col justify-between text-slate-300 space-y-3">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-cyber-blue font-bold flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 animate-pulse" /> SYSTEM READY
              </span>
              <span className="text-[9px] text-slate-500">Latency: 4ms</span>
            </div>
            
            {/* Health Bars */}
            <div className="space-y-2">
              <div>
                <div className="flex justify-between mb-1 text-[9px] text-slate-400">
                  <span>VCPU-01 CORE</span>
                  <span className="text-cyber-blue">84%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyber-blue to-cyber-indigo w-[84%] rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1 text-[9px] text-slate-400">
                  <span>RAM DISK</span>
                  <span className="text-cyber-purple">46%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyber-purple to-cyber-pink w-[46%] rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="bg-slate-950/80 p-1.5 rounded border border-white/5 text-center">
                <span className="block text-[8px] text-slate-500 uppercase">Nodes</span>
                <span className="text-white text-xs font-bold font-space">32/32</span>
              </div>
              <div className="bg-slate-950/80 p-1.5 rounded border border-white/5 text-center">
                <span className="block text-[8px] text-slate-500 uppercase">Sec. SSL</span>
                <span className="text-green-400 text-[9px] font-bold">ACTIVE</span>
              </div>
              <div className="bg-slate-950/80 p-1.5 rounded border border-white/5 text-center">
                <span className="block text-[8px] text-slate-500 uppercase">Bandwidth</span>
                <span className="text-cyber-blue text-xs font-bold font-space">1.2G</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Aether Analytics AI',
      category: 'AI & Machine Learning',
      description: 'An autonomous neural prediction platform mapping consumer behavior matrices, modeling regression patterns, and deploying ML pipelines.',
      icon: Cpu,
      color: 'from-cyber-purple to-cyber-pink',
      glowColor: 'rgba(189, 0, 255, 0.15)',
      mockup: (
        <div className="w-full h-full bg-slate-900/90 rounded-xl border border-white/5 shadow-2xl flex flex-col font-mono text-[10px]">
          <MacWindowHeader title="aether-neural-net" />
          <div className="p-4 flex-1 flex flex-col justify-between text-slate-300">
            <div className="flex items-center justify-between text-[9px] text-slate-400 border-b border-white/5 pb-1">
              <span>Epoch: 184 / 200</span>
              <span className="text-cyber-purple">Loss: 0.0024</span>
            </div>

            {/* Glowing Chart */}
            <div className="relative h-20 w-full flex items-end justify-center py-2">
              <svg className="w-full h-full" viewBox="0 0 100 40">
                <path
                  d="M0,35 Q15,5 30,28 T60,10 T90,25 L100,5"
                  fill="none"
                  stroke="url(#chartGrad)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#bd00ff" />
                    <stop offset="50%" stopColor="#ff007f" />
                    <stop offset="100%" stopColor="#00f0ff" />
                  </linearGradient>
                </defs>
              </svg>
              {/* Overlay Pulsing Node */}
              <div className="absolute top-[30%] left-[60%] w-2 h-2 rounded-full bg-cyber-pink shadow-[0_0_8px_#ff007f] animate-ping"></div>
              <div className="absolute top-[30%] left-[60%] w-2 h-2 rounded-full bg-cyber-pink"></div>
            </div>

            <div className="flex items-center justify-between bg-slate-950 p-2 rounded border border-white/5">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-pulse"></span>
                <span className="text-[8px] text-slate-400 uppercase">MODEL TRAINING STATUS</span>
              </div>
              <span className="text-cyber-blue font-bold text-[9px]">92.8% ACC</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Spectra Automation Bot',
      category: 'Intelligent Automation',
      description: 'High-speed automated workflows crawling and synchronizing legacy database tables, triggering Webhook networks, and logging pipeline events.',
      icon: Terminal,
      color: 'from-cyber-teal to-cyber-blue',
      glowColor: 'rgba(0, 255, 216, 0.15)',
      mockup: (
        <div className="w-full h-full bg-slate-900/90 rounded-xl border border-white/5 shadow-2xl flex flex-col font-mono text-[9px]">
          <MacWindowHeader title="spectra-bot-cli" />
          <div className="p-4 flex-1 flex flex-col justify-between text-slate-400">
            <div className="space-y-1.5">
              <div className="text-slate-500">&gt; spectra-bot --initialize --env=production</div>
              <div className="text-cyber-teal">&gt; Booting automation framework v2.1.0...</div>
              <div className="text-slate-300">&gt; Establishing connection to database clusters... [OK]</div>
              <div className="text-slate-300">&gt; Syncing API Webhooks [14/14 clusters synced]</div>
              <div className="text-cyber-blue">&gt; Bot active. Listening for trigger payloads...</div>
              <div className="text-white/60 animate-pulse">&gt; _</div>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-2 mt-2">
              <span className="text-slate-500 uppercase text-[8px]">Logs Stream</span>
              <span className="text-cyber-teal font-semibold text-[8px] tracking-wider bg-cyber-teal/10 px-1.5 py-0.5 rounded border border-cyber-teal/20">
                STABLE
              </span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Helios Telemetry Matrix',
      category: 'IoT System Solutions',
      description: 'An industrial network of machine-to-machine sensors transmitting temperature, load capacity, and telemetry indicators back to a central hub.',
      icon: Radio,
      color: 'from-cyber-pink to-cyber-purple',
      glowColor: 'rgba(255, 0, 127, 0.15)',
      mockup: (
        <div className="w-full h-full bg-slate-900/90 rounded-xl border border-white/5 shadow-2xl flex flex-col font-mono text-[9px]">
          <MacWindowHeader title="helios-telemetry" />
          <div className="p-4 flex-1 flex flex-col justify-between text-slate-300">
            <div className="flex items-center justify-between border-b border-white/5 pb-1 text-slate-400">
              <span>HUB ID: 8872-H</span>
              <span className="text-cyber-pink animate-pulse">● TELEMETRY STREAM</span>
            </div>
            
            {/* Hexagon grid / grid layout */}
            <div className="grid grid-cols-2 gap-2 my-2">
              <div className="bg-slate-950 p-2 rounded border border-white/5">
                <span className="text-[8px] text-slate-500 block">TEMP CORE</span>
                <span className="text-white font-space text-xs font-bold">42.8°C</span>
              </div>
              <div className="bg-slate-950 p-2 rounded border border-white/5">
                <span className="text-[8px] text-slate-500 block">ATM PRESSURE</span>
                <span className="text-cyber-purple font-space text-xs font-bold">1.01 Bar</span>
              </div>
              <div className="bg-slate-950 p-2 rounded border border-white/5">
                <span className="text-[8px] text-slate-500 block">HUMIDITY</span>
                <span className="text-cyber-blue font-space text-xs font-bold">64.2%</span>
              </div>
              <div className="bg-slate-950 p-2 rounded border border-white/5">
                <span className="text-[8px] text-slate-500 block">SIGNAL RSSI</span>
                <span className="text-green-400 font-space text-[10px] font-bold">-62 dBm</span>
              </div>
            </div>

            <div className="text-[8px] text-slate-500 text-center">
              Telemetry packets encrypted under 256-bit hash.
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="projects" className="relative py-24 md:py-32 z-20 overflow-hidden bg-space-dark">
      {/* Dynamic backdrops */}
      <div className="absolute top-[20%] right-[-12%] w-[450px] h-[450px] rounded-full bg-cyber-blue/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] left-[-12%] w-[450px] h-[450px] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold tracking-widest text-cyber-teal uppercase bg-cyber-teal/10 px-4 py-1.5 rounded-full border border-cyber-teal/20 text-glow-blue"
          >
            CREATIVE BUILDS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-space text-gradient-slate leading-tight"
          >
            Futuristic Prototypes & <br />
            Production Platforms
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base text-slate-400 font-sans leading-relaxed max-w-xl mx-auto"
          >
            Review our latest tech builds. These live platforms leverage extreme computing speeds, modern aesthetic UI architectures, and advanced data models.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {projectsData.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between bg-gradient-to-b from-white/[0.03] to-transparent p-6 sm:p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-all duration-500 relative"
              >
                {/* Neon soft backdrop glow */}
                <div 
                  className="absolute pointer-events-none rounded-full w-72 h-72 top-[-10%] right-[-10%] opacity-0 group-hover:opacity-40 transition-opacity duration-700 blur-[80px]"
                  style={{ background: project.glowColor }}
                />

                {/* Top: Category Tag & Icon */}
                <div className="flex justify-between items-start mb-6">
                  <span className={`text-[10px] font-space font-bold uppercase px-3 py-1 rounded-full border border-white/10 text-slate-400 bg-white/5`}>
                    {project.category}
                  </span>
                  <div className="text-slate-400 group-hover:text-white transition-colors duration-300">
                    <ExternalLink className="w-5 h-5 cursor-pointer" />
                  </div>
                </div>

                {/* Middle: Code Mockup Block */}
                <div className="mb-8 overflow-hidden rounded-2xl relative select-none transform transition-transform duration-500 group-hover:scale-[1.02] shadow-2xl">
                  {project.mockup}
                  {/* Glass sheen overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.02] to-white/0 pointer-events-none rounded-2xl"></div>
                </div>

                {/* Bottom: Details */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${project.color} text-black font-semibold flex items-center justify-center`}>
                      <Icon className="w-4 h-4 text-slate-950" />
                    </div>
                    <h3 className="text-xl font-bold font-space text-white group-hover:text-glow-blue transition-all duration-300">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-400 font-sans leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
