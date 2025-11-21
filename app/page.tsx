import { redirect } from "next/navigation"
import { auth } from "@/auth"

export default async function HomePage() {
  const session = await auth()

  // If not authenticated, redirect to login
  if (!session) {
    redirect("/login")
  }

  // If authenticated, redirect to dashboard
  redirect("/dashboard")
}
