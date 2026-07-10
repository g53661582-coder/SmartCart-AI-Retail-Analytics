/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  savedAddresses: Address[];
  paymentMethods: PaymentMethod[];
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  type: 'Home' | 'Work' | 'Other';
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'upi' | 'netbanking';
  last4?: string;
  cardType?: string;
  upiId?: string;
  bankName?: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  description: string;
  category: string;
  originalPrice: number;
  discountPrice: number;
  discountPercentage: number;
  rating: number;
  reviewsCount: number;
  stock: number;
  deliveryDays: number;
  sellerName: string;
  images: string[]; // At least 2-3 images for details gallery
  specifications: Record<string, string>;
  isBestSeller?: boolean;
  isTrending?: boolean;
  isFreeDelivery?: boolean;
  isLowStock?: boolean;
  reviews?: Review[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  brand: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  productName?: string;
  productImage?: string;
  sellerName?: string;
}

export type OrderStatus = 'Ordered' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Returned';

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  shippingAddress: Address;
  paymentMethod: string;
  paymentId?: string;
  subtotal: number;
  couponApplied?: {
    code: string;
    discount: number;
  };
  gst: number;
  deliveryCharges: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  trackingHistory: {
    status: OrderStatus;
    timestamp: string;
    description: string;
  }[];
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  minPurchase: number;
  description: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  monthlySales: { month: string; sales: number; revenue: number }[];
  categorySales: { category: string; value: number }[];
  recentOrders: Order[];
  lowStockProducts: Product[];
  topSellingProducts: { product: Product; quantitySold: number; totalSales: number }[];
}
