import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/auth"
import { db } from "@/lib/db-mock"

export async function GET(request: NextRequest) {
  const token = request.cookies.get("auth-token")?.value
  const user = token ? await verifyToken(token) : null

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const orders = db.orders.findAll()
  return NextResponse.json({ orders })
}

export async function POST(request: NextRequest) {
  const token = request.cookies.get("auth-token")?.value
  const user = token ? await verifyToken(token) : null

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const data = await request.json()
    const order = db.orders.create(data)
    return NextResponse.json({ order })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create order" }, { status: 400 })
  }
}
