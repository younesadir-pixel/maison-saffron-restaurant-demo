# L'Atelier Dar — Full-Stack Restaurant Website

A luxury, production-ready full-stack website for **L'Atelier Dar** (Modern Moroccan-Mediterranean Fusion & Fine Dining, Casablanca, Morocco), built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Prisma ORM (PostgreSQL)**, **Zod**, **Framer Motion**, and **Lucide React**.

Both the frontend and backend API routes live in a single repository and deploy seamlessly to **Vercel**.

---

## Features

- **Editorial Luxury Frontend**:
  - Sticky responsive navbar with smooth mobile drawer and Admin link.
  - Full-screen atmospheric Hero with layered overlays and dual CTAs.
  - Split **Our Story** section highlighting Chef Amine El Idrissi's vision and sourcing stats.
  - **Interactive Menu** fetched live from `GET /api/menu` with animated category filter tabs (`All`, `Starters`, `Mains`, `Desserts`, `Drinks`), MAD/DH pricing, high-res photography, and dietary badges.
  - **Visual Gallery** with hover zoom and keyboard-accessible lightbox modal.
  - **Guest Testimonials** with star ratings.
  - **Table Reservation Form** with client- and server-side **Zod** validation submitting to `POST /api/reservations`, returning a confirmation card with a unique booking reference (`LAD-XXXX`).
  - **Footer** with Casablanca location, service hours, contact info, social links, and seasonal newsletter signup.
- **Full-Stack Backend API Routes**:
  - `GET /api/menu` — Returns available menu items (supports `?category=Starters|Mains|Desserts|Drinks|All`).
  - `POST /api/reservations` — Validates and creates a table reservation, returning `confirmationId`.
  - `GET /api/reservations` — *(Admin Protected)* Lists all reservations (supports `?status=pending|confirmed|cancelled`).
  - `PATCH /api/reservations/[id]` — *(Admin Protected)* Updates reservation status (`pending`, `confirmed`, `cancelled`).
  - `DELETE /api/reservations/[id]` — *(Admin Protected)* Deletes a reservation.
  - `GET / POST / DELETE /api/admin/auth` — HttpOnly HMAC-signed cookie session auth backed by `ADMIN_PASSWORD`.
- **Protected Owner Dashboard (`/admin`)**:
  - Password/PIN protected login gate.
  - Live KPI cards (Total, Pending, Confirmed, Cancelled, Active Covers).
  - Filter by status, live search by guest name/email/phone/code, confirm/cancel/delete actions, and PostgreSQL vs. Demo Mode status badge.
- **Zero-Error Vercel Preview Fallback**:
  - Uses **Prisma + PostgreSQL** whenever `DATABASE_URL` is configured.
  - If `DATABASE_URL` is not set yet (e.g., an immediate preview deploy), the API layer gracefully uses an in-memory demo store seeded with the full menu and sample reservations so `npm run build` and every feature work cleanly immediately.

---

## Project Structure

```text
├── prisma/
│   ├── schema.prisma          # PostgreSQL MenuItem & Reservation models
│   └── seed.ts                # Idempotent menu & sample reservations seed
├── src/
│   ├── app/
│   │   ├── admin/page.tsx     # Protected owner dashboard route
│   │   ├── api/
│   │   │   ├── admin/auth/route.ts
│   │   │   ├── menu/route.ts
│   │   │   └── reservations/
│   │   │       ├── route.ts
│   │   │       └── [id]/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/            # Modular UI components & AdminDashboard
│   └── lib/                   # Prisma client, auth, Zod schemas, data store, seed data
├── .env.example
├── next.config.ts
├── vercel.json
└── package.json
```

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` from `.env.example`:**
   ```bash
   cp .env.example .env
   ```
   Fill in `DATABASE_URL` (your PostgreSQL URL), `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET`.
   *(If you leave `DATABASE_URL` empty during quick local testing, the app runs in demo fallback mode and the default admin PIN is `2026`.)*

3. **Push schema and seed PostgreSQL (when `DATABASE_URL` is configured):**
   ```bash
   npm run db:push
   npm run db:seed
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Visit [http://localhost:3000](http://localhost:3000) for the restaurant site and [http://localhost:3000/admin](http://localhost:3000/admin) for the dashboard.

---

## Deploying to Vercel (with Neon / Vercel Postgres / Supabase)

1. **Push this repository to GitHub, GitLab, or Bitbucket.**
2. **Import the project on [Vercel](https://vercel.com/new):**
   - Framework Preset is automatically detected as **Next.js**.
   - Build Command: `npm run build` (runs `prisma generate && next build`).
3. **Provision a PostgreSQL Database:**
   - In your Vercel project dashboard, open **Storage → Create Database → Neon (Postgres)** (or connect an existing Supabase / Neon database).
   - Vercel automatically adds `DATABASE_URL` to your project environment variables.
4. **Add Admin Environment Variables** (Settings → Environment Variables):
   - `ADMIN_PASSWORD`: A strong password or PIN for `/admin`.
   - `ADMIN_SESSION_SECRET`: A long random secret (generate locally with `openssl rand -hex 32`).
   - `DATABASE_URL`: Automatically set by Vercel Postgres/Neon (or paste your Supabase connection string).
5. **Deploy:**
   - Click **Deploy**. `npm run build` executes `prisma generate && next build` cleanly.
6. **Initialize Database Tables & Seed the Menu:**
   - Pull your production env vars locally (or run with your production `DATABASE_URL`):
     ```bash
     npx vercel env pull .env.production.local
     DATABASE_URL="<YOUR_POSTGRES_URL>" npx prisma db push
     DATABASE_URL="<YOUR_POSTGRES_URL>" npm run db:seed
     ```
   - Refresh `/admin` and verify the badge displays **PostgreSQL Connected**.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Generate Prisma Client and build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint checks |
| `npm run typecheck` | Run TypeScript type check (`tsc --noEmit`) |
| `npm run db:push` | Push Prisma schema to PostgreSQL |
| `npm run db:seed` | Seed menu items and sample reservations |
| `npm run db:studio` | Open Prisma Studio GUI |
