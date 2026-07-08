import Link from 'next/link';

export function Breadcrumb({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-brand-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link href={item.href} className="transition hover:text-brand-blue">
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? 'text-brand-charcoal' : ''}>{item.label}</span>
              )}
              {!isLast ? <span className="text-brand-line">/</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

