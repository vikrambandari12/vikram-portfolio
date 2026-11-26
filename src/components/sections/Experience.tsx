import React, { useState } from 'react';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] as const }
  })
};

const slideInLeft = {
  hidden: { opacity: 0, x: -24 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] as const }
  })
};
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Building2,
  Cpu,
  Layers,
  Zap
} from 'lucide-react';
import { WORK_EXPERIENCE } from '../../data/portfolioData';

export const Experience: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>(WORK_EXPERIENCE[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-dark-900/60 border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>CAREER TRAJECTORY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional <span className="text-gradient-cyan">Work Experience</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            4.7+ years delivering mission-critical backend systems across fintech payment platforms, bank integration layers, and automotive enterprise solutions.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-cyan-500/30 ml-4 sm:ml-8 space-y-12">
          {/* Moving timeline indicator beam */}
          <div className="absolute top-0 bottom-0 -left-[2px] w-1 overflow-hidden pointer-events-none">
            <div className="w-full h-36 bg-gradient-to-b from-transparent via-cyan-400 to-transparent animate-timeline-beam opacity-90 shadow-glow-cyan" />
          </div>

          {WORK_EXPERIENCE.map((exp, index) => {
            const isExpanded = expandedId === exp.id;

            return (
              <motion.div
                key={exp.id}
                variants={slideInLeft}
                initial="hidden"
                whileInView="visible"
                custom={index}
                viewport={{ once: true, amount: 0.15 }}
                className="relative pl-6 sm:pl-10"
              >
                {/* Timeline Node Icon */}
                <div className={`absolute -left-[17px] top-1.5 w-8 h-8 rounded-xl border flex items-center justify-center transition-all duration-300 ${
                  exp.current
                    ? 'bg-dark-900 border-cyan-400 text-cyan-400 shadow-glow-cyan ring-4 ring-cyan-500/20'
                    : 'bg-dark-900 border-white/20 text-slate-400 hover:border-cyan-400/50'
                }`}>
                  {exp.current ? (
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-glow-cyan" />
                  ) : (
                    <Building2 className="w-4 h-4 text-slate-400" />
                  )}
                </div>

                {/* Experience Card */}
                <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-cyan-400/50 hover:-translate-y-1 hover:shadow-[0_16px_36px_-12px_rgba(6,182,212,0.25)] transition-all duration-300 shadow-xl">
                  
                  {/* Top Header Row */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                          {exp.domain}
                        </span>
                        {exp.current && (
                          <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            CURRENT ROLE
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {exp.role}{' '}
                        <span className="text-cyan-400 font-normal">@ {exp.company}</span>
                      </h3>
                    </div>

                    {/* Duration & Location */}
                    <div className="sm:text-right font-mono text-xs text-slate-400 flex sm:flex-col items-center sm:items-end gap-2 sm:gap-1 flex-shrink-0">
                      <span className="flex items-center gap-1.5 text-slate-200 font-semibold bg-dark-850 px-2.5 py-1 rounded-lg border border-white/5">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1 text-slate-400">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                    {exp.summary}
                  </p>

                  {/* Key Metrics Badge Bar */}
                  {exp.metricsBadge && (
                    <div className="mb-6 p-3 rounded-xl bg-dark-950/80 border border-cyan-500/20 flex items-center justify-between flex-wrap gap-2">
                      <span className="text-xs font-mono text-cyan-400 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5" />
                        KEY IMPACT HIGHLIGHTS:
                      </span>
                      <span className="text-xs font-mono font-bold text-emerald-400">
                        {exp.metricsBadge}
                      </span>
                    </div>
                  )}

                  {/* Toggle Content Button for Responsibilities & Achievements */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5 text-cyan-400" />
                        Production Deliverables & Responsibilities ({exp.responsibilities.length})
                      </h4>
                      <button
                        onClick={() => toggleExpand(exp.id)}
                        className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                      >
                        {isExpanded ? (
                          <>
                            <span>Collapse</span>
                            <ChevronUp className="w-4 h-4" />
                          </>
                        ) : (
                          <>
                            <span>Expand Details</span>
                            <ChevronDown className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>

                    {/* Responsibilities list */}
                    <ul className="space-y-3">
                      {(isExpanded ? exp.responsibilities : exp.responsibilities.slice(0, 3)).map((item, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Major Contributions & Achievements Callout */}
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.3 }}
                        className="pt-4 mt-4 border-t border-white/5 space-y-2"
                      >
                        <h4 className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                          <Sparkles className="w-3.5 h-3.5" />
                          Major Contributions & Engineering Achievements
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                          {exp.achievements.map((ach, aIdx) => (
                            <div key={aIdx} className="bg-dark-900/90 p-3 rounded-xl border border-white/5 text-xs text-slate-300 flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                              <span>{ach}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Technology Tags */}
                  <div className="mt-6 pt-5 border-t border-white/5 flex flex-wrap gap-1.5 items-center">
                    <span className="text-[11px] font-mono text-slate-500 mr-2">Tech:</span>
                    {exp.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md bg-dark-900 text-slate-300 border border-white/5 text-xs font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
