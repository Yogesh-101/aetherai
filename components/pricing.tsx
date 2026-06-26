'use client';
import { useState } from 'react';
import { PRICING_MATRIX, ANNUAL_DISCOUNT_MULTIPLIER, Currency, BillingCycle } from '@/data/pricing';
import { Button, Badge } from './ui';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

export function PricingEngine() {
  // Localized state: Parent tree does not re-render
  const [currency, setCurrency] = useState<Currency>('USD');
  const [billing, setBilling] = useState<BillingCycle>('monthly');

  const currencies: { label: string, value: Currency, symbol: string }[] = [
    { label: 'USD', value: 'USD', symbol: '$' },
    { label: 'EUR', value: 'EUR', symbol: '€' },
    { label: 'INR', value: 'INR', symbol: '₹' },
  ];

  const currentSymbol = currencies.find(c => c.value === currency)?.symbol || '$';

  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">Transparent Pricing</h2>
          <p className="text-lg text-secondary-dark/70 max-w-2xl mx-auto mb-8">Scale your automation reliably with plans that grow with your enterprise.</p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            {/* Currency Selector */}
            <div className="inline-flex items-center p-1 bg-surface rounded-xl">
              {currencies.map(c => (
                <button
                  key={c.value}
                  onClick={() => setCurrency(c.value)}
                  className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark cursor-pointer", currency === c.value ? "bg-card shadow-sm text-secondary-dark" : "text-secondary-dark/60 hover:text-secondary-dark")}
                >
                  {c.label}
                </button>
              ))}
            </div>

            {/* Billing Toggle */}
            <div className="inline-flex items-center p-1 bg-surface rounded-xl">
              <button
                onClick={() => setBilling('monthly')}
                className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark cursor-pointer", billing === 'monthly' ? "bg-card shadow-sm text-secondary-dark" : "text-secondary-dark/60 hover:text-secondary-dark")}
              >
                Monthly
              </button>
              <button
                onClick={() => setBilling('annual')}
                className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark cursor-pointer", billing === 'annual' ? "bg-card shadow-sm text-secondary-dark" : "text-secondary-dark/60 hover:text-secondary-dark")}
              >
                Annual <span className="ml-1 text-xs text-primary-dark bg-primary/20 px-2 py-0.5 rounded-full font-bold">-20%</span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {Object.entries(PRICING_MATRIX).map(([key, plan]) => {
            const basePrice = plan.prices[currency];
            const finalPrice = billing === 'annual' ? Math.floor(basePrice * ANNUAL_DISCOUNT_MULTIPLIER) : basePrice;

            // Locale aware formatting
            const formatter = new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
              style: 'decimal',
              maximumFractionDigits: 0
            });
            const formattedPrice = formatter.format(finalPrice);

            return (
              <div key={key} className={cn("relative p-8 rounded-3xl transition-all duration-300", plan.isPopular ? "bg-primary-dark text-background shadow-xl scale-100 lg:scale-105 z-10 border border-primary-dark" : "bg-card border-2 border-surface text-secondary-dark")}>
                {plan.isPopular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <Badge className="bg-primary text-[#172B36] border-none shadow-sm px-4">Most Popular</Badge>
                  </div>
                )}
                <h3 className="font-heading text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={cn("text-sm mb-6 h-10", plan.isPopular ? "text-background/70" : "text-secondary-dark/70")}>{plan.description}</p>
                
                <div className="mb-8 flex items-end gap-1">
                  <span className="font-mono text-5xl font-bold">{currentSymbol}{formattedPrice}</span>
                  <span className={cn("text-sm pb-2 font-medium", plan.isPopular ? "text-background/60" : "text-secondary-dark/60")}>/mo</span>
                </div>

                <Button variant={plan.isPopular ? "primary" : "outline"} className={cn("w-full mb-8", plan.isPopular ? "" : "border-surface hover:bg-surface")}>
                  {key === 'enterprise' ? 'Contact Sales' : 'Get Started'}
                </Button>

                <ul className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <Check className={cn("w-5 h-5 shrink-0", plan.isPopular ? "text-primary" : "text-primary-dark")} />
                      <span className={plan.isPopular ? "text-background/90" : "text-secondary-dark/80"}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
