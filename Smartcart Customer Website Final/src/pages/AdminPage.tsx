/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Product, Order } from '../types';
import {
  Shield,
  TrendingUp,
  Users,
  ShoppingBag,
  AlertTriangle,
  Grid,
  PlusCircle,
  Edit,
  Trash2,
  RefreshCw,
  Search,
  CheckCircle,
  Truck,
  ArrowUpRight,
  Sparkles,
  BarChart2,
  ListOrdered
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';

export const AdminPage: React.FC = () => {
  const {
    products,
    orders,
    adminStats,
    addNewProduct,
    updateProductState,
    deleteProductState,
    updateOrderStatus,
    fetchAdminStats
  } = useApp();

  useEffect(() => {
    fetchAdminStats();
  }, []);

  // Selected tab state
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders'>('overview');

  // Products Search filter
  const [prodSearch, setProdSearch] = useState('');

  // Orders Search filter
  const [orderSearch, setOrderSearch] = useState('');

  // Product Add/Edit form state
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form Fields
  const [pName, setPName] = useState('');
  const [pBrand, setPBrand] = useState('');
  const [pCategory, setPCategory] = useState('Mobiles');
  const [pDescription, setPDescription] = useState('');
  const [pOriginalPrice, setPOriginalPrice] = useState(0);
  const [pDiscountPrice, setPDiscountPrice] = useState(0);
  const [pDiscountPercentage, setPDiscountPercentage] = useState(0);
  const [pStock, setPStock] = useState(10);
  const [pDeliveryDays, setPDeliveryDays] = useState(2);
  const [pSellerName, setPSellerName] = useState('SmartCart Retail');
  const [pImage1, setPImage1] = useState('https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80');

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setPName('');
    setPBrand('');
    setPCategory('Mobiles');
    setPDescription('');
    setPOriginalPrice(1000);
    setPDiscountPrice(900);
    setPDiscountPercentage(10);
    setPStock(15);
    setPDeliveryDays(2);
    setPSellerName('SmartCart Retail');
    setPImage1('https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80');
    setShowProductModal(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setPName(product.name);
    setPBrand(product.brand);
    setPCategory(product.category);
    setPDescription(product.description);
    setPOriginalPrice(product.originalPrice);
    setPDiscountPrice(product.discountPrice);
    setPDiscountPercentage(product.discountPercentage);
    setPStock(product.stock);
    setPDeliveryDays(product.deliveryDays);
    setPSellerName(product.sellerName);
    setPImage1(product.images[0]);
    setShowProductModal(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    const productPayload = {
      name: pName,
      brand: pBrand,
      category: pCategory,
      description: pDescription,
      originalPrice: Number(pOriginalPrice),
      discountPrice: Number(pDiscountPrice),
      discountPercentage: Number(pDiscountPercentage),
      stock: Number(pStock),
      deliveryDays: Number(pDeliveryDays),
      sellerName: pSellerName,
      images: [pImage1],
      specifications: {
        "Brand": pBrand,
        "Model": pName.split(' ').slice(-2).join(' '),
        "Delivery Guarantee": `${pDeliveryDays} Days`
      }
    };

    try {
      if (editingProduct) {
        await updateProductState(editingProduct.id, productPayload);
      } else {
        await addNewProduct(productPayload);
      }
      setShowProductModal(false);
    } catch (err) {
      console.error("Failed to save product on catalog", err);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (window.confirm("Are you absolutely sure you want to delete this product from the live catalog? This operation cannot be undone.")) {
      try {
        await deleteProductState(id);
      } catch (err) {
        console.error("Failed to delete product", err);
      }
    }
  };

  const handleStatusChange = async (orderId: string, status: Order['status']) => {
    try {
      await updateOrderStatus(orderId, status);
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  const formatINR = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(num);
  };

  if (!adminStats) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#F1F3F6] dark:bg-slate-950 text-slate-800 dark:text-slate-100">
        <RefreshCw className="w-10 h-10 animate-spin text-[#2874F0] mb-4" />
        <p className="text-sm font-semibold">Loading Administration Console...</p>
      </div>
    );
  }

  // Compute stats for recharts visual area/bar charts
  const revenueHistoryData = [
    { name: 'Mon', revenue: adminStats.revenue * 0.12 },
    { name: 'Tue', revenue: adminStats.revenue * 0.18 },
    { name: 'Wed', revenue: adminStats.revenue * 0.14 },
    { name: 'Thu', revenue: adminStats.revenue * 0.22 },
    { name: 'Fri', revenue: adminStats.revenue * 0.19 },
    { name: 'Sat', revenue: adminStats.revenue * 0.28 },
    { name: 'Sun', revenue: adminStats.revenue } // Cumulative or peak
  ];

  // Organize revenue by categories
  const categoryDataMap: Record<string, number> = {};
  products.forEach(p => {
    categoryDataMap[p.category] = (categoryDataMap[p.category] || 0) + (p.discountPrice * 2);
  });
  const categorySalesData = Object.entries(categoryDataMap).map(([key, value]) => ({
    category: key,
    sales: value
  })).slice(0, 6);

  // Filter lists
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(prodSearch.toLowerCase()) ||
    p.brand.toLowerCase().includes(prodSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(prodSearch.toLowerCase())
  );

  const filteredOrders = orders.filter(o =>
    o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.shippingAddress.name.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.status.toLowerCase().includes(orderSearch.toLowerCase())
  );

  const lowStockItems = products.filter(p => p.stock <= 3);

  return (
    <div className="bg-[#F1F3F6] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TITLE HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-red-600 text-white rounded-sm shadow">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[10px] text-red-500 font-black uppercase tracking-widest">Global Administration Console</span>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white leading-tight">
                SmartCart Admin Control Center
              </h1>
            </div>
          </div>

          {/* Quick tab controls */}
          <div className="flex bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 rounded-sm text-xs font-bold shadow-sm">
            {[
              { id: 'overview', label: '📊 Overview' },
              { id: 'products', label: '📦 Catalog' },
              { id: 'orders', label: '🚚 Deliveries' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-sm transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#2874F0] text-white'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* =======================================================
            TAB 1: OVERVIEW ANALYTICS DASHBOARD
            ======================================================= */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            
            {/* 1. Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-slate-900 dark:text-white">
              
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-sm shadow-sm flex items-center gap-4">
                <div className="p-3 bg-emerald-500/10 text-emerald-600 rounded-sm">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider">Net Gross Income</p>
                  <p className="text-xl font-black">{formatINR(adminStats.revenue)}</p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-sm shadow-sm flex items-center gap-4">
                <div className="p-3 bg-blue-500/10 text-blue-600 rounded-sm">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider">Registered users</p>
                  <p className="text-xl font-black">{adminStats.totalUsers} Clients</p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-sm shadow-sm flex items-center gap-4">
                <div className="p-3 bg-yellow-500/10 text-yellow-600 rounded-sm">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider">Processed Orders</p>
                  <p className="text-xl font-black">{adminStats.totalOrders} Shipments</p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-sm shadow-sm flex items-center gap-4">
                <div className="p-3 bg-rose-500/10 text-rose-600 rounded-sm">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider">Low Stock Warnings</p>
                  <p className="text-xl font-black text-rose-600 dark:text-rose-400">{lowStockItems.length} Products</p>
                </div>
              </div>

            </div>

            {/* 2. Recharts Area charts dual layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Revenue Area Chart */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-sm shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="text-sm font-black uppercase tracking-wider text-slate-450 dark:text-slate-300 flex items-center gap-1.5">
                    <BarChart2 className="w-4.5 h-4.5 text-[#2874F0]" />
                    <span>Weekly Revenue Accruals</span>
                  </h4>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded-sm font-bold">LIVE STATS</span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueHistoryData}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2874F0" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#2874F0" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eaeaea" className="opacity-30" />
                      <XAxis dataKey="name" stroke="#888888" fontSize={11} tickLine={false} />
                      <YAxis stroke="#888888" fontSize={11} tickLine={false} />
                      <Tooltip formatter={(v) => formatINR(Number(v))} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }} />
                      <Area type="monotone" dataKey="revenue" stroke="#2874F0" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Sales Category Distribution */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-sm shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="text-sm font-black uppercase tracking-wider text-slate-450 dark:text-slate-300 flex items-center gap-1.5">
                    <Grid className="w-4.5 h-4.5 text-blue-500" />
                    <span>Estimated Sales by Categories</span>
                  </h4>
                  <span className="text-[10px] bg-blue-500/10 text-blue-600 px-2 py-0.5 rounded font-bold">DATABASE MAPPINGS</span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categorySalesData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eaeaea" className="opacity-30" />
                      <XAxis dataKey="category" stroke="#888888" fontSize={10} tickLine={false} />
                      <YAxis stroke="#888888" fontSize={10} tickLine={false} />
                      <Tooltip formatter={(v) => formatINR(Number(v))} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }} />
                      <Bar dataKey="sales" fill="#ff9f00" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* 3. Alerts Section */}
            {lowStockItems.length > 0 && (
              <div className="bg-rose-500/5 text-rose-600 dark:text-rose-400 border border-rose-500/15 p-6 rounded-sm">
                <div className="flex items-center gap-2 border-b border-rose-500/10 pb-3 mb-4">
                  <AlertTriangle className="w-5 h-5 text-rose-500" />
                  <h4 className="font-black text-sm uppercase tracking-wider text-rose-600 dark:text-rose-400">Critical Stock Depletion Warning</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-bold">
                  {lowStockItems.map(p => (
                    <div key={p.id} className="p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-sm flex items-center justify-between shadow-sm">
                      <div className="truncate flex-1 pr-2">
                        <p className="text-slate-850 dark:text-slate-200 truncate">{p.name}</p>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold">{p.category}</span>
                      </div>
                      <span className="bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 px-2 py-1 rounded-sm font-black text-[10px]">
                        STOCK: {p.stock} Left
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

        {/* =======================================================
            TAB 2: MANAGE PRODUCTS CATALOG
            ======================================================= */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            
            <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
              
              {/* Product search box */}
              <div className="relative flex-1 max-w-sm">
                <input
                  type="text"
                  placeholder="Filter catalog by brand, name, category..."
                  value={prodSearch}
                  onChange={(e) => setProdSearch(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm py-2 pl-4 pr-10 text-xs font-bold placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-850 dark:text-slate-100"
                />
                <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              </div>

              {/* Add product button */}
              <button
                onClick={handleOpenAddModal}
                className="w-full md:w-auto py-2.5 px-5 bg-[#2874F0] hover:bg-[#1259c3] text-white rounded-sm text-xs font-extrabold uppercase tracking-wider shadow cursor-pointer transition-colors flex items-center justify-center gap-1.5"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Insert New Product</span>
              </button>

            </div>

            {/* Products catalog Table */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm overflow-hidden shadow-sm">
              <div className="overflow-x-auto text-xs font-bold text-slate-700 dark:text-slate-300">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-500 uppercase tracking-wider text-left border-b border-slate-100 dark:border-slate-800">
                      <th className="py-4 px-6">Product details</th>
                      <th className="py-4 px-6">Category</th>
                      <th className="py-4 px-6">Original Price</th>
                      <th className="py-4 px-6">Discount Price</th>
                      <th className="py-4 px-6">Stock Level</th>
                      <th className="py-4 px-6 text-right">Database action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-950/40">
                        <td className="py-4 px-6 flex gap-3 items-center">
                          <img src={p.images[0]} className="w-10 h-10 object-contain rounded bg-slate-50 dark:bg-slate-950 p-1 border dark:border-slate-800" referrerPolicy="no-referrer" />
                          <div className="max-w-[240px] truncate">
                            <p className="font-bold text-slate-950 dark:text-slate-100 truncate">{p.name}</p>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest">{p.brand}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-slate-600 dark:text-slate-400">{p.category}</td>
                        <td className="py-4 px-6 text-slate-400 dark:text-slate-500 line-through">{formatINR(p.originalPrice)}</td>
                        <td className="py-4 px-6 text-slate-950 dark:text-slate-100 font-black">{formatINR(p.discountPrice)}</td>
                        <td className="py-4 px-6">
                          <span className={`px-2.5 py-1 rounded font-black text-[10px] uppercase ${
                            p.stock === 0 ? 'bg-rose-100 dark:bg-rose-950/45 text-rose-600' :
                            p.stock <= 4 ? 'bg-amber-100 dark:bg-amber-950/45 text-amber-600' :
                            'bg-emerald-100 dark:bg-emerald-950/45 text-emerald-600'
                          }`}>
                            {p.stock === 0 ? 'OUT' : `${p.stock} units`}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => handleOpenEditModal(p)}
                              className="p-1.5 bg-slate-50 dark:bg-slate-800 hover:text-blue-500 text-slate-400 rounded-lg cursor-pointer border dark:border-slate-750"
                              title="Modify Specifications"
                            >
                              <Edit className="w-4.5 h-4.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-1.5 bg-slate-50 dark:bg-slate-800 hover:text-rose-500 text-slate-400 rounded-lg cursor-pointer border dark:border-slate-750"
                              title="Delete Product"
                            >
                              <Trash2 className="w-4.5 h-4.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* =======================================================
            TAB 3: MANAGE ORDERS & STATUS DISPATCHER
            ======================================================= */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            
            {/* Search filter orders */}
            <div className="relative max-w-sm">
              <input
                type="text"
                placeholder="Find orders by ID, status, customer..."
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm py-2 pl-4 pr-10 text-xs font-bold placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-850 dark:text-slate-100"
              />
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            </div>

            {/* Orders dispatcher block */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm overflow-hidden shadow-sm">
              <div className="overflow-x-auto text-xs font-bold text-slate-700 dark:text-slate-300">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-500 uppercase tracking-wider text-left border-b border-slate-100 dark:border-slate-800">
                      <th className="py-4 px-6">Invoice ID</th>
                      <th className="py-4 px-6">Customer Destination</th>
                      <th className="py-4 px-6">Settlement Amount</th>
                      <th className="py-4 px-6">Transit status</th>
                      <th className="py-4 px-6 text-right">Modify Ship status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold">
                    {filteredOrders.map((o) => (
                      <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-slate-950/40">
                        <td className="py-4 px-6 font-mono font-bold text-slate-950 dark:text-slate-300">{o.id}</td>
                        <td className="py-4 px-6">
                          <p className="font-bold text-slate-950 dark:text-slate-100 leading-tight">{o.shippingAddress.name}</p>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500">{o.shippingAddress.phone} | {o.shippingAddress.city}</span>
                        </td>
                        <td className="py-4 px-6 text-[#2874F0] dark:text-blue-400 font-black">{formatINR(o.total)}</td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full ${
                              o.status === 'pending' ? 'bg-amber-400' :
                              o.status === 'shipped' ? 'bg-blue-500' :
                              o.status === 'delivered' ? 'bg-emerald-500' : 'bg-rose-500'
                            }`} />
                            <p className={`font-black uppercase tracking-wider ${
                              o.status === 'pending' ? 'text-amber-500' :
                              o.status === 'shipped' ? 'text-blue-500' :
                              o.status === 'delivered' ? 'text-emerald-500' : 'text-rose-500'
                            }`}>{o.status}</p>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-right">
                          {o.status !== 'cancelled' ? (
                            <select
                              value={o.status}
                              onChange={(e) => handleStatusChange(o.id, e.target.value as any)}
                              className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-sm px-3 py-1.5 font-bold focus:outline-none cursor-pointer text-xs text-slate-800 dark:text-slate-100"
                            >
                              <option value="pending" className="bg-white dark:bg-slate-900">⏳ Pending confirmation</option>
                              <option value="shipped" className="bg-white dark:bg-slate-900">🚚 Shipped out / Transit</option>
                              <option value="delivered" className="bg-white dark:bg-slate-900">✅ Delivered & Settled</option>
                              <option value="cancelled" className="bg-white dark:bg-slate-900">🛑 Cancelled Transaction</option>
                            </select>
                          ) : (
                            <span className="text-[10px] text-rose-500 font-extrabold uppercase">Order Dismissed</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </div>

      {/* =======================================================
          MODAL: ADD/EDIT PRODUCT specifications FORM
          ======================================================= */}
      <AnimatePresence>
        {showProductModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProductModal(false)}
              className="fixed inset-0 bg-black z-50"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="fixed inset-6 md:inset-x-auto md:w-3/5 md:mx-auto max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-6 z-50 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                <h3 className="font-black text-sm uppercase tracking-wider text-slate-800 dark:text-white">
                  {editingProduct ? '✏️ Edit Catalog Specifications' : '➕ Insert New Catalog Product'}
                </h3>
                <button
                  onClick={() => setShowProductModal(false)}
                  className="p-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-sm text-xs font-bold px-2 py-1 cursor-pointer"
                >
                  X
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-4 text-xs font-bold text-slate-700 dark:text-slate-300">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label>Product Name</label>
                    <input
                      type="text"
                      required
                      value={pName}
                      onChange={(e) => setPName(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100 font-semibold"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label>Brand Manufacturer</label>
                    <input
                      type="text"
                      required
                      value={pBrand}
                      onChange={(e) => setPBrand(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100 font-semibold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label>Catalog Category Node</label>
                    <select
                      value={pCategory}
                      onChange={(e) => setPCategory(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100 cursor-pointer font-semibold"
                    >
                      <option className="bg-white dark:bg-slate-900">Mobiles</option>
                      <option className="bg-white dark:bg-slate-900">Laptops</option>
                      <option className="bg-white dark:bg-slate-900">Headphones</option>
                      <option className="bg-white dark:bg-slate-900">Smart Watches</option>
                      <option className="bg-white dark:bg-slate-900">Televisions</option>
                      <option className="bg-white dark:bg-slate-900">Women's Fashion</option>
                      <option className="bg-white dark:bg-slate-900">Men's Fashion</option>
                      <option className="bg-white dark:bg-slate-900">Groceries</option>
                      <option className="bg-white dark:bg-slate-900">Furniture</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label>Main Image Unsplash URL</label>
                    <input
                      type="text"
                      required
                      value={pImage1}
                      onChange={(e) => setPImage1(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100 font-semibold"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label>Highlight Overview Description</label>
                  <textarea
                    required
                    rows={3}
                    value={pDescription}
                    onChange={(e) => setPDescription(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100 font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label>Original price (₹)</label>
                    <input
                      type="number"
                      required
                      value={pOriginalPrice}
                      onChange={(e) => {
                        const original = Number(e.target.value);
                        setPOriginalPrice(original);
                        // Recalculate discount based on discount price if configured
                        if (pDiscountPrice > 0 && original > 0) {
                          setPDiscountPercentage(Math.round(((original - pDiscountPrice) / original) * 100));
                        }
                      }}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100 font-semibold"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label>Discount price (₹)</label>
                    <input
                      type="number"
                      required
                      value={pDiscountPrice}
                      onChange={(e) => {
                        const discountPrice = Number(e.target.value);
                        setPDiscountPrice(discountPrice);
                        if (pOriginalPrice > 0) {
                          setPDiscountPercentage(Math.round(((pOriginalPrice - discountPrice) / pOriginalPrice) * 100));
                        }
                      }}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100 font-semibold"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label>Discount percentage (%)</label>
                    <input
                      type="number"
                      value={pDiscountPercentage}
                      onChange={(e) => setPDiscountPercentage(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100 font-semibold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label>Inventory Stock</label>
                    <input
                      type="number"
                      required
                      value={pStock}
                      onChange={(e) => setPStock(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100 font-semibold"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label>Transit Days</label>
                    <input
                      type="number"
                      required
                      value={pDeliveryDays}
                      onChange={(e) => setPDeliveryDays(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100 font-semibold"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label>Registered Seller Name</label>
                    <input
                      type="text"
                      required
                      value={pSellerName}
                      onChange={(e) => setPSellerName(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100 font-semibold"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-4 py-3 bg-[#2874F0] hover:bg-[#1259c3] text-white rounded-sm text-xs uppercase tracking-widest font-extrabold shadow-md cursor-pointer transition-colors"
                >
                  Confirm Specifications update
                </button>

              </form>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};
