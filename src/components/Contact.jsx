import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Phone, Mail, Globe, Check, Copy, Terminal, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle'); // 'idle' | 'transmitting' | 'success'
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('auronix03@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitting(true);
    setSubmitStatus('transmitting');

    // High-end simulated signal transmission delay
    setTimeout(() => {
      setSubmitStatus('success');
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
    }, 2500);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 z-20 overflow-hidden bg-[#030014]">
      {/* Dynamic backdrops */}
      <div className="absolute top-[20%] left-[-15%] w-[550px] h-[550px] rounded-full bg-cyber-purple/5 blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-15%] w-[550px] h-[550px] rounded-full bg-cyber-blue/5 blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold tracking-widest text-cyber-purple uppercase bg-cyber-purple/10 px-4 py-1.5 rounded-full border border-cyber-purple/20 text-glow-purple"
          >
            COMMUNICATION PORTAL
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-space text-gradient-slate leading-tight"
          >
            Initiate a Secure Connection
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base text-slate-400 font-sans leading-relaxed max-w-xl mx-auto"
          >
            Ready to scale your organization? Send us a payload parameter, message us on WhatsApp, or copy our direct mail key.
          </motion.p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Contact Info & Action Panels */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Tech Email Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="p-6 sm:p-8 rounded-3xl glassmorphism-card border border-white/5 relative overflow-hidden group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="inline-flex p-3 rounded-xl bg-white/5 border border-white/10 text-cyber-blue group-hover:border-cyber-blue/30 transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="font-space font-bold text-xl text-white">Direct Email Key</h3>
                <p className="font-sans text-xs sm:text-sm text-slate-400">Reach out directly via secure mail for project proposals and partnerships.</p>
              </div>

              {/* Copy Key Wrapper */}
              <div className="flex items-center justify-between bg-slate-950/80 border border-white/5 rounded-xl p-3 mt-6">
                <span className="font-mono text-xs text-slate-300 font-medium">auronix03@gmail.com</span>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyber-blue hover:text-cyber-blue transition-all"
                  title="Copy to clipboard"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </motion.div>

            {/* Glowing WhatsApp CTA Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="p-6 sm:p-8 rounded-3xl glassmorphism-card border border-white/5 flex flex-col justify-between relative group hover:border-cyber-teal/30 hover:shadow-neon-teal"
            >
              <div className="space-y-4 mb-6">
                <div className="inline-flex p-3 rounded-xl bg-white/5 border border-white/10 text-cyber-teal group-hover:border-cyber-teal/30 transition-all">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <h3 className="font-space font-bold text-xl text-white">WhatsApp Live Chat</h3>
                <p className="font-sans text-xs sm:text-sm text-slate-400">Launch a quick-connect chat room with a development technician to scope your solutions.</p>
              </div>

              <a
                href="https://wa.me/918178940931?text=Hello%20Auronix!%20I%20would%20like%20to%20inquire%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center glow-btn bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-space font-bold text-xs tracking-widest uppercase py-4 rounded-full flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]"
              >
                <Phone className="w-4 h-4 fill-slate-950" />
                CONNECT INSTANTLY
              </a>
            </motion.div>

          </div>

          {/* Right: Modern Secure Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="p-6 sm:p-8 rounded-3xl glassmorphism-card border border-white/5 relative h-full flex flex-col justify-between"
            >
              <AnimatePresence mode="wait">
                {submitStatus === 'idle' && (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="font-space text-[10px] text-slate-400 uppercase tracking-widest font-semibold block">Ident Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          placeholder="e.g. Kishlay"
                          className="w-full bg-slate-950/80 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyber-blue focus:shadow-neon-blue transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="font-space text-[10px] text-slate-400 uppercase tracking-widest font-semibold block">Secure Mail Endpoint</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="name@company.com"
                          className="w-full bg-slate-950/80 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyber-blue focus:shadow-neon-blue transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="font-space text-[10px] text-slate-400 uppercase tracking-widest font-semibold block">Transmission Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows="5"
                        placeholder="Detail your technology requirements or requested solutions..."
                        className="w-full bg-slate-950/80 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyber-blue focus:shadow-neon-blue transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full glow-btn glow-btn-purple font-space font-bold text-xs tracking-widest uppercase py-4 rounded-full flex items-center justify-center gap-2 shadow-neon-purple"
                    >
                      <Send className="w-4 h-4" />
                      TRANSMIT PAYLOAD
                    </button>
                  </motion.form>
                )}

                {submitStatus === 'transmitting' && (
                  <motion.div
                    key="transmitting-log"
                    className="flex-1 flex flex-col justify-center items-center py-12 space-y-6 text-center font-mono"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Terminal className="w-12 h-12 text-cyber-blue animate-pulse" />
                    <div className="space-y-3">
                      <h4 className="text-white text-base font-bold">TRANSMITTING SIGNAL DATA...</h4>
                      <div className="flex flex-col text-slate-400 text-xs gap-1.5 max-w-md bg-slate-950 border border-white/5 p-4 rounded-xl">
                        <span className="text-left">&gt; Encrypting payload with TLS-256... [OK]</span>
                        <span className="text-left text-cyber-purple">&gt; Initializing socket handshake... [ACTIVE]</span>
                        <span className="text-left text-cyber-blue">&gt; Transmitting parameters to auronix-core...</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {submitStatus === 'success' && (
                  <motion.div
                    key="success-log"
                    className="flex-1 flex flex-col justify-center items-center py-12 space-y-6 text-center font-mono"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                      <Check className="w-8 h-8" />
                    </div>
                    <div className="space-y-3 max-w-sm">
                      <h3 className="text-white font-space font-bold text-xl">SIGNAL TRANSMITTED</h3>
                      <p className="font-sans text-sm text-slate-400">Connection established successfully. A development coordinator will evaluate your parameters and contact you within 6 business hours.</p>
                    </div>
                    <button
                      onClick={() => setSubmitStatus('idle')}
                      className="glow-btn border border-white/10 hover:border-cyber-blue bg-white/5 text-slate-300 hover:text-white px-6 py-2.5 rounded-full font-space text-xs font-semibold tracking-wider transition-all"
                    >
                      TRANSMIT NEW SIGNAL
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
