import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Github, Send, Shield, Layers, Smartphone } from 'lucide-react';

interface HeroProps {
  onViewWorkClick: () => void;
  onContactClick: () => void;
}

export default function Hero({ onViewWorkClick, onContactClick }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-deep-dark">
      {/* Background ambient gradient glow spots */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] glow-spot-blue rounded-full opacity-60 pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] glow-spot-emerald rounded-full opacity-40 pointer-events-none" />
      <div className="absolute top-10 right-1/3 w-[350px] h-[350px] glow-spot-purple rounded-full opacity-30 pointer-events-none" />
      
      {/* Texture mesh overlay */}
      <div className="grain-overlay" />

      {/* Grid Pattern in Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left column: Bio & CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          {/* Tag */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 w-max mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>AVAILABLE FOR WEB3 & AI INTEGRATIONS</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 leading-[1.12]"
          >
            Muhammad <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
              Fadhil
            </span>{' '}
            Nur Aziz
          </motion.h1>

          {/* Subheading */}
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg sm:text-xl font-medium tracking-wide text-gray-300 font-sans mb-6"
          >
            Full-Stack Developer | <span className="text-emerald-400 font-mono">// Web3 & AI Integrations</span>
          </motion.h2>

          {/* Punchy summary description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-sm sm:text-base leading-relaxed text-gray-400 max-w-xl mb-10"
          >
            I engineer high-performance responsive web applications, robust EVM smart contracts, and secure microservices architectures. Specializing in Web3, AI Integrations, and IoT for modern enterprise structures.
          </motion.p>

          {/* Actions grid */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              onClick={onViewWorkClick}
              className="flex items-center gap-2 px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-900 bg-emerald-500 hover:bg-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] transition-all duration-300 cursor-pointer"
            >
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            
            <button
              onClick={onContactClick}
              className="flex items-center gap-2 px-6 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 cursor-pointer"
            >
              <span>Contact Me</span>
              <Send className="w-4 h-4 text-emerald-400" />
            </button>

            <a
              href="https://github.com/FadhilNurA"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-lg text-gray-400 bg-white/5 border border-white/10 hover:border-white/20 hover:text-white transition-all duration-300"
              title="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Mini-metrics footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-14 pt-8 border-t border-white/5 flex gap-10 text-left"
          >
            <div>
              <div className="text-xl font-bold text-white tracking-tight">8+</div>
              <div className="text-xs font-mono text-gray-500">// HANDS-ON PROJECTS</div>
            </div>
            <div>
              <div className="text-xl font-bold text-teal-400 tracking-tight">100%</div>
              <div className="text-xs font-mono text-gray-500">// EVM PROTOCOL SAFETY</div>
            </div>
            <div>
              <div className="text-xl font-bold text-emerald-400 tracking-tight">200+</div>
              <div className="text-xs font-mono text-gray-500">// REPO COMMITMETRIES</div>
            </div>
          </motion.div>
        </div>

        {/* Right column: Technical Pillars */}
        <div className="lg:col-span-5 flex justify-center items-center w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-md glass-panel rounded-2xl p-6 border border-white/10 shadow-2xl"
          >
            {/* Glossy overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl pointer-events-none" />

            {/* Panel Header */}
            <div className="flex items-center gap-2 pb-4 mb-5 border-b border-white/5">
              <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
              <span className="text-[11px] font-mono text-gray-400 ml-2">technical_pillars.profile</span>
            </div>

            {/* Pillar 1: Web3 & Blockchain */}
            <div className="mb-4 p-4 bg-emerald-950/20 rounded-xl border border-emerald-500/15 hover:border-emerald-500/30 transition-all duration-300 group">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                  <Shield className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors duration-200">Web3 & Blockchain</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Smart Contracts', 'Solidity', 'Hardhat', 'dApps'].map(tag => (
                  <span key={tag} className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/15 px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
            </div>

            {/* Pillar 2: Full-Stack Development */}
            <div className="mb-4 p-4 bg-teal-950/20 rounded-xl border border-teal-500/15 hover:border-teal-500/30 transition-all duration-300 group">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4 text-teal-400" />
                </div>
                <span className="text-sm font-bold text-white group-hover:text-teal-400 transition-colors duration-200">Full-Stack Development</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Spring Boot', 'Vue.js', 'Next.js'].map(tag => (
                  <span key={tag} className="text-[10px] font-mono text-teal-300 bg-teal-500/10 border border-teal-500/15 px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
            </div>

            {/* Pillar 3: Mobile & Systems */}
            <div className="p-4 bg-purple-950/20 rounded-xl border border-purple-500/15 hover:border-purple-500/30 transition-all duration-300 group">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0">
                  <Smartphone className="w-4 h-4 text-purple-400" />
                </div>
                <span className="text-sm font-bold text-white group-hover:text-purple-400 transition-colors duration-200">Mobile & Systems</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Flutter', 'IoT', 'Machine Learning'].map(tag => (
                  <span key={tag} className="text-[10px] font-mono text-purple-300 bg-purple-500/10 border border-purple-500/15 px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
