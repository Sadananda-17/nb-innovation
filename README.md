# NB INNOVATION — Full-Stack Food Technology & Brand Studio Platform

> **Where Food Ideas Become Future Brands.**

## Overview
A production-ready, full-stack Next.js (App Router) + TypeScript + Prisma + Three.js + GSAP web platform for **NB INNOVATION**, founded by **Nandan Bandal**.

### Key Features Implemented
- **Brand Identity & Design System**: Custom `NB` monogram (`BrandLogo`), animated preloader, dark obsidian + warm ivory + botanical emerald palette, and responsive mobile-first layouts.
- **Public Experience**:
  - **Homepage** (`/`): Cinematic hero, Vision & Mission, 15 Services overview, 10 Food Product Categories, interactive 11-Stage Idea-to-Market Journey, **GSAP Scroll-Animated FSSAI Compliance Section**, **13 Testing Equipment Instruments**, **Interactive Three.js 3D Packaging Showcase**, **12 Food Processing Machines**, **Founder Section (Nandan Bandal)**, **Uniform `4:3` Filterable Gallery**, and Consultation CTA.
  - **Dedicated Pages**: `/about`, `/services`, `/services/[slug]`, `/categories`, `/categories/[slug]`, `/journey`, `/fssai`, `/testing-equipment`, `/machinery`, `/machinery/[slug]`, `/portfolio`, `/gallery`, `/contact`, and `/legal/*`.
- **Client Account System** (`/register`, `/login`, `/forgot-password`, `/dashboard`):
  - `bcryptjs` password hashing, HTTP-only signed JWT cookies, project stage tracker (9 stages), milestone updates, submitted enquiries, and notifications.
- **Admin Business Management Suite** (`/admin`):
  - Role-based access control (`ADMIN` / `STAFF`), live KPIs, enquiry filtering & status updates, project conversion & milestone updates, full Content CMS (Services, Categories, Machinery, Testing Equipment, Portfolio, Gallery), and **real `.xlsx` Excel Export** (`/api/admin/export`).
- **AI Food-Tech Chatbot & Voice Assistant**:
  - Floating assistant (`/api/chat`) supporting `GEMINI_API_KEY` or `OPENAI_API_KEY` (with a grounded Food-Tech fallback engine if no key is set) + optional Web Speech API voice input/output.
- **Multilingual Experience**:
  - Live language switcher across **English (`en`)**, **Hindi (`hi`)**, and **Kannada (`kn`)**.
- **Global Search** (`Cmd/Ctrl + K` via `/api/search`) & SEO (`sitemap.ts`, `robots.ts`).

---

## Quick Start (Local Development)

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Configure environment variables**:
   Copy `.env.example` to `.env` and set `JWT_SECRET` (and optional `GEMINI_API_KEY` / `OPENAI_API_KEY`).
3. **Push database schema & seed initial data**:
   ```bash
   npx prisma db push
   npx prisma generate
   npx tsx prisma/seed.ts
   ```
4. **Run development or production server**:
   ```bash
   npm run dev
   # or for production:
   npm run build
   npm run start
   ```

---

## Seeded Accounts (Change Passwords Immediately in Production)
- **Admin Account**: `nandanbandal123@gmail.com` (username: `nandan`) / `NBAdmin@2026!`
- **Demo Client Account**: `demo.client@nbinnovation.com` (username: `aaravfoods`) / `Client@2026!`

---

## Switching to PostgreSQL for Production Deployment
1. Update `prisma/schema.prisma`: change `provider = "sqlite"` to `provider = "postgresql"`.
2. Set `DATABASE_URL="postgresql://user:password@host:5432/nbinnovation?schema=public"` in your hosting environment.
3. Set `NEXT_PUBLIC_SITE_URL="https://yourdomain.com"` so session cookies use `secure: true` over HTTPS.
4. Run `npx prisma migrate deploy && npx tsx prisma/seed.ts`.
