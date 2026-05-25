import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';
import { 
  Globe, Smartphone, Github, ExternalLink, Award, Sparkles, Trophy,
  Activity, Calendar, CreditCard, ChevronRight, Server, CheckCircle2, Ticket, MapPin
} from 'lucide-react';

export default function ProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'web3' | 'ai-iot' | 'mobile' | 'fullstack'>('all');

  const filteredProjects = activeFilter === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === activeFilter);

  // High fidelity vector renders of application screens so there are no broken image links
  const renderVisualMockup = (project: Project) => {
    switch (project.id) {
      case 'jejakriya':
        return (
          <div className="w-full h-full bg-slate-950/90 text-left p-4 font-mono text-[10px] text-gray-400 flex flex-col justify-between">
            {/* Browser Header */}
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/5">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500/80"></span>
                <span className="w-2 h-2 rounded-full bg-amber-500/80"></span>
                <span className="w-2 h-2 rounded-full bg-emerald-500/80"></span>
                <span className="text-[9px] text-gray-500 ml-1.5">jejakriya.protocol/defi</span>
              </div>
              <span className="text-[9px] font-bold text-emerald-400">METAMASK LOADED</span>
            </div>
            {/* Content body */}
            <div className="space-y-2.5 my-auto">
              <div className="flex justify-between items-center text-white">
                <span className="font-bold text-[11px] text-emerald-300 font-sans">INDONESIAN MASTERPIECE #09</span>
                <span className="bg-emerald-500/10 text-emerald-400 py-0.5 px-1.5 rounded text-[8px]">MINTED</span>
              </div>
              <div className="bg-white/3 p-2 rounded border border-white/5 space-y-1">
                <div className="flex justify-between">
                  <span>Fractional Owners:</span>
                  <span className="text-white">45 Collectors</span>
                </div>
                <div className="flex justify-between">
                  <span>Current Floor Bid:</span>
                  <span className="text-emerald-400 font-bold">12.84 rETH</span>
                </div>
              </div>
              {/* DeFi Liquidity Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[8px]">
                  <span>CONTRACT LIQUIDITY POOL</span>
                  <span className="text-emerald-400 font-bold">92% TARGETED</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-400 w-[92%]"></div>
                </div>
              </div>
            </div>
            <div className="pt-2 border-t border-white/5 flex justify-between items-center text-[8px] text-emerald-400">
              <span>Smart Contract Sec Audited: 100% Secure</span>
              <span>v1.0.2</span>
            </div>
          </div>
        );

      case 'lito':
        return (
          <div className="w-full h-full bg-slate-950/90 text-left p-4 font-mono text-[10px] text-gray-400 flex flex-col justify-between">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/5">
              <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span> LITO CORE CORE.v2
              </span>
              <span className="text-[8px] text-gray-500">Node: Aqualake_4</span>
            </div>
            {/* Content grid */}
            <div className="grid grid-cols-2 gap-2 my-auto">
              {/* pH status meter */}
              <div className="bg-white/3 p-1.5 rounded border border-white/5">
                <span className="text-[8px] text-gray-500">PH INDEX (DAILY)</span>
                <div className="text-xs font-bold text-emerald-300">7.2 pH</div>
                <div className="text-[8px] text-emerald-500 font-medium">✨ Normal Range</div>
              </div>
              {/* O2 level */}
              <div className="bg-white/3 p-1.5 rounded border border-white/5">
                <span className="text-[8px] text-gray-500">DISSOLVED O2</span>
                <div className="text-xs font-bold text-emerald-300">6.8 mg/L</div>
                <div className="text-[8px] text-emerald-400">📈 Safe stream</div>
              </div>
              {/* Temp level */}
              <div className="bg-white/3 p-1.5 rounded border border-white/5 col-span-2">
                <div className="flex justify-between items-center">
                  <span className="text-[8px] text-gray-500">TEMPERATURE PROFILE</span>
                  <span className="text-[8px] text-emerald-400">Dynamic</span>
                </div>
                <div className="text-xs font-bold text-white">26.4°C &mdash; 27.2°C</div>
              </div>
            </div>
            {/* Notification triggers */}
            <div className="bg-emerald-550/5 text-emerald-400 border border-emerald-500/20 py-1.5 px-2 rounded text-[8px] text-center">
              AI Prediction: Automated Feed Dispensation Triggered @ Next Cycle
            </div>
          </div>
        );

      case 'gorgemilang':
        return (
          <div className="w-full h-full bg-slate-950/90 text-left p-4 font-mono text-[10px] text-gray-400 flex flex-col justify-between">
            {/* Browser Header */}
            <div className="flex items-center pb-2 mb-2 border-b border-white/5 gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500/85"></span>
              <span className="w-2 h-2 rounded-full bg-amber-500/85"></span>
              <span className="w-2 h-2 rounded-full bg-emerald-500/85"></span>
              <span className="text-[9px] text-gray-500 ml-1">gorgelangcondet.com/schedule</span>
            </div>
            {/* Content */}
            <div className="space-y-2 my-auto">
              <div className="text-white font-bold text-[10px] flex items-center gap-1">
                <span className="inline-block w-2 h-2 bg-emerald-400 rounded-full"></span>
                <span>Active Booking Grid</span>
              </div>
              <div className="space-y-1.5 text-[8px]">
                <div className="flex justify-between bg-white/3 py-1 px-1.5 rounded">
                  <span>Court A (Badminton)</span>
                  <span className="text-emerald-400">14:00 - 16:00 (BOOKED)</span>
                </div>
                <div className="flex justify-between bg-white/3 py-1 px-1.5 rounded">
                  <span>Court B (Futsal)</span>
                  <span className="text-emerald-400">16:00 - 18:00 (BOOKED)</span>
                </div>
                <div className="flex justify-between bg-emerald-950/30 py-1 px-1.5 rounded border border-emerald-500/20">
                  <span>Court A (Badminton)</span>
                  <span className="text-emerald-300">19:00 - 21:00 (SELECTED)</span>
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center text-[8px] text-gray-500">
              <span>Supabase Instance: Active</span>
              <span className="text-white font-bold">Total: IDR 250,000</span>
            </div>
          </div>
        );

      case 'whybandung':
        return (
          <div className="w-40 h-full mx-auto bg-slate-950/90 text-left p-3.5 my-auto rounded-t-xl border-x border-t border-white/10 flex flex-col justify-between font-sans">
            <div className="flex justify-between items-center pb-2 mb-2 border-b border-white/5 font-mono text-[8px] text-gray-500">
              <span>LTE 🔋 98%</span>
              <span>12:45 UTC</span>
            </div>
            {/* Smart App screen content */}
            <div className="space-y-2.5 my-auto">
              <div className="text-[10px] font-bold text-white tracking-tight">Explore Bandung ⛰️</div>
              <div className="space-y-1.5">
                <div className="p-1 px-1.5 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded border border-emerald-500/20 text-[8px]">
                  <div className="text-white font-semibold">Tangkuban Perahu</div>
                  <div className="text-[7.5px] text-gray-400 flex items-center gap-0.5"><MapPin className="w-2 h-2" /> Lembang, West Java</div>
                </div>
                <div className="p-1 px-1.5 bg-white/4 rounded border border-white/5 text-[8px]">
                  <div className="text-white font-semibold">Gedung Sate Tour</div>
                  <div className="text-[7.5px] text-gray-400">Municipal Heritage Site</div>
                </div>
              </div>
            </div>
            <div className="h-1 w-10 bg-white/20 rounded-full mx-auto mt-2"></div>
          </div>
        );

      case 'circlemobile':
        return (
          <div className="w-40 h-full mx-auto bg-slate-950/90 text-left p-3.5 my-auto rounded-t-xl border-x border-t border-white/10 flex flex-col justify-between font-sans">
            <div className="flex justify-between items-center pb-2 border-b border-white/5 font-mono text-[8px] text-gray-500">
              <span>5G 📶 100%</span>
              <span>13:00 UTC</span>
            </div>
            {/* App screen */}
            <div className="space-y-3 my-auto">
              <div className="text-[10px] font-bold text-white tracking-tight flex justify-between items-center">
                <span>Circle Club</span>
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
              </div>
              <div className="space-y-2 text-[8px]">
                <div className="bg-emerald-500/10 border border-emerald-500/20 p-1.5 rounded-lg text-emerald-200">
                  <div className="font-bold">Aziz:</div>
                  Will deploy smart contracts for the team testnet at 14:00 today. Stay synced!
                </div>
                <div className="bg-white/3 p-1.5 rounded-lg text-gray-300">
                  <div className="font-bold text-white text-[7px]">Fuji:</div>
                  Awesome, sounds great!
                </div>
              </div>
            </div>
            <div className="h-1 w-12 bg-white/25 rounded-full mx-auto mt-2 shrink-0"></div>
          </div>
        );

      case 'flightbills':
        return (
          <div className="w-full h-full bg-slate-950/90 text-left p-4 font-mono text-[10px] text-gray-300 flex flex-col justify-between">
            <div className="flex justify-between items-center pb-2 mb-2 border-b border-white/5 text-[9px]">
              <span className="text-purple-400 tracking-wider font-bold">// LEDGER SYSTEM</span>
              <span className="text-emerald-400">BALANCED</span>
            </div>
            <div className="space-y-2 my-auto">
              <div className="text-white font-bold text-[10px]">Flight Split Checklist</div>
              <div className="space-y-1.5 text-[8px] text-gray-400">
                <div className="flex justify-between bg-white/3 py-1 px-2 rounded">
                  <span>CGK ➜ DPS Airline</span>
                  <span className="text-white font-bold">IDR 1,200,400</span>
                </div>
                <div className="flex justify-between bg-white/3 py-1 px-2 rounded">
                  <span>Equi-split Share (3 pax)</span>
                  <span className="text-amber-400 font-bold">IDR 400,133 / pax</span>
                </div>
              </div>
            </div>
            <div className="bg-purple-500/10 text-purple-300 border border-purple-500/20 py-1 px-1.5 rounded text-[8px] text-center">
              Docker Local Container Node: OK
            </div>
          </div>
        );

      case 'sizopi':
        return (
          <div className="w-full h-full bg-slate-950/90 text-left p-4 font-mono text-[10px] text-gray-400 flex flex-col justify-between">
            <div className="flex justify-between items-center pb-2 mb-2 border-b border-white/5">
              <span>SIZOPY WORKFLOW ENGINE</span>
              <span className="bg-amber-500/10 text-amber-400 text-[8px] py-0.5 px-1.5 rounded">PENDING RE-INSPECT</span>
            </div>
            <div className="space-y-1.5 my-auto text-[8px]">
              <div className="bg-white/3 p-1.5 rounded border border-white/5 space-y-1 text-[8.5px]">
                <div className="flex justify-between">
                  <span>Image Node Status:</span>
                  <span className="text-emerald-400 font-bold">Verified ✅</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimension Marker:</span>
                  <span className="text-white">1080 x 1350px</span>
                </div>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 w-[78%]"></div>
              </div>
            </div>
            <div className="text-[8px] text-gray-500 text-center uppercase">SUPABASE STORAGE INGEST ATTACHED</div>
          </div>
        );

      case 'qrypto':
        return (
          <div className="w-full h-full bg-slate-950/90 text-left p-4 font-mono text-[10px] text-gray-400 flex flex-col justify-between">
            <div className="flex justify-between items-center pb-2 mb-2 border-b border-white/5 text-[8.5px]">
              <span className="text-emerald-400 tracking-wider font-bold">QRYPTO DAPP v1</span>
              <span className="text-gray-500">ECDSA SECURE</span>
            </div>
            <div className="flex items-center gap-3 my-auto">
              {/* Simple stylized QR matrix */}
              <div className="w-12 h-12 bg-white/10 rounded border border-white/25 flex flex-wrap gap-0.5 p-1 shrink-0">
                <div className="w-3 h-3 bg-emerald-400 rounded-sm"></div>
                <div className="w-3 h-3 bg-white/20"></div>
                <div className="w-3 h-3 bg-white/20"></div>
                <div className="w-3 h-3 bg-emerald-400 rounded-sm"></div>
                <div className="w-3 h-3 bg-white/20"></div>
                <div className="w-3 h-3 bg-emerald-300 rounded-sm"></div>
                <div className="w-3 h-3 bg-emerald-400 rounded-sm"></div>
                <div className="w-3 h-3 bg-white/20"></div>
                <div className="w-3 h-3 bg-emerald-400 rounded-sm"></div>
              </div>
              <div className="space-y-1 text-[8px]">
                <div className="text-white font-bold leading-none mb-1">Onchain QR Sync</div>
                <div>Hash: <span className="text-emerald-400">0x3ff9a...ec28</span></div>
                <div>Status: <span className="text-emerald-400 font-bold">VAL_OK</span></div>
              </div>
            </div>
            <div className="bg-emerald-950/40 text-emerald-400 border border-emerald-500/20 py-1 rounded text-[8px] text-center">
              Event Ticketing Verified: VIP Entrance
            </div>
          </div>
        );

      default:
        return (
          <div className="w-full h-40 bg-zinc-900 rounded-lg flex items-center justify-center text-gray-500">
            Preview Mock Block
          </div>
        );
    }
  };

  return (
    <section id="projects" className="py-24 bg-slate-dark relative border-t border-white/5">
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] glow-spot-purple rounded-full opacity-20 pointer-events-none" />
      <div className="grain-overlay" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left max-w-2xl">
            <span className="text-xs font-mono text-emerald-400 tracking-widest font-bold uppercase block mb-3">
              // RECOGNIZED INITIATIVES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
              Featured Bento Projects
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              Explore dynamic projects, ranging from physical Internet of Things nodes and Web3 smart contract protocols to optimized commercial booking tools.
            </p>
          </div>

          {/* Filter badges */}
          <div className="flex flex-wrap gap-2 shrink-0 bg-white/3 p-1 rounded-xl border border-white/5">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'web3', label: 'Web3 & Security' },
              { id: 'ai-iot', label: 'IoT & ML AI' },
              { id: 'mobile', label: 'Mobile Apps' },
              { id: 'fullstack', label: 'Full-Stack Systems' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all font-semibold cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shadow-sm'
                    : 'text-gray-400 hover:text-white border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project: Project) => {
            // Determine size based on project details
            const isFeatured = project.featured;
            const gridClass = 'col-span-1';

            return (
              <div
                key={project.id}
                className={`glass-panel glass-panel-hover rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 relative group text-left ${gridClass} flex flex-col`}
              >
                {/* Card Content */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    {/* Header: Trophy achievements or tag info */}
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                      <span className="text-[10px] font-mono uppercase text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 px-2.5 py-0.5 rounded-full font-bold">
                        {project.category === 'web3' ? 'Ethereum Web3' : ''}
                        {project.category === 'ai-iot' ? 'AI & IoT Edge' : ''}
                        {project.category === 'mobile' ? 'Mobile Cross-Plat' : ''}
                        {project.category === 'fullstack' ? 'Integrated Solution' : ''}
                      </span>
                      
                      {project.achievement && (
                        <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                          <Trophy className="w-3 h-3 text-emerald-400" />
                          <span>{project.achievement}</span>
                        </div>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold tracking-tight text-white mb-2 group-hover:text-emerald-400 transition-colors duration-300">
                      {project.title}
                    </h3>

                    {/* Brief description */}
                    <p className="text-xs text-gray-500 font-mono mb-2">// {project.brief}</p>
                    
                    {/* Detailed paragraph */}
                    <p className="text-xs text-gray-400 leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Tech stack tags list */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-[9.5px] font-medium font-mono text-gray-300 bg-white/4 px-2 py-1 rounded border border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div>
                    <div className="flex items-center gap-4 text-xs font-semibold">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
