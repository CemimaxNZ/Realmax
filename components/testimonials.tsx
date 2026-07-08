import { testimonials } from '@/lib/content';
import { FadeIn } from '@/components/fade-in';
import { SectionHeading } from '@/components/section-heading';

export function Testimonials() {
  return (
    <section className="mx-auto max-w-8xl px-5 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Client confidence"
        title="The kind of partner clients trust on projects that matter."
        description="Realmax is built for coordinated delivery, clear communication and a finish standard that holds up in the real world."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {testimonials.map((item, index) => (
          <FadeIn key={item.quote} delay={index * 0.08}>
            <figure className="h-full rounded-3xl border border-brand-line bg-white p-7 shadow-premium">
              <blockquote className="text-base leading-7 text-brand-charcoal">“{item.quote}”</blockquote>
              <figcaption className="mt-6 border-t border-brand-line pt-5">
                <div className="font-semibold text-brand-charcoal">{item.author}</div>
                <div className="text-sm text-brand-muted">{item.role}</div>
              </figcaption>
            </figure>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

