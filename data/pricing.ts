export type Currency = 'USD' | 'EUR' | 'INR';
export type BillingCycle = 'monthly' | 'annual';

export type PricingPlan = {
  name: string;
  description: string;
  prices: Record<Currency, number>;
  features: string[];
  isPopular?: boolean;
};

export const PRICING_MATRIX: Record<string, PricingPlan> = {
  starter: {
    name: 'Starter',
    description: 'For small teams getting started with AI automation.',
    prices: { USD: 29, EUR: 25, INR: 2400 },
    features: ['100 AI Workflows/mo', 'Basic Semantic Search', 'Community Support', 'Shared Analytics']
  },
  pro: {
    name: 'Professional',
    description: 'For growing companies scaling their AI operations.',
    prices: { USD: 99, EUR: 89, INR: 8200 },
    isPopular: true,
    features: ['Unlimited AI Workflows', 'Advanced RAG Search', 'Priority Email Support', 'Custom AI Agents']
  },
  enterprise: {
    name: 'Enterprise',
    description: 'For large organizations needing custom solutions.',
    prices: { USD: 299, EUR: 269, INR: 24900 },
    features: ['Dedicated AI Cluster', 'On-Premise Deployment', '24/7 Phone Support', 'Custom Model Fine-tuning']
  }
};

export const ANNUAL_DISCOUNT_MULTIPLIER = 0.8; // 20% off
