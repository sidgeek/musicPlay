'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        className={cn(
          'inline-flex items-center justify-center rounded-full font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-pink disabled:pointer-events-none disabled:opacity-50',
          {
            'bg-gradient-to-r from-warm-pink to-warm-peach text-white hover:shadow-lg hover:scale-105':
              variant === 'default',
            'border-2 border-warm-pink/50 bg-transparent hover:bg-warm-pink/10':
              variant === 'outline',
            'hover:bg-warm-pink/10': variant === 'ghost',
          },
          {
            'h-10 px-4 py-2': size === 'default',
            'h-9 rounded-full px-3': size === 'sm',
            'h-11 rounded-full px-8': size === 'lg',
            'h-10 w-10': size === 'icon',
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export { Button };
