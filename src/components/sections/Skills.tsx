import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] as const }
  })
};
import {
  Code2,
  Search,
  CheckCircle2,
  Sparkles,
  ShieldAlert,
  Database,
  Cloud,
  Layers,
  Terminal,
  Layout,
  Cpu
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'languages-frameworks': return Code2;
      case 'api-security': return ShieldAlert;
      case 'databases-caching': return Database;
      case 'cloud-devops': return Cloud;
      case 'architecture-patterns': return Layers;
      case 'testing-tools': return Terminal;
      case 'frontend': return Layout;
      default: return Cpu;
    }
  };

  const filteredCategories = useMemo(() => {
    let categories = SKILL_CATEGORIES;

    if (activeCategory !== 'all') {
      categories = categories.filter((c) => c.id === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      categories = categories
        .map((c) => ({
          ...c,
          skills: c.skills.filter((s) => s.name.toLowerCase().includes(q))
        }))
        .filter((c) => c.skills.length > 0);
    }

    return categories;
  }, [activeCategory, searchQuery]);

  const totalSkillsCount = useMemo(() => {
    return SKILL_CATEGORIES.reduce((acc, cat) => acc + cat.skills.length, 0);
  }, []);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-dark-950 border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <Code2 className="w-3.5 h-3.5" />
            <span>TECHNICAL PROFICIENCY & SPECIALIZATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Specialized Backend Stack & <span className="text-gradient-cyan">Full-Stack Versatility</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            Balanced capability: <strong>75% Backend & Cloud Architecture</strong> (.NET 8/10, C#, Microservices, YARP, Redis, PostgreSQL, Azure) + <strong>25% Modern Frontend Integration</strong> (Angular 16/17 & React 18 with TypeScript) — readily adaptable to any industry domain.
          </p>
        </motion.div>

        {/* 75% / 25% Ratio Visual Bar */}
        <div className="max-w-3xl mx-auto mb-12 p-4 rounded-xl bg-dark-900/90 border border-cyan-500/20">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className="text-cyan-300 font-bold">75% Backend (.NET 8/10, C#, Microservices, YARP, Caching, DBs)</span>
            <span className="text-emerald-300 font-bold">25% Frontend (Angular 16/17 + React 18)</span>
          </div>
          <div className="w-full h-2.5 bg-dark-950 rounded-full overflow-hidden flex p-0.5 border border-white/10">
            <div className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-l-full w-[75%]" />
            <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-r-full w-[25%]" />
          </div>
        </div>

        {/* Filter Controls: Search and Category Tabs */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === 'all'
                  ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                  : 'bg-dark-850 hover:bg-dark-800 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              All Skills ({totalSkillsCount})
            </button>
            {SKILL_CATEGORIES.map((cat) => {
              const Icon = getCategoryIcon(cat.id);
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-cyan-500 text-dark-950 font-semibold shadow-glow-cyan'
                      : 'bg-dark-850 hover:bg-dark-800 text-slate-400 hover:text-white border border-white/5'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.title}</span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter skills (e.g. Redis, YARP, JWT)..."
              className="w-full pl-9 pr-4 py-2 bg-dark-900 border border-white/10 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-500 hover:text-slate-300 font-mono"
              >
                CLEAR
              </button>
            )}
          </div>

        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredCategories.map((category) => {
              const Icon = getCategoryIcon(category.id);
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="glass-card rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Category Title & Icon */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-dark-850 border border-cyan-500/20 group-hover:border-cyan-400 flex items-center justify-center transition-colors">
                        <Icon className="w-5 h-5 text-cyan-400" />
                      </div>
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
                        {category.skills.length} skills
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white mb-1 group-hover:text-cyan-200 transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed mb-5">
                      {category.description}
                    </p>

                    {/* Skills Badges */}
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, sIdx) => {
                        const isCore = skill.level === 'Core Expertise';
                        const isFeatured = skill.featured;

                        return (
                          <div
                            key={sIdx}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs transition-all ${
                              isFeatured
                                ? 'bg-cyan-500/10 text-cyan-200 border border-cyan-500/30 font-medium'
                                : 'bg-dark-900/90 text-slate-300 border border-white/5 hover:border-white/20'
                            }`}
                          >
                            {isFeatured && <Sparkles className="w-2.5 h-2.5 text-cyan-400" />}
                            <span>{skill.name}</span>
                            {skill.level && (
                              <span className={`text-[9px] font-mono px-1 rounded ${
                                isCore ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-400 bg-dark-800'
                              }`}>
                                {isCore ? 'CORE' : 'PROD'}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                    <span>Verified Production Experience</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Legend footer */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-glow-cyan" />
            <span>Featured Core Competencies</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded text-[9px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
              CORE
            </span>
            <span>Core Enterprise Expertise</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded text-[9px] font-mono text-slate-400 bg-dark-800 border border-white/10">
              PROD
            </span>
            <span>Production Tested</span>
          </div>
        </div>

      </div>
    </section>
  );
};

