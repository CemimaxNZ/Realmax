import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/breadcrumb';
import { ContactForm } from '@/components/contact-form';
import { CtaBanner } from '@/components/cta-banner';
import { SectionHeading } from '@/components/section-heading';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Careers',
  description:
    'Explore careers at Realmax Interior and join a team delivering flooring, waterproofing and tiling work across New Zealand.',
  path: '/careers'
});

export default function CareersPage() {
  return (
    <div className="mx-auto max-w-8xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Careers' }]} />
      <SectionHeading
        className="mt-6"
        eyebrow="Careers"
        title="Build a career with a team that values pride in the finish."
        description="Realmax welcomes people who care about quality, take safety seriously and want to grow in a professional construction environment."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <div className="rounded-[2rem] border border-brand-line bg-white p-8 shadow-premium">
          <h3 className="font-display text-2xl text-brand-charcoal">Company culture</h3>
          <p className="mt-4 text-sm leading-7 text-brand-muted">
            Practical, collaborative and quality-focused. We expect people to show up prepared and take pride in the details.
          </p>
        </div>
        <div className="rounded-[2rem] border border-brand-line bg-white p-8 shadow-premium">
          <h3 className="font-display text-2xl text-brand-charcoal">Training</h3>
          <p className="mt-4 text-sm leading-7 text-brand-muted">
            The company profile reflects a team built on site safety training and hands-on experience across multiple finishing disciplines.
          </p>
        </div>
        <div className="rounded-[2rem] border border-brand-line bg-white p-8 shadow-premium">
          <h3 className="font-display text-2xl text-brand-charcoal">Career opportunities</h3>
          <p className="mt-4 text-sm leading-7 text-brand-muted">
            We are open to skilled applicants across flooring, tiling, waterproofing, gib fixing, stopping and painting.
          </p>
        </div>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="rounded-[2rem] border border-brand-line bg-white p-8 shadow-premium">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-blue">Future applications</p>
          <h2 className="mt-4 font-display text-3xl text-brand-charcoal">Tell us where you can add value.</h2>
          <p className="mt-4 text-sm leading-7 text-brand-muted">
            If you are looking for a role in a growing construction business that values workmanship and reliability, we would like to hear from
            you.
          </p>
        </div>
        <ContactForm mode="career" />
      </div>

      <div className="mt-16">
        <CtaBanner
          title="Interested in joining the team?"
          description="Send through your details and let us know the area of work you are strongest in."
        />
      </div>
    </div>
  );
}
