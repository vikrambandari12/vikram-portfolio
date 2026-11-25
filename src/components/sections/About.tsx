import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Reusable scroll-reveal variants
const fadeInUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] as const }
  })
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -32 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const }
  })
};

const fadeInRight = {
  hidden: { opacity: 0, x: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const }
  })
};
import {
  Zap,
  Layers,
  FileCheck,
  GraduationCap,
  Globe2,
  CheckCircle2,
  Cpu,
  Lock,
  Code2,
  Sparkles,
  Briefcase
} from 'lucide-react';
import {
  PERSONAL_INFO,
  EDUCATION_DATA,
  LANGUAGES_DATA,
  SKILL_RATIO,
  DOMAIN_FLEXIBILITY
} from '../../data/portfolioData';

export const About: React.FC = () => {
  const pillars = [
    {
      title: "Clean Architecture & SOLID",
      icon: Layers,
      description: "Domain-Driven Design (DDD), N-Tier separation, Repository Pattern, and Unit of Work for zero tight-coupling and scalable maintainability.",
      badge: "Architecture"
    },
    {
      title: "Cross-Domain Adaptability",
      icon: Globe2,
      description: "Proven across digital payments, automotive dealership platforms, corporate asset tracking, and manufacturing — ready to architect backends in SaaS, Healthcare, E-Commerce, or any domain.",
      badge: "Any Domain"
    },
    {
      title: "Distributed High-Throughput",
      icon: Zap,
      description: "YARP API Gateway reverse-proxying across 8+ microservices, Redis distributed caching, and ADO.NET/EF query tuning delivering ~25% lower latency.",
      badge: "Performance"
    },
    {
      title: "Bank-Grade Security & Governance",
      icon: Lock,
      description: "OAuth 2.0 / JWT zero-trust pipelines, server-side payload encryption, and RBI-compliant maker-checker authorization workflows.",
      badge: "Security"
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-dark-950/60 border-t border-white/5">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>ABOUT & CAREER BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            High-Performance Backend Engineering with <span className="text-gradient-cyan">Full-Stack Versatility</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            Delivering robust enterprise microservices, secure API gateways, and modern client integrations with clean architecture across any industry domain.
          </p>
        </motion.div>

        {/* Top Split: Professional Summary & Engineering Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Column: Detailed Bio & Philosophy */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2.5">
                <span className="w-2 h-6 bg-gradient-to-b from-cyan-400 to-indigo-500 rounded-full" />
                Professional Summary & Specialization
              </h3>

              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  I am a <strong className="text-white font-semibold">Backend Developer with 4.7+ years of experience</strong> designing and delivering scalable, secure, high-availability enterprise applications using <span className="text-cyan-300 font-medium">C#, ASP.NET Core (.NET 8 / .NET 10)</span>, Web API, and microservices architecture.
                </p>
                <p>
                  Throughout my career across <span className="text-cyan-300 font-medium">Stt Pay Techs</span> and <span className="text-cyan-300 font-medium">Probot Software Solutions</span>, I have engineered and deployed <span className="text-emerald-400 font-semibold">40+ production REST APIs</span> across 8+ microservices, built RBI-compliant PPI wallet platforms, and implemented bank-grade <span className="text-white font-medium">FASTag API integration layers</span> with centralized token management and payload encryption.
                </p>
                <p>
                  My technical capability is structured around a <strong className="text-cyan-300 font-semibold">75% Backend</strong> (.NET 8/10, C#, Microservices, YARP, Redis, PostgreSQL, SQL Server, Docker, Azure) and <strong className="text-emerald-300 font-semibold">25% Frontend</strong> (<span className="text-white">Angular 16/17</span> and <span className="text-white">React 18</span> with TypeScript) ratio, allowing me to build robust distributed backends while smoothly integrating and testing full-stack client interactions.
                </p>
                <p>
                  <strong className="text-emerald-400">Open to Any Domain:</strong> While my recent work includes high-security fintech platforms, my distributed backend skillset is domain-agnostic — readily applied to <span className="text-slate-200">SaaS, Healthcare, E-Commerce, Logistics, Automotive, or Cloud Platforms</span>.
                </p>
              </div>

              {/* Quick verification points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 mt-6 border-t border-white/5 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>75% .NET 8/10 Backend • 25% Angular & React</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Open to Any Industry Domain</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>8+ Microservices via YARP & Nginx</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>80%+ Unit Test Coverage with NUnit</span>
                </div>
              </div>

            </div>

            {/* Visual 75% / 25% Ratio Card */}
            <div className="glass-card rounded-2xl p-6 border border-cyan-500/20 bg-dark-900/90 relative">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-cyan-400" />
                  <h4 className="text-sm font-bold text-white">Full-Stack Specialization Balance</h4>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400">
                  75% / 25% SPLIT
                </span>
              </div>

              <div className="w-full h-3.5 bg-dark-950 rounded-full overflow-hidden flex p-0.5 border border-white/10 mb-4">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-500 rounded-l-full"
                  style={{ width: `${SKILL_RATIO.backendPercentage}%` }}
                />
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-r-full"
                  style={{ width: `${SKILL_RATIO.frontendPercentage}%` }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-dark-950/70 p-3.5 rounded-xl border border-cyan-500/20">
                  <span className="font-mono font-bold text-cyan-300 block mb-1">
                    75% Backend & Architecture (.NET / C#)
                  </span>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    ASP.NET Core (.NET 8/.NET 10), Web API, Microservices, YARP Gateway, EF Core, Redis, PostgreSQL, SQL Server, Docker, Azure, IIS, Windows Services.
                  </p>
                </div>
                <div className="bg-dark-950/70 p-3.5 rounded-xl border border-emerald-500/20">
                  <span className="font-mono font-bold text-emerald-300 block mb-1">
                    25% Frontend & UI Integration (Angular + React)
                  </span>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Angular 16 & 17, React 18, TypeScript, Vite, TanStack React Query, Axios, HTML5, CSS3, JavaScript.
                  </p>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Column: 4 Engineering Pillars */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            custom={2}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 grid grid-cols-1 gap-4"
          >
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={i}
                  className="glass-card glass-card-hover rounded-xl p-5 border border-white/5 relative group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-dark-850 border border-cyan-500/20 group-hover:border-cyan-400 flex items-center justify-center flex-shrink-0 transition-colors shadow-sm">
                      <Icon className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-white text-sm group-hover:text-cyan-200 transition-colors">
                          {pillar.title}
                        </h4>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">
                          {pillar.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Cross-Domain Matrix Card */}
            <div className="glass-card rounded-xl p-5 border border-emerald-500/20 bg-emerald-950/10">
              <div className="flex items-center gap-2 mb-2">
                <Globe2 className="w-4 h-4 text-emerald-400" />
                <h4 className="text-xs font-mono font-bold text-emerald-300 uppercase">
                  Proven Across Multiple Domains
                </h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                {DOMAIN_FLEXIBILITY.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {DOMAIN_FLEXIBILITY.domains.map((dom, dIdx) => (
                  <span
                    key={dIdx}
                    className="px-2 py-0.5 rounded bg-dark-900 border border-white/10 text-[10px] font-mono text-slate-300"
                    title={dom.desc}
                  >
                    {dom.name}
                  </span>
                ))}
              </div>
            </div>

          </motion.div>

        </div>

        {/* Bottom Split: Education & Spoken Languages */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Education Card */}
          <div className="glass-card rounded-xl p-6 border border-white/5 relative overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">Formal Education</h3>
                <p className="text-xs font-mono text-indigo-400">Bachelor's Degree</p>
              </div>
            </div>

            <div className="bg-dark-900/80 rounded-lg p-4 border border-white/5 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold text-slate-200 text-sm">
                    {EDUCATION_DATA.degree} in {EDUCATION_DATA.specialization}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">{EDUCATION_DATA.institution}</p>
                </div>
                <span className="text-xs font-mono font-bold text-cyan-400 px-2 py-1 rounded bg-cyan-500/10 border border-cyan-500/20">
                  {EDUCATION_DATA.score}
                </span>
              </div>
              <p className="text-[11px] font-mono text-slate-500">Graduation Year: {EDUCATION_DATA.year}</p>
            </div>
          </div>

          {/* Languages Card */}
          <div className="glass-card rounded-xl p-6 border border-white/5 relative overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Globe2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">Spoken Languages</h3>
                <p className="text-xs font-mono text-emerald-400">Multilingual Communication</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {LANGUAGES_DATA.map((lang, idx) => (
                <div key={idx} className="bg-dark-900/80 rounded-lg p-3 border border-white/5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-white text-xs">{lang.language}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[11px] text-slate-400 block line-clamp-1">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
