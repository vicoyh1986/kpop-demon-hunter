# Aggrieved.sg

> Professional complaint letters for Singapore consumers. We've recovered $50k+ for clients.

## What Is This?

A Next.js MVP for a complaint-letter writing service targeting Singapore consumers. Users submit their complaint details, pay, and receive a professionally drafted letter — addressed to banks (DBS, OCBC, UOB), telcos, food delivery platforms, airlines, and government agencies.

## Tech Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL + Auth)
- **Payments**: Stripe Checkout
- **Email**: Resend
- **Hosting**: Vercel (recommended)

## Features

- ✅ Landing page with hero, success stories, how-it-works, pricing, FAQ
- ✅ Multi-step complaint submission form
- ✅ Stripe Checkout integration (Basic $29 / Pro $79 / Premium $199)
- ✅ Stripe webhook → payment confirmation + email trigger
- ✅ Email confirmation via Resend
- ✅ User dashboard (track case status, download letter)
- ✅ Admin dashboard (case queue, status updates, letter URL upload)
- ✅ SEO blog with 4 starter articles
- ✅ Supabase schema with RLS

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.local.example .env.local
```

Fill in:
- Supabase project URL + keys (create at supabase.com)
- Stripe keys + 3 price IDs (Basic/Pro/Premium one-time prices)
- Resend API key (create at resend.com)

### 3. Set up Supabase

Run `supabase/schema.sql` in your Supabase SQL editor.

### 4. Set up Stripe

In your Stripe dashboard:
1. Create 3 one-time prices: Basic ($29), Pro ($79), Premium ($199 SGD)
2. Copy the `price_xxx` IDs into `.env.local`
3. Set up a webhook endpoint: `https://aggrieved.sg/api/webhooks/stripe`
   - Listen for: `checkout.session.completed`

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment

Deploy to Vercel:

```bash
npx vercel --prod
```

Add all `.env.local` variables to Vercel's environment variables.

## Project Structure

```
app/
  page.tsx                      # Landing page
  submit/                       # Complaint submission form + success
  (marketing)/blog/             # SEO blog
  (dashboard)/dashboard/        # User dashboard + admin
  api/
    checkout/                   # Create Stripe session
    webhooks/stripe/            # Handle payment confirmed
    complaints/                 # User complaint lookup
    admin/complaints/           # Admin CRUD
components/
  Navbar, Footer
  HeroSection, SuccessStories, HowItWorks
  PricingSection, FAQSection
  ComplaintForm
  UserDashboard, AdminDashboard
lib/
  supabase.ts                   # Supabase client
  stripe.ts                     # Stripe + plan config
  resend.ts                     # Email helpers
supabase/
  schema.sql                    # Full DB schema with RLS
```

## Monetisation

| Tier | Price | Offering |
|------|-------|----------|
| Basic | $29 SGD | 1 complaint letter + 1 revision |
| Pro | $79 SGD | Letter + follow-up + CEO/regulator escalation path |
| Premium | $199 SGD | Full handling + 30-min consultation + unlimited revisions |

## Roadmap

- [ ] Supabase Auth (login with magic link)
- [ ] File/screenshot upload for complaints
- [ ] WhatsApp integration for Premium tier
- [ ] Template library with AI-assist draft generation
- [ ] Success-fee pricing option
- [ ] B2B portal for consumer advocacy organisations
