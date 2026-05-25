import React, { useState } from 'react';
import { SKILLS_DATA, SKILL_CATEGORIES } from '../data';
import { 
  FileJson, Codepen, Terminal, Boxes, Globe, 
  Layers, Cpu, Server, Database, Table, HardDrive, GitBranch, Coffee, Smartphone, Award, ThumbsUp 
} from 'lucide-react';

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'language' | 'frontend' | 'backend' | 'blockchain' | 'database' | 'devops'>('all');

  // Helper to map string to actual Lucide Icon
  const getIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'FileJson': return <FileJson className={className} />;
      case 'Codepen': return <Codepen className={className} />;
      case 'Terminal': return <Terminal className={className} />;
      case 'Boxes': return <Boxes className={className} />;
      case 'Globe': return <Globe className={className} />;
      case 'Layers': return <Layers className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      case 'Smartphone': return <Smartphone className={className} />;
      case 'Coffee': return <Coffee className={className} />;
      case 'Server': return <Server className={className} />;
      case 'Database': return <Database className={className} />;
      case 'Table': return <Table className={className} />;
      case 'HardDrive': return <HardDrive className={className} />;
      case 'GitBranch': return <GitBranch className={className} />;
      default: return <Cpu className={className} />;
    }
  };

  const filteredSkills = activeCategory === 'all' 
    ? SKILLS_DATA 
    : SKILLS_DATA.filter(skill => skill.category === activeCategory);

  return (
    <section id="tech" className="py-24 bg-deep-dark border-t border-white/5 relative">
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] glow-spot-emerald rounded-full opacity-20 pointer-events-none" />
      <div className="grain-overlay" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left max-w-2xl mb-16">
          <span className="text-xs font-mono text-emerald-400 tracking-widest font-bold uppercase block mb-3">// ARCHITECTURAL FLOW</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Tech Stack & Capabilities
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Modern technologies and state management engines utilized to craft fast responsive clients, decentralized smart contracts, and micro-sensors for smart aquaculture pools.
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-white/5">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-lg text-xs font-mono transition-all font-semibold cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25'
                : 'text-gray-400 hover:text-white border border-transparent hover:bg-white/5'
            }`}
          >
            All Ecosystems ({SKILLS_DATA.length})
          </button>
          {Object.entries(SKILL_CATEGORIES).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key as any)}
              className={`px-4 py-2 rounded-lg text-xs font-mono transition-all font-semibold cursor-pointer ${
                activeCategory === key
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25'
                  : 'text-gray-400 hover:text-white border border-transparent hover:bg-white/5'
              }`}
            >
              {value}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredSkills.map((skill, index) => (
            <div
              key={skill.name}
              className="glass-panel glass-panel-hover rounded-xl p-5 border border-white/5 transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                {/* Header info */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-emerald-500/20 group-hover:bg-emerald-950/10 transition-colors duration-300">
                    {getIcon(skill.iconName, "w-5 h-5 text-emerald-400 group-hover:text-emerald-300 transition-colors duration-300")}
                  </div>
                  <span className="text-[9px] font-mono uppercase text-gray-500 border border-white/5 px-2 py-0.5 rounded-full">
                    {SKILL_CATEGORIES[skill.category] || skill.category}
                  </span>
                </div>

                {/* Name */}
                <h3 className="text-base font-semibold text-white tracking-tight group-hover:text-emerald-400 transition-colors duration-300 mb-1">
                  {skill.name}
                </h3>
                
                {/* Custom Tech Tag explanation for Full-stack portfolio feel */}
                <p className="text-[11px] text-gray-400 leading-normal mb-4 font-sans">
                  {skill.name === 'JavaScript' || skill.name === 'TypeScript' ? 'Advanced client routing, event loops, and full-stack backend APIs.' : ''}
                  {skill.name === 'Solidity' ? 'EVM smart contract security audits, ERC-721/ERC-20 tokenization, and gas optimization.' : ''}
                  {skill.name === 'Python' ? 'Machine Learning inference pipelines, aquaculture water anomaly checks, data scripting.' : ''}
                  {skill.name === 'Next.js' ? 'Performant static generation (SSG) and dynamic SSR dashboards with React 19.' : ''}
                  {skill.name === 'Vue.js' ? 'Component-driven reactive administration views for sports reservation systems.' : ''}
                  {skill.name === 'React' ? 'State containment logic, motion animations, and reusable hook architecture.' : ''}
                  {skill.name === 'Flutter' ? 'Cross-platform native compilation for tourist guide apps and IoT dashboards.' : ''}
                  {skill.name === 'Spring Boot' ? 'Robust JVM enterprise routing, microservices integration, and booking systems.' : ''}
                  {skill.name === 'Express / Node.js' ? 'Asynchronous API proxies, persistent server instances, and secure CORS routing.' : ''}
                  {skill.name === 'Supabase' ? 'Real-time Row Level Security, instant Web-sockets subscriptions, PostgreSQL indices.' : ''}
                  {skill.name === 'PostgreSQL' ? 'Relational databases, high stability transaction ledgers, constraint setups.' : ''}
                  {skill.name === 'Docker' ? 'Containerized deployment setups, standardized multi-stage production builds.' : ''}
                  {skill.name === 'Git' ? 'Version control workflows, multi-branch merging, CI/CD code triggers.' : ''}
                </p>
              </div>

              {/* Progress metric */}
              <div>
                <div className="flex justify-between items-center text-[10px] font-mono text-gray-500 mb-1.5">
                  <span>Proficiency index</span>
                  <span className="text-emerald-400 tracking-wider font-bold">{(skill.proficiencyLevel * 20)}%</span>
                </div>
                {/* Progress bar container */}
                <div className="h-1 bg-white/5 rounded-full overflow-hidden w-full">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-300 transition-all duration-1000"
                    style={{ width: `${skill.proficiencyLevel * 20}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Proof of Experience section */}
        <div className="mt-16 glass-panel rounded-2xl p-6 border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 shrink-0">
              <Award className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white tracking-tight">EVM Smart Contract & Academic Excellence</h4>
              <p className="text-xs text-gray-400 mt-0.5 max-w-xl">
                Trained in full-cycle decentralized application auditing and IoT hardware calibration. Certified in agile architectures and real-time backend integrations.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-400/20 font-mono text-[11px] text-emerald-400 shrink-0">
            <ThumbsUp className="w-3.5 h-3.5 text-emerald-300" />
            <span>Trusted across 4 campus deployments</span>
          </div>
        </div>

      </div>
    </section>
  );
}
