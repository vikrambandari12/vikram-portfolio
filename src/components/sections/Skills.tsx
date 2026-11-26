import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  Cpu,
  X,
  ArrowRight,
  Pause,
  Play,
  Briefcase
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';

interface SkillInsight {
  name: string;
  category: string;
  level: string;
  summary: string;
  projects: string[];
  keyHighlights: string[];
}

const SKILL_INSIGHTS_MAP: Record<string, Partial<SkillInsight>> = {
  'C#': {
    summary: 'Primary backend language powering high-concurrency microservices, async/await execution, LINQ, and clean domain architectures.',
    projects: ['FASTag Portal', 'MoiterWokz PPI', 'Lender Portal', 'AutoEasy'],
    keyHighlights: ['async / await high-throughput pipelines', 'LINQ query optimization', 'Strict memory safety & enterprise reliability']
  },
  'ASP.NET Core (.NET 8 / .NET 10)': {
    summary: 'High-performance Web API framework powering RESTful microservices, custom middleware pipelines, and dependency injection.',
    projects: ['Lender Portal (19 projects)', 'FASTag Portal', 'MoiterWokz PPI'],
    keyHighlights: ['Minimal APIs & Controller pipelines', 'Built-in DI container', 'Cross-platform Docker hosting']
  },
  'YARP API Gateway': {
    summary: 'Centralized reverse proxy routing external requests across 8+ microservices, enforcing rate-limiting, SSL termination, and health checks.',
    projects: ['Lender Portal', 'MoiterWokz PPI'],
    keyHighlights: ['Distributed token-bucket rate limiting', 'Cluster route matching', 'Zero-downtime routing']
  },
  'OAuth 2.0': {
    summary: 'Identity and Access Management (IAM) infrastructure managing authorization grants, scopes, and secure token issuance.',
    projects: ['Lender Portal IAM', 'MoiterWokz PPI'],
    keyHighlights: ['Delegated authorization', 'Scoped token claims', 'Multi-factor authentication integration']
  },
  'JWT Authentication': {
    summary: 'Stateless security middleware validating claims, anti-tamper signatures, and propagating correlation IDs.',
    projects: ['FASTag Portal', 'MoiterWokz PPI', 'AutoEasy'],
    keyHighlights: ['Zero server-side session overhead', 'Tamper-evident HMAC hashing', 'Automated token renewal']
  },
  'Redis Distributed Cache': {
    summary: 'In-memory distributed cache for session management, token stores, and idempotency key locks cutting API response time by ~25%.',
    projects: ['MoiterWokz PPI', 'Lender Portal'],
    keyHighlights: ['~25% API latency reduction', '4ms token lookups', 'Distributed concurrency locks']
  },
  'PostgreSQL': {
    summary: 'High-integrity relational persistence for prepaid wallet ledgers, user identities, and transactional history.',
    projects: ['MoiterWokz PPI', 'Lender Portal'],
    keyHighlights: ['ACID transaction isolation', 'EF Core Code-First migrations', 'Optimized connection pooling']
  },
  'SQL Server': {
    summary: 'Enterprise database engine with complex T-SQL stored procedures, indexed views, and query tuning improving performance by ~30%.',
    projects: ['AutoEasy (ISUZU)', 'Falcon GS', 'NFI Manufacturing'],
    keyHighlights: ['~30% query performance optimization', 'Indexed views & execution plans', 'ACID rollback safety']
  },
  'Docker Containerization': {
    summary: 'Containerization of ASP.NET Core microservices ensuring consistent build, test, and production runtimes.',
    projects: ['MoiterWokz PPI', 'Lender Portal'],
    keyHighlights: ['Multi-stage Docker builds', 'Isolated service networking', 'Predictable CI/CD deployments']
  },
  'Microsoft Azure': {
    summary: 'Cloud hosting infrastructure, App Services, automated deployment pipelines, and cloud database provisioning.',
    projects: ['AutoEasy (ISUZU)', 'Falcon GS'],
    keyHighlights: ['App Service hosting', 'Automated backup & scaling', 'Continuous deployment']
  },
  'Maker-Checker Workflow': {
    summary: 'Dual-authorization governance pattern requiring independent reviewer approval for sensitive financial actions and borrower allocations.',
    projects: ['Lender Portal', 'MoiterWokz PPI'],
    keyHighlights: ['Regulatory bank compliance', 'Fraud prevention gates', 'Tamper-evident approval audit trails']
  },
  'Microservices Architecture': {
    summary: 'Decomposed distributed system spanning 8+ independent services with clean boundaries and domain-driven design.',
    projects: ['Lender Portal (8 microservices)', 'MoiterWokz PPI'],
    keyHighlights: ['Clean Architecture & SOLID principles', 'Independent horizontal scalability', 'Resilient fault domains']
  },
  'Entity Framework Core (Code-First & DB-First)': {
    summary: 'High-productivity Object-Relational Mapper (ORM) handling migrations, relationships, and LINQ-to-SQL translation.',
    projects: ['Lender Portal', 'MoiterWokz PPI', 'AutoEasy', 'Falcon GS'],
    keyHighlights: ['Code-First schema migrations', 'Database-First legacy integration', 'Query optimization']
  },
  'NUnit (80%+ Coverage)': {
    summary: 'Comprehensive automated test suites validating business rules, edge cases, and API contracts with 80%+ code coverage.',
    projects: ['AutoEasy (ISUZU)', 'Falcon GS', 'Lender Portal'],
    keyHighlights: ['80%+ code coverage threshold', 'Zero-regression sprint releases', 'Automated test runner execution']
  },
  'React 18': {
    summary: 'Modern client-side web application development using React 18, TypeScript, and TanStack Query.',
    projects: ['Lender Portal Frontend', 'Vikram Portfolio'],
    keyHighlights: ['Declarative component architecture', 'Optimistic query mutations', 'Clean TypeScript contracts']
  },
  'Angular (16 & 17)': {
    summary: 'Enterprise single-page application development for automotive dealership and asset tracking systems.',
    projects: ['AutoEasy (ISUZU)', 'Falcon GS'],
    keyHighlights: ['RxJS reactive streams', 'Dependency injection', 'Strict enterprise form validation']
  }
};

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isTickerPaused, setIsTickerPaused] = useState<boolean>(false);
  const [selectedSkill, setSelectedSkill] = useState<{ name: string; categoryTitle: string; level?: string } | null>(null);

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

  // Flattened list of featured skills for the smooth moving ticker
  const featuredSkillsList = useMemo(() => {
    const list: Array<{ name: string; categoryTitle: string; level?: string }> = [];
    SKILL_CATEGORIES.forEach((cat) => {
      cat.skills.forEach((s) => {
        if (s.featured || s.level === 'Core Expertise') {
          list.push({ name: s.name, categoryTitle: cat.title, level: s.level });
        }
      });
    });
    return list;
  }, []);

  // Filtered categories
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

  const handleSkillClick = (skillName: string, categoryTitle: string, level?: string) => {
    setIsTickerPaused(true);
    setSelectedSkill({ name: skillName, categoryTitle, level });
  };

  const handleCloseSkillDetail = () => {
    setSelectedSkill(null);
    setIsTickerPaused(false);
  };

  const activeInsight = useMemo<SkillInsight>(() => {
    if (!selectedSkill) {
      return {
        name: '',
        category: '',
        level: 'Core Expertise',
        summary: '',
        projects: [],
        keyHighlights: []
      };
    }

    const matched = SKILL_INSIGHTS_MAP[selectedSkill.name] || {};
    return {
      name: selectedSkill.name,
      category: selectedSkill.categoryTitle,
      level: selectedSkill.level || 'Core Expertise',
      summary: matched.summary || `Verified enterprise competency applied in production backend architectures and service integrations.`,
      projects: matched.projects || ['Lender Portal', 'MoiterWokz PPI', 'FASTag Integration'],
      keyHighlights: matched.keyHighlights || [
        'Production hardened & performance verified',
        'Built with SOLID & clean architecture guidelines',
        'Maintained in continuous integration deployment'
      ]
    };
  }, [selectedSkill]);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-dark-950 border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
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
            Balanced capability: <strong>75% Backend & Cloud Architecture</strong> (.NET 8/10, C#, Microservices, YARP, Redis, PostgreSQL, Azure) + <strong>25% Modern Frontend Integration</strong> (Angular 16/17 & React 18 with TypeScript). Click any skill to inspect its technical details.
          </p>
        </motion.div>

        {/* 75% / 25% Ratio Visual Bar */}
        <div className="max-w-3xl mx-auto mb-10 p-4 rounded-xl bg-dark-900/90 border border-cyan-500/20">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className="text-cyan-300 font-bold">75% Backend (.NET 8/10, C#, Microservices, YARP, Caching, DBs)</span>
            <span className="text-emerald-300 font-bold">25% Frontend (Angular 16/17 + React 18)</span>
          </div>
          <div className="w-full h-2.5 bg-dark-950 rounded-full overflow-hidden flex p-0.5 border border-white/10">
            <div className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-l-full w-[75%]" />
            <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-r-full w-[25%]" />
          </div>
        </div>

        {/* Smoothly Moving Interactive Skills Flow / Marquee */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-mono text-slate-400 flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isTickerPaused ? 'bg-amber-400' : 'bg-cyan-400 animate-pulse'}`} />
              CORE COMPETENCY STREAM (Click any skill to pause & inspect)
            </span>
            <button
              onClick={() => setIsTickerPaused((prev) => !prev)}
              className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 px-2.5 py-1 rounded bg-dark-900 border border-white/10 transition-colors"
            >
              {isTickerPaused ? (
                <>
                  <Play className="w-3 h-3 fill-current text-emerald-400" />
                  <span>Resume Flow</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3 fill-current text-amber-400" />
                  <span>Pause Motion</span>
                </>
              )}
            </button>
          </div>

          <div
            className="relative overflow-hidden py-3 px-2 rounded-xl bg-dark-900/60 border border-white/5"
            onMouseEnter={() => setIsTickerPaused(true)}
            onMouseLeave={() => !selectedSkill && setIsTickerPaused(false)}
          >
            {/* Left and right gradient masks */}
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-dark-950 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-dark-950 to-transparent z-10 pointer-events-none" />

            {/* Seamless moving marquee track */}
            <div
              className="animate-marquee flex gap-3 whitespace-nowrap"
              style={{ animationPlayState: isTickerPaused ? 'paused' : 'running' }}
            >
              {[...featuredSkillsList, ...featuredSkillsList].map((skill, index) => (
                <button
                  key={`${skill.name}-${index}`}
                  onClick={() => handleSkillClick(skill.name, skill.categoryTitle, skill.level)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono bg-dark-850 hover:bg-dark-800 border border-white/10 hover:border-cyan-400 text-slate-200 hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-sm"
                >
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  <span className="font-semibold">{skill.name}</span>
                  <span className="text-[10px] text-slate-500 font-normal">({skill.categoryTitle})</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Filter Controls: Search and All 7 Category Tabs */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs: All 7 Categories Visible & Selectable */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === 'all'
                  ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                  : 'bg-dark-850 hover:bg-dark-800 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              All Categories ({totalSkillsCount})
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

        {/* Skill Category Cards Grid: All 7 Categories Displayed Cleanly */}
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
                  className="glass-card rounded-2xl p-6 border border-white/10 hover:border-cyan-400/40 hover:-translate-y-1.5 hover:shadow-[0_12px_32px_-10px_rgba(6,182,212,0.25)] transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Category Title & Icon */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-dark-850 border border-cyan-500/20 group-hover:border-cyan-400 group-hover:scale-110 group-hover:rotate-3 flex items-center justify-center transition-all duration-300">
                        <Icon className="w-5 h-5 text-cyan-400" />
                      </div>
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5 group-hover:border-cyan-500/30 group-hover:text-cyan-300 transition-colors">
                        {category.skills.length} skills
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white mb-1 group-hover:text-cyan-200 transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed mb-5">
                      {category.description}
                    </p>

                    {/* Interactive Skills Badges (Clicking pauses motion & opens details) */}
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, sIdx) => {
                        const isCore = skill.level === 'Core Expertise';
                        const isFeatured = skill.featured;

                        return (
                          <button
                            key={sIdx}
                            onClick={() => handleSkillClick(skill.name, category.title, skill.level)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 active:scale-95 ${
                              isFeatured
                                ? 'bg-cyan-500/10 text-cyan-200 border border-cyan-500/30 font-medium hover:border-cyan-400 hover:bg-cyan-500/20 hover:shadow-glow-cyan/20'
                                : 'bg-dark-900/90 text-slate-300 border border-white/5 hover:border-cyan-400/40 hover:bg-dark-800 hover:text-white'
                            }`}
                            title="Click to view full technical information"
                          >
                            {isFeatured && <Sparkles className="w-2.5 h-2.5 text-cyan-400" />}
                            <span>{skill.name}</span>
                            {skill.level && (
                              <span className={`text-[9px] font-mono px-1 rounded transition-colors ${
                                isCore ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-400 bg-dark-800'
                              }`}>
                                {isCore ? 'CORE' : 'PROD'}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono group-hover:border-cyan-500/20 transition-colors">
                    <span className="group-hover:text-slate-400 transition-colors">Verified Production Experience</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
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

      {/* Interactive Skill Information Modal (Smooth Transition) */}
      <AnimatePresence>
        {selectedSkill && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseSkillDetail}
              className="fixed inset-0 bg-dark-950/80 backdrop-blur-md"
            />

            {/* Modal Window */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative w-full max-w-xl bg-dark-900 border border-cyan-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl z-10 space-y-6"
            >
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b border-white/10 gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-semibold">
                      {activeInsight.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold">
                      {activeInsight.level}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                    {activeInsight.name}
                  </h3>
                </div>

                <button
                  onClick={handleCloseSkillDetail}
                  className="p-2 rounded-xl bg-dark-800 hover:bg-dark-750 text-slate-400 hover:text-white border border-white/10 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Implementation Summary */}
              <div>
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  Production Implementation
                </h4>
                <p className="text-sm text-slate-200 leading-relaxed bg-dark-950/60 p-4 rounded-xl border border-white/5">
                  {activeInsight.summary}
                </p>
              </div>

              {/* Deployed Projects */}
              <div>
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
                  Deployed Across Production Projects
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeInsight.projects.map((proj, pIdx) => (
                    <span
                      key={pIdx}
                      className="px-3 py-1 rounded-lg bg-dark-950 border border-cyan-500/20 text-xs font-mono text-cyan-300"
                    >
                      {proj}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Capabilities */}
              <div>
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Key Technical Capabilities
                </h4>
                <div className="space-y-2">
                  {activeInsight.keyHighlights.map((hl, hIdx) => (
                    <div
                      key={hIdx}
                      className="flex items-center gap-2.5 text-xs text-slate-300 bg-dark-950/40 p-2.5 rounded-lg border border-white/5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-500">
                  Motion paused while viewing
                </span>
                <button
                  onClick={handleCloseSkillDetail}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-dark-950 text-xs font-bold hover:shadow-glow-cyan transition-all"
                >
                  Close & Resume Motion
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
