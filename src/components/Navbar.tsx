import React, { useState, useEffect } from 'react';
import { Terminal, Shield, Menu, X, ArrowUpRight, Award } from 'lucide-react';

export default function Navbar() {
  const [activeTab, setActiveTab] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Smooth scroll handler
  const scrollToSection = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Highlight nav item on scroll
      const sections = ['hero', 'tech', 'projects', 'timeline', 'contact'];
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Overview', id: 'hero' },
    { label: 'Capabilities', id: 'tech' },
    { label: 'Projects Grid', id: 'projects' },
    { label: 'Experience Timeline', id: 'timeline' },
    { label: 'Get in Touch', id: 'contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'backdrop-blur-md bg-deep-dark/80 border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Brand Logo */}
        <button 
          onClick={() => scrollToSection('hero')} 
          className="flex items-center gap-2 text-left group cursor-pointer"
        >
          <div className="relative">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-emerald-950/40 border border-emerald-500/30 group-hover:border-emerald-500/60 transition-colors duration-300">
              <Terminal className="w-5 h-5 text-emerald-400 group-hover:text-emerald-355 transition-colors duration-300" />
            </div>
            {/* Pulsing notification light */}
            <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors duration-300">
              Fadhil Nur
            </div>
            <div className="text-[10px] font-mono tracking-wider text-gray-400">
              // BUILDER.DEV
            </div>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1.5 glass-pill py-1.5 px-3 rounded-full">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                activeTab === link.id
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'text-gray-400 hover:text-white border border-transparent'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <div className="flex md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5 transition-colors focus:outline-none"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-[100%] left-0 w-full glass-panel border-b border-white/10 py-6 px-6 flex flex-col gap-4 animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`w-full text-left py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                activeTab === link.id
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
