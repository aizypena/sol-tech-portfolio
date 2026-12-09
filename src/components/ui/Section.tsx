import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Container } from './Container';

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, children, className }: SectionProps) {
  return (
    <section id={id} className={cn('scroll-mt-24 py-20 sm:py-28 lg:py-36', className)}>
      <Container>{children}</Container>
    </section>
  );
}
