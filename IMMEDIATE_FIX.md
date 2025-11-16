# Immediate Fix for P1001 Error

## The Problem

Your `db:push` is failing because it's trying to use `DIRECT_URL` which points to an unreachable endpoint:
```
ep-rapid-salad-ah5v0wam-3.us-east-1.aws.neon.tech
```

But your `DATABASE_URL` (pooler) works fine! ✅

## Quick Solution (Choose One)

### Option 1: Temporarily Remove DIRECT_URL (Fastest)

1. Open your `.env.local` file
2. Comment out or remove the `DIRECT_URL` line:

```env
DATABASE_URL="postgresql://user:password@ep-xxx-pooler.region.aws.neon.tech/dbname?sslmode=require"
# DIRECT_URL="..."  # Comment this out
```

3. Save the file
4. Run:

```bash
npm run db:push
```

This will use the pooler URL for `db:push`, which we know works!

### Option 2: Fix DIRECT_URL (Recommended for Production)

1. Go to [Neon Dashboard](https://console.neon.tech)
2. Select your project
3. Click **Connection Details**
4. Copy the **Direct connection** string (NOT the pooled one)
5. Update your `.env.local`:

```env
DATABASE_URL="postgresql://user:password@ep-xxx-pooler.region.aws.neon.tech/dbname?sslmode=require"
DIRECT_URL="postgresql://user:password@ep-xxx.region.aws.neon.tech/dbname?sslmode=require"
```

**Important**: 
- DIRECT_URL should NOT have `-pooler` in it
- Make sure you copied the FULL connection string

6. Save and test:

```bash
npm run db:push
```

## After Fixing

Once `db:push` succeeds:

```bash
# Seed the database
npm run db:seed

# Start your dev server
npm run dev
```

## Why This Happens

- `db:push` tries to use `DIRECT_URL` if it's set
- Your `DIRECT_URL` might be pointing to an old/incorrect endpoint
- The pooler URL works, so we can use it temporarily
- For production, you should fix `DIRECT_URL` with the correct direct connection

## Still Not Working?

1. **Check Neon Dashboard** - Make sure database is "Active" (not paused)
2. **Get Fresh Connection Strings** - Copy them again from Neon
3. **Verify Format** - Both URLs should end with `?sslmode=require`
4. **Test Connection** - Run `npm run db:test` to verify

