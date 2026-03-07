import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
    console.log('Clearing existing goals for clean transition...')
    await prisma.goalMilestone.deleteMany({})
    await prisma.goal.deleteMany({})
    console.log('Goals cleared successfully.')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
