import { Zap, Search, Bot, BarChart3, ShieldCheck, ArrowRight } from 'lucide-react';

export const FEATURES = [
  {
    id: 'workflow-gen',
    title: 'AI Workflow Generator',
    description: 'Describe your business process in natural language, and AetherAI generates a production-ready automation workflow in seconds.',
    icon: Zap,
    metric: 'Saves 15hrs/week',
    details: 'Our proprietary engine translates intent into deterministic state machines, ensuring your workflows never hallucinate and execute predictably.'
  },
  {
    id: 'rag-search',
    title: 'Semantic RAG Search',
    description: 'Instantly retrieve answers and insights from your organization’s internal knowledge base without manual tagging.',
    icon: Search,
    metric: '<100ms latency',
    details: 'Powered by advanced embeddings and a high-performance vector database, allowing your team to query terabytes of text instantly.'
  },
  {
    id: 'autonomous-agents',
    title: 'Autonomous Agents',
    description: 'Deploy multi-agent swarms that collaborate, research, and execute complex multi-step objectives autonomously.',
    icon: Bot,
    metric: '24/7 Operation',
    details: 'Set the goal and let our autonomous planner agent orchestrate research, execution, and validation agents to complete the task.'
  },
  {
    id: 'performance-analytics',
    title: 'Real-time Analytics',
    description: 'Monitor token usage, workflow latency, cost per request, and hallucination rates through a unified observability dashboard.',
    icon: BarChart3,
    metric: '100% Transparency',
    details: 'Ensure enterprise safety and predict billing with pinpoint accuracy using our comprehensive AI observability suite.'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Chen',
    company: 'TechFlow Inc.',
    quote: 'AetherAI completely transformed our onboarding process. We reduced manual configuration by 80%.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marcus Williams',
    company: 'Global Systems',
    quote: 'The semantic search capabilities alone are worth the price. It finds answers instantly across our 10,000-page wiki.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Elena Rostova',
    company: 'Innovate AI',
    quote: 'Finally, an enterprise AI platform that takes performance and accessibility seriously. The architecture is world-class.',
    rating: 5,
  }
];

export const FAQS = [
  {
    question: 'How does AetherAI ensure my data is secure?',
    answer: 'We employ SOC2-compliant architecture with end-to-end encryption. Your organizational data is never used to train our base models, ensuring complete privacy.'
  },
  {
    question: 'Can I integrate AetherAI with my existing tools?',
    answer: 'Yes. We support over 100+ native integrations including Slack, Salesforce, Jira, and GitHub, along with a fully documented REST API.'
  },
  {
    question: 'What happens if we exceed our workflow limit?',
    answer: 'You will never be cut off abruptly. We notify you at 80% and 100% capacity, offering a generous grace period and flexible overage pricing.'
  },
  {
    question: 'Do you offer custom SLA agreements for Enterprise?',
    answer: 'Absolutely. Our Enterprise tier includes 99.99% uptime guarantees, dedicated account management, and custom implementation engineering.'
  }
];
