import React, { useState } from 'react';
import { EXPERIENCE_TIMELINE } from '../data';
import { Briefcase, Calendar, Star, Users, CheckCircle, ChevronDown, Award } from 'lucide-react';

export default function Timeline() {
  const [expandedId, setExpandedId] = useState<string | null>('gorgemilang_exp');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="timeline" className="py-24 bg-deep-dark border-t border-white/5 relative">
      {/* Glow effects */}
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] glow-spot-blue rounded-full opacity-20 pointer-events-none" />
      <div className="grain-overlay" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 text-center">
          <span className="text-xs font-mono text-emerald-400 tracking-widest font-bold uppercase block mb-3">
            // CAREER PROGRESSION
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Professional & Academic Timeline
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Track-record of leadership, structural full-stack engineering, and dynamic community development across university ecosystems.
          </p>
        </div>

        {/* Timeline Path Container */}
        <div className="relative">
          {/* Vertical Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-emerald-500/10 via-emerald-500/60 to-emerald-500/10 -translate-x-1/2 hidden md:block" />
          <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-emerald-500/15 via-emerald-500/50 to-emerald-500/10 md:hidden" />

          {/* Timeline Nodes */}
          <div className="space-y-12 relative">
            {EXPERIENCE_TIMELINE.map((exp, index) => {
              const isEven = index % 2 === 0;
              const isExpanded = expandedId === exp.id;
              
              return (
                <div 
                  key={exp.id}
                  className={`flex flex-col md:flex-row items-stretch md:justify-between relative ${
                    isEven ? '' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* central spacer of the vertical line */}
                  <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 z-10 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-slate-950 flex items-center justify-center border-2 border-emerald-400 transition-transform duration-300 group-hover:scale-110">
                      {exp.type === 'professional' ? (
                        <Briefcase className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Users className="w-4 h-4 text-emerald-400" />
                      )}
                    </div>
                  </div>

                  {/* Content Bubble Card */}
                  <div className="w-full md:w-[45%] pl-16 md:pl-0 text-left">
                    <div 
                      onClick={() => toggleExpand(exp.id)}
                      className={`glass-panel glass-panel-hover p-6 rounded-2xl border border-white/5 cursor-pointer transition-all duration-300 ${
                        isExpanded ? 'border-emerald-500/20 bg-slate-950/60 shadow-lg' : ''
                      }`}
                    >
                      {/* Hover / Expand hint */}
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2 text-xs font-mono font-medium text-emerald-400 uppercase tracking-widest">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{exp.period}</span>
                        </div>
                        <span className="text-[9px] font-mono text-gray-500 border border-white/5 py-0.5 px-2 rounded-full uppercase">
                          {exp.type}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors duration-200">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-gray-300 mb-4">
                        {exp.company}
                      </p>

                      {/* Expandable descriptive bullet list */}
                      <div className={`space-y-3 transition-all duration-300 overflow-hidden ${
                        isExpanded ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
                      }`}>
                        {exp.description.map((bullet, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2.5 text-xs text-gray-400 leading-relaxed">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>

                      {/* Expand / Collapse Button indicator */}
                      <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                        <div className="flex flex-wrap gap-1.5">
                          {exp.tags.slice(0, 3).map(tag => (
                            <span key={tag} className="text-[8.5px] font-mono font-semibold text-gray-400 bg-white/3 py-0.5 px-2 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <button className="text-[11px] font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
                          <span>{isExpanded ? 'Collapse' : 'Expand bullets'}</span>
                          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                        </button>
                      </div>

                    </div>
                  </div>

                  {/* Empty Spacer Counterweight for desktop grid symmetry */}
                  <div className="hidden md:block w-[45%] md:flex md:items-center">
                    <div className="text-left py-6 px-10 border border-dashed border-white/5 rounded-2xl bg-white/1 flex items-center gap-4 text-gray-500 font-mono text-xs select-none">
                      <Star className="w-4 h-4 text-emerald-400 animate-pulse" />
                      <span>
                        {exp.company === 'Gor Gemilang Condet' && 'Completed full court scheduling modules'}
                        {exp.company === 'SRE UI' && 'Organized interactive carbon trackers'}
                        {exp.company === 'Fuki Fasilkom UI' && 'Led HR pipeline initiatives & workshops'}
                      </span>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
