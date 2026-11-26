import React from 'react';
import { Mail, Phone, ArrowUp, Code2 } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../common/BrandIcons';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-dark-950 border-t border-white/10 pt-16 pb-12 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-cyan-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Identity & Bio */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-500 p-0.5 shadow-glow-cyan">
                <div className="w-full h-full bg-dark-900 rounded-[7px] flex items-center justify-center">
                  <span className="font-mono font-bold text-xs text-cyan-400">VB</span>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-white text-base tracking-tight">{PERSONAL_INFO.name}</h3>
                <p className="text-xs text-cyan-400 font-mono">Backend Developer | .NET 8 / .NET 10 | Microservices</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-lg">
              Specialized in high-concurrency .NET backends, distributed microservices, and full-stack integrations (75% .NET + 25% Angular &amp; React) across any enterprise industry domain.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-dark-850 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-dark-850 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={`mail to:${PERSONAL_INFO.email}`}
                className="w-9 h-9 rounded-lg bg-dark-850 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                aria-label="Email Vikram Bandari"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="w-9 h-9 rounded-lg bg-dark-850 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                aria-label="Call Vikram Bandari"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Quicklinks */}
          <div>
            <h4 className="text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="text-slate-400 hover:text-cyan-300 transition-colors">About & Career</a>
              </li>
              <li>
                <a href="#skills" className="text-slate-400 hover:text-cyan-300 transition-colors">Technical Skills</a>
              </li>
              <li>
                <a href="#architecture" className="text-slate-400 hover:text-cyan-300 transition-colors">System Architecture</a>
              </li>
              <li>
                <a href="#experience" className="text-slate-400 hover:text-cyan-300 transition-colors">Work Experience</a>
              </li>
              <li>
                <a href="#projects" className="text-slate-400 hover:text-cyan-300 transition-colors">Featured Projects</a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-cyan-300 transition-colors">Contact Information</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Key Competencies */}
          <div>
            <h4 className="text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-4">Core Focus</h4>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-dark-850 border border-white/5 text-slate-300 font-mono">.NET 8 / .NET 10</span>
              <span className="px-2.5 py-1 rounded-md bg-dark-850 border border-white/5 text-slate-300 font-mono">Microservices</span>
              <span className="px-2.5 py-1 rounded-md bg-dark-850 border border-white/5 text-slate-300 font-mono">YARP Gateway</span>
              <span className="px-2.5 py-1 rounded-md bg-dark-850 border border-white/5 text-slate-300 font-mono">Redis Caching</span>
              <span className="px-2.5 py-1 rounded-md bg-dark-850 border border-white/5 text-slate-300 font-mono">Bank APIs</span>
              <span className="px-2.5 py-1 rounded-md bg-dark-850 border border-white/5 text-slate-300 font-mono">PostgreSQL</span>
              <span className="px-2.5 py-1 rounded-md bg-dark-850 border border-white/5 text-slate-300 font-mono">Docker</span>
              <span className="px-2.5 py-1 rounded-md bg-dark-850 border border-white/5 text-slate-300 font-mono">Clean Arch</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-slate-400">
              <Code2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>React 18 • TypeScript • Tailwind • Framer Motion</span>
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-850 hover:bg-dark-800 text-slate-400 hover:text-cyan-300 border border-white/10 transition-colors"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
