import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/breadcrumb';
import { CtaBanner } from '@/components/cta-banner';
import { FadeIn } from '@/components/fade-in';
import { SectionHeading } from '@/components/section-heading';
import { StatCounter } from '@/components/stat-counter';
import { valuePoints } from '@/lib/content';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Why Realmax',
  description:
    'See why clients choose Realmax Interior for premium flooring, waterproofing and tiling on large-scale residential and commercial projects.',
  path: '/why-realmax'
});

export default function WhyRealmaxPage() {
  return (
    <div className="mx-auto max-w-8xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Why Realmax' }]} />
      <SectionHeading
        className="mt-6"
        eyebrow="Why Realmax"
        title="The case for choosing a specialist partner."
        description="Realmax brings the right mix of scale, workmanship and delivery discipline to projects where details cannot be left to chance."
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <StatCounter value={40} suffix="+" label="Skilled professionals" detail="Experienced site and finishing teams." />
        <StatCounter value={2015} suffix="" label="Established" detail="Working with clients since 2015." />
        <StatCounter value={100} suffix="%" label="Safety focus" detail="Site safety training across the team." />
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {valuePoints.map((point, index) => (
          <FadeIn key={point} delay={index * 0.04}>
            <div className="rounded-[2rem] border border-brand-line bg-white p-7 shadow-premium">
              <h3 className="font-display text-2xl text-brand-charcoal">{point}</h3>
              <p className="mt-3 text-sm leading-7 text-brand-muted">
                Realmax combines practical experience with clear communication and a consistent approach to quality control.
              </p>
            </div>
          </FadeIn>
        ))}
      </div>

      <div className="mt-16 rounded-[2rem] border border-brand-line bg-white p-8 shadow-premium">
        <p className="max-w-4xl text-base leading-8 text-brand-muted">
          Clients choose Realmax because the team understands how to work within active construction environments, coordinate with other trades and
          maintain a premium standard across large-volume delivery.
        </p>
      </div>

      <div className="mt-16">
        <CtaBanner
          title="Need a dependable specialist contractor?"
          description="We are ready to discuss your next flooring, waterproofing or tiling package."
        />
      </div>
    </div>
  );
}

