'use client';
import { Button, Badge } from './ui';
import { ArrowRight, Clock, ShieldCheck, Zap, Layers, Sparkles } from 'lucide-react';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';

const SplineScene = dynamic(
  () => import('./ui/splite').then((mod) => mod.SplineScene),
  { ssr: false }
);

export function Hero() {
  // Animation presets
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 100, damping: 20 },
    },
  };

  const floatVariants = (delay: number = 0, yRange: number = 12) => ({
    animate: {
      y: [-yRange, yRange],
      transition: {
        duration: 3 + delay,
        repeat: Infinity,
        repeatType: "reverse" as const,
        ease: "easeInOut" as const,
        delay: delay,
      }
    }
  });

  return (
    <section className="relative pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden min-h-screen flex items-center">
      {/* Premium Tech Grid Background Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(17,76,90,0.06)_1.5px,transparent_1.5px)] dark:bg-[radial-gradient(rgba(217,232,226,0.04)_1.5px,transparent_1.5px)] [background-size:32px_32px] pointer-events-none -z-10" />
      
      {/* Background Decorative Glowing Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.08, 0.95, 1],
          x: [0, 20, -15, 0],
          y: [0, -30, 20, 0]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-dark/10 rounded-full blur-3xl -z-10 pointer-events-none" 
      />
      
      <motion.div 
        animate={{ 
          scale: [1, 0.9, 1.1, 1],
          x: [0, -20, 30, 0],
          y: [0, 25, -25, 0]
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-primary-dark/5 rounded-full blur-3xl -z-10 pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Left Column */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-left flex flex-col justify-center"
          >
            <motion.div variants={itemVariants} className="inline-block mb-6">
              <Badge className="px-4 py-1.5 border border-primary-dark/25 bg-primary-dark/10 hover:bg-primary-dark/15 transition-colors rounded-full text-xs font-mono tracking-wider flex items-center gap-2 w-fit">
                <Sparkles className="w-3.5 h-3.5 text-primary-dark animate-pulse" />
                Introducing AetherAI 1.0
              </Badge>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-secondary-dark mb-6 leading-tight"
            >
              Enterprise AI <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-dark via-[#0168b3] to-[#01a2b9]">
                Automation
              </span>.
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-secondary-dark/80 mb-10 max-w-xl leading-relaxed font-sans"
            >
              Automate repetitive workflows, orchestrate intelligent AI agents, and gain actionable insights—all through a fast, secure, and beautifully designed platform.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <Button size="lg" className="w-full sm:w-auto gap-2 shadow-xl shadow-primary-dark/15 hover:shadow-primary-dark/25 group px-8" href="#pricing">
                Start Free Trial 
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-surface/80 hover:bg-surface/30 backdrop-blur-sm px-8" href="#features">
                Book a Demo
              </Button>
            </motion.div>

            {/* Micro proof stats */}
            <motion.div 
              variants={itemVariants}
              className="mt-12 pt-8 border-t border-surface/50 flex gap-8 text-left"
            >
              <div>
                <p className="text-3xl font-mono font-bold text-secondary-dark">99.9%</p>
                <p className="text-xs text-secondary-dark/60 uppercase tracking-widest mt-1 font-mono">Uptime SLA</p>
              </div>
              <div className="border-l border-surface/50 pl-8">
                <p className="text-3xl font-mono font-bold text-secondary-dark">&lt;100ms</p>
                <p className="text-xs text-secondary-dark/60 uppercase tracking-widest mt-1 font-mono">Agent Latency</p>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Interactive Spline & Parallax Floating Elements right column */}
          <div className="relative w-full h-[450px] lg:h-[650px] flex items-center justify-center">
            
            {/* Ambient Radial Glow underneath 3D element */}
            <div className="absolute w-[350px] h-[350px] bg-[#01a2b9]/15 rounded-full blur-[80px] -z-10 pointer-events-none" />

            {/* 3D Scene Wrapper with hover scale */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="w-full h-full cursor-grab active:cursor-grabbing"
            >
              <SplineScene 
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-screen"
              />
            </motion.div>

            {/* Floating 3D-style Glass Card 1 */}
            <motion.div
              variants={floatVariants(0, 10)}
              animate="animate"
              className="absolute top-12 left-4 md:left-12 p-4 rounded-2xl bg-card/65 backdrop-blur-md border border-surface/60 shadow-lg flex items-center gap-3 pointer-events-none max-w-xs"
            >
              <div className="w-10 h-10 rounded-xl bg-primary-dark/15 text-primary-dark flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-primary-dark" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-sm text-secondary-dark">Saves 15hrs/week</h4>
                <p className="text-xs text-secondary-dark/60 font-sans">Per operations specialist</p>
              </div>
            </motion.div>

            {/* Floating 3D-style Glass Card 2 */}
            <motion.div
              variants={floatVariants(1.5, 14)}
              animate="animate"
              className="absolute bottom-16 right-4 md:right-8 p-4 rounded-2xl bg-card/65 backdrop-blur-md border border-surface/60 shadow-lg flex items-center gap-3 pointer-events-none max-w-xs"
            >
              <div className="w-10 h-10 rounded-xl bg-primary-dark/10 text-primary-dark flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-primary-dark" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-sm text-secondary-dark">100% Deterministic</h4>
                <p className="text-xs text-secondary-dark/60 font-sans">Zero hallucination engines</p>
              </div>
            </motion.div>

            {/* Interactive Badge indicator */}
            <motion.div
              variants={floatVariants(0.8, 8)}
              animate="animate"
              className="absolute top-1/2 -right-2 md:right-2 p-2.5 rounded-xl bg-card/85 backdrop-blur-sm border border-surface/40 shadow-md flex items-center gap-2 pointer-events-none text-xs font-mono font-medium text-secondary-dark"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              Engine Online
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
