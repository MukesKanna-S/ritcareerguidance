# Quick Fix for P1001 Error

## The Issue

Your connection test passed ✅, but `db:push` is failing. This means:
- Your `DATABASE_URL` (pooler) is working correctly
- Your `DIRECT_URL` might be incorrect or the database endpoint is unreachable

## Solution Options

### Option 1: Fix DIRECT_URL (Recommended)

1. Go to your [Neon Dashboard](https://console.neon.tech)
2. Select your project
3. Go to **Connection Details**
4. Copy the **Direct connection** string (NOT the pooled one)
5. Update your `.env.local`:

```env
DIRECT_URL="postgresql://user:password@ep-xxx.region.aws.neon.tech/dbname?sslmode=require"
```

**Important**: The direct URL should NOT have `-pooler` in it.

### Option 2: Use Pooler for db:push (Quick Fix)

If you just want to get started quickly, you can temporarily use the pooler URL for both:

1. In your `.env.local`, comment out or remove `DIRECT_URL`:

```env
DATABASE_URL="postgresql://user:password@ep-xxx-pooler.region.aws.neon.tech/dbname?sslmode=require"
# DIRECT_URL="..."  # Comment this out temporarily
```

2. Then run:

```bash
npm run db:push
```

**Note**: This works for `db:push`, but for production migrations you should use the direct URL.

### Option 3: Check Database Status

1. Go to Neon Dashboard
2. Check if your database shows as "Active" (not "Paused")
3. If paused, click "Resume" or "Wake up"
4. Wait 10-20 seconds, then try again

## After Fixing

Once you've updated your connection strings:

```bash
# Test connection
npm run db:test

# Push schema
npm run db:push

# Seed data
npm run db:seed
```

## What's Happening?

- `db:test` uses `DATABASE_URL` (pooler) ✅ - This works!
- `db:push` tries to use `DIRECT_URL` if available ❌ - This might be wrong
- If `DIRECT_URL` is not set, `db:push` will use `DATABASE_URL` ✅

So the quickest fix is to either:
1. Fix your `DIRECT_URL` with the correct direct connection string from Neon
2. Or temporarily remove `DIRECT_URL` to use the pooler for everything

