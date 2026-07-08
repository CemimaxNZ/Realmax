import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', align === 'center' ? 'mx-auto text-center' : 'text-left', className)}>
      {eyebrow ? (
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#18dbcb]">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-3xl leading-tight text-brand-charcoal sm:text-4xl lg:text-5xl">{title}</h2>
      {description ? <p className="mt-5 text-base leading-7 text-brand-muted sm:text-lg">{description}</p> : null}
    </div>
  );
}
