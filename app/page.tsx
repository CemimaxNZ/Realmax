import type { Metadata } from 'next';
import Image from 'next/image';
import { CtaBanner } from '@/components/cta-banner';
import { FadeIn } from '@/components/fade-in';
import { SectionHeading } from '@/components/section-heading';
import { StatCounter } from '@/components/stat-counter';
import { aboutHighlights, clientLogos, stats, valuePoints } from '@/lib/content';
import { createMetadata } from '@/lib/seo';
import { CheckIcon } from '@/components/icons';

export const metadata: Metadata = createMetadata({
  title: 'Premium Flooring, Waterproofing & Tiling Solutions in New Zealand',
  description:
    'Realmax Interior delivers premium flooring, waterproofing and tiling services for apartments, hotels, retail fit-outs and commercial construction projects across New Zealand.',
  path: '/'
});

export default function HomePage() {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-8xl px-5 pb-2 pt-8 sm:px-6 lg:px-8 lg:pt-10">
          <div className="relative overflow-hidden rounded-[2rem] shadow-[0_28px_60px_rgba(17,24,39,0.12)] lg:rounded-[2.2rem]">
            <div className="relative h-[280px] sm:h-[320px] lg:h-[380px]">
              <Image
                src="/images/banners/home-banner-v5.webp"
                alt="Realmax Interior premium bathroom project"
                fill
                priority
                className="object-cover object-[62%_center] scale-[1.1] brightness-[1.12]"
                sizes="(max-width: 1536px) 100vw, 1400px"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,12,24,0.56)_0%,rgba(8,12,24,0.34)_28%,rgba(8,12,24,0.14)_58%,rgba(8,12,24,0.02)_100%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0)_100%)]" />

              <div className="relative flex h-full items-center px-7 sm:px-10 lg:px-14">
                <div className="max-w-[820px] pb-3 pt-8 sm:pt-10 lg:max-w-[760px] lg:pb-1 lg:pt-14">
                  <FadeIn>
                    <h1 className="max-w-[10.8ch] font-display text-[1.65rem] leading-[0.9] tracking-[-0.055em] text-white sm:text-[2.18rem] lg:text-[2.8rem]">
                      Professional Flooring, Waterproofing & Tiling Solutions for New Zealand
                    </h1>
                  </FadeIn>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-7 sm:mt-8 lg:mt-10">
            <div className="flex gap-3 overflow-x-auto pb-1 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:pb-0">
              {aboutHighlights.map((item) => (
                <div
                  key={item}
                  className="flex min-w-[220px] items-center gap-3 rounded-2xl border border-brand-blue/30 bg-brand-blue/35 px-4 py-3.5 text-sm font-bold text-black shadow-[0_18px_35px_rgba(15,94,168,0.12)] lg:min-w-0"
                >
                  <CheckIcon className="h-4 w-4 text-black" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <section className="mx-auto max-w-8xl px-5 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="ABOUT REALMAX"
          title="A SPECIALIST FINISHING CONTRACTOR BUILT FOR SCALE, DETAIL AND RELIABILITY."
          description="Founded in 2015, Realmax Interior has grown into a trusted interior finishing partner for residential and commercial construction across New Zealand."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <FadeIn>
            <div className="rounded-[2rem] border border-brand-line bg-white p-8 shadow-premium">
              <p className="text-base leading-8 text-brand-muted">
                Realmax Interior is a specialist contractor with proven capability in flooring, waterproofing, tiling, gib fixing and stopping, and
                interior and exterior painting. The company profile shows a team of more than 40 experienced professionals, all site safety trained
                and equipped to deliver high-quality results on live projects.
              </p>
              <p className="mt-5 text-base leading-8 text-brand-muted">
                Our work spans apartment developments, hotels, retail fit-outs, terraces, mixed-use buildings and education projects. The focus is
                simple: deliver a seamless process, a quality finish and dependable project support from start to handover.
              </p>
            </div>
          </FadeIn>
          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <StatCounter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} detail={stat.detail} />
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-8xl px-5 py-18 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-[74rem]">
          <p className="mb-3 text-[0.82rem] font-bold uppercase tracking-[0.28em] text-[#18dbcb]">WHY REALMAX</p>
          <h2 className="max-w-[22ch] font-display text-[1.8rem] leading-[1.02] tracking-[-0.035em] text-brand-charcoal sm:text-[2.18rem] lg:text-[2.7rem]">
            THE RIGHT BALANCE OF CRAFTSMANSHIP, SCALE AND DEPENDABLE DELIVERY.
          </h2>
          <p className="mt-4 max-w-[48rem] text-[0.98rem] leading-[1.65] text-brand-muted sm:text-[1.02rem]">
            Realmax is built for projects where quality, safety and sequencing matter just as much as the finish itself.
          </p>
        </div>
        <div className="mt-10 grid gap-3 md:grid-cols-2 xl:grid-cols-3 lg:gap-4">
          {valuePoints.map((item, index) => (
            <FadeIn key={item} delay={index * 0.05}>
              <div className="rounded-[1.6rem] border border-brand-line bg-white p-5 shadow-premium lg:p-6">
                <h3 className="font-display text-[1.32rem] leading-[1.15] text-brand-blue lg:text-[1.42rem]">{item}</h3>
                <p className="mt-2.5 text-[0.92rem] leading-[1.7] text-brand-muted">
                  We combine practical site experience with a disciplined approach to scheduling, coordination and quality control.
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-8xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <SectionHeading
          eyebrow="CLIENTS"
          title="TRUSTED BY BUILDERS, DEVELOPERS AND CONSTRUCTION PARTNERS ACROSS NEW ZEALAND."
          description="The company profile highlights the breadth of construction companies, developers and delivery partners Realmax has worked with across residential and commercial projects."
        />
        <FadeIn className="mt-12">
          <div className="px-0 py-1 sm:px-0.5 lg:px-1">
            <div className="grid grid-cols-2 gap-x-2 gap-y-2 sm:grid-cols-3 sm:gap-x-2.5 sm:gap-y-2.5 md:grid-cols-4 md:gap-x-3 md:gap-y-3 lg:grid-cols-5 lg:gap-x-3 lg:gap-y-3">
              {clientLogos.map((logo) => (
                <div key={logo.name} className="flex h-[78px] items-center justify-center transition-transform duration-300 hover:-translate-y-1 lg:h-[84px]">
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    width={252}
                    height={114}
                    className="max-h-[66px] w-auto object-contain opacity-95 lg:max-h-[72px]"
                    sizes="(max-width: 640px) 45vw, (max-width: 1280px) 18vw, 12vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      <div className="pb-14 pt-2 sm:pb-20 lg:pb-24">
        <CtaBanner
          title="NEED A SPECIALIST CONTRACTOR FOR YOUR NEXT PROJECT?"
          description="TALK TO REALMAX INTERIOR ABOUT FLOORING, WATERPROOFING AND TILING SOLUTIONS THAT ARE BUILT FOR PERFORMANCE, PRESENTATION AND PROJECT CERTAINTY."
        />
      </div>
    </>
  );
}
