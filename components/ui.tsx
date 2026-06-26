'use client';
import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  target?: string;
  rel?: string;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', href, ...props }, ref) => {
    const classes = cn(
      'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark disabled:opacity-50 disabled:pointer-events-none active:scale-95 cursor-pointer',
      {
        'bg-primary text-[#172B36] hover:bg-primary/90 hover:-translate-y-0.5 shadow-sm hover:shadow-md': variant === 'primary',
        'bg-secondary-dark text-background hover:bg-secondary-dark/90 hover:-translate-y-0.5': variant === 'secondary',
        'border-2 border-secondary-dark/10 bg-transparent text-secondary-dark hover:bg-surface': variant === 'outline',
        'bg-transparent text-secondary-dark hover:bg-surface/50 underline-offset-4 hover:underline': variant === 'ghost',
        'h-9 px-4 text-sm': size === 'sm',
        'h-12 px-6 text-base': size === 'md',
        'h-14 px-8 text-lg': size === 'lg',
      },
      className
    );

    if (href) {
      return (
        <a
          href={href}
          className={classes}
          ref={ref as React.Ref<HTMLAnchorElement>}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        />
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-medium bg-surface text-primary-dark", className)}>
      {children}
    </span>
  );
}
