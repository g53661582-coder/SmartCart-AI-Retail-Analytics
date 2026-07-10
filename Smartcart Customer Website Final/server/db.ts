/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import fs from 'fs';
import path from 'path';
import { User, Product, Order, Address, PaymentMethod, OrderStatus, Review } from '../src/types';
import { RAW_PRODUCTS } from './productsData';

const DB_DIR = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DB_DIR, 'users.json');
const PRODUCTS_FILE = path.join(DB_DIR, 'products.json');
const ORDERS_FILE = path.join(DB_DIR, 'orders.json');

// Ensure database directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

export class LocalDB {
  private static loadFile<T>(filePath: string, defaultData: T): T {
    try {
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(fileContent) as T;
      }
    } catch (e) {
      console.error(`Error loading file ${filePath}, resetting to default.`, e);
    }
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2), 'utf-8');
    return defaultData;
  }

  private static saveFile<T>(filePath: string, data: T): void {
    try {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (e) {
      console.error(`Error saving file ${filePath}`, e);
    }
  }

  private static generateDefaultReviews(p: Product): Review[] {
    const reviewers = [
      { name: "Aarav Sharma", comment: `Absolutely amazing product! Highly recommend the ${p.name}.` },
      { name: "Priya Patel", comment: `Great quality and very fast delivery by the merchant. The brand ${p.brand} never disappoints!` },
      { name: "Amit Kumar", comment: "Decent product, does exactly what is advertised. Very clean and solid build quality." },
      { name: "Ananya Iyer", comment: "Beautifully designed, highly functional, and extremely reliable. Five stars!" }
    ];

    const ratingTarget = p.rating || 4.5;
    let ratings = [5, 4, 5];
    if (ratingTarget < 3.5) {
      ratings = [3, 4, 3];
    } else if (ratingTarget < 4.2) {
      ratings = [4, 4, 4];
    } else if (ratingTarget >= 4.7) {
      ratings = [5, 5, 5];
    }

    return ratings.map((r, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (i * 3 + 2));
      return {
        id: `rev-default-${p.id}-${i}`,
        userId: `usr-mock-${i}`,
        userName: reviewers[i].name,
        rating: r,
        comment: reviewers[i].comment,
        createdAt: date.toISOString()
      };
    });
  }

  // GET ALL PRODUCTS
  public static getProducts(): Product[] {
    let products = this.loadFile<Product[]>(PRODUCTS_FILE, []);
    if (products.length === 0) {
      products = RAW_PRODUCTS;
    }

    let modified = false;
    products.forEach(p => {
      if (!p.reviews || p.reviews.length === 0) {
        p.reviews = this.generateDefaultReviews(p);
        p.reviewsCount = p.reviews.length;
        const total = p.reviews.reduce((sum, r) => sum + r.rating, 0);
        p.rating = parseFloat((total / p.reviews.length).toFixed(1));
        modified = true;
      }
    });

    if (modified || !fs.existsSync(PRODUCTS_FILE)) {
      this.saveFile(PRODUCTS_FILE, products);
    }

    return products;
  }

  // GET PRODUCT BY ID
  public static getProductById(id: string): Product | undefined {
    return this.getProducts().find(p => p.id === id);
  }

  // SAVE/UPDATE PRODUCT
  public static saveProduct(product: Product): void {
    const products = this.getProducts();
    const idx = products.findIndex(p => p.id === product.id);
    if (idx !== -1) {
      products[idx] = product;
    } else {
      products.push(product);
    }
    this.saveFile(PRODUCTS_FILE, products);
  }

  // DELETE PRODUCT
  public static deleteProduct(id: string): boolean {
    const products = this.getProducts();
    const initialLen = products.length;
    const filtered = products.filter(p => p.id !== id);
    if (filtered.length < initialLen) {
      this.saveFile(PRODUCTS_FILE, filtered);
      return true;
    }
    return false;
  }

  // GET ALL USERS
  public static getUsers(): User[] {
    const users = this.loadFile<User[]>(USERS_FILE, []);
    if (users.length === 0) {
      // Seed default Admin & Customer user for instant access
      const seedUsers: User[] = [
        {
          id: "usr-admin",
          name: "SmartCart Admin",
          email: "admin@smartcart.com",
          role: "admin",
          savedAddresses: [],
          paymentMethods: []
        },
        {
          id: "usr-customer",
          name: "John Doe",
          email: "customer@smartcart.com",
          role: "customer",
          savedAddresses: [
            {
              id: "addr-1",
              name: "John Doe",
              phone: "+91 9876543210",
              street: "123, Prestige Towers, MG Road",
              city: "Bengaluru",
              state: "Karnataka",
              zipCode: "560001",
              type: "Home",
              isDefault: true
            }
          ],
          paymentMethods: [
            {
              id: "pay-1",
              type: "upi",
              upiId: "johndoe@okaxis"
            }
          ]
        }
      ];
      this.saveFile(USERS_FILE, seedUsers);
      return seedUsers;
    }
    return users;
  }

  // FIND USER BY ID OR EMAIL
  public static getUserById(id: string): User | undefined {
    return this.getUsers().find(u => u.id === id);
  }

  public static getUserByEmail(email: string): User | undefined {
    return this.getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  // SAVE/UPDATE USER
  public static saveUser(user: User): void {
    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx !== -1) {
      users[idx] = user;
    } else {
      users.push(user);
    }
    this.saveFile(USERS_FILE, users);
  }

  // GET ALL ORDERS
  public static getOrders(): Order[] {
    return this.loadFile<Order[]>(ORDERS_FILE, []);
  }

  // GET USER ORDERS
  public static getUserOrders(userId: string): Order[] {
    return this.getOrders().filter(o => o.userId === userId);
  }

  // CREATE ORDER
  public static createOrder(order: Order): void {
    const orders = this.getOrders();
    orders.push(order);
    this.saveFile(ORDERS_FILE, orders);

    // Update stocks of products purchased
    const products = this.getProducts();
    order.items.forEach(item => {
      const pIdx = products.findIndex(p => p.id === item.productId);
      if (pIdx !== -1) {
        products[pIdx].stock = Math.max(0, products[pIdx].stock - item.quantity);
        if (products[pIdx].stock <= 5) {
          products[pIdx].isLowStock = true;
        }
      }
    });
    this.saveFile(PRODUCTS_FILE, products);
  }

  // UPDATE ORDER STATUS
  public static updateOrderStatus(orderId: string, status: OrderStatus, description: string): boolean {
    const orders = this.getOrders();
    const idx = orders.findIndex(o => o.id === orderId);
    if (idx !== -1) {
      orders[idx].status = status;
      orders[idx].trackingHistory.push({
        status,
        timestamp: new Date().toISOString(),
        description
      });
      this.saveFile(ORDERS_FILE, orders);
      return true;
    }
    return false;
  }
}

// Dry run DB load on import to seed files immediately
LocalDB.getProducts();
LocalDB.getUsers();
