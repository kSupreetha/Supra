# Supra — Dark Glassmorphism SaaS Landing Page Template

A premium, production-ready landing page template built for modern SaaS products. Dark glassmorphism aesthetic with smooth Framer Motion animations, a fully responsive layout, and clean component architecture you can customize in minutes.

**Live demo:** https://modern-ui-template-chi.vercel.app

---

## Stack

- **Next.js 16** (App Router)
- **Tailwind CSS v4**
- **shadcn/ui** (base-ui)
- **Framer Motion**
- **Lucide React**
- **TypeScript**

---

## Sections

| Section | Description |
|---|---|
| Navbar | Fixed, glass blur on scroll, mobile menu |
| Hero | Animated orbs, shimmer headline, dashboard mockup, floating cards |
| Logo Strip | Auto-scrolling marquee |
| Stats | 4-column animated counters |
| Features | 6-card grid with hover glows |
| How It Works | 3-step flow with connector lines |
| Pricing | Monthly / yearly toggle, 3 tiers |
| Testimonials | 6-card grid |
| FAQ | Accordion |
| CTA | Full-width call to action |
| Footer | 4-column links + social icons |

---

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

---

## Customization

### Brand colors
Edit `app/globals.css` — the two gradient values used throughout:

```css
/* Purple */
#a855f7

/* Cyan */
#06b6d4
```

### Content
All text, stats, features, testimonials, pricing, and FAQ items live directly in each component file under `components/`. No CMS or config file needed — just edit the data arrays at the top of each file.

### Rename the product
Search and replace `Supra` across all files in `components/` and `app/` with your product name.

---

## Project Structure

```
├── app/
│   ├── globals.css          # Design tokens, glass utilities, keyframes
│   ├── layout.tsx           # Root layout + metadata
│   ├── page.tsx             # Page composition
│   ├── icon.tsx             # Favicon (generated)
│   └── opengraph-image.tsx  # OG image (generated)
├── components/
│   ├── ui/                  # shadcn/ui primitives (Button, Badge, Accordion, Card)
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── LogoStrip.tsx
│   ├── Stats.tsx
│   ├── Features.tsx
│   ├── HowItWorks.tsx
│   ├── Pricing.tsx
│   ├── Testimonials.tsx
│   ├── FAQ.tsx
│   ├── CTASection.tsx
│   └── Footer.tsx
└── lib/
    └── utils.ts             # cn() helper
```

---

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/kSupreetha/Supra)

Or via CLI:

```bash
npm i -g vercel
vercel --prod
```

---

## License

Commercial license included with purchase. You may use this template for unlimited personal and client projects. Redistribution or resale of the template itself is not permitted.
