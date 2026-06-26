'use client';
import { useState } from 'react';
import { FAQS } from '@/data/content';
import { cn } from '@/lib/utils';
import { Plus, Minus } from 'lucide-react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4 text-secondary-dark">Common Questions</h2>
          <p className="text-lg text-secondary-dark/70">Everything you need to know about AetherAI.</p>
        </div>

        <div className="flex flex-col gap-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className={cn("border-2 rounded-2xl transition-all duration-300 overflow-hidden", isOpen ? "border-primary bg-card shadow-sm" : "border-surface bg-surface/20")}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left p-6 flex items-center justify-between focus-visible:outline-none focus-visible:bg-surface cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading font-medium text-lg text-secondary-dark pr-4">{faq.question}</span>
                  {isOpen ? <Minus className="w-5 h-5 text-primary-dark shrink-0" /> : <Plus className="w-5 h-5 text-secondary-dark/50 shrink-0" />}
                </button>
                <div className={cn("grid transition-all duration-300", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <div className="overflow-hidden">
                    <div className="p-6 pt-0 text-secondary-dark/70 leading-relaxed border-t border-surface/30 mt-2">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
