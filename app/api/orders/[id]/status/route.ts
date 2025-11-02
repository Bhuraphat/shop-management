import { type NextRequest, NextResponse } from "next/server"
import { verifyToken, hasPermission } from "@/lib/auth"
import { db } from "@/lib/db-mock"

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const token = request.cookies.get("auth-token")?.value
  const user = token ? await verifyToken(token) : null

  if (!user || !hasPermission(user, "admin")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { id } = await params
    const { status } = await request.json()
    const order = db.orders.updateStatus(Number.parseInt(id), status)

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    return NextResponse.json({ order })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update order status" }, { status: 500 })
  }
}
