import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/breadcrumb';
import { PageHeroBanner } from '@/components/page-hero-banner';
import { portfolioProjects } from '@/lib/content';
import { createMetadata } from '@/lib/seo';
import { ProjectsBrowser } from '@/components/projects-browser';

export const metadata: Metadata = createMetadata({
  title: 'Projects',
  description:
    'Browse Realmax Interior project experience across apartments, hotels, retail fit-outs, education and commercial developments.',
  path: '/projects'
});

export default function ProjectsPage() {
  return (
    <div>
      <PageHeroBanner
        eyebrow="PROJECT"
        title="PROJECT EXPERIENCE THAT SHOWS UP IN THE DETAIL."
        description="A curated view of Realmax's work across Auckland and New Zealand, with projects ranging from apartment towers to hospitality and retail environments."
        image="/images/banners/projects-banner.jpg"
        imageAlt="Realmax Interior projects banner showing a premium bathroom interior"
      />

      <div className="mx-auto max-w-8xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Projects' }]} />

        <div className="mt-10">
          <ProjectsBrowser projects={portfolioProjects} />
        </div>
      </div>
    </div>
  );
}
