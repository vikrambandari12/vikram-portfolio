import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Calendar,
  CheckCircle2,
  Layers,
  Zap,
  Workflow
} from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';
import type { ProjectItem } from '../../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-dark-950/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-dark-900 border border-cyan-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl z-10 space-y-6"
        >
          {/* Header */}
          <div className="flex items-start justify-between pb-4 border-b border-white/10 gap-4">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  {project.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-dark-800 text-slate-400 border border-white/5 flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-cyan-400" />
                  {project.period}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {project.title}
              </h2>
              <p className="text-sm font-mono text-cyan-400 mt-1">
                Role: {project.role}
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-dark-800 hover:bg-dark-750 text-slate-400 hover:text-white border border-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Overview */}
          <div>
            <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Workflow className="w-3.5 h-3.5 text-cyan-400" />
              Project Context & Architectural Challenge
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed bg-dark-950/60 p-4 rounded-xl border border-white/5">
              {project.overview}
            </p>
          </div>

          {/* Key Features */}
          <div>
            <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Key Implemented Features & Technical Deliverables
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {project.keyFeatures.map((feat, fIdx) => (
                <div key={fIdx} className="flex items-start gap-3 p-3 rounded-xl bg-dark-950/40 border border-white/5 text-xs sm:text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                  <span className="leading-relaxed">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Highlights & Business Impact Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Architecture Highlights */}
            <div className="p-4 rounded-xl bg-dark-950/70 border border-white/5 space-y-2">
              <h4 className="text-xs font-mono font-semibold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                Architecture Highlights
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-400">
                {project.architectureHighlights.map((arch, aIdx) => (
                  <li key={aIdx} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-cyan-400" />
                    <span>{arch}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Business Impact */}
            <div className="p-4 rounded-xl bg-dark-950/70 border border-white/5 space-y-2">
              <h4 className="text-xs font-mono font-semibold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-emerald-400" />
                Business & Operational Impact
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {project.businessImpact}
              </p>
            </div>

          </div>

          {/* Technology Badges */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              Technologies & Frameworks
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-dark-950 border border-cyan-500/20 text-cyan-300 text-xs font-mono"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Footer CTAs */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-800 text-slate-300 hover:text-white border border-white/10 text-xs font-mono"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                </a>
              ) : (
                <span className="text-xs font-mono text-slate-500">
                  Enterprise Prop-Code (Confidential Banking Specs)
                </span>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-cyan-400 to-indigo-400 text-dark-950 text-xs font-bold hover:shadow-glow-cyan transition-all"
            >
              Close Details
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
