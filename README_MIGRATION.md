# Migration Guide: Vite React → Next.js App Router

## Overview

This migration transforms your Vite + React app into a production-ready Next.js application with:
- ✅ PostgreSQL database (Prisma)
- ✅ Clerk authentication
- ✅ Supabase storage
- ✅ AI integration (Gemini/OpenAI)
- ✅ India localization
- ✅ Full backend API

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment
```bash
cp .env.example .env.local
# Fill in all required keys (see .env.example)
```

### 3. Database Setup
```bash
# Generate Prisma client
npm run db:generate

# Create database and run migrations
npm run db:migrate

# Seed with India-localized data
npm run db:seed
```

### 4. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000`

## What's Been Created

### ✅ Complete Backend Infrastructure
- **18 API routes** for all major features
- **Prisma schema** with 15 models
- **India-localized seed data** (jobs, courses, mentors)
- **AI integration** (Gemini with OpenAI fallback)
- **Authentication** (Clerk middleware)
- **Storage** (Supabase presigned URLs)

### ✅ Core Utilities
- India localization (currency, phone, dates)
- AI wrapper with India-context prompts
- Validation schemas (Zod)
- Auth utilities

## What Still Needs to Be Done

### 1. Frontend Migration (High Priority)
Your pages are still in `src/pages/` using React Router. They need to be migrated to Next.js App Router:

**Current Structure:**
```
src/pages/
  - Jobs.tsx
  - Profile.tsx
  - Goals.tsx
  ...
```

**Target Structure:**
```
app/
  - (dashboard)/
    - jobs/
      - page.tsx
    - profile/
      - page.tsx
    - goals/
      - page.tsx
    ...
```

**Migration Steps:**
1. Create `app/layout.tsx` with Clerk provider
2. Move pages to `app/` directory
3. Remove `react-router-dom` imports
4. Update navigation to use Next.js `Link` and `useRouter`
5. Wire API calls (see `Jobs.API.example.tsx`)

### 2. Complete Remaining API Routes
- Resume PDF export (needs Playwright/Puppeteer)
- Quiz start endpoint
- Assessment endpoints
- Admin routes

### 3. Add Clerk Provider
Create `app/layout.tsx`:
```tsx
import { ClerkProvider } from '@clerk/nextjs'
import './globals.css'

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html>
        <body>{children}</body>
      </html>
    </ClerkProvider>
  )
}
```

## Key Changes from Vite to Next.js

### Routing
**Before (React Router):**
```tsx
<Route path="/jobs" element={<Jobs />} />
```

**After (Next.js):**
```tsx
// app/jobs/page.tsx
export default function JobsPage() {
  return <Jobs />
}
```

### API Calls
**Before:**
```tsx
// Direct localStorage
localStorage.setItem('data', JSON.stringify(data))
```

**After:**
```tsx
// API + localStorage fallback
const response = await fetch('/api/goals', {
  method: 'POST',
  body: JSON.stringify(data),
})
// Fallback to localStorage if API fails
```

### Imports
**Before:**
```tsx
import { useNavigate } from 'react-router-dom'
```

**After:**
```tsx
import { useRouter } from 'next/navigation'
```

## India Localization

All utilities are in `lib/india-localization.ts`:

```tsx
import { formatINR, formatSalaryRange, formatDateIST, formatPhone } from '@/lib/india-localization'

// Currency
formatSalaryRange(1200000, 1800000) // "₹12,00,000 - ₹18,00,000 / yr"

// Dates
formatDateIST(new Date()) // "15 Nov 2024"

// Phone
formatPhone("9876543210") // "+91 98765 43210"
```

## Testing Checklist

After migration, test:

- [ ] User can sign up/login via Clerk
- [ ] Jobs page loads from API
- [ ] Bookmarks persist across devices
- [ ] Profile saves to database
- [ ] Goals CRUD works
- [ ] Resume can be created/exported
- [ ] Cover letter generation uses AI
- [ ] Course recommendations are AI-generated
- [ ] All dates show in IST
- [ ] All salaries show in INR
- [ ] Indian companies appear in jobs

## Support Files

- `DEMO.md` - Step-by-step demo flows
- `FRONTEND_WIRING_EXAMPLE.md` - Code examples for wiring
- `IMPLEMENTATION_SUMMARY.md` - What's done/remaining
- `FILES_CREATED.md` - Complete file list
- `Jobs.API.example.tsx` - Example of API integration

## Need Help?

1. Check `FRONTEND_WIRING_EXAMPLE.md` for code patterns
2. Review `DEMO.md` for expected behavior
3. See `IMPLEMENTATION_SUMMARY.md` for status

## Next Steps

1. **Complete frontend migration** (highest priority)
2. **Wire all pages to API** (follow examples)
3. **Test all flows** (see DEMO.md)
4. **Deploy to Vercel** (production)

---

**Note**: localStorage is kept as a fallback for offline support. All new data should go to the database, with localStorage as backup.

