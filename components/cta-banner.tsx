import { Button } from '@/components/button';

type CtaBannerProps = {
  title: string;
  description: string;
};

export function CtaBanner({ title, description }: CtaBannerProps) {
  return (
    <section className="mx-auto max-w-8xl px-5 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] border border-brand-line bg-brand-charcoal px-6 py-12 text-white shadow-premium sm:px-10 lg:px-14">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/50">READY TO GET STARTED</p>
            <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">{title}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/72 sm:text-base">{description}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Button href="/contact">GET A FREE QUOTE</Button>
            <Button href="/projects" variant="secondary">
              VIEW PROJECTS
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
