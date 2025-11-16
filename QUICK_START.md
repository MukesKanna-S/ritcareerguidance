# Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- A PostgreSQL database (recommend [Neon](https://neon.tech) for free tier)
- Clerk account (free tier available)
- Optional: Supabase, Gemini API keys for full functionality

## Setup Steps

### 1. Install Dependencies (Already Done ✅)
```bash
npm install
```

### 2. Create `.env.local` File

Create a file named `.env.local` in the root directory with at minimum:

```env
DATABASE_URL="postgresql://user:password@host:5432/dbname?sslmode=require"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
```

**See `ENV.example` for all available options.**

### 3. Run Database Setup

```bash
# Generate Prisma Client (already done ✅)
npm run db:generate

# Create database schema
npm run db:migrate
# OR for development (faster, no migration files):
npm run db:push

# Seed with sample data
npm run db:seed
```

### 4. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

## What's Already Set Up

✅ Next.js App Router structure  
✅ All page routes created  
✅ Prisma schema and client generated  
✅ API routes created (backend ready)  
✅ Jobs page wired to API  
✅ Dashboard wired to API  
✅ India localization utilities  
✅ Navigation updated for Next.js  

## What You Need to Do

1. **Create `.env.local`** with your credentials (see `SETUP_GUIDE.md`)
2. **Run migrations** once DATABASE_URL is set
3. **Seed database** to get sample data
4. **Start dev server** and test the app

## Testing Without Full Setup

You can start the dev server even without all environment variables:
- The app will use localStorage fallback for Jobs and Dashboard
- Some features will show errors until credentials are added
- UI and navigation will work

```bash
npm run dev
```

