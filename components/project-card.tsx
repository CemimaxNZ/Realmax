import Image from 'next/image';
import type { Project } from '@/types';
import { cn } from '@/lib/utils';

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <article className={cn('group overflow-hidden rounded-[1.75rem] border border-brand-line bg-white shadow-premium transition hover:-translate-y-1', compact ? 'h-full' : '')}>
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-soft">
        <Image
          src={project.image}
          alt={`${project.name} project in ${project.location}`}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
        <div className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-charcoal backdrop-blur">
          {project.type}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl text-brand-charcoal">{project.name}</h3>
            <p className="mt-1 text-sm text-brand-muted">{project.location}</p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-7 text-brand-muted">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.services.map((item) => (
            <span key={item} className="rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand-charcoal">
              {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
