# Supra — Freelance Portfolio Template

A dark, animated freelance portfolio template built with Next.js, Tailwind CSS, and Framer Motion. Present your services, collect client inquiries, and accept deposits — all customizable from a single config file.

**Live demo:** https://modern-ui-template-chi.vercel.app

---

## Features

- Animated hero, stats, services, testimonials, pricing, and FAQ sections
- "Hire Me" modal with built-in contact form (Formspree)
- Pricing cards with optional deposit payment links (Gumroad, Stripe, Razorpay, etc.)
- Cursor spotlight effect
- Dark glassmorphism UI with gradient accents
- Fully responsive (mobile + desktop)
- TypeScript + Tailwind CSS v4 + shadcn/ui

---

## Stack

- **Next.js 16** (App Router)
- **Tailwind CSS v4**
- **shadcn/ui**
- **Framer Motion**
- **Lucide React**
- **TypeScript**

---

## Sections

| Section | Description |
|---|---|
| Navbar | Fixed, glass blur on scroll, mobile menu |
| Hero | Animated headline, bio, skill cards |
| Logo Strip | Auto-scrolling tech stack marquee |
| Stats | 4-column animated counters |
| Services | 6-card grid with hover glows |
| How It Works | 3-step process flow |
| Pricing | 3 tiers with deposit payment buttons |
| Testimonials | 3 client review cards |
| FAQ | Accordion |
| CTA | Full-width call to action |
| Footer | Links + social icons |

---

## Getting Started

**Requirements:** Node.js 18+

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see it.

---

## Customization

**Everything lives in one file: `lib/config.ts`**

Open it and update your details — no need to touch any component files.

```ts
export const siteConfig = {
  // Your name shown in navbar, hero, footer
  name: "Your Name",
  initials: "YN",

  // Hero section
  heroHeadline: "Hi, I'm Your Name.",
  heroBio: "Your one-line bio here.",

  // Contact — create a free form at formspree.io
  email: "you@example.com",
  formspreeEndpoint: "https://formspree.io/f/YOUR_FORM_ID",

  // Social links
  social: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
  },

  // Deposit buttons on pricing cards — leave empty to hide
  paymentLinks: {
    starter:  "https://yourname.gumroad.com/l/starter",
    standard: "https://yourname.gumroad.com/l/standard",
    retainer: "https://yourname.gumroad.com/l/retainer",
  },

  // Edit stats, services, testimonials, faqs, and pricing plans below
};
```

### Brand colors
Edit `app/globals.css` to change the two accent colors used throughout:

```css
/* Purple */  #a855f7
/* Cyan */    #06b6d4
```

### Page title & meta description
Edit the `metadata` object in `app/layout.tsx`.

---

## Setting up Formspree (contact form)

1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form — copy the endpoint URL (e.g. `https://formspree.io/f/abcdefgh`)
3. Paste it into `formspreeEndpoint` in `lib/config.ts`

Inquiries from the Hire Me modal will go straight to your email.

---

## Setting up payment links (deposit buttons)

1. Create products on Gumroad, Stripe, Razorpay, or any payment provider
2. Copy the product/checkout URLs
3. Paste them into `paymentLinks` in `lib/config.ts`

If a payment link is left empty, the deposit button for that plan is automatically hidden.

---

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/kSupreetha/Supra)

Or manually:

```bash
npm i -g vercel
vercel --prod
```

---

## Project Structure

```
├── app/
│   ├── globals.css       # Design tokens, glass utilities, keyframes
│   ├── layout.tsx        # Root layout + metadata
│   └── page.tsx          # Page composition
├── components/
│   ├── ui/               # shadcn/ui primitives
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
│   ├── Footer.tsx
│   ├── HireModal.tsx
│   └── CursorSpotlight.tsx
├── context/
│   └── HireModalContext.tsx
└── lib/
    └── config.ts         # ← Edit this to customize everything
```

---

## License

Commercial license included with purchase. You may use this template for unlimited personal and client projects. Redistribution or resale of the template itself is not permitted.
