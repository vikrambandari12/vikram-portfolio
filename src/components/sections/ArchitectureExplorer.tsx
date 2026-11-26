import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  ArrowRight,
  ArrowDown,
  ShieldCheck,
  Server,
  Database,
  Play,
  RotateCcw,
  CheckCircle2,
  Cpu,
  Network,
  Workflow,
  Lock,
  Activity,
  Gauge,
  Sparkles
} from 'lucide-react';
import { ARCHITECTURE_NODES } from '../../data/portfolioData';
import type { ArchitectureNode } from '../../types';

interface NodeSpecs {
  responsibilities: string[];
  securityHighlights: string[];
  protocol: string;
  latency: string;
  reliability: string;
  badge: string;
}

const NODE_SPECS_MAP: Record<string, NodeSpecs> = {
  'client-apps': {
    responsibilities: [
      'Reactive state management via TanStack Query & optimistic UI updates',
      'Client-side payload encryption prior to network dispatch',
      'Centralized Bearer Token injection & transparent background renewal',
      'Responsive multi-tenant interfaces across 4+ web portals & mobile'
    ],
    securityHighlights: [
      'Zero secret exposure (no API credentials or private keys in client code)',
      'Strict Content Security Policy (CSP) & cross-site scripting sanitization',
      'Tamper-evident client correlation ID generation for every request'
    ],
    protocol: 'HTTPS / REST / WebSocket',
    latency: 'Sub-50ms UI response',
    reliability: '99.98% Uptime',
    badge: 'Presentation Tier'
  },
  'yarp-gateway': {
    responsibilities: [
      'Intelligent reverse proxy routing across 8+ enterprise .NET microservices',
      'Token bucket distributed rate-limiting & IP throttling per tenant',
      'SSL/TLS termination & HTTP/2 to internal cluster proxying',
      'Active distributed health check probes & automated microservice failover'
    ],
    securityHighlights: [
      'Zero-trust network perimeter with strict request size filtering',
      'DDoS mitigation & automated rogue client connection dropping',
      'Centralized CORS policy enforcement across all consuming clients'
    ],
    protocol: 'HTTP/2 & Reverse Proxy',
    latency: '< 2ms Gateway Overhead',
    reliability: '100% Zero-Downtime Routing',
    badge: 'Reverse Proxy & Ingress'
  },
  'custom-middleware': {
    responsibilities: [
      'Stateless OAuth 2.0 & JWT claims validation before reaching domain logic',
      'Cryptographic AES-256 / RSA payload decryption & bank parameter unpacking',
      'Unified correlation ID propagation across distributed async execution hops',
      'Structured request/response audit logging to persistent database tables'
    ],
    securityHighlights: [
      'Role-Based Access Control (RBAC) authorization gates',
      'HMAC request integrity hashing ensuring tamper-proof payloads',
      'Automatic PII masking (card numbers, passwords) prior to audit logging'
    ],
    protocol: 'ASP.NET Core Pipeline',
    latency: '< 1ms Execution Time',
    reliability: '100% Request Interception',
    badge: 'Security & Telemetry Pipeline'
  },
  'microservices-cluster': {
    responsibilities: [
      'Maker-Checker dual authorization governance for high-value financial actions',
      'P2P lending marketplace bid allocation & automated borrower onboarding',
      'Dedicated FASTag bank integration layer with intricate parameter matrix mapping',
      'Background worker jobs converted to resilient Windows Services'
    ],
    securityHighlights: [
      'Domain-Driven Design (DDD) with strict SOLID architectural isolation',
      'Idempotency key enforcement preventing duplicate financial transactions',
      'Hardware-level cryptographic key management & secret vault isolation'
    ],
    protocol: 'C# / .NET 8 & .NET 10',
    latency: '15-35ms Business Logic Execution',
    reliability: 'High Availability Multi-Instance',
    badge: 'Core Business Logic Tier'
  },
  'data-caching': {
    responsibilities: [
      'Sub-millisecond token lookup & session management in Redis distributed cache',
      'ACID-compliant transactional ledger operations in PostgreSQL & SQL Server',
      'Dual-tier ORM strategy (EF Core for expressiveness + ADO.NET for high-throughput queries)',
      'Automated database indexing and partitioned audit trail storage'
    ],
    securityHighlights: [
      'Data encryption at rest (AES-256) and TLS encryption in transit',
      'Connection pooling with strict multi-tenant schema isolation',
      'Automated daily transaction log shipping and point-in-time recovery'
    ],
    protocol: 'TCP / PostgreSQL & Redis RESP',
    latency: '4ms Redis / 12ms DB Commits',
    reliability: '99.99% ACID Persistence',
    badge: 'High-Throughput Persistence'
  }
};

export const ArchitectureExplorer: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode>(ARCHITECTURE_NODES[1]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simStep, setSimStep] = useState(0);

  const stepsLog = [
    { text: "1. Client Web/Mobile app dispatches encrypted request with JWT Bearer Token", status: "SENT", tier: "Client Tier", latency: "0ms" },
    { text: "2. YARP API Gateway matches route, enforces rate-limiting & reverse proxies to internal cluster", status: "ROUTED", tier: "Ingress Gateway", latency: "+1.8ms" },
    { text: "3. Custom ASP.NET Middleware validates OAuth claims, decrypts bank payload & logs audit trail", status: "AUTH_OK", tier: "Middleware Pipeline", latency: "+0.9ms" },
    { text: "4. Microservice executes maker-checker domain logic & invokes internal domain handlers", status: "EXECUTED", tier: "Microservices", latency: "+18.2ms" },
    { text: "5. Redis distributed cache hits token key (4ms) & PostgreSQL commits transaction", status: "PERSISTED", tier: "Persistence Layer", latency: "+4.1ms" },
    { text: "6. HTTP 200 OK dispatched to client with tamper-evident audit ID (~25% latency improvement)", status: "COMPLETED", tier: "Client Response", latency: "25.0ms Total" }
  ];

  const handleSimulate = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setSimStep(1);

    const interval = setInterval(() => {
      setSimStep((prev) => {
        if (prev >= 6) {
          clearInterval(interval);
          setTimeout(() => setIsSimulating(false), 3000);
          return 6;
        }
        return prev + 1;
      });
    }, 700);
  };

  const getNodeIcon = (type: ArchitectureNode['type']) => {
    switch (type) {
      case 'client': return Network;
      case 'gateway': return Layers;
      case 'middleware': return ShieldCheck;
      case 'service': return Server;
      case 'data': return Database;
      default: return Cpu;
    }
  };

  const currentSpecs = NODE_SPECS_MAP[selectedNode.id] || {
    responsibilities: [
      'High-throughput microservices architecture with clean separation of concerns',
      'Configured with enterprise security hardening and compliance validation',
      'Engineered for maximum horizontal scalability and zero downtime'
    ],
    securityHighlights: [
      'Stateless authentication and encrypted communication',
      'Strict input validation and tamper-evident audit trails'
    ],
    protocol: 'REST / HTTP/2',
    latency: '< 20ms',
    reliability: '99.99%',
    badge: 'Enterprise Architecture'
  };

  return (
    <section id="architecture" className="py-24 relative overflow-hidden bg-dark-900/80 border-t border-white/5">
      {/* Background glow effects */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <Workflow className="w-3.5 h-3.5" />
            <span>INTERACTIVE SYSTEM ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Fintech Microservices & <span className="text-gradient-cyan">API Gateway Blueprint</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            Explore how high-concurrency requests flow smoothly from client portals through YARP Gateway, custom security middleware, and Redis-cached persistence.
          </p>
        </motion.div>

        {/* Interactive Pipeline Diagram */}
        <div className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <span className="text-xs font-mono text-slate-400 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
              SYSTEM PIPELINE FLOW (Select a tier to inspect details)
            </span>

            {/* Simulation Trigger */}
            <button
              onClick={handleSimulate}
              disabled={isSimulating}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold font-mono transition-all duration-300 ${
                isSimulating
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 cursor-wait shadow-glow-cyan'
                  : 'bg-gradient-to-r from-cyan-400 to-indigo-500 text-dark-950 hover:shadow-glow-cyan hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {isSimulating ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                  <span>Simulating Request (Step {simStep}/6)...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Simulate End-to-End Request</span>
                </>
              )}
            </button>
          </div>

          {/* Node Track with Animated Flowing Connection Lines */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 relative">
            {ARCHITECTURE_NODES.map((node, index) => {
              const Icon = getNodeIcon(node.type);
              const isSelected = selectedNode.id === node.id;
              const isStepActive = isSimulating && simStep >= index + 1;
              const isCurrentSimStep = isSimulating && simStep === index + 1;

              return (
                <div key={node.id} className="relative">
                  <button
                    onClick={() => setSelectedNode(node)}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 relative border group ${
                      isSelected
                        ? 'bg-dark-800/90 border-cyan-400 shadow-glow-cyan/30 -translate-y-1'
                        : isStepActive
                        ? 'bg-dark-800/70 border-emerald-400/70 shadow-sm'
                        : 'bg-dark-850/60 hover:bg-dark-800/60 border-white/5 hover:border-cyan-500/30 hover:-translate-y-0.5'
                    }`}
                  >
                    {/* Active simulated step highlight */}
                    {isCurrentSimStep && (
                      <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-t-xl animate-pulse" />
                    )}

                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-transform group-hover:scale-105 ${
                        isSelected
                          ? 'bg-cyan-500/20 text-cyan-300 ring-2 ring-cyan-400/30'
                          : isStepActive
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-dark-750 text-slate-400 group-hover:text-cyan-300'
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-400">
                        Tier 0{index + 1}
                      </span>
                    </div>

                    <h4 className="text-xs font-bold text-white mb-0.5 tracking-tight line-clamp-1 group-hover:text-cyan-200 transition-colors">
                      {node.title}
                    </h4>
                    <p className="text-[11px] font-mono text-cyan-400 line-clamp-1">
                      {node.subtitle}
                    </p>

                    <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                      <span>{node.type.toUpperCase()}</span>
                      {isSelected ? (
                        <span className="text-cyan-400 flex items-center gap-1 font-bold">
                          ACTIVE <CheckCircle2 className="w-3 h-3" />
                        </span>
                      ) : isStepActive ? (
                        <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                          PASSED <CheckCircle2 className="w-3 h-3" />
                        </span>
                      ) : (
                        <span className="text-slate-500 group-hover:text-cyan-400 transition-colors">
                          Inspect &rarr;
                        </span>
                      )}
                    </div>
                  </button>

                  {/* Animated and movable directional arrow indicating workflow */}
                  {index < ARCHITECTURE_NODES.length - 1 && (
                    <>
                      {/* Desktop horizontal flow arrow */}
                      <div className="hidden lg:flex items-center justify-center absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
                        <motion.div
                          animate={{
                            x: [0, 5, 0],
                            opacity: isStepActive ? [0.9, 1, 0.9] : [0.6, 1, 0.6]
                          }}
                          transition={{
                            duration: isStepActive ? 0.7 : 1.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className={`w-7 h-7 rounded-full flex items-center justify-center border shadow-md transition-all ${
                            isStepActive
                              ? 'bg-emerald-950/90 border-emerald-400 text-emerald-300 shadow-glow-cyan scale-110'
                              : 'bg-dark-900/90 border-cyan-500/30 text-cyan-400'
                          }`}
                        >
                          <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                        </motion.div>
                      </div>

                      {/* Mobile & tablet vertical flow arrow between stacked cards */}
                      <div className="flex lg:hidden items-center justify-center py-2 text-slate-500">
                        <motion.div
                          animate={{ y: [0, 4, 0] }}
                          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                          className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                            isStepActive
                              ? 'bg-emerald-950/80 border-emerald-400 text-emerald-400'
                              : 'bg-dark-900 border-white/10 text-cyan-400'
                          }`}
                        >
                          <ArrowDown className="w-3 h-3 stroke-[2.5]" />
                        </motion.div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Node Deep Dive: Visual Architecture & Telemetry Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: Node Overview & Specification */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-6 border border-white/10 flex flex-col justify-between hover:border-cyan-500/30 transition-all shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-xs flex items-center gap-1.5 font-semibold">
                  <Sparkles className="w-3 h-3" />
                  {currentSpecs.badge.toUpperCase()}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {selectedNode.id}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-1">
                {selectedNode.title}
              </h3>
              <p className="text-xs font-mono text-cyan-400 mb-4">
                {selectedNode.subtitle}
              </p>

              <p className="text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                {selectedNode.description}
              </p>

              {/* Architectural Key Performance Indicators */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-3 rounded-xl bg-dark-950/70 border border-white/5">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block flex items-center gap-1">
                    <Activity className="w-3 h-3 text-cyan-400" />
                    Latency Profile
                  </span>
                  <p className="text-xs font-semibold text-cyan-300 font-mono mt-1">
                    {currentSpecs.latency}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-dark-950/70 border border-white/5">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block flex items-center gap-1">
                    <Gauge className="w-3 h-3 text-emerald-400" />
                    Target Reliability
                  </span>
                  <p className="text-xs font-semibold text-emerald-400 font-mono mt-1">
                    {currentSpecs.reliability}
                  </p>
                </div>
              </div>

              {/* Technologies */}
              <div className="space-y-3 pt-4 border-t border-white/5">
                <div>
                  <span className="text-xs font-mono text-slate-500 block uppercase">Runtime & Technology:</span>
                  <p className="text-xs font-medium text-slate-200 mt-1">{selectedNode.tech}</p>
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-500 block uppercase">Production Impact:</span>
                  <p className="text-xs font-semibold text-emerald-400 font-mono mt-1">{selectedNode.metrics}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                RBI & Bank Security Hardened
              </span>
              <span className="font-mono text-cyan-400 font-semibold">{currentSpecs.protocol}</span>
            </div>
          </div>

          {/* Right Column: Visual Architecture Inspector & Live Flow Telemetry */}
          <div className="lg:col-span-7 rounded-2xl glass-card border border-white/10 overflow-hidden flex flex-col shadow-xl">
            {/* Header Bar */}
            <div className="bg-dark-950 px-5 py-3.5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="font-mono text-xs text-white font-semibold flex items-center gap-2">
                  <Workflow className="w-3.5 h-3.5 text-cyan-400" />
                  ARCHITECTURAL CAPABILITIES & SECURITY AUDIT
                </span>
              </div>
              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                PROD-ACTIVE
              </span>
            </div>

            {/* Content Area */}
            <div className="p-6 bg-dark-950/60 flex-1 flex flex-col justify-between space-y-6">
              
              {/* Architectural Responsibilities */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  Primary Architectural Responsibilities
                </h4>
                <div className="space-y-2.5">
                  {currentSpecs.responsibilities.map((resp, rIdx) => (
                    <div
                      key={rIdx}
                      className="p-3 rounded-xl bg-dark-900/80 border border-white/5 hover:border-cyan-500/30 transition-all flex items-start gap-3"
                    >
                      <div className="w-5 h-5 rounded-md bg-cyan-500/10 text-cyan-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs text-slate-300 leading-relaxed font-normal">
                        {resp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Security & Resilience Highlights */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <Lock className="w-3 h-3 text-cyan-400" />
                  Security & Fault Resilience Highlights
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentSpecs.securityHighlights.map((sec, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 flex items-start gap-2.5"
                    >
                      <ShieldCheck className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-300 leading-relaxed">
                        {sec}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Simulation Trace Stream (Appears dynamically during simulation) */}
              <AnimatePresence>
                {isSimulating && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="pt-4 border-t border-white/10 space-y-2 overflow-hidden"
                  >
                    <div className="text-xs font-mono text-cyan-300 font-bold flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                        LIVE END-TO-END TELEMETRY STREAM
                      </span>
                      <span className="text-emerald-400 text-[10px]">
                        STEP {simStep} OF 6
                      </span>
                    </div>
                    <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                      {stepsLog.slice(0, simStep).map((log, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="text-xs font-mono flex items-start justify-between gap-3 text-slate-300 bg-dark-900/90 p-2.5 rounded-lg border border-cyan-500/20"
                        >
                          <div className="flex items-start gap-2">
                            <span className="text-cyan-400 font-bold">[{log.tier}]</span>
                            <span className="text-slate-300">{log.text}</span>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className="text-[10px] text-slate-500">{log.latency}</span>
                            <span className="text-emerald-400 font-bold text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                              {log.status}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
