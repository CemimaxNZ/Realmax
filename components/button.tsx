import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ButtonProps = {
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  children: ReactNode;
  type?: 'button' | 'submit';
  onClick?: () => void;
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] transition duration-300 focus:outline-none focus:ring-2 focus:ring-[#18dbcb] focus:ring-offset-2';

export function Button({
  href,
  variant = 'primary',
  className,
  children,
  type = 'button',
  onClick
}: ButtonProps) {
  const styles = {
    primary: 'bg-[#18dbcb] text-white shadow-soft hover:-translate-y-0.5 hover:bg-[#18dbcb] hover:opacity-95',
    secondary: 'bg-white text-brand-charcoal ring-1 ring-brand-line hover:bg-brand-soft',
    ghost: 'bg-transparent text-brand-charcoal hover:bg-brand-soft'
  }[variant];

  const classes = cn(base, styles, className);

  if (href) {
    const isExternal = /^(https?:|mailto:|tel:)/.test(href);
    if (isExternal) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
