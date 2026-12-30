import { betterAuth } from "better-auth"

export type SalonBookRole = "admin" | "customer"

export type SalonBookUser = {
  id: string
  name: string
  email?: string
  image?: string | null
  role?: SalonBookRole
}

export type SalonBookSession = {
  user: SalonBookUser
}

export const auth = betterAuth({
  // Configure providers, database, and session settings when the application auth backend is ready.
})
