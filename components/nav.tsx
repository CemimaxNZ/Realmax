'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { navLinks, siteConfig } from '@/lib/content';
import { Button } from '@/components/button';
import { cn } from '@/lib/utils';
import { CloseIcon, MailIcon, MenuIcon, PhoneIcon } from '@/components/icons';

function FacebookIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M13.4 20V12.8H15.8L16.2 10H13.4V8.2C13.4 7.4 13.8 6.6 15.2 6.6H16.3V4.2C16.3 4.2 15.3 4 14.3 4C12.1 4 10.7 5.3 10.7 7.8V10H8.1V12.8H10.7V20H13.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.1" cy="6.9" r="1" fill="currentColor" />
    </svg>
  );
}

function YouTubeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 8.6C19.8 7.7 19.1 7 18.2 6.8C16.6 6.4 12 6.4 12 6.4C12 6.4 7.4 6.4 5.8 6.8C4.9 7 4.2 7.7 4 8.6C3.6 10.2 3.6 12 3.6 12C3.6 12 3.6 13.8 4 15.4C4.2 16.3 4.9 17 5.8 17.2C7.4 17.6 12 17.6 12 17.6C12 17.6 16.6 17.6 18.2 17.2C19.1 17 19.8 16.3 20 15.4C20.4 13.8 20.4 12 20.4 12C20.4 12 20.4 10.2 20 8.6Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M10.3 14.7V9.3L14.7 12L10.3 14.7Z" fill="currentColor" />
    </svg>
  );
}

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-line bg-white/95 backdrop-blur-xl">
      <div className="bg-[#17151b] text-white">
        <div className="mx-auto flex max-w-8xl flex-col gap-3 px-5 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex flex-col gap-3 text-sm font-semibold sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <div className="flex items-center gap-3">
              <PhoneIcon className="h-4 w-4 text-brand-blue" />
              <span>{siteConfig.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <MailIcon className="h-4 w-4 text-brand-blue" />
              <span>{siteConfig.email}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white">
              <YouTubeIcon className="h-[1.1rem] w-[1.1rem]" />
            </span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white">
              <InstagramIcon className="h-[1.1rem] w-[1.1rem]" />
            </span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white">
              <FacebookIcon className="h-[1.1rem] w-[1.1rem]" />
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-8xl grid-cols-[auto_1fr_auto] items-center gap-6 px-5 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <Image
            src="/images/realmax-logo.png"
            alt={siteConfig.name}
            width={1582}
            height={784}
            className="h-[4.5rem] w-auto object-contain sm:h-24"
            priority
          />
        </Link>

        <nav className="hidden items-center justify-center gap-10 lg:flex xl:gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-extrabold uppercase tracking-[0.2em] text-brand-charcoal/85 transition hover:text-[#18dbcb]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center justify-end lg:flex">
          <Button href="/contact">
            GET A FREE QUOTE
          </Button>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-line bg-white text-brand-charcoal lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div className={cn('border-t border-brand-line bg-white lg:hidden', open ? 'block' : 'hidden')}>
        <div className="mx-auto max-w-8xl px-5 py-5 sm:px-6">
          <div className="grid gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-extrabold uppercase tracking-[0.18em] text-brand-charcoal transition hover:bg-brand-soft"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-5">
            <Button href="/contact" className="w-full">
              GET A FREE QUOTE
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
