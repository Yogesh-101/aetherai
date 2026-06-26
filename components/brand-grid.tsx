'use client';

import { motion } from 'motion/react';
import { Database, Slack, Github, Cpu, Cloud, Send, ShieldCheck, HelpCircle } from 'lucide-react';

interface Brand {
  name: string;
  icon: any;
  category: string;
}

export function BrandGrid() {
  const brands: Brand[] = [
    { name: 'Amazon Web Services', icon: Cloud, category: 'Infrastructure' },
    { name: 'Slack Integration', icon: Slack, category: 'Messaging' },
    { name: 'Microsoft Enterprise', icon: Cpu, category: 'Computing' },
    { name: 'GitHub Action Swarms', icon: Github, category: 'CI/CD Pipelines' },
    { name: 'Enterprise Datastores', icon: Database, category: 'Database Core' },
    { name: 'Secure Messenger API', icon: Send, category: 'APIs' },
    { name: 'Global Identity Vault', icon: ShieldCheck, category: 'Authentication' },
    { name: 'External Web Grounding', icon: HelpCircle, category: 'Grounding Agent' },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 120, damping: 15 },
    },
  };

  return (
    <section className="py-20 bg-card/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000003_1px,transparent_1px),linear-gradient(to_bottom,#00000003_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center relative z-10">
        
        <div className="max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-secondary-dark/60 block mb-3">Infinite Adaptability</span>
          <h2 className="font-heading text-2xl md:text-4xl font-extrabold text-secondary-dark leading-tight">
            Connect workflows directly to your enterprise ecosystem.
          </h2>
        </div>

        {/* Brand Grid Container */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto"
        >
          {brands.map((brand, idx) => {
            const IconComponent = brand.icon;
            return (
              <motion.div
                key={brand.name}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                className="p-6 bg-card border border-surface rounded-2xl flex flex-col items-center justify-center gap-3 shadow-sm hover:shadow-md hover:border-primary/40 transition-colors duration-300 group cursor-pointer"
              >
                {/* Brand Icon with hover highlight */}
                <div className="w-12 h-12 rounded-xl bg-surface text-secondary-dark/70 flex items-center justify-center transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                  <IconComponent className="w-6 h-6 transition-transform group-hover:scale-110" />
                </div>

                <div className="text-center">
                  <h4 className="font-heading font-bold text-sm text-secondary-dark group-hover:text-primary-dark transition-colors">{brand.name}</h4>
                  <p className="text-[10px] font-mono text-secondary-dark/50 mt-0.5 uppercase tracking-wider">{brand.category}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
