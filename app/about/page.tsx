import type { Metadata } from 'next';
import Image from 'next/image';
import { Button } from '@/components/button';
import { Breadcrumb } from '@/components/breadcrumb';
import { CtaBanner } from '@/components/cta-banner';
import { FadeIn } from '@/components/fade-in';
import { CheckIcon } from '@/components/icons';
import { PageHeroBanner } from '@/components/page-hero-banner';
import { aboutHighlights, siteConfig } from '@/lib/content';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'About Realmax Interior',
  description:
    'Learn about Realmax Interior, a specialist Auckland contractor delivering flooring, waterproofing, tiling, gib fixing, stopping and painting services since 2015.',
  path: '/about'
});

export default function AboutPage() {
  return (
    <div>
      <PageHeroBanner
        eyebrow="ABOUT REALMAX"
        title="A FINISHING CONTRACTOR WITH THE CAPABILITY TO HANDLE REAL PROJECT PRESSURE."
        image="/images/banners/about-banner-v2.webp"
        imageAlt="Realmax Interior about us banner showing a premium bathroom interior"
        titleSize="small"
      />

      <div className="mx-auto max-w-8xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
        <div className="mt-10 space-y-12">
          <FadeIn>
            <section className="relative lg:min-h-[22rem]">
              <div className="bg-brand-blue px-6 py-7 sm:px-8 sm:py-8 lg:min-h-[18.5rem] lg:px-10 lg:py-6 xl:px-14">
                <div className="max-w-[40rem] lg:max-w-[46%]">
                  <h2 className="max-w-[24ch] font-display text-[1.55rem] leading-[0.95] tracking-[-0.045em] text-white sm:text-[2rem] lg:text-[2.35rem] xl:text-[2.55rem]">
                    Premium finishing for residential and commercial construction.
                  </h2>
                  <div className="mt-4 h-[2px] w-16 bg-white/75" />
                  <div className="mt-4 max-w-[31rem] space-y-3 text-[0.92rem] leading-6 text-white/92 sm:text-[0.96rem]">
                    <p>
                      Established in 2015, Realmax delivers flooring, waterproofing and tiling with 40+ experienced professionals across New
                      Zealand.
                    </p>
                    <p>
                      We support residential and commercial construction teams with dependable scheduling, clean finishes and practical on-site
                      coordination from early planning through to final handover.
                    </p>
                    <p>
                      Our focus is simple: make delivery easier for the builder, protect programme certainty on site and leave every project with a
                      precise, high-quality finish.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 lg:absolute lg:right-[1.75rem] lg:top-1/2 lg:mt-0 lg:w-[22.5rem] lg:-translate-y-1/2 xl:right-[2.5rem] xl:w-[25rem]">
                <div className="overflow-hidden bg-white shadow-[0_28px_60px_rgba(17,24,39,0.22)]">
                  <Image
                    src="/images/about/about-realmax-feature.png"
                    alt="Realmax Interior feature image"
                    width={2790}
                    height={2200}
                    className="h-full w-full object-contain"
                    sizes="(max-width: 1024px) 100vw, 25rem"
                  />
                </div>
              </div>
            </section>
          </FadeIn>

        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-stretch">
          <FadeIn direction="right">
            <div className="h-full rounded-[2rem] border border-brand-line bg-white p-8 shadow-premium">
              <div className="text-sm font-bold uppercase tracking-[0.26em] text-brand-blue">OUR STORY</div>
              <h2 className="mt-4 font-display text-3xl text-brand-charcoal">Built on steady growth and repeat project trust.</h2>
              <p className="mt-4 text-sm leading-7 text-brand-muted">
                Realmax Interior is based in Auckland and works across New Zealand on projects where detail, timing and finish quality are critical.
              </p>
              <div className="mt-8 grid gap-3">
                {aboutHighlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-brand-blue/20 bg-brand-blue/12 px-4 py-3 shadow-[0_14px_30px_rgba(15,94,168,0.08)]"
                  >
                    <div className="flex items-center gap-3">
                      <CheckIcon className="h-[1.05rem] w-[1.05rem] text-black" />
                      <span className="text-sm font-extrabold text-black">{item}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <div className="border-t border-brand-line lg:flex lg:h-full lg:flex-col lg:border-t-0">
            <FadeIn>
              <div className="py-5 first:pt-0 lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:py-0">
                <p className="inline-flex items-center gap-3 text-[1rem] font-extrabold uppercase tracking-[0.3em] text-brand-blue">
                  <span className="h-px w-7 bg-brand-blue/40" />
                  MISSION
                </p>
                <h3 className="mt-3 font-display text-[1.5rem] leading-[1.05] text-brand-charcoal">DELIVER WORK THAT FEELS CALM, PRECISE AND DEPENDABLE.</h3>
                <p className="mt-3 text-sm leading-6 text-brand-muted">
                  To exceed client expectations through superior finishing services delivered with professionalism, integrity and a disciplined project
                  approach.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.05}>
              <div className="border-t border-brand-line py-5 lg:flex lg:flex-1 lg:flex-col lg:justify-center">
                <p className="inline-flex items-center gap-3 text-[1rem] font-extrabold uppercase tracking-[0.3em] text-brand-blue">
                  <span className="h-px w-7 bg-brand-blue/40" />
                  VISION
                </p>
                <h3 className="mt-3 font-display text-[1.5rem] leading-[1.05] text-brand-charcoal">BE THE FINISHING PARTNER BUILDERS CALL WHEN THE STANDARD MATTERS.</h3>
                <p className="mt-3 text-sm leading-6 text-brand-muted">
                  To be recognised as a leading provider of interior finishing solutions known for excellence, innovation and client satisfaction.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="border-t border-brand-line py-5 pb-0 lg:flex lg:flex-1 lg:flex-col lg:justify-center">
                <p className="inline-flex items-center gap-3 text-[1rem] font-extrabold uppercase tracking-[0.3em] text-brand-blue">
                  <span className="h-px w-7 bg-brand-blue/40" />
                  TEAM
                </p>
                <h3 className="mt-3 font-display text-[1.5rem] leading-[1.05] text-brand-charcoal">A STRUCTURED TEAM WITH PRACTICAL SITE EXPERIENCE.</h3>
                <p className="mt-3 text-sm leading-6 text-brand-muted">
                  Flooring, tiling, waterproofing, gib fixing, stopping and painting specialists working together to support efficient delivery.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>

        <div className="mt-16">
          <CtaBanner
            title="TALK TO THE TEAM THAT UNDERSTANDS PREMIUM FINISHING WORK."
            description={`CALL ${siteConfig.phone} OR SEND THROUGH YOUR PROJECT DETAILS AND WE WILL HELP YOU SCOPE THE RIGHT SOLUTION.`}
          />
        </div>
      </div>
    </div>
  );
}
