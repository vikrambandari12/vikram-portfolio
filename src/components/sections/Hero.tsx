import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  Phone,
  Terminal,
  CheckCircle2,
  Layers,
  Code2,
  Globe2
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../common/BrandIcons';
import { ProfileAvatar } from '../common/ProfileAvatar';
import { PERSONAL_INFO, KEY_METRICS, SKILL_RATIO } from '../../data/portfolioData';

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'architecture' | 'metrics'>('architecture');

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.typingRoles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-indigo-500/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-[350px] h-[350px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Avatar + Headline, Bio, Ratio & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Live status badge: ANY DOMAIN */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-dark-900/80 border border-cyan-500/30 text-xs font-mono backdrop-blur-md shadow-glow-cyan/20 flex-wrap"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-slate-300">4.7+ Years Experience</span>
              <span className="text-slate-600">•</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Globe2 className="w-3 h-3" />
                Available for Any Domain (.NET & Backend)
              </span>
            </motion.div>

            {/* Profile Avatar + Main Title Row */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
              {/* Photo Avatar Component */}
              <div className="flex-shrink-0">
                <ProfileAvatar size="hero" />
              </div>

              {/* Name & Animated Dynamic Role */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="space-y-1.5 flex-1"
              >
                <div className="text-xs font-mono text-cyan-400 font-semibold uppercase tracking-wider">
                  Senior Backend Developer
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
                  Hi, I'm <span className="text-gradient-cyan">{PERSONAL_INFO.name}</span>
                </h1>
                
                <div className="h-9 sm:h-11 flex items-center">
                  <span className="text-base sm:text-xl font-mono text-slate-300">
                    <span className="text-cyan-400">&gt; </span>
                    <motion.span
                      key={roleIndex}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="font-bold text-white border-b-2 border-cyan-400 pb-0.5"
                    >
                      {PERSONAL_INFO.typingRoles[roleIndex]}
                    </motion.span>
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Specialization Ratio Bar: 75% Backend (.NET) + 25% Frontend (Angular + React) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="p-4 rounded-xl bg-dark-900/90 border border-cyan-500/25 relative overflow-hidden group shadow-lg"
            >
              <div className="flex items-center justify-between mb-2 flex-wrap gap-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span className="text-xs font-mono font-bold text-slate-200">
                    Engineering Skill Distribution
                  </span>
                </div>
                <span className="text-[11px] font-mono font-semibold text-emerald-400">
                  {SKILL_RATIO.headline}
                </span>
              </div>

              {/* Progress Dual Ratio Bar */}
              <div className="w-full h-3 bg-dark-950 rounded-full overflow-hidden flex p-0.5 border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-500 rounded-l-full relative group/bar"
                  style={{ width: `${SKILL_RATIO.backendPercentage}%` }}
                  title="75% Backend (.NET Core / C# / Microservices / APIs)"
                />
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-r-full relative group/bar"
                  style={{ width: `${SKILL_RATIO.frontendPercentage}%` }}
                  title="25% Frontend (Angular 16/17 + React 18)"
                />
              </div>

              {/* Ratio Labels */}
              <div className="flex items-center justify-between mt-2 text-[11px] font-mono">
                <div className="flex items-center gap-1.5 text-cyan-300">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span><strong>75% Backend:</strong> .NET 8/10, C#, Microservices, YARP, Redis, DBs</span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span><strong>25% Frontend:</strong> Angular (16/17) & React 18</span>
                </div>
              </div>
            </motion.div>

            {/* High-impact description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm sm:text-base text-slate-300/90 leading-relaxed font-normal"
            >
              Designing and delivering scalable, secure, high-availability enterprise applications with{' '}
              <strong className="text-cyan-300 font-semibold">C#</strong>,{' '}
              <strong className="text-cyan-300 font-semibold">ASP.NET Core (.NET 8 / .NET 10)</strong>, and{' '}
              <strong className="text-cyan-300 font-semibold">microservices</strong>, paired with clean{' '}
              <strong className="text-emerald-300 font-semibold">Angular & React</strong> frontend integrations. Delivered{' '}
              <span className="text-emerald-400 font-semibold">40+ production REST APIs</span> across 8+ microservices, cut API latency by{' '}
              <span className="text-emerald-400 font-semibold">~25%</span> via Redis, and proven across digital payments, automotive, asset management, and manufacturing — <strong className="text-white font-semibold">readily adaptable to any industry domain</strong>.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <button
                onClick={() => {
                  const el = document.getElementById('projects');
                  if (el) {
                    const top = el.getBoundingClientRect().top + window.scrollY - 80;
                    window.scrollTo({ top, behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-dark-950 bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 hover:shadow-glow-cyan transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="/assets/resume/resume.pdf"
                download="Vikram_Bandari_Resume.pdf"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-dark-900/90 hover:bg-dark-800 border border-white/10 hover:border-cyan-500/50 shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                title="Download Vikram's Resume (PDF)"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>

              <button
                onClick={() => {
                  const el = document.getElementById('contact');
                  if (el) {
                    const top = el.getBoundingClientRect().top + window.scrollY - 80;
                    window.scrollTo({ top, behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl font-medium text-sm text-slate-300 hover:text-cyan-300 transition-colors"
              >
                <span>Contact Me</span>
                <ArrowRight className="w-4 h-4 text-slate-500" />
              </button>
            </motion.div>

            {/* Social & Contact Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center gap-4 pt-3 border-t border-white/5"
            >
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">Connect:</span>
              <div className="flex items-center gap-2.5">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-dark-900 border border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-dark-800 transition-all"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-dark-900 border border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-dark-800 transition-all"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="p-2 rounded-lg bg-dark-900 border border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-dark-800 transition-all"
                  aria-label="Email"
                  title={PERSONAL_INFO.email}
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="p-2 rounded-lg bg-dark-900 border border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-dark-800 transition-all"
                  aria-label="Phone"
                  title={PERSONAL_INFO.phone}
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
              <span className="text-xs text-slate-400 hidden sm:inline-block font-mono">
                {PERSONAL_INFO.location}
              </span>
            </motion.div>

          </div>

          {/* Right Column: Interactive System Terminal / Architecture Showcase */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-2xl glass-card p-1 shadow-2xl border border-cyan-500/30 overflow-hidden"
            >
              {/* Window Header */}
              <div className="bg-dark-950/90 px-4 py-3 border-b border-white/10 rounded-t-xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-[11px] text-slate-400 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                    fintech-gateway.microservice.cs
                  </span>
                </div>
                
                {/* Tab switch */}
                <div className="flex items-center bg-dark-900 rounded-md p-0.5 border border-white/5">
                  <button
                    onClick={() => setActiveTab('architecture')}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                      activeTab === 'architecture'
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Gateway.cs
                  </button>
                  <button
                    onClick={() => setActiveTab('metrics')}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                      activeTab === 'metrics'
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Telemetry
                  </button>
                </div>
              </div>

              {/* Terminal Body */}
              <div className="p-4 sm:p-5 bg-dark-950/70 font-mono text-xs text-slate-300 space-y-3">
                {activeTab === 'architecture' ? (
                  <div className="space-y-1.5 overflow-x-auto text-[11.5px] leading-relaxed">
                    <p className="text-slate-500">// Vikram Bandari - Backend API Gateway & Token Manager</p>
                    <p>
                      <span className="text-purple-400">public class</span>{' '}
                      <span className="text-cyan-300">FastagTokenEncryptionService</span> :{' '}
                      <span className="text-amber-300">IFastagSecurityHandler</span>
                    </p>
                    <p className="text-slate-400">{'{'}</p>
                    <p className="pl-4">
                      <span className="text-purple-400">private readonly</span>{' '}
                      <span className="text-amber-300">IConnectionMultiplexer</span>{' '}
                      <span className="text-slate-200">_redis;</span>
                    </p>
                    <p className="pl-4">
                      <span className="text-purple-400">private readonly</span>{' '}
                      <span className="text-amber-300">IYarpProxyEngine</span>{' '}
                      <span className="text-slate-200">_yarpGateway;</span>
                    </p>
                    <p className="pl-4 text-emerald-400/90 pt-1">
                      // 75% Backend (.NET 8/10) • 25% Angular & React Integration
                    </p>
                    <p className="pl-4">
                      <span className="text-purple-400">public async</span>{' '}
                      <span className="text-amber-300">Task&lt;ApiResponse&gt;</span>{' '}
                      <span className="text-cyan-300">ForwardEncryptedBankPayloadAsync</span>(
                    </p>
                    <p className="pl-8 text-slate-300">
                      BankRequestDto <span className="text-cyan-200">payload</span>,
                    </p>
                    <p className="pl-8 text-slate-300">
                      CancellationToken <span className="text-cyan-200">cancellationToken</span>)
                    </p>
                    <p className="pl-4 text-slate-400">{'{'}</p>
                    <p className="pl-8 text-slate-300">
                      <span className="text-purple-400">var</span> token ={' '}
                      <span className="text-purple-400">await</span> _redis.GetCachedTokenAsync();
                    </p>
                    <p className="pl-8 text-emerald-400">
                      <span className="text-purple-400">return await</span> _yarpGateway.SendSecureAsync(payload, token);
                    </p>
                    <p className="pl-4 text-slate-400">{'}'}</p>
                    <p className="text-slate-400">{'}'}</p>
                  </div>
                ) : (
                  <div className="space-y-3 py-1">
                    <div className="flex items-center justify-between pb-2 border-b border-white/5">
                      <span className="text-slate-400 text-xs">YARP Reverse Proxy Status</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                        ACTIVE • HEALTHY
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-slate-400">Backend System Share</span>
                          <span className="text-cyan-300 font-bold">75% (.NET 8/10, C#)</span>
                        </div>
                        <div className="w-full bg-dark-800 rounded-full h-1.5">
                          <div className="bg-gradient-to-r from-cyan-500 to-indigo-500 h-1.5 rounded-full w-[75%]" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-slate-400">Frontend Client Integration</span>
                          <span className="text-emerald-300 font-bold">25% (Angular + React)</span>
                        </div>
                        <div className="w-full bg-dark-800 rounded-full h-1.5">
                          <div className="bg-gradient-to-r from-emerald-400 to-teal-400 h-1.5 rounded-full w-[25%]" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-slate-400">Redis Cache Hit Ratio</span>
                          <span className="text-cyan-300 font-bold">96.4%</span>
                        </div>
                        <div className="w-full bg-dark-800 rounded-full h-1.5">
                          <div className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-1.5 rounded-full w-[96.4%]" />
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 text-[11px] text-slate-400 flex items-center justify-between">
                      <span className="flex items-center gap-1 text-slate-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        8+ Microservices Online
                      </span>
                      <span className="text-emerald-400 font-bold">Open to Any Domain</span>
                    </div>
                  </div>
                )}

                {/* Profile Snapshot / Quick Badge */}
                <div className="pt-3 mt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center font-bold text-xs text-white">
                      VB
                    </div>
                    <div>
                      <p className="font-semibold text-slate-200">Vikram Bandari</p>
                      <p className="text-[10px] text-slate-400">75% .NET • 25% Angular & React</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-emerald-400 font-semibold font-mono">40+ APIs</span>
                    <span className="text-slate-500 block text-[10px]">Production Deployed</span>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

        </div>

        {/* Hero Bottom Metric Cards Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mt-16"
        >
          {KEY_METRICS.map((metric, i) => (
            <div
              key={i}
              className="glass-card glass-card-hover rounded-xl p-3.5 border border-white/5 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-500/5 rounded-full blur-xl group-hover:bg-cyan-500/10 transition-colors" />
              <div className="flex items-center justify-between mb-1">
                <span className="text-2xl sm:text-3xl font-extrabold font-mono text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                  {metric.value}
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {metric.change}
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-300 line-clamp-1">{metric.label}</p>
              <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-tight">
                {metric.description}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
