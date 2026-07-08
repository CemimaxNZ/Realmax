# Realmax Interior Website

Premium, modern, responsive Next.js 15 website for Realmax Interior.

## What is included

- App Router pages for Home, About, Services, Projects, Why Realmax, Contact, Careers and Blog
- SEO metadata, Open Graph, Twitter cards, robots and sitemap routes
- Local business schema
- Responsive navigation, cards, CTA sections and enquiry forms
- Framer Motion-based transitions and counters
- Local placeholder imagery for services, projects and social previews

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file if needed:

```bash
cp .env.example .env.local
```

3. Start the dev server:

```bash
npm run dev
```

The site will open on `http://localhost:3001`.

## Build for production

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Set `NEXT_PUBLIC_SITE_URL` to your live domain.
4. Deploy.

## Notes

- The content is based on the supplied Realmax Interior company profile PDF and rewritten into modern, SEO-friendly web copy.
- Replace the placeholder SVGs in `public/images` with real project photography when available.
