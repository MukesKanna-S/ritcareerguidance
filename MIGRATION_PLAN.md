# Migration Plan: Vite React → Next.js App Router

## Files to Create/Modify

### 1. Next.js Configuration
- `next.config.js` - Next.js config
- `package.json` - Update dependencies for Next.js
- `.env.example` - Environment variables template

### 2. Database & Prisma
- `prisma/schema.prisma` - Complete schema with all models
- `prisma/seed.ts` - India-localized seed data
- `lib/prisma.ts` - Prisma client singleton

### 3. API Routes (app/api/)
- `app/api/jobs/route.ts` - GET jobs, POST bookmark
- `app/api/jobs/[id]/route.ts` - GET job details
- `app/api/apply/route.ts` - POST application
- `app/api/me/route.ts` - GET/PUT profile
- `app/api/auth/change-password/route.ts` - POST password change
- `app/api/goals/route.ts` - CRUD goals
- `app/api/goals/[id]/route.ts` - GET/PUT/DELETE goal
- `app/api/resumes/route.ts` - CRUD resumes
- `app/api/resumes/[id]/route.ts` - GET/PUT/DELETE resume
- `app/api/resumes/[id]/export/route.ts` - POST export PDF
- `app/api/cover-letter/generate/route.ts` - POST generate
- `app/api/cover-letter/route.ts` - POST save
- `app/api/quizzes/route.ts` - GET quizzes
- `app/api/quizzes/[id]/start/route.ts` - POST start
- `app/api/quizzes/[id]/submit/route.ts` - POST submit
- `app/api/courses/route.ts` - GET courses
- `app/api/courses/enroll/route.ts` - POST enroll
- `app/api/recommendations/courses/route.ts` - POST AI recommendations
- `app/api/mentors/route.ts` - GET mentors
- `app/api/mentors/book-session/route.ts` - POST book
- `app/api/messages/route.ts` - POST message
- `app/api/assessments/start/route.ts` - POST start
- `app/api/assessments/submit/route.ts` - POST submit
- `app/api/dashboard/route.ts` - GET dashboard data
- `app/api/uploads/presign/route.ts` - POST presigned URL
- `app/api/admin/seed-jobs/route.ts` - POST seed jobs
- `app/api/admin/jobs/route.ts` - CRUD admin jobs

### 4. Middleware & Auth
- `middleware.ts` - Clerk auth middleware
- `lib/auth.ts` - Auth utilities
- `lib/ai.ts` - Gemini/OpenAI wrapper

### 5. Utilities
- `lib/india-localization.ts` - Currency, date, phone formatting
- `lib/supabase.ts` - Supabase client
- `lib/validations.ts` - Zod schemas

### 6. Frontend Pages (app/ directory)
- Migrate all pages from `src/pages/` to `app/` directory
- Update imports and routing
- Wire API calls

### 7. Components
- Keep existing components in `components/`
- Update imports for Next.js

## Migration Steps
1. Install Next.js dependencies
2. Create Prisma schema
3. Set up API routes
4. Migrate pages to App Router
5. Add India localization
6. Wire frontend to backend
7. Test all flows

