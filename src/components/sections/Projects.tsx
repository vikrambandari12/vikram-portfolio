import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderGit2,
  Calendar,
  ArrowRight,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { KEY_PROJECTS } from '../../data/portfolioData';
import type { ProjectItem } from '../../types';
import { ProjectModal } from '../modals/ProjectModal';

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] as const }
  })
};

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

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-dark-950 border-t border-white/5">
      <div className="absolute top-1/4 right-1/4 w-[550px] h-[550px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-indigo-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PRODUCTION DELIVERIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured <span className="text-gradient-cyan">Engineering Projects</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            Scalable fintech solutions, banking integration layers, and enterprise microservices. Select any project to inspect its full architecture and technical deliverables.
          </p>
        </motion.div>

        {/* Filter Category Tabs */}
        <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                activeFilter === cat
                  ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan font-bold scale-[1.02]'
                  : 'bg-dark-900 hover:bg-dark-850 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Clean, Modern, Uncluttered Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.96 }}
                custom={idx}
                layout
                onClick={() => setSelectedProject(project)}
                className="glass-card rounded-2xl p-6 border border-white/10 hover:border-cyan-400/50 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_-12px_rgba(6,182,212,0.25)] transition-all duration-300 flex flex-col justify-between group cursor-pointer relative"
              >
                <div>
                  {/* Top Metadata Row */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-semibold">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      {project.period}
                    </span>
                  </div>

                  {/* Project Name */}
                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors mb-2.5">
                    {project.title}
                  </h3>

                  {/* Short Description Initially */}
                  <p className="text-sm text-slate-300/90 leading-relaxed font-normal mb-6">
                    {project.tagline}
                  </p>
                </div>

                {/* Card Action Link */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400 group-hover:text-cyan-300 transition-colors">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    Inspect Details & Blueprint
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-dark-850 group-hover:bg-cyan-500/20 group-hover:text-cyan-300 flex items-center justify-center transition-all group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Detailed Modal View */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
