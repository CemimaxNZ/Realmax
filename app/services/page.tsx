import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/breadcrumb';
import { CtaBanner } from '@/components/cta-banner';
import { FadeIn } from '@/components/fade-in';
import { PageHeroBanner } from '@/components/page-hero-banner';
import { ServiceCard } from '@/components/service-card';
import { serviceGroups } from '@/lib/content';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Services',
  description:
    'Discover Realmax Interior flooring, waterproofing and tiling services for residential and commercial construction projects across New Zealand.',
  path: '/services'
});

export default function ServicesPage() {
  return (
    <div>
      <PageHeroBanner
        eyebrow="SERVICES"
        title="PREMIUM FLOORING, WATERPROOFING & TILING."
        description="Specialist interior finishing services delivered with precision, quality and dependable site experience."
        image="/images/banners/services-banner.jpg"
        imageAlt="Realmax Interior services banner showing flooring installation and tiling work"
      />

      <div className="mx-auto max-w-8xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />

        {serviceGroups.map((group, groupIndex) => (
          <section key={group.title} className="mt-14 first:mt-10">
            <div className="mb-7 flex flex-col gap-2.5">
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#18dbcb]">{group.eyebrow.toUpperCase()}</p>
              <h2 className="font-display text-3xl text-brand-charcoal">{group.title}</h2>
              <p className="max-w-3xl text-sm leading-7 text-brand-muted">{group.summary}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {group.items.map((service, index) => (
                <FadeIn key={service.slug} delay={groupIndex * 0.04 + index * 0.03}>
                  <ServiceCard service={service} />
                </FadeIn>
              ))}
            </div>
          </section>
        ))}

        <div className="mt-16">
          <CtaBanner
            title="NEED DETAILED PRICING OR A PROJECT DISCUSSION?"
            description="SEND US YOUR DRAWINGS, SCOPE OR PROGRAMME AND WE WILL COME BACK WITH A PRACTICAL NEXT STEP."
          />
        </div>
      </div>
    </div>
  );
}
