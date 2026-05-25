import React from 'react';
import { Terminal, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-deep-dark border-t border-white/5 py-12 relative overflow-hidden">
      <div className="grain-overlay" />
      
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10 text-left">
        {/* Left branding */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center border border-white/10 text-emerald-400">
            <Terminal className="w-4.5 h-4.5" />
          </div>
          <div>
            <div className="text-xs font-bold text-white tracking-wider font-mono">
              FADHIL NUR &bull; BUILDER
            </div>
            <div className="text-[10px] text-gray-500 font-mono mt-0.5">
              Secure Web3, AI, and IoT Systems Hub
            </div>
          </div>
        </div>

        {/* Middle quick credits */}
        <div className="text-center md:text-left">
          <p className="text-[10px] font-mono text-gray-500">
            &copy; {new Date().getFullYear()} Muhammad Fadhil Nur Aziz. All rights reserved on public-ledger.
          </p>
        </div>

        {/* Right socials & scroll top */}
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-3.5">
            <a
              href="mailto:fadhilnurazizz@gmail.com"
              className="text-gray-400 hover:text-white transition-colors"
              title="fadhilnurazizz@gmail.com"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/FadhilNurA"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              title="Official GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-fadhil-nur-aziz-710744286/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              title="Official LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          <div className="h-4 w-[1px] bg-white/10 hidden sm:block"></div>

          <button
            onClick={scrollToTop}
            className="flex items-center justify-center p-2 rounded bg-white/3 border border-white/5 text-gray-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
            title="Return to top overview"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
