'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Settings, Plus, Sparkles, Send, Mail, Edit3, MessageSquare, CheckCircle, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WorkflowNode {
  id: string;
  type: 'trigger' | 'action' | 'ai' | 'condition';
  title: string;
  subtitle: string;
  status: 'idle' | 'running' | 'success' | 'failed';
  icon: any;
  config: Record<string, string>;
}

export function CanvasWorkflow() {
  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [selectedNode, setSelectedNode] = useState<string | null>('node-3');

  const nodes: WorkflowNode[] = [
    {
      id: 'node-1',
      type: 'trigger',
      title: 'Email Trigger',
      subtitle: 'IMAP • New Lead Received',
      status: 'idle',
      icon: Mail,
      config: { Folder: 'INBOX', Query: 'subject:"request info"', Limit: '1 req/sec' }
    },
    {
      id: 'node-2',
      type: 'action',
      title: 'Filter & Edit Fields',
      subtitle: 'Extraction • Clean Lead JSON',
      status: 'idle',
      icon: Edit3,
      config: { Map: 'email -> company_name', Format: 'PascalCase', Validation: 'Strict' }
    },
    {
      id: 'node-3',
      type: 'ai',
      title: 'Aether AI Agent',
      subtitle: 'Cognitive • Deep Reasoning',
      status: 'idle',
      icon: Sparkles,
      config: { Model: 'aether-3.5-pro', Prompt: 'Verify company size & route', Temperature: '0.15' }
    },
    {
      id: 'node-4',
      type: 'action',
      title: 'Telegram Dispatch',
      subtitle: 'API • Send Alert',
      status: 'idle',
      icon: MessageSquare,
      config: { Channel: '#internal-alerts', Template: 'New high-tier lead!', Priority: 'High' }
    },
  ];

  const handleSimulate = () => {
    if (isRunning) return;
    setIsRunning(true);
    setActiveStep(0);
  };

  useEffect(() => {
    if (isRunning && activeStep !== null) {
      if (activeStep < nodes.length) {
        const timer = setTimeout(() => {
          setActiveStep(prev => (prev !== null ? prev + 1 : null));
        }, 1200);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => {
          setIsRunning(false);
          setActiveStep(null);
        }, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [isRunning, activeStep]);

  const currentSelected = nodes.find(n => n.id === selectedNode) || nodes[2];

  return (
    <section className="py-24 bg-surface/20 border-y border-surface/50 relative overflow-hidden">
      {/* Visual Tech grid backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono mb-4 text-primary-dark">
            <Settings className="w-3.5 h-3.5 animate-spin-slow text-primary" />
            Build Logic at Scale
          </div>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4 text-secondary-dark">
            Infinite Visual Canvas
          </h2>
          <p className="text-lg text-secondary-dark/70">
            Design, deploy, and monitor sophisticated multi-agent pipelines with our drag-and-drop workflow system.
          </p>
        </div>

        {/* Master Editor Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-card border border-surface rounded-3xl overflow-hidden shadow-2xl h-[700px] lg:h-[620px]">
          
          {/* Left Panel - Workspace Hierarchy (3 cols) */}
          <div className="lg:col-span-3 border-r border-surface/80 flex flex-col justify-between p-6 bg-surface/10">
            <div>
              <h3 className="font-heading font-bold text-lg text-secondary-dark mb-4">Pipeline Blocks</h3>
              <p className="text-xs text-secondary-dark/60 mb-6 font-sans">
                Drag or toggle blocks directly to inject them into the active running execution path.
              </p>

              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-card border border-surface/80 flex items-center justify-between group cursor-pointer hover:border-primary/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500"><Mail className="w-4 h-4" /></div>
                    <span className="text-sm font-medium text-secondary-dark">Webhook Trigger</span>
                  </div>
                  <Plus className="w-4 h-4 text-secondary-dark/40 group-hover:text-primary transition-colors" />
                </div>
                <div className="p-3 rounded-xl bg-card border border-surface/80 flex items-center justify-between group cursor-pointer hover:border-primary/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary-dark"><Sparkles className="w-4 h-4" /></div>
                    <span className="text-sm font-medium text-secondary-dark">Cognitive Prompt</span>
                  </div>
                  <Plus className="w-4 h-4 text-secondary-dark/40 group-hover:text-primary transition-colors" />
                </div>
                <div className="p-3 rounded-xl bg-card border border-surface/80 flex items-center justify-between group cursor-pointer hover:border-primary/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500"><Send className="w-4 h-4" /></div>
                    <span className="text-sm font-medium text-secondary-dark">API Webhook</span>
                  </div>
                  <Plus className="w-4 h-4 text-secondary-dark/40 group-hover:text-primary transition-colors" />
                </div>
              </div>
            </div>

            {/* Run Button */}
            <div className="pt-6 border-t border-surface/50">
              <button
                onClick={handleSimulate}
                disabled={isRunning}
                className={cn(
                  "w-full py-3.5 px-4 rounded-xl font-heading font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md",
                  isRunning 
                    ? "bg-surface text-secondary-dark/40 cursor-not-allowed" 
                    : "bg-primary text-[#172B36] hover:bg-primary/90 hover:scale-[1.02] active:scale-95"
                )}
              >
                {isRunning ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-primary-dark" />
                    Executing Pipeline...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current text-primary-dark" />
                    Simulate Workflow
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Central Canvas Workspace (6 cols) */}
          <div className="lg:col-span-6 relative flex flex-col justify-center items-center p-8 bg-[radial-gradient(ellipse_at_center,rgba(17,76,90,0.02)_0%,transparent_70%)]">
            
            {/* Visual background grid pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:16px_16px]" />

            <div className="w-full max-w-md flex flex-col gap-8 relative z-10">
              {nodes.map((node, idx) => {
                const isStepActive = isRunning && activeStep === idx;
                const isStepCompleted = isRunning && activeStep !== null && activeStep > idx;
                const isNodeSelected = selectedNode === node.id;
                const NodeIcon = node.icon;

                return (
                  <div key={node.id} className="relative">
                    {/* Node Connection Line */}
                    {idx < nodes.length - 1 && (
                      <div className="absolute left-7 top-14 w-0.5 h-12 bg-surface/60 -z-10 overflow-hidden">
                        {/* Laser pulse line running down during execution */}
                        {isStepActive && (
                          <motion.div
                            initial={{ y: '-100%' }}
                            animate={{ y: '100%' }}
                            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                            className="w-full h-1/2 bg-gradient-to-b from-transparent via-primary to-transparent"
                          />
                        )}
                      </div>
                    )}

                    {/* Node Box */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelectedNode(node.id)}
                      className={cn(
                        "w-full p-4 rounded-2xl border-2 bg-card/90 backdrop-blur-sm shadow-sm cursor-pointer transition-all duration-300 flex items-center justify-between",
                        isNodeSelected ? "border-primary shadow-lg ring-1 ring-primary/20" : "border-surface hover:border-surface/80",
                        isStepActive && "border-primary bg-primary/5 ring-4 ring-primary/10 scale-105",
                        isStepCompleted && "border-emerald-500/40 bg-emerald-500/[0.01]"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                          isStepActive ? "bg-primary text-secondary-dark animate-pulse" : 
                          isStepCompleted ? "bg-emerald-500/20 text-emerald-600" :
                          isNodeSelected ? "bg-primary/20 text-primary-dark" : "bg-surface text-secondary-dark/60"
                        )}>
                          {isStepCompleted ? <CheckCircle className="w-5 h-5" /> : <NodeIcon className="w-5 h-5" />}
                        </div>
                        <div className="text-left">
                          <h4 className="font-heading font-bold text-sm text-secondary-dark">{node.title}</h4>
                          <p className="text-xs text-secondary-dark/60 font-mono mt-0.5">{node.subtitle}</p>
                        </div>
                      </div>

                      {/* Right indicator dots or active wave */}
                      {isStepActive && (
                        <span className="flex h-2.5 w-2.5 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                        </span>
                      )}
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Panel - Settings Inspector (3 cols) */}
          <div className="lg:col-span-3 border-l border-surface/80 p-6 flex flex-col justify-between bg-surface/10">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-surface/50 mb-6">
                <span className="font-heading font-bold text-xs uppercase tracking-wider text-secondary-dark/60">Node Inspector</span>
                <span className="px-2 py-0.5 text-[10px] font-mono bg-surface rounded-full text-secondary-dark/70">Properties</span>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-heading font-semibold text-sm text-secondary-dark mb-1">{currentSelected.title}</h4>
                  <p className="text-xs text-secondary-dark/55 font-mono">{currentSelected.subtitle}</p>
                </div>

                <div className="space-y-4">
                  {Object.entries(currentSelected.config).map(([key, val]) => (
                    <div key={key} className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-secondary-dark/50">{key}</label>
                      <div className="px-3 py-2 bg-card border border-surface/85 rounded-lg text-xs font-mono text-secondary-dark/80">
                        {val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-[11px] text-secondary-dark/50 leading-relaxed font-sans pt-6 border-t border-surface/50 flex gap-2 items-start">
              <Sparkles className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
              <span>AetherAI workflow nodes use sandbox isolated threads for extreme safety compliance.</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
