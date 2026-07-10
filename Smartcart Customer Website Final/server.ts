/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { LocalDB } from './server/db';
import { User, Product, Order, Address, PaymentMethod, OrderStatus, DashboardStats } from './src/types';

const app = express();
const PORT = 3000;

// Body parser
app.use(express.json());

// Simple JWT-like Session Middleware
// We simulate a secure token authentication by using the User's ID in the Authorization header.
// It matches standard auth header formats: 'Bearer usr-customer'
function authenticateToken(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  const user = LocalDB.getUserById(token);
  if (!user) {
    return res.status(403).json({ error: "Invalid or expired token." });
  }

  req.user = user;
  next();
}

// Extend Express Request interface to store authenticated user
declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

// ------------------- API ROUTES -------------------

// 1. AUTHENTICATION ENDPOINTS
app.post('/api/auth/login', (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  const user = LocalDB.getUserByEmail(email);
  if (!user) {
    return res.status(401).json({ error: "User with this email does not exist." });
  }

  // Check role match
  if (role && user.role !== role) {
    return res.status(403).json({ error: `User is not registered as an ${role}.` });
  }

  // Simplified password check (for demo/development convenience)
  const expectedPassword = user.role === 'admin' ? 'admin123' : 'customer123';
  if (password !== expectedPassword && password !== 'password123') {
    return res.status(401).json({ error: "Incorrect password. For customer use 'customer123', for admin use 'admin123'." });
  }

  res.json({
    message: "Login successful",
    token: user.id, // Using user ID as simulated JWT token
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email, and password are required." });
  }

  const existing = LocalDB.getUserByEmail(email);
  if (existing) {
    return res.status(400).json({ error: "A user with this email already exists." });
  }

  const newUser: User = {
    id: `usr-${Date.now()}`,
    name,
    email,
    role: 'customer',
    savedAddresses: [],
    paymentMethods: []
  };

  LocalDB.saveUser(newUser);

  res.status(201).json({
    message: "Registration successful",
    token: newUser.id,
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role
    }
  });
});

app.get('/api/auth/profile', authenticateToken, (req, res) => {
  res.json(req.user);
});

app.put('/api/auth/profile', authenticateToken, (req, res) => {
  const user = req.user!;
  const { name, email, savedAddresses, paymentMethods } = req.body;

  if (name) user.name = name;
  if (email) user.email = email;
  if (savedAddresses) user.savedAddresses = savedAddresses;
  if (paymentMethods) user.paymentMethods = paymentMethods;

  LocalDB.saveUser(user);
  res.json({ message: "Profile updated successfully", user });
});

// 2. PRODUCT CATALOG ENDPOINTS
app.get('/api/products', (req, res) => {
  let products = LocalDB.getProducts();
  const { search, category, minPrice, maxPrice, rating, sort } = req.query;

  // Search filter
  if (search) {
    const s = (search as string).toLowerCase();
    products = products.filter(p =>
      p.name.toLowerCase().includes(s) ||
      p.brand.toLowerCase().includes(s) ||
      p.category.toLowerCase().includes(s) ||
      p.description.toLowerCase().includes(s)
    );
  }

  // Category filter
  if (category && category !== 'All') {
    const cat = (category as string).toLowerCase();
    
    // Grouped mappings definition
    const groupedMappings: { [key: string]: string[] } = {
      'electronics': ['mobiles', 'laptops', 'headphones', 'smart watches', 'televisions', 'tablets'],
      'fashion': ["men's fashion", "women's fashion", 'shoes'],
      'home & furniture': ['furniture', 'home decor'],
      'kitchen': ['kitchen'],
      'groceries': ['groceries'],
      'beauty': ['beauty'],
      'books': ['books'],
      'sports': ['sports']
    };

    if (groupedMappings[cat]) {
      const allowedSubcategories = groupedMappings[cat];
      products = products.filter(p => allowedSubcategories.includes(p.category.toLowerCase()));
    } else {
      products = products.filter(p => p.category.toLowerCase() === cat);
    }
  }

  // Price ranges
  if (minPrice) {
    products = products.filter(p => p.discountPrice >= Number(minPrice));
  }
  if (maxPrice) {
    products = products.filter(p => p.discountPrice <= Number(maxPrice));
  }

  // Rating filter
  if (rating) {
    products = products.filter(p => p.rating >= Number(rating));
  }

  // Sorting
  if (sort) {
    if (sort === 'price_low') {
      products.sort((a, b) => a.discountPrice - b.discountPrice);
    } else if (sort === 'price_high') {
      products.sort((a, b) => b.discountPrice - a.discountPrice);
    } else if (sort === 'rating') {
      products.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'discount') {
      products.sort((a, b) => b.discountPercentage - a.discountPercentage);
    }
  }

  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = LocalDB.getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  // Fetch 4 similar products from the same category
  const allProducts = LocalDB.getProducts();
  const similar = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  res.json({ product, similar });
});

app.post('/api/products/:id/reviews', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { rating, comment } = req.body;
  const user = req.user!;

  if (!rating || typeof rating !== 'number' || rating < 1 || rating > 5) {
    return res.status(400).json({ error: "Invalid rating. Must be between 1 and 5." });
  }

  const product = LocalDB.getProductById(id);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  // Add the review
  const reviews = product.reviews || [];
  const newReview = {
    id: `rev-${Date.now()}`,
    userId: user.id,
    userName: user.name,
    rating,
    comment: comment || '',
    createdAt: new Date().toISOString()
  };

  reviews.unshift(newReview); // Add to beginning
  product.reviews = reviews;

  // Recalculate average rating and review counts
  const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
  product.rating = parseFloat((totalRating / reviews.length).toFixed(1));
  product.reviewsCount = reviews.length;

  LocalDB.saveProduct(product);

  res.status(201).json({ product, review: newReview });
});

// 3. ORDER ENDPOINTS
app.get('/api/orders', authenticateToken, (req, res) => {
  const orders = LocalDB.getUserOrders(req.user!.id);
  // Sort orders by newest first
  orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  res.json(orders);
});

app.post('/api/orders', authenticateToken, (req, res) => {
  const { items, shippingAddress, paymentMethod, paymentId, subtotal, couponApplied, gst, deliveryCharges, total } = req.body;

  if (!items || items.length === 0 || !shippingAddress || !paymentMethod || !total) {
    return res.status(400).json({ error: "Missing required order details" });
  }

  const newOrder: Order = {
    id: `OD-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
    userId: req.user!.id,
    items,
    shippingAddress,
    paymentMethod,
    paymentId,
    subtotal,
    couponApplied,
    gst,
    deliveryCharges,
    total,
    status: 'Ordered',
    createdAt: new Date().toISOString(),
    trackingHistory: [
      {
        status: 'Ordered',
        timestamp: new Date().toISOString(),
        description: "Your order has been placed successfully and is awaiting packaging."
      }
    ]
  };

  LocalDB.createOrder(newOrder);
  res.status(201).json({ message: "Order placed successfully", order: newOrder });
});

app.get('/api/orders/:id/invoice', authenticateToken, (req, res) => {
  const order = LocalDB.getOrders().find(o => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }

  if (order.userId !== req.user!.id && req.user!.role !== 'admin') {
    return res.status(403).json({ error: "Unauthorized access to this invoice" });
  }

  // Generate plain-text visual Invoice layout
  const invoiceHtml = `
    <html>
      <head>
        <title>Invoice ${order.id}</title>
        <style>
          body { font-family: 'Inter', sans-serif; padding: 40px; color: #333; line-height: 1.5; }
          .header { display: flex; justify-content: space-between; border-bottom: 2px solid #0a54ff; padding-bottom: 20px; margin-bottom: 30px; }
          .brand { font-size: 28px; font-weight: bold; color: #0a54ff; }
          .title { font-size: 20px; text-align: right; }
          .details { display: flex; justify-content: space-between; margin-bottom: 30px; }
          .col { width: 48%; }
          .table { w-full; border-collapse: collapse; margin-bottom: 30px; width: 100%; }
          .table th, .table td { border: 1px solid #ddd; padding: 12px; text-align: left; }
          .table th { background-color: #f5f5f5; }
          .summary { text-align: right; margin-top: 20px; font-size: 16px; }
          .summary-line { margin: 8px 0; }
          .total { font-size: 20px; font-weight: bold; color: #0a54ff; margin-top: 15px; border-top: 2px solid #ddd; padding-top: 10px; }
          .footer { margin-top: 50px; text-align: center; color: #777; font-size: 12px; border-top: 1px solid #eee; padding-top: 20px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="brand">SmartCart</div>
            <div>The Smart Way to Shop</div>
          </div>
          <div class="title">
            <h2>INVOICE</h2>
            <div>Invoice No: <b>${order.id}</b></div>
            <div>Date: ${new Date(order.createdAt).toLocaleDateString('en-IN')}</div>
          </div>
        </div>
        <div class="details">
          <div class="col">
            <h3>Seller Details:</h3>
            <strong>SmartCart Retail India Pvt. Ltd.</strong><br/>
            Embassy Tech Village, Outer Ring Road,<br/>
            Bengaluru, Karnataka - 560103<br/>
            GSTIN: 29AABCX1234F1Z5
          </div>
          <div class="col" style="text-align: right;">
            <h3>Shipping Address:</h3>
            <strong>${order.shippingAddress.name}</strong><br/>
            ${order.shippingAddress.street}<br/>
            ${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.zipCode}<br/>
            Phone: ${order.shippingAddress.phone}
          </div>
        </div>
        <table class="table">
          <thead>
            <tr>
              <th>No.</th>
              <th>Product Details</th>
              <th>Brand</th>
              <th>Unit Price (INR)</th>
              <th>Qty</th>
              <th>Total Amount (INR)</th>
            </tr>
          </thead>
          <tbody>
            ${order.items.map((item, index) => `
              <tr>
                <td>${index + 1}</td>
                <td>${item.name}</td>
                <td>${item.brand}</td>
                <td>₹${item.price.toLocaleString('en-IN')}</td>
                <td>${item.quantity}</td>
                <td>₹${(item.price * item.quantity).toLocaleString('en-IN')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="summary">
          <div class="summary-line">Subtotal: ₹${order.subtotal.toLocaleString('en-IN')}</div>
          ${order.couponApplied ? `<div class="summary-line" style="color: #10b981;">Coupon Discount (${order.couponApplied.code}): -₹${order.couponApplied.discount.toLocaleString('en-IN')}</div>` : ''}
          <div class="summary-line">GST (18% Included): ₹${order.gst.toLocaleString('en-IN')}</div>
          <div class="summary-line">Delivery Charges: ${order.deliveryCharges === 0 ? 'FREE' : `₹${order.deliveryCharges.toLocaleString('en-IN')}`}</div>
          <div class="total">Total Paid: ₹${order.total.toLocaleString('en-IN')}</div>
          <div style="margin-top: 10px; font-size: 14px; color: #555;">Payment Mode: ${order.paymentMethod.toUpperCase()} (${order.paymentId || 'N/A'})</div>
        </div>
        <div class="footer">
          <p>This is a computer-generated invoice and does not require a physical signature.</p>
          <p>Thank you for shopping with SmartCart! For support, email support@smartcart.com</p>
        </div>
      </body>
    </html>
  `;

  res.send(invoiceHtml);
});

// 4. ADMIN ENDPOINTS
app.get('/api/admin/stats', authenticateToken, (req, res) => {
  if (req.user!.role !== 'admin') {
    return res.status(403).json({ error: "Access denied. Admin authorization required." });
  }

  const orders = LocalDB.getOrders();
  const users = LocalDB.getUsers();
  const products = LocalDB.getProducts();

  // Calculations
  const totalRevenue = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const totalOrders = orders.length;
  const totalCustomers = users.filter(u => u.role === 'customer').length;
  const totalProducts = products.length;

  // Monthly Sales Chart Data
  // Build a map of monthly stats
  const monthsMap: Record<string, { sales: number; revenue: number }> = {
    "Jan": { sales: 24, revenue: 84000 },
    "Feb": { sales: 30, revenue: 105000 },
    "Mar": { sales: 45, revenue: 185000 },
    "Apr": { sales: 48, revenue: 210000 },
    "May": { sales: 65, revenue: 320000 },
    "Jun": { sales: 0, revenue: 0 } // Current month accumulates actual orders
  };

  // Add actual sales from current month (June) to stats
  orders.forEach(order => {
    if (order.status !== 'Cancelled') {
      monthsMap["Jun"].sales += order.items.reduce((sum, item) => sum + item.quantity, 0);
      monthsMap["Jun"].revenue += order.total;
    }
  });

  const monthlySales = Object.entries(monthsMap).map(([month, data]) => ({
    month,
    sales: data.sales,
    revenue: data.revenue
  }));

  // Category Breakdown Chart Data
  const catSalesMap: Record<string, number> = {};
  orders.forEach(order => {
    if (order.status !== 'Cancelled') {
      order.items.forEach(item => {
        // Query category
        const p = products.find(prod => prod.id === item.productId);
        const cat = p ? p.category : 'General';
        catSalesMap[cat] = (catSalesMap[cat] || 0) + (item.price * item.quantity);
      });
    }
  });

  // Seed default categoricals if nothing sold yet
  const categories = ["Mobiles", "Laptops", "Headphones", "Smart Watches", "Fashion", "Kitchen", "Groceries", "Sports"];
  categories.forEach(cat => {
    if (!catSalesMap[cat]) {
      catSalesMap[cat] = Math.floor(10000 + Math.random() * 40000); // realistic distribution
    }
  });

  const categorySales = Object.entries(catSalesMap).map(([category, value]) => ({
    category,
    value
  }));

  // Low stock products
  const lowStockProducts = products.filter(p => p.stock <= 5);

  // Recent orders
  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10);

  // Top selling products
  const productSalesCount: Record<string, { qty: number; value: number }> = {};
  orders.forEach(order => {
    if (order.status !== 'Cancelled') {
      order.items.forEach(item => {
        if (!productSalesCount[item.productId]) {
          productSalesCount[item.productId] = { qty: 0, value: 0 };
        }
        productSalesCount[item.productId].qty += item.quantity;
        productSalesCount[item.productId].value += item.price * item.quantity;
      });
    }
  });

  const topSellingProducts = Object.entries(productSalesCount)
    .map(([prodId, stats]) => {
      const prod = products.find(p => p.id === prodId);
      return {
        product: prod!,
        quantitySold: stats.qty,
        totalSales: stats.value
      };
    })
    .filter(item => item.product !== undefined)
    .sort((a, b) => b.quantitySold - a.quantitySold)
    .slice(0, 5);

  // If top sellers is empty, mock with first few best-sellers
  if (topSellingProducts.length === 0) {
    products.filter(p => p.isBestSeller).slice(0, 5).forEach((p, i) => {
      topSellingProducts.push({
        product: p,
        quantitySold: 12 - i,
        totalSales: p.discountPrice * (12 - i)
      });
    });
  }

  const dashboardStats: DashboardStats = {
    totalRevenue,
    totalOrders,
    totalCustomers,
    totalProducts,
    monthlySales,
    categorySales,
    recentOrders,
    lowStockProducts,
    topSellingProducts
  };

  res.json(dashboardStats);
});

// Admin Product Create/Update/Delete
app.post('/api/admin/products', authenticateToken, (req, res) => {
  if (req.user!.role !== 'admin') {
    return res.status(403).json({ error: "Admin access required." });
  }

  const productData = req.body;
  if (!productData.name || !productData.category || !productData.discountPrice) {
    return res.status(400).json({ error: "Missing required product specifications." });
  }

  const originalPrice = Number(productData.originalPrice || productData.discountPrice);
  const discountPrice = Number(productData.discountPrice);
  const discountPercentage = originalPrice > discountPrice ? Math.round(((originalPrice - discountPrice) / originalPrice) * 100) : 0;

  const newProduct: Product = {
    id: productData.id || `prod-${Date.now()}`,
    brand: productData.brand || 'Generic',
    name: productData.name,
    description: productData.description || '',
    category: productData.category,
    originalPrice,
    discountPrice,
    discountPercentage,
    rating: Number(productData.rating || 4.0),
    reviewsCount: Number(productData.reviewsCount || 1),
    stock: Number(productData.stock || 10),
    deliveryDays: Number(productData.deliveryDays || 3),
    sellerName: productData.sellerName || 'SmartCart Seller',
    images: productData.images && productData.images.length > 0 ? productData.images : ["https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=600&auto=format&fit=crop&q=80"],
    specifications: productData.specifications || {},
    isBestSeller: !!productData.isBestSeller,
    isTrending: !!productData.isTrending,
    isFreeDelivery: !!productData.isFreeDelivery,
    isLowStock: Number(productData.stock || 10) <= 5
  };

  LocalDB.saveProduct(newProduct);
  res.status(201).json({ message: "Product saved successfully", product: newProduct });
});

app.delete('/api/admin/products/:id', authenticateToken, (req, res) => {
  if (req.user!.role !== 'admin') {
    return res.status(403).json({ error: "Admin access required." });
  }

  const success = LocalDB.deleteProduct(req.params.id);
  if (success) {
    res.json({ message: "Product deleted successfully" });
  } else {
    res.status(404).json({ error: "Product not found or failed to delete" });
  }
});

// Admin Order Status Update
app.put('/api/admin/orders/:id/status', authenticateToken, (req, res) => {
  if (req.user!.role !== 'admin') {
    return res.status(403).json({ error: "Admin access required." });
  }

  const { status, description } = req.body;
  if (!status) {
    return res.status(400).json({ error: "Status value is required." });
  }

  const success = LocalDB.updateOrderStatus(req.params.id, status as OrderStatus, description || `Order updated to ${status}`);
  if (success) {
    res.json({ message: `Order status successfully updated to ${status}` });
  } else {
    res.status(404).json({ error: "Order not found" });
  }
});

// ------------------- FRONTEND & VITE MIDDLEWARE -------------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SmartCart Full-Stack Server running on http://localhost:${PORT}`);
  });
}

startServer();
