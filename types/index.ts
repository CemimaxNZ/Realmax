export type ProjectCategory = 'Residential' | 'Commercial' | 'Hospitality' | 'Retail' | 'Education';

export type Service = {
  name: string;
  description: string;
  applications: string[];
  benefits: string[];
  image: string;
  slug: string;
};

export type ServiceGroup = {
  title: string;
  eyebrow: string;
  summary: string;
  items: Service[];
};

export type Project = {
  name: string;
  location: string;
  type: ProjectCategory;
  services: string[];
  description: string;
  image: string;
  slug: string;
  featured?: boolean;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
};
