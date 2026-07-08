import type { FAQItem, Project, ServiceGroup, Testimonial } from '@/types';

export const siteConfig = {
  name: 'Realmax Interior',
  legalName: 'Realmax Interior Limited',
  location: 'Auckland, New Zealand',
  phone: '021 023 13450',
  email: 'info@realmaxinterior.com',
  address: 'SuitA 23 Canaveral Drive, Rosedale, Auckland 0632',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Realmax+Interior+Limited,+SuitA+23+Canaveral+Drive,+Rosedale,+Auckland+0632&hl=en',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Realmax%20Interior%20Limited%2C%20SuitA%2023%20Canaveral%20Drive%2C%20Rosedale%2C%20Auckland%200632&z=16&hl=en&gl=NZ&output=embed',
  yearsEstablished: 2015,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://realmaxinterior.co.nz',
  description:
    'Premium flooring, waterproofing and tiling specialists delivering high-quality interior finishing solutions for residential and commercial projects across New Zealand.',
  keywords: [
    'Flooring Contractors NZ',
    'Timber Flooring Auckland',
    'SPC Flooring NZ',
    'Commercial Flooring',
    'Waterproofing Contractors NZ',
    'Bathroom Waterproofing',
    'Tiling Contractors Auckland',
    'Commercial Tiling',
    'Residential Flooring',
    'Auckland Construction'
  ]
} as const;

export const navLinks = [
  { href: '/', label: 'HOME' },
  { href: '/about', label: 'ABOUT US' },
  { href: '/services', label: 'SERVICES' },
  { href: '/projects', label: 'PROJECTS' },
  { href: '/contact', label: 'CONTACT US' }
];

export const aboutHighlights = [
  'Established in 2015',
  '40+ skilled professionals',
  'Residential and commercial specialists',
  'Site safety trained',
  'Trusted construction partner'
];

export const valuePoints = [
  'Experienced specialists',
  'Large-scale project experience',
  'Reliable delivery',
  'Quality workmanship',
  'Health and safety focus',
  'Residential and commercial expertise'
];

export const stats = [
  { label: 'Years in business', value: 11, suffix: '+', detail: 'Established in 2015' },
  { label: 'Project references', value: 28, suffix: '+', detail: 'From apartments to hotels and retail' },
  { label: 'Team members', value: 40, suffix: '+', detail: 'Experienced site and finishing professionals' }
];

export const clientLogos = [
  { name: 'Reco Construction', src: '/images/clients/manual/reco.png' },
  { name: 'Duval', src: '/images/clients/manual/duval.png' },
  { name: 'Leighs', src: '/images/clients/manual/leighs.png' },
  { name: 'Changda International NZ', src: '/images/clients/manual/changda.png' },
  { name: 'V-Pro Construction', src: '/images/clients/manual/vpro.png' },
  { name: 'Craft Homes', src: '/images/clients/manual/craft-homes.png' },
  { name: 'Landmark Homes', src: '/images/clients/manual/landmark-1.png' },
  { name: 'Hatton Construction', src: '/images/clients/manual/hatton.png' },
  { name: 'CMP', src: '/images/clients/manual/cmp.png' },
  { name: 'Golden Homes', src: '/images/clients/manual/golden-homes.png' },
  { name: 'Yourbuilder', src: '/images/clients/manual/yourbuilder.png' },
  { name: 'Compass Building', src: '/images/clients/manual/compass-building.png' },
  { name: 'Lucid Homes', src: '/images/clients/manual/lucid.png' },
  { name: 'Stonewood Homes', src: '/images/clients/manual/stonewood.png' },
  { name: 'Wonderland Construction', src: '/images/clients/manual/wonderland.png' },
  { name: 'G.J. Gardner Homes', src: '/images/clients/manual/gj-gardner.png' },
  { name: 'Landmark Homes 2', src: '/images/clients/manual/landmark-2.png' },
  { name: 'Mike Greer Homes', src: '/images/clients/manual/mike-greer.png' },
  { name: 'Trident Homes', src: '/images/clients/manual/trident.png' },
  { name: 'Naylor Love', src: '/images/clients/manual/naylor-love.png' },
  { name: 'Wade Construction', src: '/images/clients/manual/wade.png' },
  { name: 'Dominion Constructors', src: '/images/clients/manual/dominion.png' },
  { name: 'Casa', src: '/images/clients/manual/casa.png' },
  { name: 'LCL Construction', src: '/images/clients/manual/lcl.png' },
  { name: 'Versatile', src: '/images/clients/manual/versatile.png' },
  { name: 'Superior Construction', src: '/images/clients/manual/superior.png' },
  { name: 'QPC Build Group', src: '/images/clients/manual/qpc.png' },
  { name: 'Form', src: '/images/clients/manual/form.png' }
] as const;

export const serviceGroups: ServiceGroup[] = [
  {
    title: 'Flooring',
    eyebrow: 'Specialist flooring systems',
    summary:
      'High-performance flooring solutions installed with care for durability, finish quality and program certainty.',
    items: [
      {
        name: 'Engineered Timber Flooring',
        slug: 'engineered-timber-flooring',
        image: '/images/service-flooring.svg',
        description:
          'Stable, elegant engineered timber flooring for busy residential and commercial environments.',
        applications: ['Multi-unit residential', 'Commercial interiors', 'Hospitality', 'Common areas'],
        benefits: ['Enhanced stability', 'Modern aesthetic', 'Versatile installation', 'Low movement']
      },
      {
        name: 'SPC Flooring',
        slug: 'spc-flooring',
        image: '/images/service-flooring.svg',
        description:
          'Hard-wearing SPC flooring designed for practical performance without compromising on style.',
        applications: ['Retail', 'Apartments', 'Wet-prone interiors', 'High-traffic areas'],
        benefits: ['Water resistant', 'Low maintenance', 'Commercial-grade durability', 'Fast installation']
      },
      {
        name: 'Laminate Flooring',
        slug: 'laminate-flooring',
        image: '/images/service-flooring.svg',
        description:
          'A clean, cost-effective surface option for projects that need dependable finish quality at scale.',
        applications: ['Townhouses', 'Spec homes', 'Renovations', 'Lease upgrades'],
        benefits: ['Value focused', 'Consistent appearance', 'Practical durability', 'Easy to maintain']
      },
      {
        name: 'Vinyl Flooring',
        slug: 'vinyl-flooring',
        image: '/images/service-flooring.svg',
        description:
          'Flexible vinyl flooring systems suited to spaces that need resilience, comfort and fast turnarounds.',
        applications: ['Education', 'Retail', 'Back-of-house spaces', 'Busy family homes'],
        benefits: ['Comfort underfoot', 'Reliable wear resistance', 'Design flexibility', 'Simple upkeep']
      },
      {
        name: 'Carpet Installation',
        slug: 'carpet-installation',
        image: '/images/service-flooring.svg',
        description:
          'Professional carpet installation that supports acoustics, comfort and a polished interior finish.',
        applications: ['Bedrooms', 'Hotels', 'Offices', 'Common circulation spaces'],
        benefits: ['Acoustic comfort', 'Warmth', 'Quick fit-out', 'Refined finish']
      },
      {
        name: 'Solid Timber Flooring',
        slug: 'solid-timber-flooring',
        image: '/images/service-flooring.svg',
        description:
          'Solid timber flooring installed for statement spaces that call for authenticity and presence.',
        applications: ['Premium homes', 'Feature spaces', 'Entry areas', 'Boutique hospitality'],
        benefits: ['Authentic character', 'Timeless appeal', 'Premium finish', 'Long-term value']
      }
    ]
  },
  {
    title: 'Waterproofing & Tiling',
    eyebrow: 'Precision wet-area finishing',
    summary:
      'Detailed waterproofing and tiling work that protects the building while elevating the final interior result.',
    items: [
      {
        name: 'Internal Waterproofing',
        slug: 'internal-waterproofing',
        image: '/images/service-waterproofing.svg',
        description:
          'Reliable internal waterproofing systems that support durable, compliant performance in wet areas.',
        applications: ['Bathrooms', 'Laundry rooms', 'Utility areas', 'Shared amenities'],
        benefits: ['Moisture protection', 'Detail-driven application', 'Durable performance', 'Peace of mind']
      },
      {
        name: 'Bathroom Waterproofing',
        slug: 'bathroom-waterproofing',
        image: '/images/service-waterproofing.svg',
        description:
          'Bathroom waterproofing delivered with accuracy to safeguard finishes and maintain long-term integrity.',
        applications: ['Residential bathrooms', 'Hotel bathrooms', 'Accessible bathrooms', 'Ensuites'],
        benefits: ['Leak protection', 'Clean substrate preparation', 'Code-conscious delivery', 'Lasting reliability']
      },
      {
        name: 'Wall Tiling',
        slug: 'wall-tiling',
        image: '/images/service-waterproofing.svg',
        description:
          'Sharp wall tiling finishes for hospitality, residential and commercial interiors with a premium result.',
        applications: ['Feature walls', 'Bathrooms', 'Kitchens', 'Retail fit-outs'],
        benefits: ['Visual impact', 'Precise alignment', 'Premium detailing', 'Easy cleaning']
      },
      {
        name: 'Floor Tiling',
        slug: 'floor-tiling',
        image: '/images/service-waterproofing.svg',
        description:
          'Floor tiling installed for durability, consistency and a polished finish across busy spaces.',
        applications: ['Lobbies', 'Bathrooms', 'Commercial floors', 'Common areas'],
        benefits: ['Hard-wearing', 'Consistent finish', 'Design flexibility', 'Low maintenance']
      },
      {
        name: 'Large Format Tiles',
        slug: 'large-format-tiles',
        image: '/images/service-waterproofing.svg',
        description:
          'Large format tile installation for clean lines, contemporary appeal and a strong architectural feel.',
        applications: ['Luxury apartments', 'Hotels', 'Showers', 'Reception spaces'],
        benefits: ['Modern aesthetic', 'Fewer grout lines', 'Premium presentation', 'Scale-friendly']
      },
      {
        name: 'Mosaic Tiling',
        slug: 'mosaic-tiling',
        image: '/images/service-waterproofing.svg',
        description:
          'Detailed mosaic tiling for spaces where craftsmanship, texture and fine finish matter most.',
        applications: ['Feature bathrooms', 'Splashbacks', 'Pools and wet areas', 'Decorative finishes'],
        benefits: ['Fine detail', 'Design flexibility', 'Feature value', 'Distinctive finish']
      }
    ]
  }
];

export const featuredProjects: Project[] = [
  {
    name: 'Park Hyatt Auckland',
    location: 'Auckland Central',
    type: 'Hospitality',
    services: ['Flooring', 'Waterproofing', 'Tiling'],
    description: 'Luxury hotel delivery with a polished finishing package suited to a five-star environment.',
    image: '/images/projects/park-hyatt-auckland.jpg',
    slug: 'park-hyatt-auckland',
    featured: true
  },
  {
    name: 'InterContinental Auckland',
    location: 'Auckland Central',
    type: 'Hospitality',
    services: ['Flooring', 'Tiling'],
    description: 'Premium hospitality interiors requiring a refined finish and consistent on-site coordination.',
    image: '/images/projects/intercontinental-auckland.jpg',
    slug: 'intercontinental-auckland',
    featured: true
  },
  {
    name: 'Sylvia Park BTR',
    location: 'Mt Wellington, Auckland',
    type: 'Residential',
    services: ['Flooring', 'Waterproofing', 'Tiling'],
    description: 'Large-scale build-to-rent delivery with repeatable quality across a major residential programme.',
    image: '/images/projects/sylvia-park-btr.jpg',
    slug: 'sylvia-park-btr',
    featured: true
  },
  {
    name: 'Jetts Gym',
    location: 'North Island',
    type: 'Retail',
    services: ['Flooring', 'Fit-out finishes'],
    description: 'Multiple branch fit-outs completed with robust finishes suitable for a busy retail fitness brand.',
    image: '/images/projects/jetts-gym.jpg',
    slug: 'jetts-gym',
    featured: true
  },
  {
    name: 'Takapuna Apartments - The Sargeson',
    location: 'Takapuna, Auckland',
    type: 'Residential',
    services: ['Flooring', 'Tiling', 'Waterproofing'],
    description: 'High-density apartment delivery with a focus on finish quality, sequence and defect control.',
    image: '/images/projects/takapuna-apartments-the-sargeson.jpg',
    slug: 'takapuna-apartments-the-sargeson',
    featured: true
  },
  {
    name: 'Mission Bay Apartments',
    location: 'Mission Bay, Auckland',
    type: 'Residential',
    services: ['Waterproofing', 'Tiling', 'Flooring'],
    description: 'Contemporary apartment interiors completed with a clean, coastal feel and premium detailing.',
    image: '/images/projects/arches-mission-bay.jpg',
    slug: 'mission-bay-apartments',
    featured: true
  }
];

export const portfolioProjects: Project[] = [
  {
    name: 'Richmond',
    location: 'Mangahoe Road, Mt Wellington',
    type: 'Residential',
    services: ['Flooring', 'Tiling', 'Waterproofing'],
    description: 'Large terrace housing programme delivered with consistent interior finishing across the development.',
    image: '/images/projects/richmond.jpg',
    slug: 'richmond'
  },
  {
    name: 'Matipo Haven',
    location: 'Te Atatu Peninsula',
    type: 'Residential',
    services: ['Flooring', 'Tiling'],
    description: 'Terrace housing works completed with a focus on durable finishes and efficient programme delivery.',
    image: '/images/projects/matipo-haven.jpg',
    slug: 'matipo-haven'
  },
  {
    name: '1D Rosyth Avenue, Bayswater',
    location: 'Bayswater, Auckland',
    type: 'Residential',
    services: ['Flooring', 'Waterproofing', 'Tiling'],
    description: 'Residential terrace delivery completed with a detail-led interior finishing scope.',
    image: '/images/projects/1d-rosyth-avenue-bayswater.jpg',
    slug: '1d-rosyth-avenue-bayswater'
  },
  {
    name: 'Larwood',
    location: 'Auckland',
    type: 'Residential',
    services: ['Flooring', 'Tiling'],
    description: 'Residential terraces completed with reliable sequencing and quality finishing across the build.',
    image: '/images/projects/larwood.jpg',
    slug: 'larwood'
  },
  {
    name: '241 Flatbush School Project',
    location: 'Flat Bush, Auckland',
    type: 'Education',
    services: ['Flooring', 'Tiling'],
    description: 'Education-sector works requiring robust finishes and a disciplined approach to delivery.',
    image: '/images/projects/241-flatbush-school-project.jpg',
    slug: '241-flatbush-school-project'
  },
  {
    name: 'The Pacific',
    location: 'Auckland CBD',
    type: 'Commercial',
    services: ['Flooring', 'Waterproofing', 'Tiling'],
    description: 'A landmark mixed-use tower supported by large-scale finishing expertise and site coordination.',
    image: '/images/projects/the-pacific.jpg',
    slug: 'the-pacific'
  },
  {
    name: 'Sugartree',
    location: 'Auckland CBD',
    type: 'Residential',
    services: ['Flooring', 'Tiling'],
    description: 'Merit award-recognised residential work delivered in a high-density urban setting.',
    image: '/images/projects/sugartree.jpg',
    slug: 'sugartree'
  },
  {
    name: 'Nuffield Residences',
    location: 'Newmarket, Auckland',
    type: 'Residential',
    services: ['Flooring', 'Tiling', 'Waterproofing'],
    description: 'Modern apartment interiors completed with dependable workmanship and premium presentation.',
    image: '/images/projects/nuffield-residences.jpg',
    slug: 'nuffield-residences'
  },
  {
    name: 'Outlook Mission Bay',
    location: 'Mission Bay, Auckland',
    type: 'Residential',
    services: ['Flooring', 'Waterproofing', 'Tiling'],
    description: 'Multi-level townhouse and apartment interiors delivered with a refined residential finish.',
    image: '/images/projects/outlook-mission-bay.jpg',
    slug: 'outlook-mission-bay'
  },
  {
    name: 'Lakeview Apartments',
    location: 'Takapuna, Auckland',
    type: 'Residential',
    services: ['Flooring', 'Tiling'],
    description: 'Apartment interiors completed for a premium coastal residential development.',
    image: '/images/projects/lakeview-apartments.jpg',
    slug: 'lakeview-apartments'
  },
  {
    name: 'Catalian Bay Apartments',
    location: 'Hobsonville Point',
    type: 'Residential',
    services: ['Flooring', 'Waterproofing', 'Tiling'],
    description: 'Modern and luxurious apartment finishes with a strong focus on detail and consistency.',
    image: '/images/projects/catalian-bay-apartments.jpg',
    slug: 'catalian-bay-apartments'
  },
  {
    name: 'Sylvia Park BTR',
    location: 'Ngati Maru, Ngati Whatua Country',
    type: 'Residential',
    services: ['Flooring', 'Waterproofing', 'Tiling'],
    description: 'A 295-apartment build-to-rent scheme delivered at scale with a disciplined finishing programme.',
    image: '/images/projects/sylvia-park-btr.jpg',
    slug: 'sylvia-park-btr'
  },
  {
    name: 'The Antipodean',
    location: 'Auckland Central',
    type: 'Commercial',
    services: ['Flooring', 'Tiling'],
    description: 'A 17-level mixed-use development delivered with coordinated commercial finishing work.',
    image: '/images/projects/the-antipodean.jpg',
    slug: 'the-antipodean'
  },
  {
    name: 'Fiore Hobson 2',
    location: 'Hobsonville',
    type: 'Commercial',
    services: ['Flooring', 'Tiling', 'Waterproofing'],
    description: 'Mixed-use residential and retail works with a practical and premium interior scope.',
    image: '/images/projects/fiore-hobson-2.jpg',
    slug: 'fiore-hobson-2'
  },
  {
    name: 'Kahu Long Bay',
    location: 'Long Bay, Auckland',
    type: 'Residential',
    services: ['Flooring', 'Tiling'],
    description: 'North-facing terrace homes completed with durable finishes and dependable project sequencing.',
    image: '/images/projects/kahu-long-bay.jpg',
    slug: 'kahu-long-bay'
  },
  {
    name: 'Jetts Gym',
    location: 'All North Island branches',
    type: 'Retail',
    services: ['Flooring', 'Fit-out finishes'],
    description: 'Retail fitness fit-outs delivered consistently across multiple branches with robust detailing.',
    image: '/images/projects/jetts-gym.jpg',
    slug: 'jetts-gym'
  },
  {
    name: 'Park Hyatt Auckland',
    location: 'Auckland Central',
    type: 'Hospitality',
    services: ['Flooring', 'Waterproofing', 'Tiling'],
    description: 'Luxury five-star hotel works requiring premium interior finishing and careful coordination.',
    image: '/images/projects/park-hyatt-auckland.jpg',
    slug: 'park-hyatt-auckland'
  },
  {
    name: 'Risland Apartments Albany',
    location: 'Albany, Auckland',
    type: 'Residential',
    services: ['Flooring', 'Tiling'],
    description: 'Apartment interiors delivered with a repeatable finish standard suitable for large programmes.',
    image: '/images/projects/risland-apartments-albany.jpg',
    slug: 'risland-apartments-albany'
  },
  {
    name: 'Chelsea Bay',
    location: 'Birkenhead, Auckland',
    type: 'Residential',
    services: ['Flooring', 'Waterproofing', 'Tiling'],
    description: 'Residential interiors completed across a substantial floor area with a premium finish standard.',
    image: '/images/projects/chelsea-bay.jpg',
    slug: 'chelsea-bay'
  },
  {
    name: 'Takapuna Apartments - The Sargeson',
    location: 'Takapuna, Auckland',
    type: 'Residential',
    services: ['Flooring', 'Tiling'],
    description: 'A 96-apartment scheme finished with strong attention to detail and construction sequencing.',
    image: '/images/projects/takapuna-apartments-the-sargeson.jpg',
    slug: 'takapuna-apartments-the-sargeson'
  },
  {
    name: 'Alexandra Park, Auckland',
    location: 'Epsom, Auckland',
    type: 'Residential',
    services: ['Flooring', 'Tiling'],
    description: 'Modern apartment interiors completed with a clean and efficient finishing package.',
    image: '/images/projects/alexandra-park-auckland.jpg',
    slug: 'alexandra-park-auckland'
  },
  {
    name: 'Neo Apartments',
    location: 'Grafton, Auckland',
    type: 'Residential',
    services: ['Flooring', 'Waterproofing', 'Tiling'],
    description: 'Apartment works delivered in a dense city environment with an emphasis on coordination.',
    image: '/images/projects/neo-apartments.jpg',
    slug: 'neo-apartments'
  },
  {
    name: 'Arches Mission Bay',
    location: 'Mission Bay, Auckland',
    type: 'Residential',
    services: ['Flooring', 'Tiling'],
    description: 'Boutique apartments finished for a coastal setting with a premium residential feel.',
    image: '/images/projects/arches-mission-bay.jpg',
    slug: 'arches-mission-bay'
  },
  {
    name: '59 France',
    location: 'Eden Terrace, Auckland',
    type: 'Residential',
    services: ['Flooring', 'Tiling'],
    description: 'Mixed-use apartment delivery with a strong balance of durability and architectural finish.',
    image: '/images/projects/59-france.jpg',
    slug: '59-france'
  },
  {
    name: 'Skhy Apartments',
    location: 'Auckland CBD',
    type: 'Commercial',
    services: ['Flooring', 'Tiling'],
    description: 'Luxury apartment complex works completed in a tall building environment with disciplined delivery.',
    image: '/images/projects/skhy-apartments.jpg',
    slug: 'skhy-apartments'
  },
  {
    name: 'InterContinental Auckland',
    location: 'Auckland Central',
    type: 'Hospitality',
    services: ['Flooring', 'Waterproofing', 'Tiling'],
    description: 'Five-star hospitality interiors completed with refined detailing and finish control.',
    image: '/images/projects/intercontinental-auckland.jpg',
    slug: 'intercontinental-auckland'
  },
  {
    name: '280 Queen Street',
    location: 'Auckland CBD',
    type: 'Commercial',
    services: ['Flooring', 'Tiling'],
    description: 'Mixed-use retail precinct works that demanded a high level of coordination and finish quality.',
    image: '/images/projects/280-queen-street.jpg',
    slug: '280-queen-street'
  },
  {
    name: 'Shi Shan Chao Restaurant',
    location: 'Albany, Auckland',
    type: 'Retail',
    services: ['Flooring', 'Tiling'],
    description: 'Hospitality retail fit-out finished to support a distinct dining experience and durable use.',
    image: '/images/projects/shi-shan-chao-restaurant.jpg',
    slug: 'shi-shan-chao-restaurant'
  }
];

export const testimonials: Testimonial[] = [
  {
    quote:
      'Realmax handled a complex apartment programme with steady communication, strong coordination and a consistently clean finish.',
    author: 'Project Manager',
    role: 'Multi-residential development'
  },
  {
    quote:
      'Their team is organised, safety-conscious and easy to work with on live sites where timing really matters.',
    author: 'Construction Lead',
    role: 'Commercial fit-out'
  },
  {
    quote:
      'We needed a partner who could manage scale without losing detail. Realmax delivered that balance throughout the project.',
    author: 'Development Manager',
    role: 'Auckland residential build'
  }
];

export const faqs: FAQItem[] = [
  {
    question: 'What type of projects does Realmax Interior handle?',
    answer:
      'Realmax works across residential apartments, terraces, hotels, retail spaces, education projects and commercial developments throughout New Zealand.'
  },
  {
    question: 'Do you only provide flooring, waterproofing and tiling?',
    answer:
      'Those are the core services highlighted on this website, but the company profile also shows capability in gib fixing, stopping, and interior and exterior painting for integrated project delivery.'
  },
  {
    question: 'Can Realmax support large-scale programmes?',
    answer:
      'Yes. The company profile shows a strong track record across large residential and commercial projects, with a team structure built for coordinated delivery.'
  },
  {
    question: 'Do you work directly with builders and main contractors?',
    answer:
      'Yes. Realmax is positioned as a specialist subcontractor for developers, main contractors, builders, architects and project managers who need dependable finishing work.'
  },
  {
    question: 'How can I request a quote?',
    answer:
      'Use the quote form on the contact page or call the team directly. We can also arrange a site visit for more detailed project discussions.'
  }
];

export const blogCategories = ['Project Spotlight', 'Technical Insight', 'Company News', 'Planning Advice'];
