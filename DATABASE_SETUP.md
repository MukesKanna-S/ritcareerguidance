# Database Setup Guide for Neon

## Important: Neon Connection Configuration

Neon is a serverless Postgres database that requires **connection pooling** for proper operation. You need to configure two different connection strings:

### 1. Pooler URL (for application connections)
- **Use for**: Regular database queries, Prisma Client operations
- **Format**: `postgresql://user:password@ep-xxx-pooler.region.aws.neon.tech/dbname?sslmode=require`
- **Note**: URL ends with `-pooler`
- **Set as**: `DATABASE_URL` in your `.env.local`

### 2. Direct URL (for migrations only)
- **Use for**: Prisma migrations, database resets
- **Format**: `postgresql://user:password@ep-xxx.region.aws.neon.tech/dbname?sslmode=require`
- **Note**: URL does NOT have `-pooler`
- **Set as**: `DIRECT_URL` in your `.env.local` (optional but recommended)

## Getting Your Connection Strings from Neon

1. Go to your [Neon Dashboard](https://console.neon.tech)
2. Select your project
3. Go to **Connection Details**
4. You'll see two connection strings:
   - **Pooled connection** → Use for `DATABASE_URL`
   - **Direct connection** → Use for `DIRECT_URL`

## Setup Steps

### 1. Create `.env.local` file

Create a `.env.local` file in the root directory:

```env
# Use the POOLER URL (ends with -pooler)
DATABASE_URL="postgresql://user:password@ep-xxx-pooler.region.aws.neon.tech/dbname?sslmode=require"

# Use the DIRECT URL (without -pooler) for migrations
DIRECT_URL="postgresql://user:password@ep-xxx.region.aws.neon.tech/dbname?sslmode=require"
```

### 2. Generate Prisma Client

```bash
npm run db:generate
```

### 3. Push Schema to Database (Recommended for Development)

This is faster than migrations and works well with Neon:

```bash
npm run db:push
```

**OR** use migrations (for production):

```bash
npm run db:migrate
```

### 4. Seed the Database

```bash
npm run db:seed
```

## Troubleshooting

### Error: P1017 - Server has closed the connection

**Cause**: Using direct connection URL instead of pooler URL

**Solution**: 
- Make sure `DATABASE_URL` uses the **pooler URL** (ends with `-pooler`)
- Check your Neon dashboard for the correct pooled connection string

### Error: P3016 - Fallback method for database resets failed

**Cause**: Connection issues during migrations/resets

**Solutions**:
1. Use `db:push` instead of `db:reset` for development
2. Make sure `DIRECT_URL` is set for migrations
3. Try running migrations again (sometimes Neon needs a moment)

### Connection Timeouts

**Cause**: Serverless databases can have cold starts

**Solution**: 
- Use the pooler URL for all application connections
- The pooler maintains persistent connections

## Available Commands

```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database (development)
npm run db:push

# Run migrations (production)
npm run db:migrate

# Deploy migrations (production)
npm run db:migrate:deploy

# Reset database (⚠️ deletes all data)
npm run db:reset

# Seed database with sample data
npm run db:seed

# Open Prisma Studio (database GUI)
npm run db:studio
```

## Best Practices

1. **Always use pooler URL** for `DATABASE_URL` in production
2. **Set DIRECT_URL** for migrations (optional but recommended)
3. **Use `db:push`** for quick development iterations
4. **Use `db:migrate`** for production deployments
5. **Never commit** `.env.local` to version control

## Testing the Connection

After setting up your `.env.local`, test the connection:

```bash
# This will show if Prisma can connect
npm run db:generate

# This will create the schema
npm run db:push
```

If these commands succeed, your database connection is working correctly!

