import type { Service } from '@/types';

const flooringBackgrounds: Record<string, string> = {
  'Engineered Timber Flooring': '/images/services/flooring/engineered-timber.jpg',
  'SPC Flooring': '/images/services/flooring/spc.jpg',
  'Laminate Flooring': '/images/services/flooring/laminate.jpg',
  'Vinyl Flooring': '/images/services/flooring/vinyl.jpg',
  'Carpet Installation': '/images/services/flooring/carpet.jpg',
  'Solid Timber Flooring': '/images/services/flooring/solid.jpg'
};

export function ServiceCard({ service, compact = false }: { service: Service; compact?: boolean }) {
  const backgroundImage = flooringBackgrounds[service.name];

  return (
    <article className="group h-full overflow-hidden rounded-[1.75rem] border border-brand-line bg-white shadow-premium transition duration-500 hover:-translate-y-1">
      <div
        className="h-full bg-[linear-gradient(180deg,rgba(24,219,203,0.14)_0%,rgba(24,219,203,0.08)_26%,rgba(255,255,255,0.98)_100%)] bg-cover bg-center bg-no-repeat p-5 sm:p-6"
        style={
          backgroundImage
            ? {
                backgroundImage: `linear-gradient(rgba(255,255,255,0.5), rgba(255,255,255,0.5)), url('${backgroundImage}')`
              }
            : undefined
        }
      >
        <h3 className="font-display text-[1.22rem] leading-[1.08] text-brand-charcoal">{service.name}</h3>
        <p className="mt-2.5 text-[0.88rem] leading-6 text-brand-muted">{service.description}</p>
        {!compact ? (
          <>
            <div className="mt-4 border-t border-brand-line pt-4">
              <div className="text-[0.82rem] font-bold uppercase tracking-[0.24em] text-brand-blue">Benefits</div>
              <ul className="mt-2.5 grid gap-2 text-[0.85rem] leading-5 text-brand-charcoal">
                {service.benefits.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : null}
      </div>
    </article>
  );
}
