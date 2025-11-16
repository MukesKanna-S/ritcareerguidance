import { auth, currentUser } from '@clerk/nextjs/server'
import { prisma } from './prisma'

/**
 * Get current authenticated user from Clerk and sync with DB
 */
export async function getCurrentUser() {
  const { userId } = await auth()
  
  if (!userId) {
    return null
  }
  
  const clerkUser = await currentUser()
  
  if (!clerkUser) {
    return null
  }
  
  // Sync user with DB
  let user = await prisma.user.findUnique({
    where: { clerkId: userId },
  })
  
  if (!user) {
    // Create user on first login
    user = await prisma.user.create({
      data: {
        clerkId: userId,
        email: clerkUser.emailAddresses[0]?.emailAddress || '',
        firstName: clerkUser.firstName || null,
        lastName: clerkUser.lastName || null,
      },
    })
  } else {
    // Update user if email changed
    const email = clerkUser.emailAddresses[0]?.emailAddress || ''
    if (user.email !== email) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: { email },
      })
    }
  }
  
  return user
}

/**
 * Require authentication - throws if not authenticated
 */
export async function requireAuth() {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('Unauthorized')
  }
  return user
}

/**
 * Check if user is admin
 */
export async function requireAdmin() {
  const user = await requireAuth()
  if (!user.isAdmin) {
    throw new Error('Forbidden: Admin access required')
  }
  return user
}

