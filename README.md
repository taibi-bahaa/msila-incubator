# BISpace — University of M'sila Business Incubator Ecosystem

[![CI](https://github.com/taibi-bahaa/msila-incubator/actions/workflows/ci.yml/badge.svg)](https://github.com/taibi-bahaa/msila-incubator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-SSR%20%2B%20Auth-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)

**A full-stack, multilingual (EN / FR / AR) digital ecosystem built as a hackathon MVP for the University of M'sila Business Incubator (BISpace).**

Built under hackathon constraints, this project brings together a cinematic public portal, a Decree 1275 student startup application & KYC flow, an AI FAQ + realtime support desk widget, and **5 role-based dashboards** (Student, Professor, Admin, Director, and Developer) — backed by Next.js App Router, Supabase SSR, Tailwind CSS v4, Framer Motion, PWA offline support, and a full Figma design export.

> **Demo video coming soon** — once recorded, a walkthrough of the multilingual public experience, Decree 1275 student onboarding, and 5 role dashboards will be linked here.

---

## Hackathon Context & Honesty Note

This repository is open-sourced as a **portfolio & hackathon engineering case study**.
- Core public pages, multilingual/theme preferences (`EN / FR / AR`, Light + Dark mode), Decree 1275 application flow, Supabase SSR auth, staff invitation API, self-profile updates, blog CMS, student market UI, and realtime support desk are implemented end-to-end.
- Several secondary dashboard sub-routes (such as `email-center`, `lab-access`, `database-health`, and `pitch-panels`) are clearly structured **hackathon MVP feature previews** built on [`components/dashboard/demo-feature-page.tsx`](components/dashboard/demo-feature-page.tsx) to demonstrate the full target ecosystem roadmap.

---

## Key Features

### Public Portal (`app/(site)/` & `app/page.tsx`)
- **Multilingual & Theme-Aware:** English, French, and Arabic (RTL-ready) with Light & Dark mode switching and cinematic background animations.
- **Complete Institutional Showcase:** Home, About, Programs, Services, Startups, Team, Blog (with dynamic `[slug]` pages), Contact, and offline PWA fallback (`/~offline`).
- **AI FAQ + Realtime Support Desk (`components/ui/ai-chat-widget.tsx`):** Deterministic incubator FAQ assistant (`/api/chat`) covering Decree 1275, INAPI patent filing, FabLab/BioLab access, and `startup.dz` labelling, with live support ticket escalation into the Admin dashboard.

### Student Onboarding (`app/apply/`)
- Registration, profile creation, Student ID + verification selfie KYC upload, and Ministerial Decree 1275 project submission into the admin review queue.

### 5 Role-Based Dashboards (`app/dashboard/`)
| Role | Routes & Capabilities |
| :--- | :--- |
| **Student** | Pipeline tracker (`pending_kyc` → `pending_review` → `approved` → `pitch_ready`), Student Market collaboration UI, QR lab access preview, profile editor |
| **Admin** | KYC review queue, Blog CMS management, live visitor support desk, ecosystem overview |
| **Professor** | Mentorship pipeline, pending projects, pitch panel scheduling |
| **Director** | Ecosystem analytics, pitch-ready showcase, director-only staff invitation API (`/api/staff/invite`), all-accounts registry |
| **Developer** | Accounts registry, bug reports, and database health diagnostics views |

### Included Figma Design Export
- [`BISpace M'sila Incubator - Full Ecosystem Design Export.fig`](BISpace%20M'sila%20Incubator%20-%20Full%20Ecosystem%20Design%20Export.fig) — import directly into Figma to inspect the full design system and screens.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript 5
- **Styling & Motion:** Tailwind CSS v4 + Framer Motion + Lucide Icons + Sonner toasts
- **Backend & Auth:** Supabase (`@supabase/supabase-js`, `@supabase/ssr`)
- **CMS / GraphQL:** Optional WordPress REST & GraphQL client (`@apollo/client`)
- **PWA:** `@ducanh2912/next-pwa` with runtime caching and `/~offline` fallback

---

## Local Setup

### 1. Install dependencies

```bash
git clone https://github.com/taibi-bahaa/msila-incubator.git
cd msila-incubator
npm ci
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in your Supabase project credentials in `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_or_publishable_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### 3. Expected Supabase Tables

Create these tables in your Supabase Postgres database:
- `profiles` (`id uuid PK -> auth.users.id`, `full_name`, `role` enum `student|professor|admin|director|developer`, `avatar_url`, `phone`, `alternate_email`, `linkedin_url`, `website_url`, `bio`)
- `projects` (`id uuid PK`, `owner_id uuid -> profiles.id`, `title`, `description`, `status`, `applicant_full_name`, `university_email`, `department`, `student_id_path`, `selfie_path`, `decree_1275`)
- `blog_posts` (`id uuid PK`, `title`, `slug unique`, `excerpt`, `content`, `category`, `cover_image_url`, `status`, `author_id`)
- `support_tickets` (`id uuid PK`, `visitor_name`, `topic`, `status`, `claimed_by`)
- `ticket_messages` (`id uuid PK`, `ticket_id -> support_tickets.id`, `sender_role`, `content`)

> **Production Security Checklist:** Before deploying to real users, enable **Row Level Security (RLS)** with strict role-scoped policies on every table (`profiles`, `projects`, `blog_posts`, `support_tickets`, `ticket_messages`), enable Supabase leaked-password protection, and replace generated temporary staff passwords with email invite/reset links.

### 4. Run locally

```bash
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

---

## Verification Scripts

```bash
npm run lint       # ESLint check
npm run typecheck  # TypeScript check
npm run build      # Production Next.js + PWA build
```

---

## License

[MIT](LICENSE) © 2026 Bahaa Taibi
