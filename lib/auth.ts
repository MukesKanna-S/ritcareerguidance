import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

/**
 * Get the current authenticated user from NextAuth session
 * Returns the user object or throws an error if not authenticated
 */
export async function requireAuth() {
  const session = await auth()

  if (!session || !session.user?.email) {
    throw new Error("Unauthorized")
  }

  // Get full user from database
  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  })

  if (!user) {
    throw new Error("User not found")
  }

  return user
}

/**
 * Get the current user (optional - returns null if not authenticated)
 */
export async function getCurrentUser() {
  const session = await auth()

  if (!session || !session.user?.email) {
    return null
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  })

  return user
}
