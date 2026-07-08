'use client';

import { useState } from 'react';
import { faqs } from '@/lib/content';
import { SectionHeading } from '@/components/section-heading';
import { ChevronDownIcon } from '@/components/icons';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-8xl px-5 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Frequently asked"
        title="Answers to common project questions."
        description="A little clarity goes a long way when you are planning a build, fit-out or refurbishment."
      />
      <div className="mt-12 grid gap-4">
        {faqs.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <button
              key={item.question}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="rounded-3xl border border-brand-line bg-white p-6 text-left shadow-premium transition hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <div className="font-semibold text-brand-charcoal">{item.question}</div>
                  <div className={`grid overflow-hidden transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <p className="mt-4 max-w-3xl text-sm leading-7 text-brand-muted">{item.answer}</p>
                    </div>
                  </div>
                </div>
                <ChevronDownIcon className={`mt-1 h-5 w-5 shrink-0 text-brand-blue transition ${isOpen ? 'rotate-180' : ''}`} />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
