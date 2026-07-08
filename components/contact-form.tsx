'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '@/components/button';
import { siteConfig } from '@/lib/content';
import { CheckIcon } from '@/components/icons';

type ContactFormProps = {
  mode?: 'contact' | 'quote' | 'career';
  variant?: 'card' | 'plain';
};

const projectTypes = [
  'Residential Flooring',
  'Commercial Flooring',
  'Waterproofing',
  'Tiling',
  'Apartment Development',
  'Hotel / Hospitality',
  'Retail Fit-out',
  'Other'
];

export function ContactForm({ mode = 'quote', variant = 'card' }: ContactFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const isPlain = variant === 'plain';

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const body = Object.fromEntries(formData.entries());

    try {
      await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });
      form.reset();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className={isPlain ? 'space-y-4' : 'rounded-[2.2rem] border border-brand-line bg-white p-6 shadow-premium sm:p-8 lg:p-10'}
    >
      <div className={isPlain ? 'grid gap-4' : 'grid gap-4 sm:grid-cols-2'}>
        <Field label="Name" name="name" required plain={isPlain} />
        <Field label="Company" name="company" required plain={isPlain} />
        <Field label="Email" name="email" type="email" required plain={isPlain} />
        <Field label="Phone" name="phone" type="tel" required plain={isPlain} />
      </div>
      <div className={isPlain ? 'grid gap-4' : 'grid gap-4'}>
        <label className="grid gap-2">
          <span
            className={
              isPlain
                ? 'text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-brand-charcoal'
                : 'text-[0.92rem] font-medium text-brand-charcoal'
            }
          >
            Project Type
          </span>
          <select
            name="projectType"
            className={
              isPlain
                ? 'border border-brand-line bg-white px-4 py-3 text-[0.9rem] text-brand-charcoal outline-none transition focus:border-[#18dbcb]'
                : 'rounded-[1.15rem] border border-brand-line bg-white px-4 py-3.5 text-sm outline-none focus:border-[#18dbcb]'
            }
          >
            {projectTypes.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        <label className="grid gap-2">
          <span
            className={
              isPlain
                ? 'text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-brand-charcoal'
                : 'text-[0.92rem] font-medium text-brand-charcoal'
            }
          >
            Message
          </span>
          <textarea
            name="message"
            rows={isPlain ? 3 : 5}
            className={
              isPlain
                ? 'border border-brand-line bg-white px-4 py-3 text-[0.9rem] leading-6 outline-none transition focus:border-[#18dbcb]'
                : 'rounded-[1.15rem] border border-brand-line bg-white px-4 py-3.5 text-sm outline-none focus:border-[#18dbcb]'
            }
            placeholder="Tell us about your project, timeframe and location."
            required
          />
        </label>
      </div>

      <label
        className={
          isPlain
            ? 'flex items-start gap-3 bg-brand-soft px-4 py-3 text-[0.84rem] leading-5 text-brand-charcoal'
            : 'flex items-start gap-3 rounded-[1.15rem] bg-brand-soft px-4 py-3.5 text-sm text-brand-charcoal'
        }
      >
        <input type="checkbox" name="siteVisit" className="mt-1 h-4 w-4 rounded border-brand-line text-[#18dbcb] focus:ring-[#18dbcb]" />
        <span>Request Site Visit</span>
      </label>

      <div className={isPlain ? 'flex flex-col gap-2.5 pt-0.5 sm:flex-row' : 'flex flex-col gap-3 sm:flex-row'}>
        <Button type="submit" className="w-full sm:w-auto">
          {submitting ? 'Sending...' : mode === 'career' ? 'Submit Application' : 'SUBMIT'}
        </Button>
        <Button href={`mailto:${siteConfig.email}?subject=Realmax%20Quote%20Request`} variant="secondary" className="w-full sm:w-auto">
          REQUEST QUOTE
        </Button>
      </div>
      <div className={isPlain ? 'border-t border-brand-line pt-3.5' : 'border-t border-brand-line pt-4'}>
        <div className={isPlain ? 'flex items-start gap-3 text-[0.82rem] leading-5 text-brand-muted' : 'flex items-start gap-3 text-[0.92rem] leading-6 text-brand-muted'}>
          <CheckIcon className="mt-0.5 h-4 w-4 text-[#18dbcb]" />
          <span>We usually reply within one business day with the next practical step.</span>
        </div>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required = false,
  plain = false
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  plain?: boolean;
}) {
  return (
    <label className="grid gap-2">
      <span
        className={
          plain
            ? 'text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-brand-charcoal'
            : 'text-[0.92rem] font-medium text-brand-charcoal'
        }
      >
        {label}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className={
          plain
            ? 'border border-brand-line bg-white px-4 py-3 text-[0.9rem] outline-none transition focus:border-[#18dbcb]'
            : 'rounded-[1.15rem] border border-brand-line bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#18dbcb]'
        }
      />
    </label>
  );
}
