import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/breadcrumb';
import { SectionHeading } from '@/components/section-heading';
import { blogCategories } from '@/lib/content';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Blog',
  description:
    'Future blog structure for Realmax Interior, including project updates, technical insight and planning advice.',
  path: '/blog'
});

const posts = [
  {
    title: 'Choosing the right flooring system for apartments',
    category: 'Technical Insight',
    description: 'How to think about durability, acoustic performance and finish quality in multi-unit residential projects.'
  },
  {
    title: 'What to look for in a waterproofing contractor',
    category: 'Planning Advice',
    description: 'A simple guide for builders, developers and homeowners planning wet-area works.'
  },
  {
    title: 'Project spotlight: premium apartment finishing in Auckland',
    category: 'Project Spotlight',
    description: 'A future structure for showcasing the kinds of residential projects Realmax is known for.'
  }
];

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-8xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Blog' }]} />
      <SectionHeading
        className="mt-6"
        eyebrow="SEO ready"
        title="A future content hub for project updates and advice."
        description="This section is set up for ongoing blog content, category filtering and internal linking as the website grows."
      />

      <div className="mt-10 flex flex-wrap gap-3">
        {blogCategories.map((category) => (
          <span key={category} className="rounded-full border border-brand-line bg-white px-4 py-2 text-sm text-brand-charcoal shadow-soft">
            {category}
          </span>
        ))}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {posts.map((post) => (
          <article key={post.title} className="rounded-[2rem] border border-brand-line bg-white p-7 shadow-premium">
            <p className="text-sm font-bold uppercase tracking-[0.26em] text-brand-blue">{post.category}</p>
            <h2 className="mt-4 font-display text-2xl text-brand-charcoal">{post.title}</h2>
            <p className="mt-4 text-sm leading-7 text-brand-muted">{post.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
