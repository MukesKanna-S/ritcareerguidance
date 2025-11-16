# Demo Instructions - AI Career Coach (India)

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Copy `.env.example` to `.env.local` and fill in:
- `DATABASE_URL` - PostgreSQL connection string (Neon)
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` & `CLERK_SECRET_KEY` - Clerk auth
- `NEXT_PUBLIC_SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY` - Supabase
- `GEMINI_API_KEY` - Google Gemini API key (primary)
- `OPENAI_API_KEY` - OpenAI API key (fallback)

### 3. Set Up Database
```bash
# Generate Prisma client
npm run db:generate

# Run migrations
npm run db:migrate

# Seed database with India-localized data
npm run db:seed
```

### 4. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000`

---

## Demo Flows

### Flow 1: Onboarding → Build Resume → Export PDF

1. **Onboarding**
   - Navigate to `/onboarding`
   - Fill in name, current role, target role, experience
   - Complete onboarding flow

2. **Build Resume**
   - Go to `/resume`
   - Fill in personal information (name, email, phone in +91 format)
   - Add work experience (Indian companies: TCS, Infosys, etc.)
   - Add education
   - Add skills
   - Click "Preview" to see formatted resume
   - Click "Download PDF" - this calls `/api/resumes/:id/export`

3. **Verify**
   - Resume data is saved to database
   - PDF is generated and stored in Supabase
   - Download link works

---

### Flow 2: Dashboard → Mock Interview → AI Feedback

1. **Dashboard**
   - Navigate to `/dashboard`
   - View aggregated stats (profile completion, applications, goals)
   - See recommended courses (AI-generated)
   - See recommended jobs (India-localized)

2. **Mock Interview**
   - Go to `/interview`
   - Click "Interview Quiz"
   - Answer questions
   - (Optional) Record audio response
   - Submit quiz

3. **AI Feedback**
   - Quiz submission calls `/api/quizzes/:id/submit`
   - Server transcribes audio (if provided)
   - Server calls Gemini/OpenAI for feedback
   - Results stored in `QuizResult` table
   - UI shows:
     - Score (0-100)
     - Strengths
     - Areas for improvement
     - Follow-up recommendations

---

### Flow 3: Job Search → Generate Cover Letter → Apply

1. **Job Search**
   - Navigate to `/jobs`
   - Search for jobs (e.g., "Software Engineer")
   - Filter by location (Bangalore, Mumbai, etc.)
   - Filter by type (Full-time, etc.)
   - View job details (Indian companies: TCS, Infosys, Flipkart, etc.)
   - Bookmark jobs (saved to database)

2. **Generate Cover Letter**
   - Click on a job
   - Go to `/cover-letter`
   - Fill in:
     - Company name (e.g., "TCS")
     - Position (e.g., "Senior Software Engineer")
     - Job description (paste from job listing)
     - Key skills to highlight
   - Click "Generate Cover Letter"
   - Server calls `/api/cover-letter/generate`
   - Gemini AI generates personalized cover letter with India context
   - Cover letter saved to database

3. **Apply**
   - Go back to job listing
   - Click "Apply Now"
   - Calls `/api/apply` with `jobId` and `coverLetterId`
   - Application record created
   - Confirmation toast shown
   - (In production) Email confirmation sent

---

## API Endpoints Reference

### Jobs
- `GET /api/jobs?search=&location=&type=&tags=` - List jobs
- `GET /api/jobs/[id]` - Get job details
- `POST /api/jobs/bookmark` - Bookmark/unbookmark job
- `POST /api/apply` - Submit application

### Profile
- `GET /api/me` - Get user profile
- `PUT /api/me` - Update profile

### Goals
- `GET /api/goals` - List goals
- `POST /api/goals` - Create goal
- `PUT /api/goals/[id]` - Update goal
- `DELETE /api/goals/[id]` - Delete goal
- `PUT /api/goals/[id]/milestones` - Toggle milestone

### Resume
- `GET /api/resumes` - List resumes
- `POST /api/resumes` - Create resume
- `PUT /api/resumes/[id]` - Update resume
- `GET /api/resumes/[id]` - Get resume
- `POST /api/resumes/[id]/export` - Export PDF

### Cover Letter
- `POST /api/cover-letter/generate` - Generate with AI
- `POST /api/cover-letter` - Save cover letter

### Courses
- `GET /api/courses` - List courses
- `POST /api/courses/enroll` - Enroll in course
- `POST /api/recommendations/courses` - Get AI recommendations

### Dashboard
- `GET /api/dashboard` - Get aggregated dashboard data

### Uploads
- `POST /api/uploads/presign` - Get presigned URL for file upload

---

## India Localization Features

✅ **Currency**: All salaries in INR (₹6,00,000 / yr format)
✅ **Phone**: +91 format validation and formatting
✅ **Dates**: DD MMM YYYY format (IST timezone)
✅ **Companies**: Indian companies (TCS, Infosys, Wipro, Flipkart, Paytm, etc.)
✅ **Cities**: Indian cities (Bangalore, Mumbai, Delhi, Hyderabad, etc.)
✅ **Course Providers**: NPTEL, Coursera India, upGrad, Simplilearn, Internshala
✅ **Microcopy**: Indian English conventions

---

## Database Models

- `User` - User profiles (synced with Clerk)
- `Job` - Job listings (India-localized)
- `Application` - Job applications
- `Resume` - User resumes
- `CoverLetter` - AI-generated cover letters
- `Goal` - Career goals with milestones
- `Course` - Learning courses (India providers)
- `Enrollment` - Course enrollments
- `Mentor` - Mentor profiles
- `Booking` - Mentor session bookings
- `Quiz` - Interview quizzes
- `QuizResult` - Quiz submissions with AI feedback
- `Assessment` - Skills assessments

---

## Testing Checklist

- [ ] User can create account via Clerk
- [ ] Profile data persists across devices
- [ ] Jobs show Indian companies and INR salaries
- [ ] Bookmarks persist in database
- [ ] Resume can be created and exported as PDF
- [ ] Cover letter generation uses Gemini AI
- [ ] Course recommendations are AI-generated
- [ ] Quiz feedback includes AI analysis
- [ ] All dates show in IST format
- [ ] Phone numbers validate +91 format
- [ ] Dashboard shows real aggregated data

---

## Troubleshooting

### Database Connection Issues
- Verify `DATABASE_URL` is correct
- Check Neon database is active
- Run `npm run db:generate` if Prisma client errors

### Clerk Auth Issues
- Verify Clerk keys in `.env.local`
- Check Clerk dashboard for app configuration
- Ensure middleware.ts is set up correctly

### Supabase Upload Issues
- Verify Supabase credentials
- Check bucket permissions
- Ensure presigned URL generation works

### AI Generation Fails
- Check `GEMINI_API_KEY` is set
- Verify API key is valid
- Check fallback to OpenAI if Gemini fails

---

## Next Steps

1. Complete remaining API routes (quizzes, assessments, mentors)
2. Add email notifications (SendGrid integration)
3. Implement PDF generation (Playwright/Puppeteer)
4. Add audio transcription (AssemblyAI/Google Speech)
5. Set up Inngest for background jobs
6. Deploy to Vercel
7. Set up production environment variables

