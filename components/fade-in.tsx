'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
};

export function FadeIn({ children, className, delay = 0, direction = 'up' }: FadeInProps) {
  const distance = 24;
  const initial =
    direction === 'left' ? { opacity: 0, x: -distance } : direction === 'right' ? { opacity: 0, x: distance } : { opacity: 0, y: distance };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
