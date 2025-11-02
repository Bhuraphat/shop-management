-- Insert default admin user (password: admin123)
-- Note: In production, use proper password hashing
INSERT INTO users (email, password_hash, name, role) VALUES
('admin@shop.com', '$2a$10$rKvVLZ8L8qY8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L', 'Admin User', 'admin'),
('employee@shop.com', '$2a$10$rKvVLZ8L8qY8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L8L', 'Employee User', 'employee')
ON CONFLICT (email) DO NOTHING;

-- Insert sample products
INSERT INTO products (name, category, price, stock_quantity) VALUES
('Laptop', 'Electronics', 999.99, 15),
('Mouse', 'Electronics', 29.99, 50),
('Keyboard', 'Electronics', 79.99, 30),
('Monitor', 'Electronics', 299.99, 20),
('Desk Chair', 'Furniture', 199.99, 10),
('Standing Desk', 'Furniture', 499.99, 8),
('Notebook', 'Stationery', 4.99, 100),
('Pen Set', 'Stationery', 12.99, 75),
('Water Bottle', 'Accessories', 19.99, 40),
('Backpack', 'Accessories', 59.99, 25)
ON CONFLICT DO NOTHING;
