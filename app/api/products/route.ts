import { type NextRequest, NextResponse } from "next/server"
import { verifyToken, hasPermission } from "@/lib/auth"
import { db } from "@/lib/db-mock"

export async function GET(request: NextRequest) {
  const token = request.cookies.get("auth-token")?.value
  const user = token ? await verifyToken(token) : null

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const products = db.products.findAll()
  return NextResponse.json({ products })
}

export async function POST(request: NextRequest) {
  const token = request.cookies.get("auth-token")?.value
  const user = token ? await verifyToken(token) : null

  if (!user || !hasPermission(user, "admin")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const data = await request.json()
    const product = db.products.create(data)
    return NextResponse.json({ product })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 })
  }
}
