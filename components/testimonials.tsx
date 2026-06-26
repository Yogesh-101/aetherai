import { TESTIMONIALS } from '@/data/content';
import { Star } from 'lucide-react';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4 text-secondary-dark">Trusted by Innovators</h2>
          <p className="text-lg text-secondary-dark/70 max-w-2xl mx-auto">See how engineering teams are shipping faster and scaling effortlessly.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-card p-8 rounded-3xl shadow-sm border border-surface/50 transition-all hover:shadow-md hover:-translate-y-1 duration-300 flex flex-col justify-between h-full">
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-secondary-dark/80 mb-8 leading-relaxed font-medium">&ldquo;{t.quote}&rdquo;</p>
              </div>
              <div className="flex items-center gap-4 border-t border-surface pt-6">
                <div className="w-12 h-12 rounded-full bg-primary-dark text-background flex items-center justify-center font-heading font-bold text-lg">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-secondary-dark">{t.name}</h4>
                  <p className="text-sm text-secondary-dark/60 font-mono">{t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
