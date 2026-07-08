import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import { Breadcrumb } from '@/components/breadcrumb';
import { ContactForm } from '@/components/contact-form';
import { LocationIcon, MailIcon, PhoneIcon } from '@/components/icons';
import { siteConfig } from '@/lib/content';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Contact',
  description:
    'Contact Realmax Interior for flooring, waterproofing and tiling enquiries, site visits and project quotes across New Zealand.',
  path: '/contact'
});

export default function ContactPage() {
  return (
    <div>
      <section className="relative border-b border-brand-line bg-white">
        <div className="w-full py-6 lg:py-8">
          <div className="relative h-[238px] overflow-hidden sm:h-[278px] lg:h-[318px]">
            <iframe
              title="Realmax Interior office location"
              src={siteConfig.mapEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 bg-white/10" />
            <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8">
              <a
                href={siteConfig.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="pointer-events-auto inline-flex items-center rounded-full bg-white px-6 py-4 text-sm font-semibold text-brand-charcoal shadow-[0_24px_50px_rgba(24,219,203,0.18)] transition hover:-translate-y-0.5"
              >
                Open In Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]} />

        <div className="mt-10 grid border border-brand-line bg-white shadow-premium lg:grid-cols-[0.8fr_1.2fr]">
          <section className="flex flex-col bg-[#f7f9fc] px-8 py-9 sm:px-10 lg:px-11 lg:py-10">
            <h1 className="font-display text-[2.95rem] leading-[0.92] tracking-[-0.05em] text-brand-charcoal sm:text-[3.35rem] lg:text-[3.65rem]">
              Get In Touch.
            </h1>

            <div className="mt-8 space-y-7">
              <InfoBlock
                icon={<LocationIcon className="h-6 w-6 text-[#18dbcb]" />}
                title="Head Office"
                lines={['SuitA 23 Canaveral Drive, Rosedale, Auckland 0632, New Zealand']}
              />
              <InfoBlock icon={<MailIcon className="h-6 w-6 text-[#18dbcb]" />} title="Email Us" lines={[siteConfig.email]} />
              <InfoBlock icon={<PhoneIcon className="h-6 w-6 text-[#18dbcb]" />} title="Call Us" lines={[siteConfig.phone]} />
            </div>

            <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-brand-line bg-white shadow-[0_18px_40px_rgba(17,24,39,0.08)] lg:mt-14">
              <div className="relative">
                <Image
                  src="/images/contact/contact-materials-collage.jpg"
                  alt="Realmax Interior flooring, timber, carpet and tile materials collage"
                  width={1200}
                  height={1257}
                  className="h-auto w-full object-contain"
                  sizes="(max-width: 1024px) 100vw, 420px"
                />
              </div>
            </div>
          </section>

          <section className="px-8 py-8 sm:px-10 lg:px-11 lg:py-9">
            <div className="max-w-[40rem]">
              <h2 className="font-display text-[2.25rem] leading-[0.94] tracking-[-0.05em] text-brand-charcoal sm:text-[2.5rem] lg:text-[2.8rem]">
                Let&apos;s Talk With Us.
              </h2>
              <p className="mt-4 max-w-[32rem] text-[0.9rem] leading-6 text-brand-muted">
                Please fill out the form below and we will contact you back as soon as possible.
              </p>
            </div>

            <div className="mt-7 max-w-[52rem]">
              <ContactForm variant="plain" />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function InfoBlock({
  icon,
  title,
  lines
}: {
  icon: ReactNode;
  title: string;
  lines: string[];
}) {
  return (
    <div className="flex items-start gap-6">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#f7f3ea]">{icon}</div>
      <div>
        <h3 className="text-[1.8rem] font-semibold leading-[0.95] tracking-[-0.04em] text-brand-charcoal">{title}</h3>
        <div className="mt-3 max-w-[22rem] space-y-0 text-[0.98rem] leading-8 text-brand-charcoal/82">
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
