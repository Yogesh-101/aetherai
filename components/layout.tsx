'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from './ui';
import { Menu, X, ArrowRight, Activity, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './theme-toggle';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' }
  ];

  return (
    <header className="fixed top-0 w-full z-50 py-4 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex justify-center">
        {/* Floating navbar container */}
        <motion.div
          layout
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "w-full flex items-center justify-between transition-all duration-500 px-6 py-3.5",
            scrolled 
              ? "max-w-5xl rounded-full bg-card/75 backdrop-blur-xl border border-surface/50 shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)]" 
              : "max-w-7xl rounded-2xl bg-transparent border border-transparent"
          )}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group relative">
            <motion.div 
              whileHover={{ rotate: 12, scale: 1.1 }}
              className="w-8 h-8 rounded-lg bg-primary-dark text-background flex items-center justify-center font-mono font-bold text-lg shadow-sm"
            >
              A
            </motion.div>
            <span className="font-heading font-bold text-xl tracking-tight text-secondary-dark relative">
              AetherAI
              <span className="absolute -right-3.5 -top-1.5 w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navItems.map((item, idx) => (
              <a
                key={item.name}
                href={item.href}
                className="relative px-4 py-2 text-sm font-medium text-secondary-dark/70 hover:text-secondary-dark transition-colors rounded-full"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <span className="relative z-10">{item.name}</span>
                {hoveredIndex === idx && (
                  <motion.span
                    layoutId="navbar-hover-pill"
                    className="absolute inset-0 bg-surface/60 dark:bg-surface/30 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Button variant="ghost" size="sm" href="#pricing" className="hover:scale-105 transition-transform">
              Sign In
            </Button>
            <Button size="sm" href="#pricing" className="shadow-lg shadow-primary/20 hover:shadow-primary/30 group gap-1 rounded-full px-5">
              Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Button>
          </div>

          {/* Mobile hamburger & Theme Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button 
              className="p-2 text-secondary-dark hover:bg-surface/50 rounded-full transition-colors cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Mobile drawer with premium exit/entrance animations */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute top-[85px] left-4 right-4 bg-card/95 backdrop-blur-xl border border-surface rounded-3xl p-6 flex flex-col gap-4 shadow-xl md:hidden z-50"
          >
            {navItems.map((item, idx) => (
              <motion.a 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                key={item.name} 
                href={item.href} 
                className="p-2.5 font-medium text-secondary-dark/80 hover:text-secondary-dark rounded-xl hover:bg-surface/50 transition-colors flex items-center justify-between group" 
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>{item.name}</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.a>
            ))}
            <hr className="border-surface" />
            <div className="flex flex-col gap-3">
              <Button variant="outline" className="w-full justify-center rounded-xl" href="#pricing" onClick={() => setMobileMenuOpen(false)}>
                Sign In
              </Button>
              <Button className="w-full justify-center rounded-xl gap-2" href="#pricing" onClick={() => setMobileMenuOpen(false)}>
                Get Started <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary-dark text-background pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-primary-dark text-background flex items-center justify-center font-mono font-bold text-lg">A</div>
            <span className="font-heading font-bold text-xl tracking-tight">AetherAI</span>
          </div>
          <p className="text-background/60 text-sm leading-relaxed">Enterprise AI automation engineered for speed, scalability, and performance.</p>
        </div>
        <div>
          <h4 className="font-mono text-sm font-semibold mb-4 text-primary">Product</h4>
          <ul className="space-y-3 text-sm text-background/70">
            <li><a href="#features" className="hover:text-background transition-colors">Features</a></li>
            <li><a href="#pricing" className="hover:text-background transition-colors">Pricing</a></li>
            <li><a href="#" className="hover:text-background transition-colors">Integrations</a></li>
            <li><a href="#" className="hover:text-background transition-colors">Changelog</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-sm font-semibold mb-4 text-primary">Company</h4>
          <ul className="space-y-3 text-sm text-background/70">
            <li><a href="#" className="hover:text-background transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-background transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-background transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-background transition-colors">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-sm font-semibold mb-4 text-primary">Legal</h4>
          <ul className="space-y-3 text-sm text-background/70">
            <li><a href="#" className="hover:text-background transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-background transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-background transition-colors">Security</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-background/10 text-sm text-background/50 flex flex-col md:flex-row items-center justify-between">
        <p>&copy; {new Date().getFullYear()} AetherAI. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" aria-label="Twitter" className="hover:text-background transition-colors">Twitter</a>
          <a href="#" aria-label="GitHub" className="hover:text-background transition-colors">GitHub</a>
          <a href="#" aria-label="LinkedIn" className="hover:text-background transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
