'use client';

import { Hero } from '@/components/hero';
import { Features } from '@/components/features';
import { CanvasWorkflow } from '@/components/canvas-workflow';
import { ArchitectureStack } from '@/components/architecture-stack';
import { ObservabilityDashboard } from '@/components/observability-dashboard';
import { NeuralSolutions } from '@/components/neural-solutions';
import { BrandGrid } from '@/components/brand-grid';
import { PricingEngine } from '@/components/pricing';
import { Testimonials } from '@/components/testimonials';
import { FAQ } from '@/components/faq';
import GradualBlur from '@/components/ui/gradual-blur';

export default function Home() {
  return (
    <div className="relative min-h-screen">
      {/* Premium top gradual blur overlay */}
      <GradualBlur
        target="parent"
        position="top"
        height="5rem"
        strength={1.5}
        divCount={4}
        curve="ease-out"
        opacity={0.85}
        zIndex={40}
      />

      <Hero />
      
      {/* Visual divider blur */}
      <div className="relative h-24 overflow-hidden pointer-events-none -mt-12 -mb-12">
        <GradualBlur
          target="parent"
          position="bottom"
          height="6rem"
          strength={2.5}
          divCount={5}
          curve="bezier"
          exponential={true}
          opacity={0.9}
        />
      </div>

      <CanvasWorkflow />
      
      <Features />

      <ArchitectureStack />

      <ObservabilityDashboard />

      <NeuralSolutions />

      <BrandGrid />

      <PricingEngine />

      <Testimonials />

      <FAQ />

      {/* Premium bottom gradual blur overlay */}
      <GradualBlur
        target="parent"
        position="bottom"
        height="8rem"
        strength={3}
        divCount={6}
        curve="ease-in-out"
        opacity={0.9}
        zIndex={40}
      />
    </div>
  );
}
