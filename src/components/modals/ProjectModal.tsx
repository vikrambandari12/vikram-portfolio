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

  const renderModalDiagram = (type: ProjectItem['diagramType'], title: string) => {
    return (
      <div className="relative w-full py-6 px-4 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-850 rounded-xl overflow-hidden border border-cyan-500/30 shadow-inner">
        <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between mb-4">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-dark-800 text-[11px] font-mono text-cyan-300 border border-cyan-500/30">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            VISUAL SYSTEM ARCHITECTURE FLOW
          </span>
          <span className="text-[11px] font-mono text-slate-400">
            {type.toUpperCase()}_PIPELINE
          </span>
        </div>

        <div className="relative z-10 flex items-center justify-center my-3 overflow-x-auto py-2">
          {type === 'fastag' && (
            <div className="flex items-center gap-2 sm:gap-4 text-center min-w-[500px]">
              <div className="p-3 rounded-xl bg-dark-800/90 border border-white/10 text-xs font-mono">
                <span className="text-slate-300 block font-semibold">MVC Client</span>
                <span className="text-cyan-400 text-[10px]">Encrypted Params</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-mono text-emerald-400 font-bold">AES/RSA</span>
                <div className="w-10 sm:w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-emerald-400 animate-pulse" />
              </div>
              <div className="p-3 rounded-xl bg-cyan-950/70 border border-cyan-400/60 text-xs font-mono shadow-glow-cyan">
                <span className="text-white font-bold block">FASTag API Layer</span>
                <span className="text-cyan-300 text-[10px]">Token Manager</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-mono text-indigo-400">Bank SSL</span>
                <div className="w-10 sm:w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-indigo-400" />
              </div>
              <div className="p-3 rounded-xl bg-dark-800/90 border border-white/10 text-xs font-mono">
                <span className="text-slate-300 block font-semibold">Partner Bank</span>
                <span className="text-indigo-400 text-[10px]">FASTag Gateway</span>
              </div>
            </div>
          )}

          {type === 'lender' && (
            <div className="flex items-center gap-3 sm:gap-4 text-center min-w-[500px]">
              <div className="p-3 rounded-xl bg-dark-800/90 border border-white/10 text-xs font-mono">
                <span className="text-slate-300 block font-semibold">Borrowers / MOI</span>
                <span className="text-amber-400 text-[10px]">Admin Review</span>
              </div>
              <div className="text-cyan-400 font-mono text-sm">➔</div>
              <div className="p-3 rounded-xl bg-dark-800/90 border border-cyan-500/50 text-xs font-mono">
                <span className="text-cyan-300 block font-bold">YARP Gateway</span>
                <span className="text-slate-400 text-[10px]">8 Microservices</span>
              </div>
              <div className="text-emerald-400 font-mono text-sm">➔</div>
              <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-400/50 text-xs font-mono">
                <span className="text-emerald-300 block font-bold">Maker-Checker</span>
                <span className="text-slate-300 text-[10px]">Investor Market</span>
              </div>
            </div>
          )}

          {type === 'moiter' && (
            <div className="flex items-center gap-3 sm:gap-4 text-center min-w-[500px]">
              <div className="p-3 rounded-xl bg-dark-800/90 border border-white/10 text-xs font-mono">
                <span className="text-slate-300 block font-semibold">4 Web Portals</span>
                <span className="text-cyan-400 text-[10px]">Admin • Merchant</span>
              </div>
              <div className="text-cyan-400 font-mono text-sm">➔</div>
              <div className="p-3 rounded-xl bg-cyan-950/70 border border-cyan-400/50 text-xs font-mono">
                <span className="text-white block font-bold">RBI PPI Ledger</span>
                <span className="text-cyan-300 text-[10px]">JWT Pipeline</span>
              </div>
              <div className="text-cyan-400 font-mono text-sm">➔</div>
              <div className="p-3 rounded-xl bg-dark-800/90 border border-white/10 text-xs font-mono">
                <span className="text-slate-300 block font-semibold">Redis & Postgres</span>
                <span className="text-emerald-400 text-[10px]">~25% Faster</span>
              </div>
            </div>
          )}

          {type === 'dealer' && (
            <div className="flex items-center gap-4 text-center min-w-[500px]">
              <div className="p-3 rounded-xl bg-dark-800/90 border border-white/10 text-xs font-mono">
                <span className="text-slate-300 block font-semibold">ISUZU Branches</span>
                <span className="text-cyan-400 text-[10px]">Sales & Claims</span>
              </div>
              <div className="text-cyan-400 font-mono text-sm">➔</div>
              <div className="p-3 rounded-xl bg-dark-800/90 border border-white/20 text-xs font-mono">
                <span className="text-white block font-bold">ASP.NET Core Web API</span>
                <span className="text-indigo-400 text-[10px]">EF Core Migrations</span>
              </div>
              <div className="text-cyan-400 font-mono text-sm">➔</div>
              <div className="p-3 rounded-xl bg-dark-800/90 border border-white/10 text-xs font-mono">
                <span className="text-slate-300 block font-semibold">Azure Cloud</span>
                <span className="text-emerald-400 text-[10px]">SQL Server</span>
              </div>
            </div>
          )}

          {type === 'asset' && (
            <div className="flex items-center gap-4 text-center min-w-[500px]">
              <div className="p-3 rounded-xl bg-dark-800/90 border border-white/10 text-xs font-mono">
                <span className="text-slate-300 block font-semibold">Employee Lifecycle</span>
                <span className="text-slate-400 text-[10px]">Allocation / Offboard</span>
              </div>
              <div className="text-cyan-400 font-mono text-sm">➔</div>
              <div className="p-3 rounded-xl bg-dark-800/90 border border-cyan-500/40 text-xs font-mono">
                <span className="text-cyan-300 block font-bold">Audit Trail Engine</span>
                <span className="text-emerald-400 text-[10px]">Compliance Log</span>
              </div>
              <div className="text-cyan-400 font-mono text-sm">➔</div>
              <div className="p-3 rounded-xl bg-dark-800/90 border border-white/10 text-xs font-mono">
                <span className="text-slate-300 block font-semibold">Indexed Views</span>
                <span className="text-slate-400 text-[10px]">NUnit Verified</span>
              </div>
            </div>
          )}

          {type === 'order' && (
            <div className="flex items-center gap-4 text-center min-w-[500px]">
              <div className="p-3 rounded-xl bg-dark-800/90 border border-white/10 text-xs font-mono">
                <span className="text-slate-300 block font-semibold">Shop Floor Orders</span>
                <span className="text-amber-400 text-[10px]">High Concurrency</span>
              </div>
              <div className="text-cyan-400 font-mono text-sm">➔</div>
              <div className="p-3 rounded-xl bg-dark-800/90 border border-cyan-500/40 text-xs font-mono">
                <span className="text-cyan-300 block font-bold">WCF & ADO.NET</span>
                <span className="text-cyan-400 text-[10px]">Real-time Inventory</span>
              </div>
              <div className="text-cyan-400 font-mono text-sm">➔</div>
              <div className="p-3 rounded-xl bg-dark-800/90 border border-white/10 text-xs font-mono">
                <span className="text-slate-300 block font-semibold">SQL Rollback</span>
                <span className="text-emerald-400 text-[10px]">ACID Integrity</span>
              </div>
            </div>
          )}
        </div>

        <div className="relative z-10 text-right text-[10px] text-slate-500 font-mono">
          System blueprint for <span className="text-cyan-300">{title}</span>
        </div>
      </div>
    );
  };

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
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-semibold">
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

          {/* Architecture Visual Diagram Flow */}
          <div>
            {renderModalDiagram(project.diagramType, project.title)}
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
