import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Layers,
  ArrowRight,
  ShieldCheck,
  Server,
  Database,
  Play,
  RotateCcw,
  CheckCircle2,
  Code2,
  Cpu,
  Network,
  Workflow
} from 'lucide-react';
import { ARCHITECTURE_NODES } from '../../data/portfolioData';
import type { ArchitectureNode } from '../../types';

export const ArchitectureExplorer: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode>(ARCHITECTURE_NODES[1]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simStep, setSimStep] = useState(0);

  const stepsLog = [
    { text: "1. Client Web/Mobile app dispatches encrypted request with JWT Bearer Token", status: "SENT" },
    { text: "2. YARP API Gateway matches route, enforces rate-limiting & reverse proxies to internal cluster", status: "ROUTED" },
    { text: "3. Custom ASP.NET Middleware validates OAuth claims, decrypts bank payload & logs audit trail", status: "AUTH_OK" },
    { text: "4. Microservice executes maker-checker domain logic & invokes internal domain handlers", status: "EXECUTED" },
    { text: "5. Redis distributed cache hits token key (4ms) & PostgreSQL commits transaction", status: "PERSISTED" },
    { text: "6. HTTP 200 OK dispatched to client with tamper-evident audit ID (~25% latency improvement)", status: "COMPLETED" }
  ];

  const handleSimulate = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setSimStep(1);

    const interval = setInterval(() => {
      setSimStep((prev) => {
        if (prev >= 6) {
          clearInterval(interval);
          setTimeout(() => setIsSimulating(false), 2000);
          return 6;
        }
        return prev + 1;
      });
    }, 600);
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
            Click on any architectural node to inspect how high-concurrency requests flow from client portals through YARP Gateway, custom security middleware, and Redis-cached persistence.
          </p>
        </motion.div>

        {/* Interactive Pipeline Diagram */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              SYSTEM PIPELINE FLOW (Click a node to inspect)
            </span>

            {/* Simulation Trigger */}
            <button
              onClick={handleSimulate}
              disabled={isSimulating}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all ${
                isSimulating
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 cursor-wait'
                  : 'bg-gradient-to-r from-cyan-400 to-indigo-400 text-dark-950 hover:shadow-glow-cyan transform hover:scale-[1.02]'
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

          {/* Node Track */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 relative">
            {ARCHITECTURE_NODES.map((node, index) => {
              const Icon = getNodeIcon(node.type);
              const isSelected = selectedNode.id === node.id;
              const isStepActive = isSimulating && simStep >= index + 1;

              return (
                <div key={node.id} className="relative">
                  <button
                    onClick={() => setSelectedNode(node)}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 relative border ${
                      isSelected
                        ? 'bg-dark-800/90 border-cyan-400 shadow-glow-cyan/30'
                        : isStepActive
                        ? 'bg-dark-800/60 border-emerald-400/60'
                        : 'bg-dark-850/60 hover:bg-dark-800/50 border-white/5 hover:border-white/20'
                    }`}
                  >
                    {isStepActive && (
                      <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-t-xl" />
                    )}

                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        isSelected
                          ? 'bg-cyan-500/20 text-cyan-300'
                          : 'bg-dark-750 text-slate-400'
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">
                        Tier 0{index + 1}
                      </span>
                    </div>

                    <h4 className="text-xs font-bold text-white mb-0.5 tracking-tight line-clamp-1">
                      {node.title}
                    </h4>
                    <p className="text-[11px] font-mono text-cyan-400 line-clamp-1">
                      {node.subtitle}
                    </p>

                    <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                      <span>{node.type.toUpperCase()}</span>
                      {isSelected && (
                        <span className="text-cyan-400 flex items-center gap-1 font-bold">
                          ACTIVE <CheckCircle2 className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  </button>

                  {index < ARCHITECTURE_NODES.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-slate-600">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Node Deep Dive & Code Terminal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Node Details Card */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-6 border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-xs">
                  {selectedNode.type.toUpperCase()} SPECIFICATION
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

              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {selectedNode.description}
              </p>

              <div className="space-y-3 pt-4 border-t border-white/5">
                <div>
                  <span className="text-xs font-mono text-slate-500 block uppercase">Tech Stack:</span>
                  <p className="text-xs font-medium text-slate-200 mt-0.5">{selectedNode.tech}</p>
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-500 block uppercase">Production Impact / Metrics:</span>
                  <p className="text-xs font-semibold text-emerald-400 font-mono mt-0.5">{selectedNode.metrics}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                RBI & Bank Security Hardened
              </span>
              <span className="font-mono text-cyan-400">.NET 8 / .NET 10</span>
            </div>
          </div>

          {/* Node Code / Telemetry Terminal */}
          <div className="lg:col-span-7 rounded-2xl glass-card border border-white/10 overflow-hidden flex flex-col">
            <div className="bg-dark-950 px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-mono text-xs text-slate-400 flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                  {selectedNode.id}-implementation.cs
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-500">C# / ASP.NET Core</span>
            </div>

            <div className="p-5 bg-dark-950/80 flex-1 font-mono text-xs text-slate-300 overflow-x-auto">
              <pre className="text-slate-300 leading-relaxed font-mono">
                <code>{selectedNode.codeSnippet || `// Architecture implementation for ${selectedNode.title}`}</code>
              </pre>

              {/* Live Simulation Stream Display */}
              {isSimulating && (
                <div className="mt-6 pt-4 border-t border-white/10 space-y-2">
                  <div className="text-[11px] font-mono text-cyan-400 font-bold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    LIVE TELEMETRY TRACE:
                  </div>
                  {stepsLog.slice(0, simStep).map((log, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-[11px] font-mono flex items-start justify-between gap-2 text-slate-300 bg-dark-900/60 p-2 rounded border border-white/5"
                    >
                      <span>{log.text}</span>
                      <span className="text-emerald-400 font-bold flex-shrink-0">[{log.status}]</span>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
