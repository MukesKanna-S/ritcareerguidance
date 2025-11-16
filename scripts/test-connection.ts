import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
})

async function testConnection() {
  console.log('🔍 Testing database connection...')
  console.log('DATABASE_URL:', process.env.DATABASE_URL ? '✅ Set' : '❌ Not set')
  console.log('DIRECT_URL:', process.env.DIRECT_URL ? '✅ Set' : '⚠️  Not set (optional)')
  
  if (!process.env.DATABASE_URL) {
    console.error('❌ DATABASE_URL is not set in your .env file')
    process.exit(1)
  }

  try {
    // Test connection with a simple query
    await prisma.$connect()
    console.log('✅ Successfully connected to database!')
    
    // Try a simple query
    const result = await prisma.$queryRaw`SELECT 1 as test`
    console.log('✅ Database query test successful:', result)
    
    console.log('\n🎉 Your database connection is working correctly!')
  } catch (error: any) {
    console.error('\n❌ Connection failed:', error.message)
    
    if (error.code === 'P1001') {
      console.error('\n💡 Troubleshooting P1001 (Can\'t reach database server):')
      console.error('   1. Check if your Neon database is active (not paused)')
      console.error('   2. Verify your connection string format:')
      console.error('      - Pooler: postgresql://user:pass@ep-xxx-pooler.region.aws.neon.tech/dbname?sslmode=require')
      console.error('      - Direct: postgresql://user:pass@ep-xxx.region.aws.neon.tech/dbname?sslmode=require')
      console.error('   3. Make sure you copied the FULL connection string from Neon dashboard')
      console.error('   4. Check if your IP is allowed (Neon allows all by default)')
      console.error('   5. Try waking up your database in Neon dashboard')
    } else if (error.code === 'P1017') {
      console.error('\n💡 This is a connection pooling issue.')
      console.error('   Make sure DATABASE_URL uses the POOLER URL (ends with -pooler)')
    }
    
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

testConnection()

