import { jwtVerify, SignJWT } from "jose"

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "your-secret-key-change-in-production")

export interface User {
  id: number
  email: string
  name: string
  role: "admin" | "employee"
}

export async function createToken(user: User): Promise<string> {
  const token = await new SignJWT({ user }).setProtectedHeader({ alg: "HS256" }).setExpirationTime("24h").sign(secret)

  return token
}

export async function verifyToken(token: string): Promise<User | null> {
  try {
    const { payload } = await jwtVerify(token, secret)
    return payload.user as User
  } catch (error) {
    return null
  }
}

export function hasPermission(user: User | null, requiredRole: "admin" | "employee"): boolean {
  if (!user) return false
  if (user.role === "admin") return true
  return user.role === requiredRole
}
