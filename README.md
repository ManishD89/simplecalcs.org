# SimpleCalcs

Simple, free calculators for everyday financial decisions.

## Overview

SimpleCalcs is a static website built with Next.js that provides free, easy-to-use financial calculators. The site is optimized for Google AdSense approval and SEO.

## Features

- ✅ 4 Financial Calculators
  - Salary to Hourly Calculator
  - Hourly to Salary Calculator
  - Mortgage Affordability Calculator
  - Debt Payoff Calculator

- ✅ SEO Optimized
  - 700-1000 words of unique content per calculator page
  - Proper meta tags and structured data
  - Sitemap and robots.txt
  - Mobile-first responsive design

- ✅ AdSense Ready
  - About, Contact, Privacy Policy, and Terms pages
  - No affiliate links or ads (add after approval)
  - Original, helpful content
  - HTTPS ready

- ✅ Multi-currency Support (USD, EUR, GBP)
- ✅ Google Analytics Integration
- ✅ Static Site Export (no backend required)

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (built on Radix UI)
- **Language**: TypeScript
- **Deployment**: Static export (compatible with Cloudflare Pages, Vercel, Netlify)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies
```bash
npm install
```

2. Set up environment variables
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Google Analytics ID:
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build

Create a production build:
```bash
npm run build
```

The static site will be generated in the `out` directory.

### Preview Production Build

After building, preview the production site:
```bash
npx serve@latest out
```

## Deployment

### Cloudflare Pages

1. Connect your GitHub repository to Cloudflare Pages
2. Set build command: `npm run build`
3. Set build output directory: `out`
4. Deploy

### Vercel

1. Import project from GitHub
2. Framework preset: Next.js
3. Deploy

### Netlify

1. Connect repository
2. Build command: `npm run build`
3. Publish directory: `out`
4. Deploy

## Google AdSense Setup

### Before Applying

- [x] Custom domain (simplecalcs.org)
- [x] HTTPS enabled
- [x] At least 3-4 calculator pages with original content
- [x] About page
- [x] Contact page
- [x] Privacy Policy
- [x] Terms of Use
- [ ] Domain pointed to hosting (do this after deployment)
- [ ] 2-4 weeks of traffic (recommended)

### After AdSense Approval

1. Get your AdSense code from Google
2. Add the AdSense script to `app/layout.tsx` in the `<head>` section
3. Place ad units on your pages (between calculator and content sections)
4. Rebuild and deploy

## Project Structure

```
frontend/
├── app/                          # Next.js App Router pages
│   ├── finance/                  # Calculator pages
│   │   ├── salary-to-hourly-calculator/
│   │   ├── hourly-to-salary-calculator/
│   │   ├── mortgage-affordability-calculator/
│   │   └── debt-payoff-calculator/
│   ├── about/
│   ├── contact/
│   ├── privacy-policy/
│   ├── terms/
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Homepage
│   ├── sitemap.ts                # Dynamic sitemap
│   └── robots.ts                 # Robots.txt
├── components/
│   ├── calculator/               # Reusable calculator components
│   ├── layout/                   # Header and Footer
│   ├── analytics/                # Google Analytics
│   └── ui/                       # shadcn/ui components
├── lib/
│   └── utils.ts                  # Utility functions
└── public/                       # Static assets
```

## SEO Checklist

- [x] Meta titles and descriptions on all pages
- [x] Keyword optimization
- [x] Structured content (H1, H2, FAQ sections)
- [x] Mobile-responsive design
- [x] Fast loading (static site)
- [x] Sitemap.xml
- [x] Robots.txt
- [ ] Submit sitemap to Google Search Console
- [ ] Monitor Google Analytics

## Customization

### Adding a New Calculator

1. Create a new directory: `app/finance/your-calculator-name/`
2. Add `layout.tsx` with metadata
3. Add `page.tsx` with calculator logic and SEO content
4. Update `app/sitemap.ts`
5. Add link in `components/layout/Header.tsx` and `Footer.tsx`
6. Update homepage `app/page.tsx`

### Changing Colors/Styling

Tailwind CSS v4 is configured. Edit `app/globals.css` to change theme colors.

## Support

For questions or issues, contact: contact@simplecalcs.org
