import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
}

export function Card({ children, className, hoverable = false }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-white/10 bg-surface-800 p-6',
        hoverable &&
          'transition-colors hover:border-accent-500/50 hover:bg-surface-700',
        className,
      )}
    >
      {children}
    </div>
  );
}
