import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const }
  })
};
import {
  FolderGit2,
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';
import { KEY_PROJECTS } from '../../data/portfolioData';
import type { ProjectItem } from '../../types';
import { ProjectModal } from '../modals/ProjectModal';

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = ['All', 'Fintech & Banking', 'Microservices & Gateway', 'Enterprise Systems'];

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return KEY_PROJECTS;
    if (activeFilter === 'Microservices & Gateway') {
      return KEY_PROJECTS.filter((p) => p.category === 'Microservices & Gateway' || p.technologies.some(t => t.includes('Microservices') || t.includes('YARP')));
    }
    return KEY_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const renderDiagramPlaceholder = (type: ProjectItem['diagramType'], title: string) => {
    return (
      <div className="relative w-full h-48 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-850 rounded-xl overflow-hidden border border-white/5 p-4 flex flex-col justify-between group-hover:border-cyan-500/40 transition-colors">
        <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-dark-800 text-[10px] font-mono text-cyan-300 border border-white/10">
            <Layers className="w-3 h-3 text-cyan-400" />
            SYSTEM ARCHITECTURE
          </span>
          <span className="text-[10px] font-mono text-slate-500">
            {type.toUpperCase()}_DIAGRAM
          </span>
        </div>

        <div className="relative z-10 flex items-center justify-center my-auto">
          {type === 'fastag' && (
            <div className="flex items-center gap-2 sm:gap-4 text-center">
              <div className="p-2 rounded-lg bg-dark-800/90 border border-white/10 text-[10px] font-mono">
                <span className="text-slate-400 block">MVC Client</span>
                <span className="text-cyan-400 text-[9px] font-bold">Params Encrypted</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[9px] font-mono text-emerald-400 font-bold">AES/RSA</span>
                <div className="w-8 sm:w-12 h-0.5 bg-gradient-to-r from-cyan-400 to-emerald-400 animate-pulse" />
              </div>
              <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-400/50 text-[10px] font-mono shadow-glow-cyan">
                <span className="text-white font-bold block">FASTag API Layer</span>
                <span className="text-cyan-300 text-[9px]">Token Manager</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[9px] font-mono text-indigo-400">Bank SSL</span>
                <div className="w-8 sm:w-12 h-0.5 bg-gradient-to-r from-cyan-400 to-indigo-400" />
              </div>
              <div className="p-2 rounded-lg bg-dark-800/90 border border-white/10 text-[10px] font-mono">
                <span className="text-slate-400 block">Partner Bank</span>
                <span className="text-indigo-400 text-[9px]">FASTag Gateway</span>
              </div>
            </div>
          )}

          {type === 'lender' && (
            <div className="flex items-center gap-2 sm:gap-3 text-center">
              <div className="p-2 rounded-lg bg-dark-800/90 border border-white/10 text-[10px] font-mono">
                <span className="text-slate-400 block">Borrowers / MOI</span>
                <span className="text-amber-400 text-[9px]">Admin Review</span>
              </div>
              <div className="text-cyan-400 font-mono text-xs">➔</div>
              <div className="p-2 rounded-lg bg-dark-800/90 border border-cyan-500/40 text-[10px] font-mono">
                <span className="text-cyan-300 block font-bold">YARP Gateway</span>
                <span className="text-slate-400 text-[9px]">8 Microservices</span>
              </div>
              <div className="text-emerald-400 font-mono text-xs">➔</div>
              <div className="p-2 rounded-lg bg-emerald-950/50 border border-emerald-400/40 text-[10px] font-mono">
                <span className="text-emerald-300 block font-bold">Maker-Checker</span>
                <span className="text-slate-300 text-[9px]">Investor Market</span>
              </div>
            </div>
          )}

          {type === 'moiter' && (
            <div className="flex items-center gap-2 sm:gap-3 text-center">
              <div className="p-2 rounded-lg bg-dark-800/90 border border-white/10 text-[10px] font-mono">
                <span className="text-slate-400 block">4 Web Portals</span>
                <span className="text-cyan-400 text-[9px]">Admin • Merchant</span>
              </div>
              <div className="text-cyan-400 font-mono text-xs">➔</div>
              <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-400/40 text-[10px] font-mono">
                <span className="text-white block font-bold">RBI PPI Ledger</span>
                <span className="text-cyan-300 text-[9px]">JWT Pipeline</span>
              </div>
              <div className="text-cyan-400 font-mono text-xs">➔</div>
              <div className="p-2 rounded-lg bg-dark-800/90 border border-white/10 text-[10px] font-mono">
                <span className="text-slate-400 block">Redis & Postgres</span>
                <span className="text-emerald-400 text-[9px]">~25% Faster</span>
              </div>
            </div>
          )}

          {type === 'dealer' && (
            <div className="flex items-center gap-3 text-center">
              <div className="p-2 rounded-lg bg-dark-800/90 border border-white/10 text-[10px] font-mono">
                <span className="text-slate-400 block">ISUZU Branches</span>
                <span className="text-cyan-400 text-[9px]">Sales & Claims</span>
              </div>
              <div className="text-cyan-400 font-mono text-xs">➔</div>
              <div className="p-2 rounded-lg bg-dark-800/90 border border-white/20 text-[10px] font-mono">
                <span className="text-white block font-bold">ASP.NET Core Web API</span>
                <span className="text-indigo-400 text-[9px]">EF Core Migrations</span>
              </div>
              <div className="text-cyan-400 font-mono text-xs">➔</div>
              <div className="p-2 rounded-lg bg-dark-800/90 border border-white/10 text-[10px] font-mono">
                <span className="text-slate-400 block">Azure Cloud</span>
                <span className="text-emerald-400 text-[9px]">SQL Server</span>
              </div>
            </div>
          )}

          {type === 'asset' && (
            <div className="flex items-center gap-3 text-center">
              <div className="p-2 rounded-lg bg-dark-800/90 border border-white/10 text-[10px] font-mono">
                <span className="text-slate-400 block">Employee Lifecycle</span>
                <span className="text-slate-400 text-[9px]">Allocation / Offboard</span>
              </div>
              <div className="text-cyan-400 font-mono text-xs">➔</div>
              <div className="p-2 rounded-lg bg-dark-800/90 border border-cyan-500/30 text-[10px] font-mono">
                <span className="text-cyan-300 block font-bold">Audit Trail Engine</span>
                <span className="text-emerald-400 text-[9px]">Compliance Log</span>
              </div>
              <div className="text-cyan-400 font-mono text-xs">➔</div>
              <div className="p-2 rounded-lg bg-dark-800/90 border border-white/10 text-[10px] font-mono">
                <span className="text-slate-400 block">Indexed Views</span>
                <span className="text-slate-400 text-[9px]">NUnit Verified</span>
              </div>
            </div>
          )}

          {type === 'order' && (
            <div className="flex items-center gap-3 text-center">
              <div className="p-2 rounded-lg bg-dark-800/90 border border-white/10 text-[10px] font-mono">
                <span className="text-slate-400 block">Shop Floor Orders</span>
                <span className="text-amber-400 text-[9px]">High Concurrency</span>
              </div>
              <div className="text-cyan-400 font-mono text-xs">➔</div>
              <div className="p-2 rounded-lg bg-dark-800/90 border border-cyan-500/30 text-[10px] font-mono">
                <span className="text-cyan-300 block font-bold">WCF & ADO.NET</span>
                <span className="text-cyan-400 text-[9px]">Real-time Inventory</span>
              </div>
              <div className="text-cyan-400 font-mono text-xs">➔</div>
              <div className="p-2 rounded-lg bg-dark-800/90 border border-white/10 text-[10px] font-mono">
                <span className="text-slate-400 block">SQL Rollback</span>
                <span className="text-emerald-400 text-[9px]">ACID Integrity</span>
              </div>
            </div>
          )}
        </div>

        <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/5 text-[10px] text-slate-500 font-mono">
          <span className="text-cyan-400/80">{title}</span>
          <span className="group-hover:text-cyan-300 flex items-center gap-1 transition-colors">
            Click to inspect <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-dark-950 border-t border-white/5">
      <div className="absolute top-1/4 right-1/4 w-[550px] h-[550px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-indigo-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>FEATURED PROJECTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Production <span className="text-gradient-cyan">Engineering Portfolio</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            Scalable fintech solutions, banking integration layers, and enterprise microservices delivered with strict security compliance and proven performance.
          </p>
        </motion.div>

        {/* Filter Category Tabs */}
        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeFilter === cat
                  ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                  : 'bg-dark-900 hover:bg-dark-850 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-2xl p-5 border border-white/10 hover:border-cyan-500/40 transition-all flex flex-col justify-between group shadow-xl hover:shadow-glow-cyan/20"
              >
                <div>
                  {/* Visual Architectural Placeholder */}
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="cursor-pointer mb-5"
                  >
                    {renderDiagramPlaceholder(project.diagramType, project.title)}
                  </div>

                  {/* Category & Period */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      {project.period}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3
                    onClick={() => setSelectedProject(project)}
                    className="text-lg font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors cursor-pointer mb-1"
                  >
                    {project.title}
                  </h3>

                  {/* Tagline */}
                  <p className="text-xs text-slate-400 font-normal leading-relaxed line-clamp-2 mb-4">
                    {project.tagline}
                  </p>

                  {/* Key Features Bullet points */}
                  <div className="space-y-2 mb-5">
                    {project.keyFeatures.slice(0, 2).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
                        <span className="line-clamp-2">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Card Area */}
                <div>
                  <div className="flex flex-wrap gap-1.5 pt-4 mb-4 border-t border-white/5">
                    {project.technologies.slice(0, 4).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded bg-dark-900 border border-white/5 text-[10px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-1.5 py-0.5 rounded bg-dark-850 text-[10px] font-mono text-slate-400">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold font-mono bg-dark-850 hover:bg-dark-800 text-slate-200 hover:text-white border border-white/10 hover:border-cyan-500/40 flex items-center justify-center gap-2 transition-all group-hover:bg-gradient-to-r group-hover:from-cyan-500/20 group-hover:to-indigo-500/20"
                  >
                    <span>Inspect System Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
                  </button>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
