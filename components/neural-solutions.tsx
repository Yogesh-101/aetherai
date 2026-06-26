'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ArrowUpRight, Award, Plus, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CaseStudy {
  id: string;
  brandName: string;
  year: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  metricLabel: string;
  metricValue: string;
  logoColor: string;
}

export function NeuralSolutions() {
  const [activeCase, setActiveCase] = useState<string>('cigna');

  const caseStudies: CaseStudy[] = [
    {
      id: 'cigna',
      brandName: 'Cigna',
      year: '//2026',
      title: 'Smart Health Systems Integration',
      shortDesc: 'Automating patient care through predictive analytics & diagnostic tools.',
      longDesc: 'We integrated complex patient-facing APIs and historical records with a custom secure pipeline. This empowered nurses to securely predict patient readmission risk factors instantly, lowering human assessment lag from days to seconds.',
      metricLabel: 'Processing Speedup',
      metricValue: '12x',
      logoColor: 'text-[#01a2b9]'
    },
    {
      id: 'aetna',
      brandName: 'Aetna',
      year: '//2026',
      title: 'Health Data Ecosystem Core',
      shortDesc: 'Standardizing insurance documentation ingestion using secure RAG.',
      longDesc: 'We built a secure extraction matrix mapping messy unstructured prior authorization documents directly to clear billing databases. The zero-knowledge data mapping complies completely with healthcare storage requirements.',
      metricLabel: 'Claim Errors Reduced',
      metricValue: '94%',
      logoColor: 'text-[#d62550]'
    },
    {
      id: 'anthem',
      brandName: 'Anthem',
      year: '//2026',
      title: 'Neural Care Communication Network',
      shortDesc: 'Resolving provider relations inquiries with custom autonomous agents.',
      longDesc: 'We deployed a network of multi-agent validation loops to coordinate provider inquiry ticket updates. The network validates medical claim compliance steps instantly before delivering clear resolutions, slashing operations strain.',
      metricLabel: 'Provider Satisfaction',
      metricValue: '99.2%',
      logoColor: 'text-[#0168b3]'
    }
  ];

  return (
    <section className="py-24 bg-surface/10 border-t border-surface/45">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="max-w-2xl text-left mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono mb-4 text-primary-dark">
            <Award className="w-3.5 h-3.5 text-primary" />
            Proven Neural Solutions
          </div>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4 text-secondary-dark">
            Enterprise Case Studies
          </h2>
          <p className="text-lg text-secondary-dark/70">
            We partner with industry leaders to deploy custom AI agents that resolve complex operational bottlenecks and drive measurable growth.
          </p>
        </div>

        {/* Interactive Horizontal Grid Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Case Picker (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {caseStudies.map((study) => {
              const isActive = activeCase === study.id;
              return (
                <button
                  key={study.id}
                  onClick={() => setActiveCase(study.id)}
                  className={cn(
                    "w-full text-left p-6 rounded-3xl border-2 transition-all duration-300 flex items-center justify-between cursor-pointer",
                    isActive 
                      ? "bg-card border-primary shadow-md scale-[1.01]" 
                      : "bg-card/40 border-transparent hover:bg-card/70 hover:border-surface"
                  )}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-3">
                      <span className={cn("font-heading font-extrabold text-2xl tracking-tight", study.logoColor)}>
                        {study.brandName}
                      </span>
                      <span className="text-[10px] font-mono text-secondary-dark/40">{study.year}</span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-secondary-dark leading-tight">{study.title}</h3>
                  </div>
                  
                  <ChevronRight className={cn("w-5 h-5 text-secondary-dark/40 transition-transform", isActive && "translate-x-1.5 text-primary-dark")} />
                </button>
              );
            })}
          </div>

          {/* Right Active Details Panel (7 cols) */}
          <div className="lg:col-span-7 bg-primary-dark text-background rounded-3xl p-8 md:p-12 flex flex-col justify-between relative overflow-hidden shadow-xl min-h-[400px]">
            {/* Glowing background highlights */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[80px] pointer-events-none -z-10" />

            <AnimatePresence mode="wait">
              {caseStudies.map((study) => {
                if (study.id !== activeCase) return null;
                return (
                  <motion.div
                    key={study.id}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="h-full flex flex-col justify-between"
                  >
                    <div>
                      {/* Brand Logo Header & Year */}
                      <div className="flex items-center justify-between pb-6 border-b border-background/10 mb-8">
                        <span className="font-heading font-extrabold text-3xl tracking-tight text-primary">
                          {study.brandName}
                        </span>
                        <span className="font-mono text-xs text-background/50 uppercase tracking-widest">{study.year}</span>
                      </div>

                      {/* Title & Description */}
                      <h3 className="font-heading text-2xl md:text-3xl font-extrabold text-background mb-4 leading-tight">
                        {study.title}
                      </h3>
                      <p className="text-base text-background/80 leading-relaxed mb-8 max-w-xl font-sans">
                        {study.longDesc}
                      </p>
                    </div>

                    {/* Stats Metric footer row */}
                    <div className="flex items-center justify-between pt-8 border-t border-background/10 mt-8 gap-4">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-background/50 mb-1">{study.metricLabel}</p>
                        <p className="text-4xl md:text-5xl font-mono font-bold text-primary">{study.metricValue}</p>
                      </div>

                      <a 
                        href="#pricing"
                        className="flex items-center gap-2 text-xs font-mono text-primary hover:text-white transition-colors group cursor-pointer"
                      >
                        Read Full Case Study 
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
