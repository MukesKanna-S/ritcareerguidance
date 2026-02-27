import { auth } from "@/auth"
import { prisma } from "@/src/lib/db"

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
  let user = await prisma.user.findUnique({
    where: { email: session.user.email }
  })

  // If user exists in session but not in DB (e.g. after DB reset), recreate them
  if (!user) {
    console.log("User found in session but not in DB. Recreating user:", session.user.email)
    try {
      user = await prisma.user.create({
        data: {
          email: session.user.email,
          name: session.user.name,
          image: session.user.image,
          // Add default fields if needed
        }
      })
    } catch (error) {
      console.error("Failed to recreate user:", error)
      throw new Error("Failed to sync user profile")
    }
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
