# Setup Guide

## Step 1: Create Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Database (PostgreSQL - Neon recommended)
DATABASE_URL="postgresql://user:password@host:5432/dbname?sslmode=require"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."

# Supabase Storage
SUPABASE_URL="https://your-project.supabase.co"
SUPABASE_KEY="your-supabase-anon-key"

# AI/LLM APIs
GEMINI_API_KEY="your-gemini-api-key"
OPENAI_API_KEY="your-openai-api-key" # Optional fallback

# Next.js
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Getting Your Credentials:

1. **Database (PostgreSQL)**:
   - Sign up at [Neon](https://neon.tech) (free tier available)
   - Create a new project
   - Copy the connection string from the dashboard
   - Format: `postgresql://user:password@host:5432/dbname?sslmode=require`

2. **Clerk Authentication**:
   - Sign up at [Clerk](https://clerk.com) (free tier available)
   - Create a new application
   - Copy `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` from the API Keys section

3. **Supabase Storage**:
   - Sign up at [Supabase](https://supabase.com) (free tier available)
   - Create a new project
   - Go to Settings > API
   - Copy `SUPABASE_URL` and `SUPABASE_KEY` (anon/public key)

4. **Gemini API**:
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the key

5. **OpenAI API** (Optional - for fallback):
   - Go to [OpenAI Platform](https://platform.openai.com/api-keys)
   - Create a new API key

## Step 2: Run Database Migrations

Once your `.env.local` is set up with a valid `DATABASE_URL`, run:

```bash
npm run db:migrate
```

This will:
- Create the database schema
- Generate Prisma Client
- Create migration files

**Alternative for development** (if you want to skip migrations):
```bash
npm run db:push
```

## Step 3: Seed the Database

After migrations are complete, seed the database with sample data:

```bash
npm run db:seed
```

This will populate:
- Indian companies (TCS, Infosys, Wipro, etc.)
- Sample jobs with India-localized data
- Sample courses (NPTEL, Coursera, etc.)
- Sample mentors
- Sample quizzes

## Step 4: Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Quick Start (Minimal Setup)

If you just want to test the app without all services:

1. **Minimum required**: Only `DATABASE_URL` and `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` + `CLERK_SECRET_KEY`
2. **For full functionality**: Add all environment variables

### Testing Without Database (Limited Functionality)

If you don't have a database yet, the app will:
- Use localStorage fallback for Jobs and Dashboard
- Show errors for features that require database
- Still allow you to see the UI and navigation

## Troubleshooting

### "Environment variable not found: DATABASE_URL"
- Make sure `.env.local` exists in the root directory
- Check that the file is named exactly `.env.local` (not `.env` or `.env.local.txt`)
- Restart your terminal/IDE after creating the file

### "Prisma Client not generated"
- Run `npm run db:generate` manually
- Make sure `DATABASE_URL` is set correctly

### "Migration failed"
- Check your database connection string
- Ensure the database exists and is accessible
- For Neon, make sure you're using the connection string with `?sslmode=require`

### "Clerk authentication not working"
- Verify `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` starts with `pk_`
- Verify `CLERK_SECRET_KEY` starts with `sk_`
- Make sure both keys are from the same Clerk application

## Next Steps After Setup

1. Visit `http://localhost:3000`
2. Complete onboarding
3. Explore the dashboard
4. Try the Jobs page (will use API if database is set up, localStorage otherwise)
5. Test other features as you wire them to the API

