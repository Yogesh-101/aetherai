'use client';

import React from 'react';
import ScrollStack, { ScrollStackItem } from './ui/scroll-stack';
import { Sparkles, Shield, Cpu, Zap, ArrowDown } from 'lucide-react';

export function ArchitectureStack() {
  return (
    <section className="py-24 bg-card/20 relative border-t border-surface/50 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(rgba(17,76,90,0.02)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Centered Heading */}
        <div className="mb-16 text-center max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono mb-4 text-primary-dark w-fit">
            <Cpu className="w-3.5 h-3.5 text-primary" />
            AetherAI Core Engine
          </div>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6 text-secondary-dark leading-tight">
            Deterministic Architecture
          </h2>
          <p className="text-base text-secondary-dark/80 mb-8 leading-relaxed font-sans">
            Unlike generic LLM wrappers, our multi-layered agentic engine integrates direct symbolic code execution with semantic reasoning layers to guarantee zero hallucination rates.
          </p>

          <div className="flex items-center gap-3 text-xs font-mono text-secondary-dark/60">
            <ArrowDown className="w-4 h-4 animate-bounce text-primary-dark" />
            Scroll inside the module below to inspect the active stacks
          </div>
        </div>

        {/* Centered ScrollStack Container (Full Width of max-4xl) */}
        <div className="max-w-4xl mx-auto relative h-[480px] md:h-[540px] w-full rounded-3xl overflow-hidden border border-surface bg-surface/20 shadow-xl">
          <ScrollStack 
            itemDistance={30} 
            itemScale={0.04} 
            itemStackDistance={15} 
            stackPosition="15%" 
            baseScale={0.92}
            useWindowScroll={false}
            className="h-full w-full"
          >
            {/* Stack Item 1 */}
            <ScrollStackItem itemClassName="bg-primary-dark text-background border-none p-8 flex flex-col justify-between h-[280px]">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-primary/20 text-background">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-heading font-extrabold text-xl text-background">01. Cognitive Reasoning Layer</h3>
                </div>
                <p className="text-sm text-background/80 leading-relaxed font-sans max-w-md">
                  Parses conversational business requests, decomposes complex operations, and generates structured logical step plans using safe tree-of-thought planning.
                </p>
              </div>
              <div className="text-[10px] font-mono text-primary uppercase tracking-wider">
                Processing latency: ~45ms
              </div>
            </ScrollStackItem>

            {/* Stack Item 2 */}
            <ScrollStackItem itemClassName="bg-card text-secondary-dark border border-surface/80 p-8 flex flex-col justify-between h-[280px]">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600">
                    <Shield className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-extrabold text-xl text-secondary-dark">02. Enterprise Security Shield</h3>
                </div>
                <p className="text-sm text-secondary-dark/70 leading-relaxed font-sans max-w-md">
                  Validates prompt parameters against regulatory standards, filters sensitive customer credentials locally, and enforces zero-knowledge storage compliance.
                </p>
              </div>
              <div className="text-[10px] font-mono text-emerald-600 uppercase tracking-wider">
                HIPAA / SOC-2 Compliant
              </div>
            </ScrollStackItem>

            {/* Stack Item 3 */}
            <ScrollStackItem itemClassName="bg-surface text-secondary-dark border border-surface/80 p-8 flex flex-col justify-between h-[280px]">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2.5 rounded-xl bg-primary-dark/10 text-primary-dark">
                      <Zap className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading font-extrabold text-xl text-secondary-dark">03. High-Speed Execution Matrix</h3>
                  </div>
                  <p className="text-sm text-secondary-dark/70 leading-relaxed font-sans max-w-md">
                    Executes API connections in sandboxed micro-containers across high-speed parallel clusters, delivering sub-100ms average response times.
                  </p>
                </div>
                <div className="text-[10px] font-mono text-primary-dark uppercase tracking-wider">
                  Average latency: &lt;100ms
                </div>
              </ScrollStackItem>

            </ScrollStack>
          </div>

        </div>
    </section>
  );
}
