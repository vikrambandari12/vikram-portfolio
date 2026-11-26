import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Download,
  Printer,
  Mail,
  Phone,
  FileText
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../common/BrandIcons';
import {
  PERSONAL_INFO,
  SKILL_CATEGORIES,
  WORK_EXPERIENCE,
  KEY_PROJECTS,
  EDUCATION_DATA,
  LANGUAGES_DATA
} from '../../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-dark-950/90 backdrop-blur-md"
        />

        {/* Modal Sheet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-dark-900 border border-cyan-500/30 rounded-2xl shadow-2xl z-10 flex flex-col"
        >
          {/* Action Toolbar */}
          <div className="sticky top-0 bg-dark-950/95 backdrop-blur-md px-6 py-4 border-b border-white/10 flex items-center justify-between z-20">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-cyan-400" />
              <span className="font-bold text-white text-sm">
                Curriculum Vitae — {PERSONAL_INFO.name}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-800 hover:bg-dark-750 text-slate-300 hover:text-white border border-white/10 text-xs font-mono transition-colors"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5 text-cyan-400" />
                <span>Print / Save PDF</span>
              </button>

              {/* PDF Download — serves real PDF from public/assets/resume/resume.pdf */}
              <a
                href="/assets/resume/resume.pdf"
                download="Vikram_Bandari_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-indigo-400 text-dark-950 font-bold text-xs hover:shadow-glow-cyan transition-all"
                title="Download PDF Resume"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-dark-800 text-slate-400 hover:text-white border border-white/10 ml-1 transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Printable Resume Document Container */}
          <div className="p-6 sm:p-10 space-y-8 bg-dark-900 text-slate-200 font-sans text-xs sm:text-sm print:bg-white print:text-black">
            
            {/* Header / Identity */}
            <div className="border-b border-white/10 pb-6 text-center sm:text-left space-y-2">
              <h1 className="text-3xl font-extrabold text-white tracking-tight">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-sm font-mono text-cyan-400 font-semibold">
                Backend Developer | .NET 8 / .NET 10 | Microservices | Fintech API Engineering
              </p>
              
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-2 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-cyan-400" />
                  {PERSONAL_INFO.phone}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  {PERSONAL_INFO.email}
                </span>
                <span>•</span>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-cyan-400 hover:underline"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  linkedin.com/in/vikram-bandari
                </a>
                <span>•</span>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-cyan-400 hover:underline"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  github.com/vikrambandari12
                </a>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider border-b border-white/10 pb-1">
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {PERSONAL_INFO.summary}
              </p>
            </div>

            {/* Technical Skills */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider border-b border-white/10 pb-1">
                TECHNICAL SKILLS
              </h2>
              <div className="space-y-2 text-xs">
                {SKILL_CATEGORIES.map((cat) => (
                  <div key={cat.id} className="grid grid-cols-1 sm:grid-cols-4 gap-1">
                    <span className="font-semibold text-slate-200">{cat.title}:</span>
                    <span className="sm:col-span-3 text-slate-400">
                      {cat.skills.map((s) => s.name).join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Experience */}
            <div className="space-y-6">
              <h2 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider border-b border-white/10 pb-1">
                PROFESSIONAL EXPERIENCE
              </h2>
              {WORK_EXPERIENCE.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="font-bold text-white text-sm">
                      {exp.role} — <span className="text-cyan-400">{exp.company}</span>
                    </h3>
                    <span className="font-mono text-xs text-slate-400">{exp.period}</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-300">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Key Projects */}
            <div className="space-y-6">
              <h2 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider border-b border-white/10 pb-1">
                KEY PROJECTS
              </h2>
              {KEY_PROJECTS.map((proj) => (
                <div key={proj.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="font-bold text-white text-sm">
                      {proj.title}
                    </h3>
                    <span className="font-mono text-xs text-slate-400">{proj.period}</span>
                  </div>
                  <p className="font-mono text-[11px] text-cyan-400">
                    {proj.technologies.join(', ')}
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-slate-300">
                    {proj.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="leading-relaxed">{feat}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Education & Languages */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-white/10">
              <div className="space-y-1">
                <h2 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                  EDUCATION
                </h2>
                <p className="text-xs font-semibold text-white">
                  {EDUCATION_DATA.degree} in {EDUCATION_DATA.specialization}
                </p>
                <p className="text-xs text-slate-400">{EDUCATION_DATA.institution}</p>
                <p className="text-[11px] font-mono text-slate-500">
                  Graduation: {EDUCATION_DATA.year} | Score: {EDUCATION_DATA.score}
                </p>
              </div>

              <div className="space-y-1">
                <h2 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                  LANGUAGES
                </h2>
                <p className="text-xs text-slate-300">
                  {LANGUAGES_DATA.map((l) => `${l.language} (${l.proficiency.split(' ')[0]})`).join(', ')}
                </p>
              </div>
            </div>

            {/* PDF Download notice */}
            <div className="mt-4 pt-3 border-t border-white/5 text-[11px] text-slate-500">
              <p>
                <strong className="text-slate-400">📄 PDF Resume:</strong> Place your actual PDF at{' '}
                <code className="text-cyan-400 font-mono">public/assets/resume/resume.pdf</code> — 
                the Download PDF button above will serve it as{' '}
                <code className="text-cyan-400 font-mono">Vikram_Bandari_Resume.pdf</code>.
              </p>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
