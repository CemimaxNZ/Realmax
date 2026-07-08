import Link from 'next/link';
import Image from 'next/image';
import { navLinks, siteConfig } from '@/lib/content';
import { LocationIcon, MailIcon, PhoneIcon } from '@/components/icons';

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-line bg-white text-brand-charcoal">
      <div className="relative overflow-hidden border-b border-brand-line">
        <div className="absolute inset-0">
          <Image
            src="/images/footer-skyline.png"
            alt="Auckland skyline"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-white/50" />
        </div>

        <div className="relative mx-auto max-w-8xl px-5 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
            <div>
              <Image src="/images/realmax-logo.png" alt={siteConfig.name} width={1582} height={784} className="h-24 w-auto object-contain" />
              <p className="mt-5 max-w-xl text-base leading-8 font-medium text-brand-charcoal/72">
                Premium flooring, waterproofing and tiling specialists for residential and commercial construction projects across New
                Zealand.
              </p>
            </div>
            <div>
              <div className="text-base font-bold uppercase tracking-[0.28em] text-brand-blue">EXPLORE</div>
              <div className="mt-5 grid gap-3">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-charcoal transition hover:text-brand-blue">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <div className="text-base font-bold uppercase tracking-[0.28em] text-brand-blue">CONTACT</div>
              <div className="mt-5 space-y-4 text-sm font-medium text-brand-charcoal/72">
                <p className="flex items-start gap-3">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  <span>{siteConfig.phone}</span>
                </p>
                <p className="flex items-start gap-3">
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  <span>{siteConfig.email}</span>
                </p>
                <p className="flex items-start gap-3">
                  <LocationIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  <span>{siteConfig.address}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white">
        <div className="mx-auto flex max-w-8xl flex-col gap-3 px-5 py-6 text-sm text-brand-charcoal/70 sm:px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} {siteConfig.name}. ALL RIGHTS RESERVED.</p>
          <p>DESIGNED FOR HIGH-QUALITY ENQUIRIES AND PROJECT-LED GROWTH.</p>
        </div>
      </div>
    </footer>
  );
}
