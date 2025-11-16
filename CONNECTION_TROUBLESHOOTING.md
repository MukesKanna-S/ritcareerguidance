# Database Connection Troubleshooting Guide

## Error: P1001 - Can't reach database server

This error means Prisma cannot connect to your Neon database. Here's how to fix it:

### Step 1: Check Your Connection String Format

Your `.env.local` file should have connection strings in this format:

```env
# For regular connections (use POOLER URL)
DATABASE_URL="postgresql://user:password@ep-xxx-pooler.region.aws.neon.tech/dbname?sslmode=require"

# For migrations (use DIRECT URL - optional)
DIRECT_URL="postgresql://user:password@ep-xxx.region.aws.neon.tech/dbname?sslmode=require"
```

**Important points:**
- ✅ Pooler URL ends with `-pooler` (for DATABASE_URL)
- ✅ Direct URL does NOT have `-pooler` (for DIRECT_URL)
- ✅ Must include `?sslmode=require` at the end
- ✅ No port number needed (Neon handles this)

### Step 2: Get Fresh Connection Strings from Neon

1. Go to [Neon Console](https://console.neon.tech)
2. Select your project
3. Click **Connection Details** or **Connection String**
4. You'll see two options:
   - **Pooled connection** → Copy this for `DATABASE_URL`
   - **Direct connection** → Copy this for `DIRECT_URL`

### Step 3: Check if Database is Active

Neon pauses inactive databases. To wake it up:

1. Go to Neon Dashboard
2. Find your project
3. If it shows "Paused", click **Resume** or **Wake up**
4. Wait a few seconds for it to become active

### Step 4: Verify Connection String

Test your connection:

```bash
npm run db:test
```

This will:
- Check if environment variables are set
- Test the database connection
- Show helpful error messages if it fails

### Step 5: Common Issues and Fixes

#### Issue: Connection string missing `-pooler`
**Error**: P1017 or connection timeouts
**Fix**: Make sure `DATABASE_URL` uses the pooler URL (ends with `-pooler`)

#### Issue: Database is paused
**Error**: P1001 - Can't reach database server
**Fix**: Wake up your database in Neon dashboard

#### Issue: Missing SSL parameter
**Error**: Connection refused or SSL errors
**Fix**: Add `?sslmode=require` to the end of your connection string

#### Issue: Wrong connection string copied
**Error**: P1001 or authentication errors
**Fix**: Copy the FULL connection string from Neon dashboard, including username, password, and database name

#### Issue: Using direct URL for regular connections
**Error**: P1017 - Server has closed the connection
**Fix**: Use pooler URL for `DATABASE_URL`, direct URL only for `DIRECT_URL`

### Step 6: Example Connection Strings

**Correct Pooler URL:**
```
postgresql://username:password@ep-rapid-salad-ah5v0wam-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require
```

**Correct Direct URL:**
```
postgresql://username:password@ep-rapid-salad-ah5v0wam.us-east-1.aws.neon.tech/neondb?sslmode=require
```

**Notice the difference:**
- Pooler has `-pooler` before `.us-east-1`
- Direct does NOT have `-pooler`

### Step 7: Quick Fix Checklist

- [ ] Database is active (not paused) in Neon dashboard
- [ ] `DATABASE_URL` uses pooler URL (ends with `-pooler`)
- [ ] Connection string includes `?sslmode=require`
- [ ] Copied the FULL connection string from Neon
- [ ] No extra spaces or quotes in `.env.local`
- [ ] File is named `.env.local` (not `.env`)

### Step 8: Test Again

After fixing your connection string:

```bash
# Test connection
npm run db:test

# If test passes, push schema
npm run db:push

# Then seed data
npm run db:seed
```

## Still Having Issues?

1. **Double-check your Neon dashboard** - Make sure the database is active
2. **Copy connection strings again** - Sometimes they change or expire
3. **Check Neon status** - Visit [Neon Status](https://status.neon.tech)
4. **Try the direct connection** - For `db:push`, you can temporarily use direct URL for `DATABASE_URL`
5. **Check firewall/network** - Make sure your network allows outbound connections

## Need Help?

- [Neon Documentation](https://neon.tech/docs)
- [Prisma with Neon](https://www.prisma.io/docs/guides/deployment/deployment-guides/deploying-to-neon)
- [Neon Discord Community](https://discord.gg/neondatabase)

