import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/auth"
import { db } from "@/lib/db-mock"

export async function GET(request: NextRequest) {
  const token = request.cookies.get("auth-token")?.value
  const user = token ? await verifyToken(token) : null

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const products = db.products.findAll()
  const orders = db.orders.findAll()

  const now = new Date()
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)

  // Calculate metrics
  const totalProducts = products.length
  const totalOrders = orders.length

  const todayOrders = orders.filter((order) => new Date(order.created_at) >= todayStart)
  const monthOrders = orders.filter((order) => new Date(order.created_at) >= monthStart)

  const revenueToday = todayOrders.reduce((sum, order) => sum + order.total_amount, 0)
  const revenueMonth = monthOrders.reduce((sum, order) => sum + order.total_amount, 0)

  const lowStockProducts = products.filter((product) => product.stock_quantity < 10)

  // Recent orders
  const recentOrders = orders
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5)

  // Top products by order frequency
  const productOrderCount: Record<number, { count: number; product: any }> = {}
  orders.forEach((order) => {
    order.items.forEach((item) => {
      if (!productOrderCount[item.product_id]) {
        const product = products.find((p) => p.id === item.product_id)
        productOrderCount[item.product_id] = { count: 0, product }
      }
      productOrderCount[item.product_id].count += item.quantity
    })
  })

  const topProducts = Object.values(productOrderCount)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)

  return NextResponse.json({
    stats: {
      totalProducts,
      totalOrders,
      revenueToday,
      revenueMonth,
      lowStockCount: lowStockProducts.length,
    },
    lowStockProducts,
    recentOrders,
    topProducts,
  })
}
