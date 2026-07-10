/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { User, Product, CartItem, Order, DashboardStats, Address, PaymentMethod, OrderStatus } from '../types';

interface AppContextType {
  // Theme
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;

  // Auth
  token: string | null;
  currentUser: User | null;
  authLoading: boolean;
  login: (email: string, password: string, role?: 'customer' | 'admin') => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;

  // Catalog
  products: Product[];
  currentProduct: Product | null;
  similarProducts: Product[];
  catalogLoading: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  selectedRating: number;
  setSelectedRating: (rating: number) => void;
  sortOption: string;
  setSortOption: (opt: string) => void;
  fetchProducts: () => Promise<void>;
  fetchProductById: (id: string) => Promise<void>;
  submitReview: (productId: string, rating: number, comment: string) => Promise<void>;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  activeCoupon: { code: string; discount: number } | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;

  // Wishlist
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  moveToCart: (product: Product) => void;

  // Navigation / Page Routing (Supports seamless state-based navigation for frame previews)
  activePage: 'home' | 'details' | 'cart' | 'checkout' | 'orders' | 'wishlist' | 'profile' | 'admin' | 'login';
  navigateTo: (page: 'home' | 'details' | 'cart' | 'checkout' | 'orders' | 'wishlist' | 'profile' | 'admin' | 'login') => void;

  // Checkout / Orders
  selectedAddress: Address | null;
  setSelectedAddress: (addr: Address | null) => void;
  orders: Order[];
  ordersLoading: boolean;
  placeOrder: (paymentMethod: string, paymentId?: string) => Promise<Order>;
  fetchOrders: () => Promise<void>;
  cancelOrder: (orderId: string) => Promise<void>;

  // Admin Panel States
  adminStats: DashboardStats | null;
  adminLoading: boolean;
  fetchAdminStats: () => Promise<void>;
  adminSaveProduct: (product: Partial<Product>) => Promise<void>;
  adminDeleteProduct: (id: string) => Promise<void>;
  adminUpdateOrderStatus: (orderId: string, status: OrderStatus, description?: string) => Promise<void>;

  // ALIASES for page compatibility
  addNewProduct: (product: Partial<Product>) => Promise<void>;
  updateProductState: (id: string, product: Partial<Product>) => Promise<void>;
  deleteProductState: (id: string) => Promise<void>;
  updateOrderStatus: (orderId: string, status: OrderStatus, description?: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Axios default instance configuration
const api = axios.create();

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme State - Persistent dark mode
  const [darkMode, setDarkModeState] = useState<boolean>(() => localStorage.getItem('darkMode') === 'true');

  // Auth States
  const [token, setToken] = useState<string | null>(() => {
    const savedToken = localStorage.getItem('auth_token') || 'usr-admin';
    api.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`;
    return savedToken;
  });
  const [currentUser, setCurrentUser] = useState<User | null>({
    id: "usr-admin",
    name: "SmartCart Admin",
    email: "admin@smartcart.com",
    role: "admin",
    savedAddresses: [],
    paymentMethods: []
  });
  const [authLoading, setAuthLoading] = useState<boolean>(false);

  // Catalog States
  const [products, setProducts] = useState<Product[]>([]);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
  const [catalogLoading, setCatalogLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [sortOption, setSortOption] = useState<string>('trending');

  // Cart & Coupon States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCoupon, setActiveCoupon] = useState<{ code: string; discount: number } | null>(null);

  // Wishlist State
  const [wishlist, setWishlist] = useState<Product[]>([]);

  // Simple State-Based Page Router (Handles sub-pages, details, admin dashboards reliably inside IFrames)
  const [activePage, setActivePage] = useState<'home' | 'details' | 'cart' | 'checkout' | 'orders' | 'wishlist' | 'profile' | 'admin' | 'login'>('admin');

  // Checkout / Address
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState<boolean>(false);

  // Admin Stats
  const [adminStats, setAdminStats] = useState<DashboardStats | null>(null);
  const [adminLoading, setAdminLoading] = useState<boolean>(false);

  // Initialize Theme classes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const setDarkMode = (val: boolean) => {
    setDarkModeState(val);
    localStorage.setItem('darkMode', val ? 'true' : 'false');
  };

  // Setup Authorization Headers
  useEffect(() => {
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('auth_token', token);
      fetchUserProfile();
    } else {
      delete api.defaults.headers.common['Authorization'];
      localStorage.removeItem('auth_token');
      setCurrentUser(null);
      setAuthLoading(false);
    }
  }, [token]);

  // Fetch Current User Profile
  const fetchUserProfile = async () => {
    try {
      setAuthLoading(true);
      const res = await api.get('/api/auth/profile');
      if (res.data && typeof res.data === 'object' && 'id' in res.data) {
        setCurrentUser(res.data);
        fetchOrders();
      }
    } catch (e) {
      console.error("Error fetching user profile", e);
    } finally {
      setAuthLoading(false);
    }
  };

  // Auth Operations
  const login = async (email: string, password: string, role?: 'customer' | 'admin') => {
    // login is bypassed as we are already admin
  };

  const register = async (name: string, email: string, password: string) => {
    // register is bypassed
  };

  const logout = () => {
    delete api.defaults.headers.common['Authorization'];
    localStorage.removeItem('auth_token');
    setToken(null);
    setCurrentUser(null);
    setCart([]);
    setWishlist([]);
    setActiveCoupon(null);
    setOrders([]);
    setAdminStats(null);
    window.location.href = 'http://localhost:3000';
  };

  const updateProfile = async (data: Partial<User>) => {
    if (!currentUser) return;
    try {
      const updatedUser = { ...currentUser, ...data };
      const res = await api.put('/api/auth/profile', updatedUser);
      setCurrentUser(res.data.user);
    } catch (e: any) {
      throw new Error(e.response?.data?.error || "Failed to update profile.");
    }
  };

  // Catalog operations
  const fetchProducts = async () => {
    try {
      setCatalogLoading(true);
      const params: any = {
        category: selectedCategory,
        sort: sortOption,
      };

      if (searchQuery) params.search = searchQuery;
      if (priceRange[0] > 0) params.minPrice = priceRange[0];
      if (priceRange[1] < 200000) params.maxPrice = priceRange[1];
      if (selectedRating > 0) params.rating = selectedRating;

      const res = await api.get('/api/products', { params });
      if (res.data && Array.isArray(res.data)) {
        setProducts(res.data);
      } else {
        console.warn("Received non-array response for products catalog", res.data);
      }
    } catch (e) {
      console.error("Error loading products catalogue", e);
    } finally {
      setCatalogLoading(false);
    }
  };

  const fetchProductById = async (id: string) => {
    try {
      setCatalogLoading(true);
      const res = await api.get(`/api/products/${id}`);
      if (res.data && typeof res.data === 'object') {
        if (res.data.product) {
          setCurrentProduct(res.data.product);
        }
        if (Array.isArray(res.data.similar)) {
          setSimilarProducts(res.data.similar);
        }
      }
    } catch (e) {
      console.error("Error loading product detail", e);
    } finally {
      setCatalogLoading(false);
    }
  };

  const submitReview = async (productId: string, rating: number, comment: string) => {
    try {
      const res = await api.post(`/api/products/${productId}/reviews`, { rating, comment });
      if (res.data && res.data.product) {
        setCurrentProduct(res.data.product);
        setProducts(prevProducts =>
          prevProducts.map(p => (p.id === productId ? res.data.product : p))
        );
      }
    } catch (e: any) {
      console.error("Error submitting product review", e);
      throw e;
    }
  };

  // Re-fetch catalog when options change
  useEffect(() => {
    if (token) {
      fetchProducts();
    }
  }, [selectedCategory, searchQuery, priceRange, selectedRating, sortOption, token]);

  // Cart operations
  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(product.stock, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId
          ? { ...item, quantity: Math.max(1, Math.min(item.product.stock, quantity)) }
          : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
    setActiveCoupon(null);
  };

  // Coupon Manager
  const applyCoupon = (code: string): boolean => {
    const formatted = code.toUpperCase().trim();
    if (formatted === 'SMART50') {
      setActiveCoupon({ code: 'SMART50', discount: 50 });
      return true;
    } else if (formatted === 'DIWALI200') {
      setActiveCoupon({ code: 'DIWALI200', discount: 200 });
      return true;
    } else if (formatted === 'FIRSTBUY' && orders.length === 0) {
      setActiveCoupon({ code: 'FIRSTBUY', discount: 150 });
      return true;
    } else if (formatted === 'SMARTCART10') {
      // 10% discount capped at 500
      const subtotal = cart.reduce((sum, item) => sum + item.product.discountPrice * item.quantity, 0);
      const value = Math.min(500, Math.round(subtotal * 0.1));
      setActiveCoupon({ code: 'SMARTCART10', discount: value });
      return true;
    }
    return false;
  };

  const removeCoupon = () => {
    setActiveCoupon(null);
  };

  // Wishlist operations
  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const isWishlisted = prev.some(item => item.id === product.id);
      if (isWishlisted) {
        return prev.filter(item => item.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist(prev => prev.filter(item => item.id !== productId));
  };

  const moveToCart = (product: Product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
  };

  // Orders Operations
  const fetchOrders = async () => {
    try {
      setOrdersLoading(true);
      const res = await api.get('/api/orders');
      if (res.data && Array.isArray(res.data)) {
        setOrders(res.data);
      } else {
        console.warn("Received non-array response for orders", res.data);
      }
    } catch (e) {
      console.error("Error fetching user orders", e);
    } finally {
      setOrdersLoading(false);
    }
  };

  const cancelOrder = async (orderId: string) => {
    try {
      setOrdersLoading(true);
      await api.put(`/api/admin/orders/${orderId}/status`, { status: 'Cancelled', description: 'Order cancelled by customer' });
      await fetchOrders();
    } catch (e: any) {
      throw new Error(e.response?.data?.error || "Failed to cancel order.");
    } finally {
      setOrdersLoading(false);
    }
  };

  const placeOrder = async (paymentMethod: string, paymentId?: string): Promise<Order> => {
    if (!currentUser) throw new Error("Please log in to place an order.");
    if (cart.length === 0) throw new Error("Your cart is empty.");

    const subtotal = cart.reduce((sum, item) => sum + item.product.discountPrice * item.quantity, 0);
    const discount = activeCoupon ? activeCoupon.discount : 0;
    const gst = Math.round((subtotal - discount) * 0.18);
    const deliveryCharges = subtotal - discount >= 500 ? 0 : 40;
    const total = subtotal - discount + gst + deliveryCharges;

    const shippingAddress = selectedAddress || currentUser.savedAddresses[0];
    if (!shippingAddress) {
      throw new Error("Please provide a shipping address.");
    }

    const orderPayload = {
      items: cart.map(item => ({
        productId: item.product.id,
        brand: item.product.brand,
        name: item.product.name,
        image: item.product.images[0],
        price: item.product.discountPrice,
        quantity: item.quantity
      })),
      shippingAddress,
      paymentMethod,
      paymentId: paymentId || `PAY-${Date.now()}`,
      subtotal,
      couponApplied: activeCoupon ? activeCoupon : undefined,
      gst,
      deliveryCharges,
      total
    };

    try {
      setOrdersLoading(true);
      const res = await api.post('/api/orders', orderPayload);
      clearCart();
      await fetchOrders();
      await fetchProducts(); // Refresh stocks
      return res.data.order;
    } catch (e: any) {
      throw new Error(e.response?.data?.error || "Failed to place order.");
    } finally {
      setOrdersLoading(false);
    }
  };

  // Admin Dashboard operations
  const fetchAdminStats = async () => {
    try {
      setAdminLoading(true);
      const res = await api.get('/api/admin/stats');
      if (res.data && typeof res.data === 'object' && !res.data.error) {
        setAdminStats(res.data);
      } else {
        console.warn("Received invalid or error response for admin stats", res.data);
      }
    } catch (e) {
      console.error("Error fetching administrative analytics", e);
    } finally {
      setAdminLoading(false);
    }
  };

  const adminSaveProduct = async (productData: Partial<Product>) => {
    try {
      setAdminLoading(true);
      await api.post('/api/admin/products', productData);
      await fetchProducts(); // Refresh client view
      await fetchAdminStats(); // Refresh admin state
    } catch (e: any) {
      throw new Error(e.response?.data?.error || "Failed to save product.");
    } finally {
      setAdminLoading(false);
    }
  };

  const adminDeleteProduct = async (id: string) => {
    try {
      setAdminLoading(true);
      await api.delete(`/api/admin/products/${id}`);
      await fetchProducts();
      await fetchAdminStats();
    } catch (e: any) {
      throw new Error(e.response?.data?.error || "Failed to delete product.");
    } finally {
      setAdminLoading(false);
    }
  };

  const adminUpdateOrderStatus = async (orderId: string, status: OrderStatus, description?: string) => {
    try {
      setAdminLoading(true);
      await api.put(`/api/admin/orders/${orderId}/status`, { status, description });
      await fetchAdminStats();
      await fetchOrders();
    } catch (e: any) {
      throw new Error(e.response?.data?.error || "Failed to update order status.");
    } finally {
      setAdminLoading(false);
    }
  };

  // Map aliases directly
  const addNewProduct = adminSaveProduct;
  const updateProductState = async (id: string, product: Partial<Product>) => {
    await adminSaveProduct({ ...product, id });
  };
  const deleteProductState = adminDeleteProduct;
  const updateOrderStatus = adminUpdateOrderStatus;

  // State-Based Router Navigation
  const navigateTo = (page: 'home' | 'details' | 'cart' | 'checkout' | 'orders' | 'wishlist' | 'profile' | 'admin' | 'login') => {
    setActivePage(page);
    window.scrollTo(0, 0);
  };

  return (
    <AppContext.Provider
      value={{
        darkMode,
        setDarkMode,
        token,
        currentUser,
        authLoading,
        login,
        register,
        logout,
        updateProfile,
        products,
        currentProduct,
        similarProducts,
        catalogLoading,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        priceRange,
        setPriceRange,
        selectedRating,
        setSelectedRating,
        sortOption,
        setSortOption,
        fetchProducts,
        fetchProductById,
        submitReview,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        activeCoupon,
        applyCoupon,
        removeCoupon,
        wishlist,
        toggleWishlist,
        removeFromWishlist,
        moveToCart,
        activePage,
        navigateTo,
        selectedAddress,
        setSelectedAddress,
        orders,
        ordersLoading,
        placeOrder,
        fetchOrders,
        cancelOrder,
        adminStats,
        adminLoading,
        fetchAdminStats,
        adminSaveProduct,
        adminDeleteProduct,
        adminUpdateOrderStatus,
        addNewProduct,
        updateProductState,
        deleteProductState,
        updateOrderStatus
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
