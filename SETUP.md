# VRAM Estates — Setup Guide

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for Production

```bash
npm run build
npm start
```

## Demo Login Credentials

| Role  | Email                        | Password    |
|-------|------------------------------|-------------|
| Admin | admin@vramestates.com        | Admin@123!  |
| Agent | agent@vramestates.com        | Agent@123!  |
| Client| client@vramestates.com       | Client@123! |

## Project Structure

```
src/
├── app/               # Next.js App Router pages
│   ├── page.tsx       # Home page
│   ├── about/         # About Us
│   ├── journey/       # Company journey
│   ├── team/          # Team page
│   ├── properties/    # Properties listing + [slug] detail
│   ├── developers/    # Developer partners
│   ├── contact/       # Contact form
│   ├── login/         # Auth login
│   ├── dashboard/     # Protected dashboard
│   └── privacy/       # Privacy policy
├── components/
│   ├── layout/        # Navbar, Footer
│   └── home/          # Hero, FeaturedProperties, etc.
├── context/           # AuthContext
├── lib/               # utils, auth, data
├── types/             # TypeScript interfaces
└── middleware.ts      # Route protection
```

## Pages

- `/` — Home with hero, featured properties, developers, journey, testimonials
- `/properties` — All properties with filters (developer, type, status)
- `/properties/[slug]` — Individual property detail page
- `/developers` — Developer partners (DLF, Adani, M3M, Godrej, Max Estates)
- `/about` — About VRAM Estates & Match Best Group
- `/journey` — Company history from California to Gurgaon
- `/team` — Team members
- `/contact` — Contact form
- `/login` — Secure login with rate limiting
- `/dashboard` — Protected admin dashboard
