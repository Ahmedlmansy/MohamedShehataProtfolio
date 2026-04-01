# Mohamed Shehata — Portfolio

> Arabic Calligrapher & Graphic Designer · Brand Identity · Logo Design · Visual Identity

A high-performance, SEO-optimized portfolio built with Next.js 15, Tailwind CSS, shadcn/ui, and Framer Motion — inspired by *The Calligrapher's Atelier* design system.

---

## Preview

```
Hero ──▶ Portfolio ──▶ Services ──▶ About ──▶ Contact
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS v3 |
| Animations | Framer Motion v11 |
| Components | shadcn/ui + Radix UI |
| Icons | Lucide React |
| Language | TypeScript |
| Fonts | Newsreader (headlines) · Manrope (body) |

---

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for Production

```bash
npm run build
npm run start
```

---

## Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout + full SEO metadata
│   │   ├── page.tsx            # Home page (all sections assembled)
│   │   ├── globals.css         # Design system tokens + utilities
│   │   ├── sitemap.ts          # Auto-generated XML sitemap
│   │   ├── robots.ts           # Search engine crawl rules
│   │   └── not-found.tsx       # Custom 404 page
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navigation.tsx  # Glassmorphism nav + mobile menu
│   │   │   └── Footer.tsx      # Links, social, back-to-top
│   │   └── sections/
│   │       ├── HeroSection.tsx        # Animated hero with parallax
│   │       ├── PortfolioSection.tsx   # Asymmetric gallery grid
│   │       ├── ServicesSection.tsx    # 4 service cards + Arabic quote
│   │       ├── AboutSection.tsx       # Bio, skill bars, process steps
│   │       └── ContactSection.tsx     # Underline-input form + info
│   │
│   └── lib/
│       └── utils.ts            # cn() classname utility
│
├── tailwind.config.ts          # Full Atelier color palette
├── next.config.mjs             # Image domains, performance config
├── tsconfig.json
└── package.json
```

---

## Design System

The entire palette is from *The Calligrapher's Atelier* — a "Parchment & Ink" philosophy.

### Colors

| Token | Hex | Usage |
|---|---|---|
| `surface` | `#fbf9f4` | Page background (parchment) |
| `primary` | `#775a19` | Gold — CTAs, accents, active states |
| `primary-container` | `#c5a059` | Light gold — gradient endpoint |
| `tertiary` | `#4c56af` | Indigo — labels, tags, hover states |
| `on-surface` | `#1b1c19` | Primary text (near-black) |
| `on-surface-variant` | `#4e4639` | Secondary text |
| `outline-variant` | `#d1c5b4` | Ghost borders (15% opacity) |
| `surface-container-low` | `#f5f3ee` | Section backgrounds |
| `surface-container-lowest` | `#ffffff` | Elevated cards |

### Typography

| Role | Font | Notes |
|---|---|---|
| Display / Headlines | **Newsreader** | Serif, `letter-spacing: -0.02em` |
| Body / Labels | **Manrope** | Geometric sans-serif |
| Arabic | System Arabic | `font-size` × 1.2 for optical parity |

### Key Rules

- **No borders for sectioning** — use background-color transitions instead
- **No heavy shadows** — ambient shadow at `6%` opacity only
- **No blue links** — use `tertiary` (indigo) or `primary` (gold)
- **Gold CTA** — always `linear-gradient(135deg, #775a19, #c5a059)`
- **Glassmorphism** — `bg-surface/70` + `backdrop-blur-xl` for floating elements

---

## Customization

### Replace Placeholder Content

| File | What to Update |
|---|---|
| `src/components/sections/HeroSection.tsx` | Name, tagline, stats (projects / years / clients) |
| `src/components/sections/PortfolioSection.tsx` | Project titles, descriptions, images, tags |
| `src/components/sections/ServicesSection.tsx` | Service descriptions, tags |
| `src/components/sections/AboutSection.tsx` | Bio text, skill percentages, profile photo |
| `src/components/sections/ContactSection.tsx` | Email address, social links |
| `src/app/layout.tsx` | SEO title, description, keywords, OG image URL |

### Add Your Profile Photo

Replace the monogram placeholder in `AboutSection.tsx`:

```tsx
// Replace the monogram <div> with:
<Image
  src="/images/profile.jpg"
  alt="Mohamed Shehata — Arabic Calligrapher & Graphic Designer"
  fill
  className="object-cover rounded-full"
  priority
/>
```

Then place `profile.jpg` inside `/public/images/`.

### Add Real Portfolio Images

In `PortfolioSection.tsx`, update the `image` field in the `portfolioItems` array with your own Unsplash URLs or local paths under `/public/`.

### Connect the Contact Form

The form in `ContactSection.tsx` is ready for a backend. Create `src/app/api/contact/route.ts`:

```ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  // Send via Resend, Nodemailer, or any email provider
  // await resend.emails.send({ ... })
  return NextResponse.json({ success: true });
}
```

Recommended email providers: **Resend**, **Nodemailer + Gmail**, **EmailJS**.

---

## SEO Features

- Full `<head>` metadata via Next.js `Metadata` API
- Open Graph tags (title, description, image)
- Twitter Card (`summary_large_image`)
- JSON-LD structured data (`Person` schema)
- Arabic + English keywords
- Auto-generated `sitemap.xml` at `/sitemap.xml`
- `robots.txt` at `/robots.txt`
- Semantic HTML with `aria-label`, `aria-current`, `role` attributes throughout
- Canonical URL configured

### Update Your Domain

Search and replace `mohamedshehata.com` across:
- `src/app/layout.tsx`
- `src/app/sitemap.ts`
- `src/app/robots.ts`

---

## Performance Notes

- `next/image` used on all images — automatic WebP conversion + lazy loading
- Hero images use `priority` (eager load, no LCP penalty)
- Google Fonts loaded with `preconnect` + `display=swap`
- `triggerOnce: true` on all Intersection Observers — no re-firing on scroll
- Framer Motion animations only activate when elements enter the viewport
- No layout shift — all animated elements use `transform` and `opacity` only

---

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Or push to GitHub and connect via [vercel.com](https://vercel.com).

### Netlify

```bash
npm run build
# Set publish directory to: .next
# Set build command to: npm run build
```

### Self-Hosted (VPS)

```bash
npm run build
npm run start
# Use PM2 for process management:
pm2 start npm --name "portfolio" -- start
```

---

## Scripts

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## License

© 2025 Mohamed Shehata. All rights reserved.  
This codebase is for personal portfolio use only.

---

<p align="center">
  Crafted with intention — where ink meets pixel.
</p>
