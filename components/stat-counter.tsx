'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

type StatCounterProps = {
  value: number;
  suffix?: string;
  label: string;
  detail?: string;
};

export function StatCounter({ value, suffix = '', label, detail }: StatCounterProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const duration = 1300;
    const started = performance.now();
    let frame = 0;

    const tick = () => {
      const elapsed = performance.now() - started;
      const progress = Math.min(1, elapsed / duration);
      const nextValue = Math.floor(progress * value);
      setCurrent(Math.min(value, nextValue));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setCurrent(value);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
      className="rounded-3xl border border-brand-line bg-white p-6 shadow-premium"
    >
      <div className="text-4xl font-display text-brand-charcoal sm:text-5xl">
        {current}
        {suffix}
      </div>
      <div className="mt-3 text-base font-bold uppercase tracking-[0.24em] text-brand-blue">{label}</div>
      {detail ? <p className="mt-3 text-sm leading-6 text-brand-muted">{detail}</p> : null}
    </motion.div>
  );
}
