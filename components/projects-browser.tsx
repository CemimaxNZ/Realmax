'use client';

import { useMemo, useState } from 'react';
import { Button } from '@/components/button';
import { FadeIn } from '@/components/fade-in';
import { ProjectCard } from '@/components/project-card';
import type { Project } from '@/types';

const filters = ['All', 'Residential', 'Commercial', 'Hospitality', 'Retail', 'Education'] as const;

export function ProjectsBrowser({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) => project.type === activeFilter);
  }, [activeFilter, projects]);

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-3">
        {filters.map((filter) => (
          <Button
            key={filter}
            variant={activeFilter === filter ? 'primary' : 'secondary'}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </Button>
        ))}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <FadeIn key={project.slug} delay={index * 0.03}>
            <ProjectCard project={project} />
          </FadeIn>
        ))}
      </div>
    </>
  );
}

