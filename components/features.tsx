'use client';
import { useState, useEffect } from 'react';
import { FEATURES } from '@/data/content';
import { cn } from '@/lib/utils';
import { ChevronDown, Sparkles } from 'lucide-react';

export function Features() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  // ResizeObserver / matchMedia for responsive context-lock preservation
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)'); // lg breakpoint
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mql.addEventListener('change', handler);
    let active = true;
    setTimeout(() => {
      if (active) {
        setIsDesktop(mql.matches);
      }
    }, 0);
    return () => {
      active = false;
      mql.removeEventListener('change', handler);
    };
  }, []);

  return (
    <section id="features" className="py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16 text-center md:text-left">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4 text-secondary-dark">Intelligence at Scale</h2>
          <p className="text-lg text-secondary-dark/70 max-w-2xl">Discover how AetherAI transforms your enterprise operations with deterministic automation and RAG capabilities.</p>
        </div>

        {isDesktop ? (
          // Desktop Bento Grid Layout
          <div className="grid grid-cols-12 gap-6 h-[600px]">
            {/* Left side: List of features */}
            <div className="col-span-5 lg:col-span-4 flex flex-col gap-4">
              {FEATURES.map((feature, idx) => {
                const isActive = activeIndex === idx;
                const Icon = feature.icon;
                return (
                  <button
                    key={feature.id}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "text-left p-6 rounded-3xl transition-all duration-300 border-2",
                      isActive ? "bg-card border-primary shadow-sm" : "bg-card/50 border-transparent hover:bg-card/80 hover:border-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark"
                    )}
                  >
                    <div className="flex items-center gap-4 mb-2">
                      <div className={cn("p-2 rounded-xl transition-colors", isActive ? "bg-primary text-[#172B36]" : "bg-surface text-secondary-dark/70")}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-heading font-semibold text-xl">{feature.title}</h3>
                    </div>
                    <p className="text-secondary-dark/70 text-sm mt-2 line-clamp-2">{feature.description}</p>
                  </button>
                );
              })}
            </div>
            
            {/* Right side: Active Feature Detail Panel */}
            <div className="col-span-7 lg:col-span-8 bg-primary-dark rounded-3xl p-12 text-background flex flex-col justify-between overflow-hidden relative group shadow-lg">
              <div className="relative z-10 transition-all duration-300">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/10 backdrop-blur-md text-background font-mono text-sm mb-8">
                  <Sparkles className="w-4 h-4 text-primary" />
                  {FEATURES[activeIndex].metric}
                </div>
                <h3 className="font-heading text-4xl font-bold mb-6 text-background transition-opacity">{FEATURES[activeIndex].title}</h3>
                <p className="text-xl text-background/80 max-w-xl leading-relaxed">
                  {FEATURES[activeIndex].details}
                </p>
              </div>
              
              {/* Decorative abstract elements */}
              <div className="absolute -right-12 -bottom-12 opacity-10 transform translate-x-1/4 translate-y-1/4 transition-transform duration-700 group-hover:scale-110 pointer-events-none">
                 <div className="w-96 h-96 rounded-full border-[24px] border-primary blur-xl" />
              </div>
            </div>
          </div>
        ) : (
          // Mobile/Tablet Accordion Layout (preserves activeIndex from Desktop context)
          <div className="flex flex-col gap-4">
            {FEATURES.map((feature, idx) => {
              const isActive = activeIndex === idx;
              const Icon = feature.icon;
              return (
                <div 
                  key={feature.id} 
                  className={cn(
                    "rounded-3xl border-2 transition-all duration-300 overflow-hidden",
                    isActive ? "bg-card border-primary shadow-sm" : "bg-card/50 border-transparent"
                  )}
                >
                  <button
                    onClick={() => setActiveIndex(isActive ? -1 : idx)}
                    className="w-full text-left p-6 flex items-center justify-between focus-visible:outline-none focus-visible:bg-surface/50"
                    aria-expanded={isActive}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn("p-2 rounded-xl transition-colors", isActive ? "bg-primary text-[#172B36]" : "bg-surface text-secondary-dark/70")}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-heading font-semibold text-lg">{feature.title}</h3>
                    </div>
                    <ChevronDown className={cn("w-5 h-5 transition-transform duration-300 shrink-0 ml-4 text-secondary-dark/50", isActive && "rotate-180 text-primary-dark")} />
                  </button>
                  
                  {/* Native CSS expansion using grid (no runtime library) */}
                  <div className={cn(
                    "grid transition-all duration-300",
                    isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}>
                    <div className="overflow-hidden">
                      <div className="p-6 pt-0 mt-2">
                        <p className="text-secondary-dark/80 mb-6">{feature.description}</p>
                        <div className="bg-primary-dark rounded-2xl p-6 text-background relative overflow-hidden">
                          <div className="inline-block px-3 py-1 rounded-full bg-background/10 font-mono text-xs mb-3 border border-background/10">
                            {feature.metric}
                          </div>
                          <p className="text-sm text-background/90 leading-relaxed relative z-10">{feature.details}</p>
                          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-primary/20 rounded-full blur-2xl z-0" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
