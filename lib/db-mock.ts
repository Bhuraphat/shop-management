// Mock database for demonstration (replace with actual DB when integration is added)
export interface Product {
  id: number
  name: string
  category: string
  price: number
  stock_quantity: number
  created_at: string
}

export interface Order {
  id: number
  customer_name: string
  total_amount: number
  status: "Pending" | "Paid" | "Delivered"
  created_at: string
  items: OrderItem[]
}

export interface OrderItem {
  id: number
  product_id: number
  product_name: string
  quantity: number
  price_at_time: number
}

export interface User {
  id: number
  email: string
  password_hash: string
  name: string
  role: "admin" | "employee"
}

// Mock data storage - This simulates a real database
// In production, replace this with actual database queries (Supabase, Neon, etc.)
const products: Product[] = [
  {
    id: 1,
    name: "MacBook Pro 14-inch",
    category: "Electronics",
    price: 1999.99,
    stock_quantity: 8,
    created_at: new Date(Date.now() - 7 * 86400000).toISOString(), // Added 7 days ago
  },
  {
    id: 2,
    name: "Logitech MX Master 3",
    category: "Electronics",
    price: 99.99,
    stock_quantity: 45,
    created_at: new Date(Date.now() - 14 * 86400000).toISOString(), // Added 14 days ago
  },
  {
    id: 3,
    name: "Mechanical Keyboard RGB",
    category: "Electronics",
    price: 149.99,
    stock_quantity: 23,
    created_at: new Date(Date.now() - 10 * 86400000).toISOString(),
  },
  {
    id: 4,
    name: "Dell UltraSharp 27-inch",
    category: "Electronics",
    price: 449.99,
    stock_quantity: 12,
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
  {
    id: 5,
    name: "Herman Miller Aeron Chair",
    category: "Furniture",
    price: 1395.0,
    stock_quantity: 5,
    created_at: new Date(Date.now() - 20 * 86400000).toISOString(),
  },
  {
    id: 6,
    name: "Standing Desk Electric",
    category: "Furniture",
    price: 599.99,
    stock_quantity: 7,
    created_at: new Date(Date.now() - 12 * 86400000).toISOString(),
  },
  {
    id: 7,
    name: "USB-C Hub 7-in-1",
    category: "Accessories",
    price: 49.99,
    stock_quantity: 67,
    created_at: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
  {
    id: 8,
    name: "Webcam HD 1080p",
    category: "Electronics",
    price: 79.99,
    stock_quantity: 18,
    created_at: new Date(Date.now() - 8 * 86400000).toISOString(),
  },
  {
    id: 9,
    name: "Desk Lamp LED",
    category: "Furniture",
    price: 39.99,
    stock_quantity: 3, // Low stock item
    created_at: new Date(Date.now() - 25 * 86400000).toISOString(),
  },
  {
    id: 10,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 249.99,
    stock_quantity: 15,
    created_at: new Date(Date.now() - 6 * 86400000).toISOString(),
  },
]

const orders: Order[] = [
  {
    id: 1,
    customer_name: "Sarah Johnson",
    total_amount: 2099.98,
    status: "Delivered",
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(), // 5 days ago
    items: [
      { id: 1, product_id: 1, product_name: "MacBook Pro 14-inch", quantity: 1, price_at_time: 1999.99 },
      { id: 2, product_id: 2, product_name: "Logitech MX Master 3", quantity: 1, price_at_time: 99.99 },
    ],
  },
  {
    id: 2,
    customer_name: "Michael Chen",
    total_amount: 699.98,
    status: "Paid",
    created_at: new Date(Date.now() - 2 * 86400000).toISOString(), // 2 days ago
    items: [
      { id: 3, product_id: 3, product_name: "Mechanical Keyboard RGB", quantity: 1, price_at_time: 149.99 },
      { id: 4, product_id: 4, product_name: "Dell UltraSharp 27-inch", quantity: 1, price_at_time: 449.99 },
      { id: 5, product_id: 7, product_name: "USB-C Hub 7-in-1", quantity: 2, price_at_time: 49.99 },
    ],
  },
  {
    id: 3,
    customer_name: "Emily Rodriguez",
    total_amount: 1395.0,
    status: "Pending",
    created_at: new Date(Date.now() - 86400000).toISOString(), // Yesterday
    items: [{ id: 6, product_id: 5, product_name: "Herman Miller Aeron Chair", quantity: 1, price_at_time: 1395.0 }],
  },
  {
    id: 4,
    customer_name: "David Kim",
    total_amount: 329.97,
    status: "Paid",
    created_at: new Date().toISOString(), // Today
    items: [
      { id: 7, product_id: 10, product_name: "Wireless Headphones", quantity: 1, price_at_time: 249.99 },
      { id: 8, product_id: 8, product_name: "Webcam HD 1080p", quantity: 1, price_at_time: 79.99 },
    ],
  },
]

const users: User[] = [
  { id: 1, email: "admin@shop.com", password_hash: "admin123", name: "Admin User", role: "admin" },
  { id: 2, email: "employee@shop.com", password_hash: "employee123", name: "Employee User", role: "employee" },
]

let nextProductId = 11 // Updated to match new product count
let nextOrderId = 5 // Updated to match new order count
let nextOrderItemId = 9 // Updated to match new order item count

export const db = {
  // Users
  users: {
    findByEmail: (email: string) => users.find((u) => u.email === email),
    findById: (id: number) => users.find((u) => u.id === id),
  },

  // Products
  products: {
    findAll: () => products,
    findById: (id: number) => products.find((p) => p.id === id),
    create: (data: Omit<Product, "id" | "created_at">) => {
      const product: Product = {
        ...data,
        id: nextProductId++,
        created_at: new Date().toISOString(),
      }
      products.push(product)
      return product
    },
    update: (id: number, data: Partial<Omit<Product, "id" | "created_at">>) => {
      const index = products.findIndex((p) => p.id === id)
      if (index === -1) return null
      products[index] = { ...products[index], ...data }
      return products[index]
    },
    delete: (id: number) => {
      const index = products.findIndex((p) => p.id === id)
      if (index === -1) return false
      products.splice(index, 1)
      return true
    },
  },

  // Orders
  orders: {
    findAll: () => orders,
    findById: (id: number) => orders.find((o) => o.id === id),
    create: (data: { customer_name: string; items: { product_id: number; quantity: number }[] }) => {
      let total = 0
      const orderItems: OrderItem[] = []

      // Process each item in the order
      for (const item of data.items) {
        const product = products.find((p) => p.id === item.product_id)

        // Validate product exists
        if (!product) {
          throw new Error(`Sorry, we couldn't find the product you're looking for. Please refresh and try again.`)
        }

        // Check if we have enough stock
        if (product.stock_quantity < item.quantity) {
          throw new Error(
            `We only have ${product.stock_quantity} ${product.stock_quantity === 1 ? "unit" : "units"} of "${product.name}" in stock. Please adjust your order quantity.`,
          )
        }

        // Create the order item with the current price
        const orderItem: OrderItem = {
          id: nextOrderItemId++,
          product_id: product.id,
          product_name: product.name,
          quantity: item.quantity,
          price_at_time: product.price, // Lock in the price at time of order
        }
        orderItems.push(orderItem)
        total += product.price * item.quantity

        // Reduce the available stock
        product.stock_quantity -= item.quantity
      }

      // Create the order
      const order: Order = {
        id: nextOrderId++,
        customer_name: data.customer_name,
        total_amount: total,
        status: "Pending",
        created_at: new Date().toISOString(),
        items: orderItems,
      }
      orders.push(order)
      return order
    },
    updateStatus: (id: number, status: "Pending" | "Paid" | "Delivered") => {
      const order = orders.find((o) => o.id === id)
      if (!order) return null
      order.status = status
      return order
    },
  },
}
