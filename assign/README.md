# Amaze PMS — Redesign

An original, premium redesign of [amazepms.com](https://www.amazepms.com), built
for a web/UI developer hiring assignment. Same business (integrated property
& facility management, PAN India), reimagined with a modern multi-page
Next.js site, glassmorphism UI, and scroll-driven motion.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS** — dark, gold/teal design system
- **Framer Motion** — page transitions, `whileInView` reveals, micro-interactions
- **GSAP + ScrollTrigger** — hero choreography, parallax, staggered reveals
- **Lenis** — smooth scrolling
- **lucide-react** — icon set

## Pages

| Route | Content |
|---|---|
| `/` | Hero, trusted-by strip, about teaser, services preview, stats, why-us highlights, CTA |
| `/about` | Founder story, values, full stats, workforce welfare |
| `/services` | All 10 service lines |
| `/why-choose-us` | 11 differentiators + staff welfare |
| `/contact` | Contact details + client-side validated form |

All company facts (founder, founding year, workforce/client counts, services,
differentiators, welfare benefits) were rewritten from the public content on
amazepms.com — no text or images were copied from the original site.
Hero/section imagery is sourced live from Unsplash's image CDN (royalty-free);
the phone number is real, the email/HQ address are illustrative placeholders
and should be swapped for the real ones before any production use.

## Assets used

- **Photography** — royalty-free stock photography, loaded directly from
  Unsplash's image CDN (no local files, no attribution required per
  Unsplash's license):
  - Hero banner — `photo-1486406146926-c627a92ad1ab`
  - Home "About" teaser — `photo-1497366216548-37526070297c`
  - About page team photo — `photo-1521737604893-d14cc237f11d`
- **Icons** — [lucide-react](https://lucide.dev) (MIT licensed)
- **Fonts** — Plus Jakarta Sans (display) and Inter (body), both via
  `next/font/google` (Google Fonts, self-hosted at build time)
- **Favicon** — original SVG monogram, [public/favicon.svg](public/favicon.svg)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build (static export of all 5 routes)
npm run start   # serve the production build
npm run lint     # ESLint (flat config, eslint-config-next)
```

### A note on `npm audit`

`npm audit` reports advisories that live inside ESLint's own dependency
chain (transitive `minimatch`/`brace-expansion`, dev-only) and inside
Next.js's bundled `postcss`/`sharp` (build-time image optimization,
not reachable by an attacker in this static/client-rendered site). Do **not**
run `npm audit fix --force` — it tries to downgrade Next.js to a `9.x`
prerelease, which would break the project.

## Project structure

```
src/
  app/            # routes (layout, template, page.tsx per route)
  components/
    layout/       # Navbar, Footer, SmoothScrollProvider
    ui/            # Button, GlassCard, SectionHeading, StatCounter, GradientBlob
    sections/      # Hero, ServicesGrid, StatsBand, CTABanner, ContactForm, ...
  lib/            # data.ts (all copy/content), utils.ts
  hooks/          # useCountUp, useParallax, useStaggerReveal
```

## Deploying

This repo has not been pushed to GitHub or deployed yet. To submit it:

```bash
git init
git add .
git commit -m "Initial commit: Amaze PMS redesign"
git branch -M main
git remote add origin <your-empty-github-repo-url>
git push -u origin main
```

Then deploy on Vercel (recommended, zero-config for Next.js):

```bash
npm i -g vercel
vercel
```

or on Netlify:

```bash
npm i -g netlify-cli
netlify deploy --build
```
