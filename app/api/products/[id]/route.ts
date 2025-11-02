import { type NextRequest, NextResponse } from "next/server"
import { verifyToken, hasPermission } from "@/lib/auth"
import { db } from "@/lib/db-mock"

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const token = request.cookies.get("auth-token")?.value
  const user = token ? await verifyToken(token) : null

  if (!user || !hasPermission(user, "admin")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { id } = await params
    const data = await request.json()
    const product = db.products.update(Number.parseInt(id), data)

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    return NextResponse.json({ product })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const token = request.cookies.get("auth-token")?.value
  const user = token ? await verifyToken(token) : null

  if (!user || !hasPermission(user, "admin")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { id } = await params
    const success = db.products.delete(Number.parseInt(id))

    if (!success) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 })
  }
}
