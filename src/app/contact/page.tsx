'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import Scene from '@/components/canvas/Scene';
import DigitalGlobe from '@/components/canvas/DigitalGlobe';
import { Mail, Github, Linkedin, Twitter, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 3D Background Layer */}
      <div className="fixed inset-0 z-0 opacity-30 pointer-events-none">
        <Scene className="w-full h-full">
          <ambientLight intensity={0.5} />
          <DigitalGlobe />
        </Scene>
      </div>

      <div className="container mx-auto px-6 py-24 relative z-10 min-h-screen flex flex-col justify-center">
        <SectionHeader 
          title="INITIATE UPLINK" 
          subtitle="ESTABLISH CONNECTION" 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass p-8 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl"
          >
            <form className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-mono text-neon-cyan tracking-widest">IDENTIFIER</label>
                <input 
                  type="text" 
                  id="name"
                  className="w-full bg-surface/50 border border-white/10 rounded-lg p-3 text-white focus:border-neon-cyan focus:outline-none transition-colors font-mono"
                  placeholder="ENTER_NAME"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-mono text-neon-cyan tracking-widest">FREQUENCY (EMAIL)</label>
                <input 
                  type="email" 
                  id="email"
                  className="w-full bg-surface/50 border border-white/10 rounded-lg p-3 text-white focus:border-neon-cyan focus:outline-none transition-colors font-mono"
                  placeholder="ENTER_EMAIL"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-mono text-neon-cyan tracking-widest">TRANSMISSION</label>
                <textarea 
                  id="message"
                  rows={5}
                  className="w-full bg-surface/50 border border-white/10 rounded-lg p-3 text-white focus:border-neon-cyan focus:outline-none transition-colors resize-none font-mono"
                  placeholder="ENTER_MESSAGE_DATA..."
                />
              </div>

              <button 
                type="button"
                className="w-full bg-neon-cyan/10 border border-neon-cyan/50 text-neon-cyan font-bold py-4 rounded-lg hover:bg-neon-cyan hover:text-black transition-all duration-300 flex items-center justify-center gap-2 group font-display tracking-widest"
              >
                <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                SEND TRANSMISSION
              </button>
            </form>
          </motion.div>

          {/* Social Links & Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-12"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-6 font-display">DIRECT CHANNELS</h3>
              <p className="text-muted text-lg mb-8 font-light">
                Open for collaborations, AI consulting, and creative development projects. 
                Let's build the future together.
              </p>
              
              <div className="flex flex-col gap-4">
                <a href="mailto:contact@hasnaintanoli.com" className="flex items-center gap-4 text-muted hover:text-neon-cyan transition-colors group">
                  <div className="p-3 rounded-full bg-white/5 group-hover:bg-neon-cyan/10 border border-white/10 group-hover:border-neon-cyan/50 transition-colors">
                    <Mail size={24} />
                  </div>
                  <span className="text-lg font-mono">contact@hasnaintanoli.com</span>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-6 font-display">NETWORK NODES</h3>
              <div className="flex gap-4">
                {[
                  { icon: Github, href: "#", label: "GitHub" },
                  { icon: Linkedin, href: "#", label: "LinkedIn" },
                  { icon: Twitter, href: "#", label: "Twitter" }
                ].map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a 
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 rounded-xl glass border border-white/10 hover:border-neon-purple hover:text-neon-purple transition-all duration-300 hover:-translate-y-1"
                      aria-label={social.label}
                    >
                      <Icon size={24} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
