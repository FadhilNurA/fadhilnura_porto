import React from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-slate-dark relative border-t border-white/5">
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] glow-spot-emerald rounded-full opacity-15 pointer-events-none" />
      <div className="grain-overlay" />

      <div className="max-w-3xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono text-emerald-400 tracking-widest font-bold uppercase block mb-3">// SECURED LINK</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Initiate Contact
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Reach out for smart contract secure audits, IoT sensor integrations, or full-stack reactive layouts. I respond promptly inside 24 hours.
          </p>
        </div>

        {/* Direct Connections */}
        <div className="glass-panel p-8 rounded-2xl border border-white/5 space-y-6">
          <h3 className="text-lg font-bold text-white tracking-tight">Direct Connections</h3>

          <div className="space-y-4">
            {/* Email */}
            <a
              href="mailto:fadhilnurazizz@gmail.com"
              className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/5 hover:border-emerald-500/20 hover:bg-white/5 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-950/40 flex items-center justify-center border border-emerald-500/20 shrink-0 group-hover:border-emerald-500/40">
                <Mail className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <div className="text-[10px] font-mono text-gray-500 uppercase">DIRECT EMAIL INQUIRIES</div>
                <div className="text-sm font-bold text-white tracking-tight group-hover:text-emerald-300">
                  fadhilnurazizz@gmail.com
                </div>
              </div>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/FadhilNurA"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/5 hover:border-teal-500/20 hover:bg-white/5 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-teal-950/40 flex items-center justify-center border border-teal-500/20 shrink-0 group-hover:border-teal-500/40">
                <Github className="w-5 h-5 text-teal-400" />
              </div>
              <div>
                <div className="text-[10px] font-mono text-gray-500 uppercase">GITHUB DEVELOPER SPACE</div>
                <div className="text-sm font-bold text-white tracking-tight group-hover:text-teal-300">
                  github.com/FadhilNurA
                </div>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/muhammad-fadhil-nur-aziz-710744286/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/5 hover:border-emerald-500/20 hover:bg-white/5 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-950/45 flex items-center justify-center border border-emerald-500/25 shrink-0 group-hover:border-emerald-500/40">
                <Linkedin className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <div className="text-[10px] font-mono text-gray-500 uppercase">PROFESSIONAL LINKEDIN</div>
                <div className="text-sm font-bold text-white tracking-tight group-hover:text-emerald-300">
                  Muhammad Fadhil Nur Aziz
                </div>
              </div>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
