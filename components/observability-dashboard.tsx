'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Activity, ShieldAlert, Cpu, CheckCircle2, TrendingUp, Sliders, RefreshCw, BarChart2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ObservabilityDashboard() {
  const [systemLoad, setSystemLoad] = useState(34);
  const [slaUptime, setSlaUptime] = useState(99.98);
  const [tokenThroughput, setTokenThroughput] = useState(345);
  const [activeNodes, setActiveNodes] = useState(115);
  const [isSyncing, setIsSyncing] = useState(false);

  // Auto fluctuating metrics for authentic dashboard feel
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemLoad(prev => {
        const offset = Math.floor(Math.random() * 5) - 2;
        const next = prev + offset;
        return Math.max(15, Math.min(85, next));
      });
      setTokenThroughput(prev => {
        const offset = Math.floor(Math.random() * 9) - 4;
        const next = prev + offset;
        return Math.max(280, Math.min(420, next));
      });
      setActiveNodes(prev => {
        if (Math.random() > 0.8) {
          const offset = Math.floor(Math.random() * 3) - 1;
          return Math.max(105, Math.min(130, prev + offset));
        }
        return prev;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const triggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setSlaUptime(99.99);
    }, 1200);
  };

  // Standard static vector data for dynamic line representation
  const sparklinePoints = [15, 24, 18, 35, 28, 45, 38, 55, 42, 62, 58, 74, 82];

  return (
    <section className="py-24 bg-card/40 relative">
      <div className="absolute inset-0 bg-[radial-gradient(rgba(17,76,90,0.03)_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-xs font-mono mb-4 text-accent">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              Product Observability Engine
            </div>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4 text-secondary-dark">
              Optimized for Performance
            </h2>
            <p className="text-lg text-secondary-dark/70 max-w-2xl">
              Monitor every neural execution pulse in real-time. AetherAI provides pinpoint accuracy telemetry, instant SLA responses, and token analytics.
            </p>
          </div>

          <button
            onClick={triggerSync}
            disabled={isSyncing}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-surface bg-card shadow-sm hover:bg-surface/50 text-xs font-mono font-bold text-secondary-dark transition-all cursor-pointer select-none"
          >
            <RefreshCw className={cn("w-3.5 h-3.5 text-primary", isSyncing && "animate-spin")} />
            {isSyncing ? "Refreshing Nodes..." : "Sync Live Node Grid"}
          </button>
        </div>

        {/* Master Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1: Live System Load */}
          <div className="bg-card border border-surface rounded-3xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <span className="font-heading font-bold text-sm text-secondary-dark">System Load</span>
                </div>
                <span className="text-xs font-mono text-emerald-500 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">ACTIVE</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-4xl font-bold text-secondary-dark">{systemLoad}%</span>
                  <span className="text-xs text-secondary-dark/60">Active CPU Processing</span>
                </div>

                {/* Progress bar */}
                <div className="h-2 w-full bg-surface rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: `${systemLoad}%` }}
                    transition={{ type: 'spring', stiffness: 80, damping: 15 }}
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                  />
                </div>
              </div>
            </div>

            {/* Slider control to interact with the metric */}
            <div className="pt-6 border-t border-surface/50 mt-6 flex items-center gap-4">
              <Sliders className="w-4 h-4 text-secondary-dark/40" />
              <input 
                type="range" 
                min="10" 
                max="90" 
                value={systemLoad} 
                onChange={(e) => setSystemLoad(parseInt(e.target.value))}
                className="w-full accent-primary bg-surface h-1 rounded-full cursor-pointer"
              />
              <span className="text-[10px] font-mono text-secondary-dark/50 shrink-0">Tweak Load</span>
            </div>
          </div>

          {/* Card 2: SLA Response Rate */}
          <div className="bg-card border border-surface rounded-3xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="font-heading font-bold text-sm text-secondary-dark">SLA Response</span>
                </div>
                <span className="text-xs font-mono text-primary-dark font-bold bg-primary/20 px-2 py-0.5 rounded-full">GUARANTEED</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-4xl font-bold text-secondary-dark">{slaUptime}%</span>
                  <span className="text-xs text-secondary-dark/60">Global Uptime Monitor</span>
                </div>

                {/* Decorative uptime grid indicators */}
                <div className="grid grid-cols-12 gap-1.5 pt-2">
                  {[...Array(24)].map((_, i) => (
                    <div 
                      key={i} 
                      className={cn(
                        "h-3 rounded-sm transition-colors", 
                        i === 17 ? "bg-amber-500" : "bg-emerald-500"
                      )} 
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 text-[11px] font-mono text-secondary-dark/50 mt-4 flex justify-between">
              <span>99.9% Uptime Guarantee</span>
              <span className="text-emerald-500 font-bold">100% Core Health</span>
            </div>
          </div>

          {/* Card 3: Token Throughput */}
          <div className="bg-card border border-surface rounded-3xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center">
                    <BarChart2 className="w-4 h-4" />
                  </div>
                  <span className="font-heading font-bold text-sm text-secondary-dark">Token Usage</span>
                </div>
                <span className="text-[10px] font-mono text-secondary-dark/50">Monthly volume</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-4xl font-bold text-secondary-dark">{tokenThroughput}k</span>
                  <span className="text-xs text-secondary-dark/60">Active Nodes: {activeNodes}</span>
                </div>

                {/* Animated Bars */}
                <div className="flex items-end gap-1.5 h-12 pt-2">
                  {[...Array(12)].map((_, i) => {
                    const heightValue = Math.sin(i * 0.5) * 20 + 35 + ((i * 3) % 10);
                    return (
                      <motion.div 
                        key={i}
                        animate={{ height: `${heightValue}%` }}
                        transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse' }}
                        className="flex-1 bg-surface-dark dark:bg-surface rounded-t-sm"
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-4 text-[11px] font-mono text-secondary-dark/50 mt-4 flex justify-between">
              <span>API Request Rate</span>
              <span>8.4M Limit</span>
            </div>
          </div>

          {/* Giant Analytics Row Span (2 Cols width) */}
          <div className="lg:col-span-2 bg-card border border-surface rounded-3xl p-6 md:p-8 shadow-sm relative overflow-hidden flex flex-col justify-between h-[320px]">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />

            <div>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-primary-dark" />
                <span className="font-heading font-bold text-sm text-secondary-dark">Neural Growth Vector</span>
              </div>
              <h3 className="font-heading text-2xl font-bold text-secondary-dark mb-2">82% Efficiency Gains over 30 Days</h3>
              <p className="text-sm text-secondary-dark/70 max-w-xl">
                AetherAI auto-optimizes token pathways and caches prompt contexts, resulting in sequential pricing drops as processing weights converge.
              </p>
            </div>

            {/* Sparkline chart */}
            <div className="w-full h-24 mt-6">
              <svg viewBox="0 0 100 30" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="sparklineGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary, #114c5a)" stopOpacity="0.2"/>
                    <stop offset="100%" stopColor="var(--color-primary, #114c5a)" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                {/* SVG Path line */}
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: 'easeOut' }}
                  d="M 0 25 Q 10 18, 20 22 T 40 12 T 60 14 T 80 5 T 100 2"
                  fill="none"
                  stroke="#114c5a"
                  strokeWidth="1.5"
                  className="dark:stroke-emerald-400 stroke-[#114c5a]"
                />
                {/* SVG Area beneath the line */}
                <path
                  d="M 0 25 Q 10 18, 20 22 T 40 12 T 60 14 T 80 5 T 100 2 L 100 30 L 0 30 Z"
                  fill="url(#sparklineGrad)"
                />
              </svg>
            </div>
          </div>

          {/* Quick Request Demo Callout */}
          <div className="lg:col-span-1 bg-primary-dark text-background rounded-3xl p-6 md:p-8 flex flex-col justify-between h-[320px] shadow-lg relative overflow-hidden">
            <div className="absolute -right-8 -bottom-8 w-44 h-44 bg-primary/20 rounded-full blur-2xl pointer-events-none" />
            
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-primary mb-3 block">Ready to benchmark?</span>
              <h3 className="font-heading text-2xl font-bold mb-4 leading-tight">Run AetherAI on your enterprise datasets.</h3>
              <p className="text-xs text-background/75 leading-relaxed font-sans">
                Book a custom technical session with an automation engineer to analyze potential ROI.
              </p>
            </div>

            <button className="w-full py-3.5 px-4 bg-primary text-[#172B36] hover:bg-primary/90 font-heading font-bold text-sm rounded-xl transition-all hover:scale-[1.02] cursor-pointer shadow-md mt-6">
              Request Technical Demo
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
