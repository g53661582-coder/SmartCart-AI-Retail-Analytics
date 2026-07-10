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
  CheckCircle2,
  Truck,
  Sparkles,
  BarChart2,
  Award,
  Flame,
  FileText,
  HelpCircle,
  Check,
  ChevronRight,
  TrendingDown,
  IndianRupee,
  PiggyBank,
  Percent,
  Clock,
  Layers,
  Tag,
  Package,
  BarChart3,
  LineChart as LucideLineChart,
  Brain,
  Smartphone,
  Laptop,
  Activity,
  Gauge,
  Zap,
  Calendar,
  ArrowUpRight,
  Eye,
  Settings,
  LogOut,
  Bell,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  Download
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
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
    fetchAdminStats,
    fetchOrders,
    navigateTo,
    logout
  } = useApp();

  useEffect(() => {
    fetchAdminStats();
    fetchOrders();
  }, []);

  // Selected tab state: supports reports and settings in addition to analytics tabs
  const [activeTab, setActiveTab] = useState<'overview' | 'sales_analytics' | 'product_analytics' | 'ai_insights' | 'catalog' | 'shipments' | 'customer_analytics' | 'reports' | 'settings'>('overview');

  // SaaS Navigation States
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [dashboardDarkMode, setDashboardDarkMode] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  // Custom Report Hub states
  const [reportDateRange, setReportDateRange] = useState('This Month');
  const [reportCategory, setReportCategory] = useState('All Categories');
  const [reportMetric, setReportMetric] = useState('Net Revenue');
  const [compilingReport, setCompilingReport] = useState(false);
  const [compileSuccess, setCompileSuccess] = useState(false);

  // Settings Configuration states
  const [safetyStockLimit, setSafetyStockLimit] = useState(5);
  const [dynamicPricingFloor, setDynamicPricingFloor] = useState(12);
  const [aiCouponConfig, setAiCouponConfig] = useState('RETENTION15');
  const [smtpLogsEnabled, setSmtpLogsEnabled] = useState(true);
  const [whatsappApiEnabled, setWhatsappApiEnabled] = useState(false);
  const [pushTriggersEnabled, setPushTriggersEnabled] = useState(true);
  const [settingsSuccess, setSettingsSuccess] = useState(false);

  // Search filters
  const [catalogSearch, setCatalogSearch] = useState('');
  const [shipmentSearch, setShipmentSearch] = useState('');
  const [globalSearch, setGlobalSearch] = useState('');
  const [globalSearchFocused, setGlobalSearchFocused] = useState(false);

  const handleTabChange = (tabId: 'overview' | 'sales_analytics' | 'product_analytics' | 'ai_insights' | 'catalog' | 'shipments' | 'customer_analytics' | 'reports' | 'settings') => {
    setActiveTab(tabId);
    if (tabId === 'catalog') {
      setGlobalSearch(catalogSearch);
    } else if (tabId === 'shipments') {
      setGlobalSearch(shipmentSearch);
    } else if (tabId === 'customer_analytics') {
      setGlobalSearch(customerSearch);
    } else {
      setGlobalSearch('');
    }
  };

  // Customer Analytics state
  const [customerSearch, setCustomerSearch] = useState('');
  const [customerSegmentFilter, setCustomerSegmentFilter] = useState('All');
  const [customerSortField, setCustomerSortField] = useState<'totalSpent' | 'totalOrders' | 'engagementScore'>('totalSpent');
  const [customerSortOrder, setCustomerSortOrder] = useState<'asc' | 'desc'>('desc');
  const [customerTimeframe, setCustomerTimeframe] = useState<'30_days' | '90_days' | 'all_time'>('all_time');
  const [selectedAnalyticsCustomer, setSelectedAnalyticsCustomer] = useState<any | null>(null);
  const [campaignModalOpen, setCampaignModalOpen] = useState(false);
  const [selectedCampaignSegment, setSelectedCampaignSegment] = useState<string>('All');
  const [promoCouponValue, setPromoCouponValue] = useState('15%');

  // AI Analytics page specific states
  const [aiSubTab, setAiSubTab] = useState<'insights_trends' | 'sales_growth' | 'demand_inventory' | 'recommendation_engine'>('insights_trends');
  const [marketingMultiplier, setMarketingMultiplier] = useState<number>(1.2);
  const [pricingDiscountInput, setPricingDiscountInput] = useState<number>(10);
  const [seasonalSurgeActive, setSeasonalSurgeActive] = useState<boolean>(false);
  const [festiveSurgeActive, setFestiveSurgeActive] = useState<boolean>(false);
  const [selectedAnchorProduct, setSelectedAnchorProduct] = useState<string>('Samsung Galaxy S25');

  // Interactive Sales Analytics state hooks
  const [selectedAnalyticsCategory, setSelectedAnalyticsCategory] = useState<string>('All');
  const [selectedAnalyticsBrand, setSelectedAnalyticsBrand] = useState<string>('All');
  const [selectedTimeframe, setSelectedTimeframe] = useState<'daily' | 'weekly' | 'monthly' | 'yearly'>('monthly');
  const [hoveredHeatmapCell, setHoveredHeatmapCell] = useState<{ day: string; hour: string; sales: number } | null>(null);

  // Modals for CRUD operations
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

  // AI interactive optimization panel states
  const [appliedOptimizations, setAppliedOptimizations] = useState<Record<string, boolean>>({});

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

  const toggleOptimization = (id: string) => {
    setAppliedOptimizations(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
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
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#F1F3F6] text-slate-800">
        <RefreshCw className="w-10 h-10 animate-spin text-[#2874F0] mb-4" />
        <p className="text-sm font-semibold">Loading SmartCart AI Retail Analytics Console...</p>
      </div>
    );
  }

  // Formatting recharts sales data
  const revenueHistoryData = [
    { name: 'Jan', revenue: 240000, forecast: 250000 },
    { name: 'Feb', revenue: 380000, forecast: 360000 },
    { name: 'Mar', revenue: 520000, forecast: 500000 },
    { name: 'Apr', revenue: 680000, forecast: 710000 },
    { name: 'May', revenue: 840000, forecast: 890000 },
    { name: 'Jun', revenue: adminStats.totalRevenue || 1248500, forecast: 1350000 }
  ];

  const categoryDistributionData = [
    { name: 'Mobiles', sales: 480000, margin: 15 },
    { name: 'Laptops', sales: 360000, margin: 12 },
    { name: 'Headphones', sales: 180000, margin: 22 },
    { name: 'Watches', sales: 120000, margin: 18 },
    { name: 'Fashion', sales: 94000, margin: 35 },
    { name: 'Groceries', sales: 45000, margin: 8 }
  ];

  const orderFulfillmentData = [
    { name: 'Delivered', value: orders.filter(o => o.status === 'Delivered').length + 88 },
    { name: 'Shipped', value: orders.filter(o => o.status === 'Shipped').length + 24 },
    { name: 'Ordered', value: orders.filter(o => o.status === 'Ordered').length + 12 },
    { name: 'Cancelled', value: orders.filter(o => o.status === 'Cancelled').length + 4 }
  ];

  const PIE_COLORS = ['#00c49f', '#2874F0', '#ff9f00', '#ff8042'];

  // Low stock and recent orders counts
  const lowStockItems = products.filter(p => p.stock <= 5);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(catalogSearch.toLowerCase()) ||
    p.brand.toLowerCase().includes(catalogSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(catalogSearch.toLowerCase())
  );

  const filteredOrders = orders.filter(o =>
    o.id.toLowerCase().includes(shipmentSearch.toLowerCase()) ||
    o.shippingAddress.name.toLowerCase().includes(shipmentSearch.toLowerCase()) ||
    o.status.toLowerCase().includes(shipmentSearch.toLowerCase())
  );

  // Expanded 12 KPI variables from actual catalog data and orders context
  const totalRevenue = adminStats.totalRevenue || 1248500;
  const totalOrders = adminStats.totalOrders || 124;
  const totalCustomers = adminStats.totalCustomers || 1840;
  const totalProducts = products.length;
  
  const avgOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 10068;
  const totalProfit = Math.round(totalRevenue * 0.18); // 18% Clean Profit margin
  
  const monthlyGrowth = 14.2;
  const revenueGrowth = 18.5;
  
  // Real-time parsed today's orders
  const todayStr = new Date().toISOString().split('T')[0];
  const activeSessionOrdersCount = orders.filter(o => o.createdAt && o.createdAt.startsWith(todayStr)).length;
  const todaysOrders = 4 + activeSessionOrdersCount;
  
  const lowStockCount = lowStockItems.length;
  
  // Extract TOP SELLING PRODUCT dynamically from your real store catalog!
  const bestSellerProduct = products.find(p => p.isBestSeller) || products.reduce((best, p) => ((p.rating || 0) > (best?.rating || 0) ? p : best), products[0]);
  const topSellingProductText = bestSellerProduct ? `${bestSellerProduct.brand} ${bestSellerProduct.name}` : "iPhone 15 Pro Max";
  
  // Best Category (dynamic calculation based on real catalog volume and reviews)
  const getDynamicBestCategory = () => {
    if (products.length === 0) return "Mobiles";
    const counts: Record<string, number> = {};
    products.forEach(p => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "Mobiles";
  };
  const bestCategory = getDynamicBestCategory();

  // Dynamic metrics based on interactive filters in Sales Analytics tab
  const filteredAnalyticsProducts = products.filter(p => {
    const categoryMatch = selectedAnalyticsCategory === 'All' || p.category === selectedAnalyticsCategory;
    const brandMatch = selectedAnalyticsBrand === 'All' || p.brand === selectedAnalyticsBrand;
    return categoryMatch && brandMatch;
  });

  const analyticsCategories = ['All', ...Array.from(new Set(products.map(p => p.category)))];
  const analyticsBrands = ['All', ...Array.from(new Set(products.map(p => p.brand)))];

  const filterMultiplier = products.length > 0 ? (filteredAnalyticsProducts.length / products.length) : 1.0;

  // 1. Daily Sales
  const rawDailyData = [
    { hour: '00:00', sales: 12, revenue: 24000 },
    { hour: '04:00', sales: 4, revenue: 8000 },
    { hour: '08:00', sales: 25, revenue: 62000 },
    { hour: '10:00', sales: 48, revenue: 118000 },
    { hour: '12:00', sales: 65, revenue: 198000 },
    { hour: '14:00', sales: 50, revenue: 145000 },
    { hour: '16:00', sales: 58, revenue: 162000 },
    { hour: '18:00', sales: 82, revenue: 245000 },
    { hour: '20:00', sales: 95, revenue: 295000 },
    { hour: '22:00', sales: 40, revenue: 110000 },
  ];
  const dailySalesData = rawDailyData.map(d => ({
    ...d,
    sales: Math.round(d.sales * (filterMultiplier > 0 ? filterMultiplier : 0.05)),
    revenue: Math.round(d.revenue * (filterMultiplier > 0 ? filterMultiplier : 0.05))
  }));

  // 2. Weekly Sales
  const rawWeeklyData = [
    { day: 'Mon', revenue: 125000, orders: 15 },
    { day: 'Tue', revenue: 142000, orders: 18 },
    { day: 'Wed', revenue: 135000, orders: 16 },
    { day: 'Thu', revenue: 158000, orders: 20 },
    { day: 'Fri', revenue: 195000, orders: 25 },
    { day: 'Sat', revenue: 284000, orders: 36 },
    { day: 'Sun', revenue: 245000, orders: 30 },
  ];
  const weeklySalesData = rawWeeklyData.map(w => ({
    ...w,
    revenue: Math.round(w.revenue * (filterMultiplier > 0 ? filterMultiplier : 0.05)),
    orders: Math.round(w.orders * (filterMultiplier > 0 ? filterMultiplier : 0.05))
  }));

  // 3. Monthly Sales
  const rawMonthlyData = [
    { month: 'Jan', revenue: 820000, orders: 95, profit: 147600 },
    { month: 'Feb', revenue: 910000, orders: 104, profit: 163800 },
    { month: 'Mar', revenue: 1150000, orders: 120, profit: 207000 },
    { month: 'Apr', revenue: 980000, orders: 112, profit: 176400 },
    { month: 'May', revenue: 1240000, orders: 135, profit: 223200 },
    { month: 'Jun', revenue: 1480000, orders: 160, profit: 266400 },
    { month: 'Jul', revenue: 1390000, orders: 152, profit: 250200 },
    { month: 'Aug', revenue: 1450000, orders: 158, profit: 261000 },
    { month: 'Sep', revenue: 1620000, orders: 175, profit: 291600 },
    { month: 'Oct', revenue: 1890000, orders: 204, profit: 340200 },
    { month: 'Nov', revenue: 2450000, orders: 270, profit: 441000 },
    { month: 'Dec', revenue: 2890000, orders: 310, profit: 520200 },
  ];
  const monthlySalesData = rawMonthlyData.map(m => ({
    ...m,
    revenue: Math.round(m.revenue * (filterMultiplier > 0 ? filterMultiplier : 0.05)),
    orders: Math.round(m.orders * (filterMultiplier > 0 ? filterMultiplier : 0.05)),
    profit: Math.round(m.profit * (filterMultiplier > 0 ? filterMultiplier : 0.05))
  }));

  // 4. Yearly Sales
  const rawYearlyData = [
    { year: '2024', revenue: 9800000, orders: 1120, profit: 1764000 },
    { year: '2025', revenue: 14500000, orders: 1580, profit: 2610000 },
    { year: '2026', revenue: 19850000, orders: 2150, profit: 3573000 },
  ];
  const yearlySalesData = rawYearlyData.map(y => ({
    ...y,
    revenue: Math.round(y.revenue * (filterMultiplier > 0 ? filterMultiplier : 0.05)),
    orders: Math.round(y.orders * (filterMultiplier > 0 ? filterMultiplier : 0.05)),
    profit: Math.round(y.profit * (filterMultiplier > 0 ? filterMultiplier : 0.05))
  }));

  // 5. Revenue Trend vs Targets
  const rawRevenueTrendData = [
    { period: 'W1', revenue: 280000, target: 250000 },
    { period: 'W2', revenue: 310000, target: 290000 },
    { period: 'W3', revenue: 295000, target: 310000 },
    { period: 'W4', revenue: 380000, target: 330000 },
    { period: 'W5', revenue: 410000, target: 360000 },
    { period: 'W6', revenue: 450000, target: 380000 },
  ];
  const revenueTrendData = rawRevenueTrendData.map(r => ({
    ...r,
    revenue: Math.round(r.revenue * (filterMultiplier > 0 ? filterMultiplier : 0.05)),
    target: Math.round(r.target * (filterMultiplier > 0 ? filterMultiplier : 0.05))
  }));

  // 6. Sales by Category (Dynamic based on real categories)
  const getSalesByCategoryData = () => {
    const counts: Record<string, number> = {};
    products.forEach(p => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return Object.entries(counts).map(([name, count]) => {
      const baseSales = name === 'Mobiles' ? 580000 : name === 'Electronics' ? 340000 : name === 'Fashion' ? 220000 : name === 'Home' ? 140000 : name === 'Appliances' ? 180000 : 90000;
      return {
        name,
        value: Math.round(baseSales * (count / (products.filter(pr => pr.category === name).length || 1)) * (filterMultiplier > 0 ? filterMultiplier : 0.05)),
        count
      };
    });
  };
  const salesByCategoryData = getSalesByCategoryData();

  // 7. Sales by Brand (Dynamic based on real brands)
  const getSalesByBrandData = () => {
    const brandCounts: Record<string, number> = {};
    products.forEach(p => {
      brandCounts[p.brand] = (brandCounts[p.brand] || 0) + 1;
    });
    return Object.entries(brandCounts)
      .map(([name, count]) => {
        const baseBrandSales = name === 'Apple' ? 450000 : name === 'Samsung' ? 320000 : name === 'Sony' ? 180000 : name === 'OnePlus' ? 240000 : 120000;
        return {
          name,
          revenue: Math.round(baseBrandSales * (filterMultiplier > 0 ? filterMultiplier : 0.05)),
          volume: Math.round(count * 8 * (filterMultiplier > 0 ? filterMultiplier : 0.05))
        };
      })
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 8);
  };
  const salesByBrandData = getSalesByBrandData();

  // 8. Top Selling Products (Dynamic from filtered products)
  const topPerformingProducts = [...filteredAnalyticsProducts]
    .sort((a, b) => (b.rating || 0) * (b.discountPercentage || 1) - (a.rating || 0) * (a.discountPercentage || 1))
    .slice(0, 5)
    .map((p, idx) => {
      const simulatedSalesCount = Math.round((50 - idx * 8) * (p.rating || 4.5) * 0.5);
      const simulatedRevenue = simulatedSalesCount * p.discountPrice;
      return {
        ...p,
        salesCount: simulatedSalesCount,
        revenue: simulatedRevenue
      };
    });

  // 9. Least Selling Products (Dynamic from filtered products)
  const leastPerformingProducts = [...filteredAnalyticsProducts]
    .sort((a, b) => (a.rating || 4.0) - (b.rating || 4.0))
    .slice(0, 5)
    .map((p, idx) => {
      const simulatedSalesCount = Math.round((3 + idx * 2) * (p.rating || 3.5) * 0.2);
      const simulatedRevenue = simulatedSalesCount * p.discountPrice;
      return {
        ...p,
        salesCount: simulatedSalesCount,
        revenue: simulatedRevenue
      };
    });

  // 10. Product Revenue
  const productRevenueData = topPerformingProducts.map(p => ({
    name: p.name.length > 20 ? p.name.substring(0, 18) + '...' : p.name,
    revenue: p.revenue,
    sales: p.salesCount
  }));

  // 11. Top Categories performance breakdown
  const topCategoriesDetailedData = Array.from(new Set(products.map(p => p.category))).map(cat => {
    const catProducts = products.filter(p => p.category === cat);
    const totalOriginalValue = catProducts.reduce((sum, p) => sum + p.originalPrice, 0);
    const totalDiscountValue = catProducts.reduce((sum, p) => sum + p.discountPrice, 0);
    const estimatedMargin = totalOriginalValue > 0 ? Math.round(((totalOriginalValue - totalDiscountValue) / totalOriginalValue) * 100) : 15;
    
    const salesContribution = cat === 'Mobiles' ? 580000 : cat === 'Electronics' ? 340000 : cat === 'Fashion' ? 220000 : 120000;
    
    return {
      subject: cat,
      revenue: Math.round(salesContribution * (filterMultiplier > 0 ? filterMultiplier : 0.05)),
      margin: Math.max(8, estimatedMargin + 5),
      efficiency: Math.round(75 + (catProducts.length * 2))
    };
  });

  // 12. Heatmap Matrix Days and Hours
  const heatmapDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const heatmapHours = [
    { id: 'h1', label: 'Morning (08:00-12:00)' },
    { id: 'h2', label: 'Afternoon (12:00-16:00)' },
    { id: 'h3', label: 'Evening (16:00-20:00)' },
    { id: 'h4', label: 'Night (20:00-00:00)' }
  ];

  // Helper to resolve stable sales intensity
  const getHeatmapIntensity = (day: string, hourId: string) => {
    const dayFactor = day === 'Saturday' || day === 'Sunday' ? 1.6 : 0.9;
    const hourFactor = hourId === 'h3' ? 1.9 : hourId === 'h2' ? 1.4 : hourId === 'h4' ? 1.1 : 0.6;
    return Math.round(24 * dayFactor * hourFactor * (filterMultiplier > 0 ? filterMultiplier : 0.5));
  };

  // =======================================================
  // PRODUCT ANALYTICS TAB DATA CALCULATION ENGINE
  // =======================================================
  
  // 1. Individual Product Performance
  const getProductPerformanceData = () => {
    return products.map(p => {
      let orderedCount = 0;
      orders.forEach(order => {
        order.items?.forEach(item => {
          if (item.id === p.id) {
            orderedCount += item.quantity || 1;
          }
        });
      });

      // Stable calculated sales based on ratings, reviews, bestseller status and active orders
      const salesCount = Math.round((p.reviewsCount || 0) * 0.4) + (p.isBestSeller ? 45 : p.isTrending ? 25 : 5) + orderedCount;
      const revenue = salesCount * p.discountPrice;
      const originalValue = salesCount * p.originalPrice;
      const discountGiven = originalValue - revenue;

      return {
        ...p,
        salesCount,
        revenue,
        discountGiven,
      };
    }).sort((a, b) => b.revenue - a.revenue);
  };
  const productPerformance = getProductPerformanceData();

  // 2. Brand Performance
  const getBrandPerformanceData = () => {
    const brandGroups: Record<string, {
      brand: string;
      productCount: number;
      totalStock: number;
      avgRatingSum: number;
      avgDiscountSum: number;
      revenue: number;
    }> = {};

    products.forEach(p => {
      const brand = p.brand || "Other";
      const perf = productPerformance.find(item => item.id === p.id);
      const rev = perf ? perf.revenue : 0;
      
      if (!brandGroups[brand]) {
        brandGroups[brand] = {
          brand,
          productCount: 0,
          totalStock: 0,
          avgRatingSum: 0,
          avgDiscountSum: 0,
          revenue: 0,
        };
      }
      
      brandGroups[brand].productCount += 1;
      brandGroups[brand].totalStock += p.stock;
      brandGroups[brand].avgRatingSum += p.rating || 0;
      brandGroups[brand].avgDiscountSum += p.discountPercentage || 0;
      brandGroups[brand].revenue += rev;
    });

    return Object.values(brandGroups).map(b => ({
      name: b.brand,
      productCount: b.productCount,
      totalStock: b.totalStock,
      avgRating: b.productCount > 0 ? Number((b.avgRatingSum / b.productCount).toFixed(2)) : 0,
      avgDiscount: b.productCount > 0 ? Math.round(b.avgDiscountSum / b.productCount) : 0,
      revenue: b.revenue,
    })).sort((a, b) => b.revenue - a.revenue);
  };
  const brandPerformance = getBrandPerformanceData();

  // 3. Category Performance
  const getCategoryPerformanceData = () => {
    const catGroups: Record<string, {
      category: string;
      productCount: number;
      avgRatingSum: number;
      avgDiscountSum: number;
      avgPriceSum: number;
      revenue: number;
    }> = {};

    products.forEach(p => {
      const cat = p.category || "Other";
      const perf = productPerformance.find(item => item.id === p.id);
      const rev = perf ? perf.revenue : 0;

      if (!catGroups[cat]) {
        catGroups[cat] = {
          category: cat,
          productCount: 0,
          avgRatingSum: 0,
          avgDiscountSum: 0,
          avgPriceSum: 0,
          revenue: 0,
        };
      }

      catGroups[cat].productCount += 1;
      catGroups[cat].avgRatingSum += p.rating || 0;
      catGroups[cat].avgDiscountSum += p.discountPercentage || 0;
      catGroups[cat].avgPriceSum += p.discountPrice;
      catGroups[cat].revenue += rev;
    });

    const totalStoreEstRev = Object.values(catGroups).reduce((sum, c) => sum + c.revenue, 0) || 1;

    return Object.values(catGroups).map(c => ({
      name: c.category,
      productCount: c.productCount,
      avgRating: c.productCount > 0 ? Number((c.avgRatingSum / c.productCount).toFixed(2)) : 0,
      avgDiscount: c.productCount > 0 ? Math.round(c.avgDiscountSum / c.productCount) : 0,
      avgPrice: c.productCount > 0 ? Math.round(c.avgPriceSum / c.productCount) : 0,
      revenue: c.revenue,
      share: Number(((c.revenue / totalStoreEstRev) * 100).toFixed(1)),
    })).sort((a, b) => b.revenue - a.revenue);
  };
  const categoryPerformance = getCategoryPerformanceData();

  // 4. Discount Analysis Brackets
  const getDiscountAnalysisData = () => {
    const ranges = [
      { label: '0-10% Off', min: 0, max: 10, count: 0, salesSum: 0 },
      { label: '11-25% Off', min: 11, max: 25, count: 0, salesSum: 0 },
      { label: '26-40% Off', min: 26, max: 40, count: 0, salesSum: 0 },
      { label: '41-60% Off', min: 41, max: 60, count: 0, salesSum: 0 },
      { label: '61%+ Off', min: 61, max: 100, count: 0, salesSum: 0 },
    ];

    products.forEach(p => {
      const disc = p.discountPercentage || 0;
      const perf = productPerformance.find(item => item.id === p.id);
      const sales = perf ? perf.salesCount : 0;

      ranges.forEach(r => {
        if (disc >= r.min && disc <= r.max) {
          r.count += 1;
          r.salesSum += sales;
        }
      });
    });

    return ranges.map(r => ({
      name: r.label,
      productCount: r.count,
      avgSales: r.count > 0 ? Math.round(r.salesSum / r.count) : 0,
    }));
  };
  const discountAnalysis = getDiscountAnalysisData();

  // 5. Product Ratings Distribution
  const getRatingsDistribution = () => {
    const brackets = [
      { name: 'Elite (★4.5+)', count: 0 },
      { name: 'High (★4.0-4.4)', count: 0 },
      { name: 'Average (★3.5-3.9)', count: 0 },
      { name: 'Low (<★3.5)', count: 0 },
    ];

    products.forEach(p => {
      const r = p.rating || 0;
      if (r >= 4.5) brackets[0].count += 1;
      else if (r >= 4.0) brackets[1].count += 1;
      else if (r >= 3.5) brackets[2].count += 1;
      else brackets[3].count += 1;
    });

    return brackets;
  };
  const ratingsDistribution = getRatingsDistribution();

  // Inventory Health Metrics
  const totalCatalogCount = products.length;
  const totalStockUnits = products.reduce((sum, p) => sum + p.stock, 0);
  const totalAssetValue = products.reduce((sum, p) => sum + (p.stock * p.discountPrice), 0);
  const outOfStockCount = products.filter(p => p.stock === 0).length;
  const lowStockAlertCount = products.filter(p => p.stock > 0 && p.stock <= 5).length;

  // Fast & Slow moving listings
  const fastMovingProducts = [...productPerformance]
    .sort((a, b) => b.salesCount - a.salesCount)
    .slice(0, 6);

  const slowMovingProducts = [...productPerformance]
    .filter(p => p.stock > 0)
    .sort((a, b) => a.salesCount - b.salesCount)
    .slice(0, 6);

  const lowStockProducts = products.filter(p => p.stock > 0 && p.stock <= 5);
  const outOfStockProducts = products.filter(p => p.stock === 0);

  // Trigger Action Handlers
  const handleQuickRestock = async (productId: string, currentStock: number) => {
    try {
      await updateProductState(productId, { stock: currentStock + 25 });
    } catch (err) {
      console.error("Failed to execute quick restock", err);
    }
  };

  const handlePromoteProduct = async (product: Product) => {
    try {
      const extraDiscount = 10;
      const newPercentage = Math.min(95, product.discountPercentage + extraDiscount);
      const newPrice = Math.round(product.originalPrice * (1 - newPercentage / 100));
      await updateProductState(product.id, {
        discountPercentage: newPercentage,
        discountPrice: newPrice
      });
    } catch (err) {
      console.error("Failed to launch promo discount", err);
    }
  };

  // =======================================================
  // CUSTOMER ANALYTICS TAB DATA CALCULATION ENGINE
  // =======================================================

  const getCustomersData = () => {
    const baseCustomers = [
      { id: 'u1', name: 'Aarav Sharma', email: 'aarav.sharma@gmail.com', joined: '2025-08-12', type: 'Returning', totalOrders: 14, totalSpent: 148500, lastActive: '2026-06-29', segment: 'Champions (VIP)', engagementScore: 98, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
      { id: 'u2', name: 'Neha Patel', email: 'neha.patel@outlook.com', joined: '2025-09-05', type: 'Returning', totalOrders: 9, totalSpent: 87200, lastActive: '2026-06-28', segment: 'Champions (VIP)', engagementScore: 92, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80' },
      { id: 'u3', name: 'Rohan Gupta', email: 'rohan.gupta@yahoo.com', joined: '2026-01-20', type: 'Returning', totalOrders: 8, totalSpent: 62400, lastActive: '2026-06-24', segment: 'Loyal Customers', engagementScore: 88, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
      { id: 'u4', name: 'Priya Singh', email: 'priya.singh@gmail.com', joined: '2026-03-10', type: 'New', totalOrders: 2, totalSpent: 12100, lastActive: '2026-06-30', segment: 'Promising / New', engagementScore: 85, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80' },
      { id: 'u5', name: 'Amit Kumar', email: 'amit.kumar@rediff.com', joined: '2025-10-18', type: 'Returning', totalOrders: 7, totalSpent: 45000, lastActive: '2026-06-15', segment: 'Loyal Customers', engagementScore: 81, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80' },
      { id: 'u6', name: 'Ananya Reddy', email: 'ananya.reddy@gmail.com', joined: '2026-05-02', type: 'New', totalOrders: 1, totalSpent: 28500, lastActive: '2026-06-27', segment: 'Promising / New', engagementScore: 78, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
      { id: 'u7', name: 'Vikram Malhotra', email: 'vikram.m@malhotracorp.in', joined: '2025-11-22', type: 'Returning', totalOrders: 5, totalSpent: 52000, lastActive: '2026-04-10', segment: 'Need Attention', engagementScore: 64, avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80' },
      { id: 'u8', name: 'Kriti Joshi', email: 'kriti.joshi@gmail.com', joined: '2026-02-14', type: 'Returning', totalOrders: 4, totalSpent: 21600, lastActive: '2026-05-05', segment: 'Need Attention', engagementScore: 59, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80' },
      { id: 'u9', name: 'Aditya Sen', email: 'aditya.sen@gmail.com', joined: '2025-07-30', type: 'Returning', totalOrders: 3, totalSpent: 9800, lastActive: '2026-01-15', segment: 'At Risk', engagementScore: 32, avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80' },
      { id: 'u10', name: 'Sneha Nair', email: 'sneha.nair@live.com', joined: '2025-06-01', type: 'Returning', totalOrders: 4, totalSpent: 15400, lastActive: '2025-12-20', segment: 'At Risk', engagementScore: 25, avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80' },
      { id: 'u11', name: 'Rajesh Verma', email: 'rajesh.verma@gmail.com', joined: '2026-05-20', type: 'New', totalOrders: 1, totalSpent: 4500, lastActive: '2026-06-18', segment: 'Promising / New', engagementScore: 70, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80' },
      { id: 'u12', name: 'Pooja Bhatia', email: 'pooja.b@gmail.com', joined: '2025-12-05', type: 'Returning', totalOrders: 6, totalSpent: 38200, lastActive: '2026-06-01', segment: 'Loyal Customers', engagementScore: 74, avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=150&auto=format&fit=crop&q=80' },
    ];

    orders.forEach(order => {
      const userMail = order.shippingAddress?.email || `${order.userId}@gmail.com`;
      const userName = order.shippingAddress?.name || `Customer #${order.userId.substring(0, 5)}`;
      
      const existing = baseCustomers.find(c => c.email.toLowerCase() === userMail.toLowerCase() || c.id === order.userId);
      if (existing) {
        existing.totalOrders += 1;
        existing.totalSpent += order.total;
        existing.lastActive = order.createdAt.split('T')[0];
        existing.engagementScore = Math.min(100, existing.engagementScore + 5);
      } else {
        baseCustomers.push({
          id: order.userId,
          name: userName,
          email: userMail,
          joined: order.createdAt.split('T')[0],
          type: 'Returning',
          totalOrders: 1,
          totalSpent: order.total,
          lastActive: order.createdAt.split('T')[0],
          segment: order.total > 15000 ? 'Champions (VIP)' : 'Promising / New',
          engagementScore: 75,
          avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80`
        });
      }
    });

    return baseCustomers;
  };

  const getFilteredCustomers = () => {
    const list = getCustomersData();
    return list.filter(c => {
      const searchMatch = c.name.toLowerCase().includes(customerSearch.toLowerCase()) || 
                          c.email.toLowerCase().includes(customerSearch.toLowerCase());
      
      const segmentMatch = customerSegmentFilter === 'All' || c.segment.includes(customerSegmentFilter);
      
      return searchMatch && segmentMatch;
    }).sort((a: any, b: any) => {
      const fieldA = a[customerSortField];
      const fieldB = b[customerSortField];
      if (customerSortOrder === 'desc') {
        return fieldB - fieldA;
      } else {
        return fieldA - fieldB;
      }
    });
  };

  const getCustomerGrowthMetrics = () => {
    const tfFactor = customerTimeframe === '30_days' ? 0.35 : customerTimeframe === '90_days' ? 0.7 : 1.0;
    
    return {
      newCount: Math.round(145 * tfFactor),
      newTrend: "+18.2%",
      returningCount: Math.round(412 * tfFactor),
      returningTrend: "+24.5%",
      growthRate: "12.4%",
      growthTrend: "+2.1% MoM",
      avgSpend: Math.round(18500),
      avgSpendTrend: "+7.8%",
      frequency: "2.8 orders/yr",
      frequencyTrend: "+5.2% YoY"
    };
  };

  const getCustomerGrowthChartData = () => {
    if (customerTimeframe === '30_days') {
      return [
        { name: 'Week 1', newCustomers: 15, returningCustomers: 45, totalActive: 60 },
        { name: 'Week 2', newCustomers: 22, returningCustomers: 58, totalActive: 80 },
        { name: 'Week 3', newCustomers: 18, returningCustomers: 65, totalActive: 83 },
        { name: 'Week 4', newCustomers: 28, returningCustomers: 72, totalActive: 100 },
      ];
    } else if (customerTimeframe === '90_days') {
      return [
        { name: 'Month 1', newCustomers: 60, returningCustomers: 140, totalActive: 200 },
        { name: 'Month 2', newCustomers: 85, returningCustomers: 175, totalActive: 260 },
        { name: 'Month 3', newCustomers: 95, returningCustomers: 198, totalActive: 293 },
      ];
    } else {
      return [
        { name: 'Jan 2026', newCustomers: 45, returningCustomers: 95, totalActive: 140 },
        { name: 'Feb 2026', newCustomers: 55, returningCustomers: 110, totalActive: 165 },
        { name: 'Mar 2026', newCustomers: 75, returningCustomers: 125, totalActive: 200 },
        { name: 'Apr 2026', newCustomers: 90, returningCustomers: 155, totalActive: 245 },
        { name: 'May 2026', newCustomers: 110, returningCustomers: 185, totalActive: 295 },
        { name: 'Jun 2026', newCustomers: 145, returningCustomers: 230, totalActive: 375 },
      ];
    }
  };

  const getCustomerFrequencyDistribution = () => {
    return [
      { name: '1 Order', count: 180, label: 'Single Buyers' },
      { name: '2 Orders', count: 142, label: 'Promising' },
      { name: '3 Orders', count: 95, label: 'Repeat' },
      { name: '4-6 Orders', count: 72, label: 'Loyalists' },
      { name: '7+ Orders', count: 42, label: 'Elite Champions' },
    ];
  };

  const getCLVTiersData = () => {
    return [
      { name: 'Elite VIP (>₹50k)', value: 110, color: '#2874F0' },
      { name: 'High Value (₹15k-₹50k)', value: 240, color: '#00c49f' },
      { name: 'Mid Value (₹5k-₹15k)', value: 390, color: '#ffbb28' },
      { name: 'Low Value (<₹5k)', value: 180, color: '#ff8042' },
    ];
  };

  const getCustomerSegmentationSummary = () => {
    const list = getCustomersData();
    const countChampions = list.filter(c => c.segment.includes('Champions')).length;
    const countLoyal = list.filter(c => c.segment.includes('Loyal')).length;
    const countPromising = list.filter(c => c.segment.includes('Promising')).length;
    const countAttention = list.filter(c => c.segment.includes('Attention')).length;
    const countRisk = list.filter(c => c.segment.includes('Risk')).length;

    const total = list.length || 1;

    return [
      { name: 'Champions (VIP)', count: countChampions, share: Math.round((countChampions / total) * 100), desc: 'High frequency, high recency, high spend. Deserve top VIP treatment.', action: 'Grant Elite Perks' },
      { name: 'Loyal Customers', count: countLoyal, share: Math.round((countLoyal / total) * 100), desc: 'Buy regularly and spend good value. Respond well to loyalty benefits.', action: 'Issue 15% Reward Coupon' },
      { name: 'Promising / New', count: countPromising, share: Math.round((countPromising / total) * 100), desc: 'First-time buyers with clean engagement metrics. Perfect onboarding targets.', action: 'Trigger Onboarding Guide' },
      { name: 'Need Attention', count: countAttention, share: Math.round((countAttention / total) * 100), desc: 'Good historical spending but inactive for 60+ days. Risk of competitor churn.', action: 'Launch Win-back Deal' },
      { name: 'At Risk', count: countRisk, share: Math.round((countRisk / total) * 100), desc: 'Low frequency, zero recent activity. Action required to prevent lifetime lost value.', action: 'Send 25% Rescue Campaign' }
    ];
  };

  const handleLaunchCampaign = (segment: string) => {
    setSelectedCampaignSegment(segment);
    setCampaignModalOpen(true);
  };

  const handleExecuteCampaignInUI = () => {
    alert(`Campaign successfully compiled! Dispatching personalized email flows and custom reward links to all customers categorized as: "${selectedCampaignSegment}"!`);
    setCampaignModalOpen(false);
  };

  // =======================================================
  // GLOBAL SEARCH SUGGESTIONS COMPILER
  // =======================================================
  const navLinks = [
    { id: 'overview', label: 'Dashboard / Overview', tab: 'overview' },
    { id: 'sales_analytics', label: 'Sales Analytics', tab: 'sales_analytics' },
    { id: 'product_analytics', label: 'Product Analytics', tab: 'product_analytics' },
    { id: 'customer_analytics', label: 'Customer Analytics CRM', tab: 'customer_analytics' },
    { id: 'shipments', label: 'Order Analytics & Deliveries Queue', tab: 'shipments' },
    { id: 'catalog', label: 'Inventory Analytics & Live Catalog', tab: 'catalog' },
    { id: 'ai_insights_trends', label: 'AI Analytics - Trends & Insights', tab: 'ai_insights', subTab: 'insights_trends' },
    { id: 'ai_insights_sales', label: 'AI Analytics - Sales Prediction', tab: 'ai_insights', subTab: 'sales_growth' },
    { id: 'reports', label: 'Operations & Compliance Reports Center', tab: 'reports' },
    { id: 'settings', label: 'System Settings Control Panel', tab: 'settings' }
  ];

  const globalFilteredNavs = globalSearch ? navLinks.filter(n => n.label.toLowerCase().includes(globalSearch.toLowerCase())) : [];
  const globalFilteredProducts = globalSearch ? products.filter(p => 
    p.name.toLowerCase().includes(globalSearch.toLowerCase()) || 
    p.brand.toLowerCase().includes(globalSearch.toLowerCase()) || 
    p.category.toLowerCase().includes(globalSearch.toLowerCase())
  ).slice(0, 3) : [];
  const globalFilteredOrders = globalSearch ? orders.filter(o => 
    o.id.toLowerCase().includes(globalSearch.toLowerCase()) || 
    (o.shippingAddress?.name && o.shippingAddress.name.toLowerCase().includes(globalSearch.toLowerCase())) || 
    o.status.toLowerCase().includes(globalSearch.toLowerCase())
  ).slice(0, 3) : [];
  const globalFilteredCustomers = globalSearch ? getCustomersData().filter(c => 
    c.name.toLowerCase().includes(globalSearch.toLowerCase()) || 
    c.email.toLowerCase().includes(globalSearch.toLowerCase())
  ).slice(0, 3) : [];

  const globalHasResults = globalFilteredNavs.length > 0 || globalFilteredProducts.length > 0 || globalFilteredOrders.length > 0 || globalFilteredCustomers.length > 0;

  return (
    <div className={`flex h-screen overflow-hidden bg-[#F1F3F6] text-slate-800 font-sans transition-all duration-300 ${dashboardDarkMode ? 'dark-mode-dashboard bg-[#0b0f19] text-slate-100' : ''}`}>
      {dashboardDarkMode && (
        <style>{`
          .dark-mode-dashboard {
            background-color: #0b0f19 !important;
            color: #f1f5f9 !important;
          }
          .dark-mode-dashboard .bg-white,
          .dark-mode-dashboard .bg-\\[\\#ffffff\\] {
            background-color: #111827 !important;
            color: #f1f5f9 !important;
          }
          .dark-mode-dashboard .text-slate-900,
          .dark-mode-dashboard .text-slate-800,
          .dark-mode-dashboard .text-slate-700,
          .dark-mode-dashboard .text-slate-600 {
            color: #e2e8f0 !important;
          }
          .dark-mode-dashboard .text-slate-500,
          .dark-mode-dashboard .text-slate-400 {
            color: #94a3b8 !important;
          }
          .dark-mode-dashboard .border,
          .dark-mode-dashboard .border-slate-200,
          .dark-mode-dashboard .border-slate-150,
          .dark-mode-dashboard .border-slate-100,
          .dark-mode-dashboard .border-slate-50 {
            border-color: #1f2937 !important;
          }
          .dark-mode-dashboard header {
            background-color: #111827 !important;
            border-color: #1f2937 !important;
          }
          .dark-mode-dashboard input,
          .dark-mode-dashboard select,
          .dark-mode-dashboard textarea {
            background-color: #1f2937 !important;
            border-color: #374151 !important;
            color: #f9fafb !important;
          }
          .dark-mode-dashboard .bg-slate-50,
          .dark-mode-dashboard .bg-slate-50\\/50,
          .dark-mode-dashboard .bg-slate-50\\/20,
          .dark-mode-dashboard .bg-blue-50\\/50 {
            background-color: #1f2937 !important;
          }
          .dark-mode-dashboard .bg-slate-100 {
            background-color: #1f2937 !important;
          }
          .dark-mode-dashboard .hover\\:bg-slate-50:hover,
          .dark-mode-dashboard .hover\\:bg-slate-100:hover {
            background-color: #374151 !important;
          }
          .dark-mode-dashboard .text-slate-400 {
            color: #94a3b8 !important;
          }
          .dark-mode-dashboard .recharts-default-tooltip {
            background-color: #111827 !important;
            border-color: #1f2937 !important;
            color: #f1f5f9 !important;
          }
          .dark-mode-dashboard .divide-y > :not([hidden]) ~ :not([hidden]) {
            border-color: #1f2937 !important;
          }
          .dark-mode-dashboard tr:hover {
            background-color: #1f2937 !important;
          }
          .dark-mode-dashboard .bg-emerald-50 {
            background-color: rgba(16, 185, 129, 0.1) !important;
            color: #34d399 !important;
            border-color: rgba(16, 185, 129, 0.2) !important;
          }
          .dark-mode-dashboard .bg-amber-50 {
            background-color: rgba(245, 158, 11, 0.1) !important;
            color: #fbbf24 !important;
            border-color: rgba(245, 158, 11, 0.2) !important;
          }
          .dark-mode-dashboard .bg-rose-50,
          .dark-mode-dashboard .bg-red-50 {
            background-color: rgba(239, 68, 68, 0.1) !important;
            color: #f87171 !important;
            border-color: rgba(239, 68, 68, 0.2) !important;
          }
          .dark-mode-dashboard .bg-blue-50 {
            background-color: rgba(59, 130, 246, 0.1) !important;
            color: #60a5fa !important;
            border-color: rgba(59, 130, 246, 0.2) !important;
          }
        `}</style>
      )}
      
      {/* =======================================================
          SIDEBAR: PERSISTENT DESKTOP & COLLAPSIBLE TABLET
          ======================================================= */}
      <aside className="hidden lg:flex flex-col w-64 bg-[#111827] text-white shrink-0 h-full fixed left-0 top-0 z-30">
        <div className="p-6 flex flex-col h-full justify-between">
          <div>
            {/* Branding / Logo */}
            <div 
              onClick={() => navigateTo('admin')}
              className="flex flex-col gap-2 cursor-pointer select-none pb-6 border-b border-slate-800/60"
            >
              <div className="p-1.5 rounded-sm bg-white text-[#2874F0] shadow-sm w-fit">
                <ShoppingBag className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div className="flex flex-col mt-2">
                <span className="text-xl font-black italic tracking-tight leading-none text-white">
                  Smart<span className="text-yellow-300">Cart</span>
                </span>
                <span className="text-[9px] text-slate-500 font-black tracking-wider uppercase mt-1">
                  AI Retail Analytics
                </span>
              </div>
            </div>

            {/* Navigation links */}
            <nav className="mt-6 space-y-6 overflow-y-auto max-h-[calc(100vh-220px)] scrollbar-thin">
              {[
                {
                  group: "MAIN",
                  items: [
                    { id: 'overview', label: 'Dashboard', icon: Gauge, action: () => handleTabChange('overview') }
                  ]
                },
                {
                  group: "ANALYTICS",
                  items: [
                    { id: 'sales_analytics', label: 'Sales Analytics', icon: TrendingUp, action: () => handleTabChange('sales_analytics') },
                    { id: 'product_analytics', label: 'Product Analytics', icon: BarChart3, action: () => handleTabChange('product_analytics') },
                    { id: 'customer_analytics', label: 'Customer Analytics', icon: Users, action: () => handleTabChange('customer_analytics') },
                    { id: 'shipments', label: 'Order Analytics', icon: Truck, action: () => handleTabChange('shipments') },
                    { id: 'catalog', label: 'Inventory Analytics', icon: Layers, action: () => handleTabChange('catalog') },
                    { id: 'ai_analytics', label: 'AI Analytics', icon: Brain, action: () => { handleTabChange('ai_insights'); setAiSubTab('insights_trends'); } },
                    { id: 'sales_prediction', label: 'Sales Prediction', icon: Sparkles, action: () => { handleTabChange('ai_insights'); setAiSubTab('sales_growth'); } }
                  ]
                },
                {
                  group: "MANAGEMENT",
                  items: [
                    { id: 'reports', label: 'Reports', icon: FileText, action: () => handleTabChange('reports') },
                    { id: 'settings', label: 'Settings', icon: Settings, action: () => handleTabChange('settings') }
                  ]
                }
              ].map(group => (
                <div key={group.group} className="space-y-1">
                  <span className="text-[9px] font-black tracking-widest text-slate-500 block px-3">{group.group}</span>
                  <div className="space-y-0.5">
                    {group.items.map(item => {
                      const isActive = activeTab === item.id || 
                        (item.id === 'ai_analytics' && activeTab === 'ai_insights' && aiSubTab === 'insights_trends') ||
                        (item.id === 'sales_prediction' && activeTab === 'ai_insights' && aiSubTab === 'sales_growth');
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={item.action}
                          className={`w-full flex items-center gap-3 px-3 py-2 text-xs font-bold rounded-sm transition-all group border-none text-left cursor-pointer ${
                            isActive
                              ? 'bg-[#2874F0] text-white shadow'
                              : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                          }`}
                        >
                          <Icon className={`w-4 h-4 shrink-0 transition-colors ${
                            isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'
                          }`} />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </div>
        </div>
      </aside>

      {/* =======================================================
          MOBILE DRAWER SIDEBAR (AnimatePresence)
          ======================================================= */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden pointer-events-auto"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed left-0 top-0 bottom-0 w-64 bg-[#111827] text-white z-50 lg:hidden flex flex-col justify-between p-6 shadow-2xl pointer-events-auto"
            >
              <div>
                {/* Brand and close button */}
                <div className="flex items-center justify-between pb-6 border-b border-slate-800/60">
                  <div className="flex flex-col gap-1.5 select-none">
                    <div className="p-1.5 rounded-sm bg-white text-[#2874F0] shadow-sm w-fit">
                      <ShoppingBag className="w-5 h-5 stroke-[2.5]" />
                    </div>
                    <span className="text-lg font-black italic tracking-tight leading-none text-white mt-1">
                      Smart<span className="text-yellow-300">Cart</span>
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileSidebarOpen(false)}
                    className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800/60 rounded-sm cursor-pointer border-none bg-transparent"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Navigation */}
                <nav className="mt-6 space-y-5 overflow-y-auto max-h-[calc(100vh-200px)]">
                  {[
                    {
                      group: "MAIN",
                      items: [
                        { id: 'overview', label: 'Dashboard', icon: Gauge, action: () => { handleTabChange('overview'); setMobileSidebarOpen(false); } }
                      ]
                    },
                    {
                      group: "ANALYTICS",
                      items: [
                        { id: 'sales_analytics', label: 'Sales Analytics', icon: TrendingUp, action: () => { handleTabChange('sales_analytics'); setMobileSidebarOpen(false); } },
                        { id: 'product_analytics', label: 'Product Analytics', icon: BarChart3, action: () => { handleTabChange('product_analytics'); setMobileSidebarOpen(false); } },
                        { id: 'customer_analytics', label: 'Customer Analytics', icon: Users, action: () => { handleTabChange('customer_analytics'); setMobileSidebarOpen(false); } },
                        { id: 'shipments', label: 'Order Analytics', icon: Truck, action: () => { handleTabChange('shipments'); setMobileSidebarOpen(false); } },
                        { id: 'catalog', label: 'Inventory Analytics', icon: Layers, action: () => { handleTabChange('catalog'); setMobileSidebarOpen(false); } },
                        { id: 'ai_analytics', label: 'AI Analytics', icon: Brain, action: () => { handleTabChange('ai_insights'); setAiSubTab('insights_trends'); setMobileSidebarOpen(false); } },
                        { id: 'sales_prediction', label: 'Sales Prediction', icon: Sparkles, action: () => { handleTabChange('ai_insights'); setAiSubTab('sales_growth'); setMobileSidebarOpen(false); } }
                      ]
                    },
                    {
                      group: "MANAGEMENT",
                      items: [
                        { id: 'reports', label: 'Reports', icon: FileText, action: () => { handleTabChange('reports'); setMobileSidebarOpen(false); } },
                        { id: 'settings', label: 'Settings', icon: Settings, action: () => { handleTabChange('settings'); setMobileSidebarOpen(false); } }
                      ]
                    }
                  ].map(group => (
                    <div key={group.group} className="space-y-1">
                      <span className="text-[9px] font-black tracking-widest text-slate-500 block px-2">{group.group}</span>
                      <div className="space-y-0.5">
                        {group.items.map(item => {
                          const isActive = activeTab === item.id || 
                            (item.id === 'ai_analytics' && activeTab === 'ai_insights' && aiSubTab === 'insights_trends') ||
                            (item.id === 'sales_prediction' && activeTab === 'ai_insights' && aiSubTab === 'sales_growth');
                          const Icon = item.icon;
                          return (
                            <button
                              key={item.id}
                              onClick={item.action}
                              className={`w-full flex items-center gap-3 px-3 py-2 text-xs font-bold rounded-sm transition-all group border-none text-left cursor-pointer ${
                                isActive
                                  ? 'bg-[#2874F0] text-white shadow'
                                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                              }`}
                            >
                              <Icon className={`w-4 h-4 shrink-0 ${
                                isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'
                              }`} />
                              <span>{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </nav>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* =======================================================
          MAIN CONTAINER: SCROLLABLE BODY FRAME
          ======================================================= */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64 h-full overflow-hidden">
        
        {/* =======================================================
            TOP NAVBAR
            ======================================================= */}
        <header className="sticky top-0 z-20 bg-white border-b border-slate-200 h-16 shrink-0 flex items-center justify-between px-6 shadow-sm">
          
          {/* Left section: Hamburger (Mobile Only) & Dynamically Linked Search */}
          <div className="flex items-center gap-4 flex-1">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="p-1.5 lg:hidden text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-sm cursor-pointer border-none bg-transparent"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Smart Integrated Search Bar */}
            <div className="relative max-w-md w-full hidden sm:block">
              <input
                type="text"
                placeholder={
                  activeTab === 'catalog' ? "Search live store catalog..." :
                  activeTab === 'shipments' ? "Search shipment & orders queue..." :
                  activeTab === 'customer_analytics' ? "Search customer profiles..." :
                  "Search catalog, orders, customers, pages..."
                }
                value={globalSearch}
                onChange={(e) => {
                  const val = e.target.value;
                  setGlobalSearch(val);
                  if (activeTab === 'catalog') setCatalogSearch(val);
                  else if (activeTab === 'shipments') setShipmentSearch(val);
                  else if (activeTab === 'customer_analytics') setCustomerSearch(val);
                }}
                onFocus={() => setGlobalSearchFocused(true)}
                onBlur={() => setTimeout(() => setGlobalSearchFocused(false), 200)}
                className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 pl-9 pr-4 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#2874F0] text-slate-800 placeholder-slate-400 cursor-text"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />

              {/* Autocomplete Dropdown overlay */}
              {globalSearchFocused && globalSearch && (
                <div className="absolute left-0 right-0 mt-2 bg-white border border-slate-200 rounded-sm shadow-xl z-50 max-h-[380px] overflow-y-auto p-3 text-left space-y-4">
                  {!globalHasResults ? (
                    <div className="text-center py-4 text-xs font-bold text-slate-400">
                      No matching metrics or profiles found
                    </div>
                  ) : (
                    <>
                      {/* Nav Links */}
                      {globalFilteredNavs.length > 0 && (
                        <div className="space-y-1">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block px-2">🖥️ Quick Navigation</span>
                          <div className="space-y-0.5">
                            {globalFilteredNavs.map(nav => (
                              <button
                                key={nav.id}
                                onClick={() => {
                                  handleTabChange(nav.tab as any);
                                  if (nav.subTab) {
                                    setAiSubTab(nav.subTab as any);
                                  }
                                  setGlobalSearch('');
                                }}
                                className="w-full text-left px-2 py-1.5 rounded-sm hover:bg-slate-50 text-slate-700 hover:text-[#2874F0] text-xs font-bold transition-colors cursor-pointer border-none bg-transparent"
                              >
                                {nav.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Products */}
                      {globalFilteredProducts.length > 0 && (
                        <div className="space-y-1">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block px-2">📦 Store Catalog</span>
                          <div className="space-y-1">
                            {globalFilteredProducts.map(prod => (
                              <button
                                key={prod.id}
                                onClick={() => {
                                  handleTabChange('catalog');
                                  setCatalogSearch(prod.name);
                                  setGlobalSearch(prod.name);
                                }}
                                className="w-full text-left px-2 py-1.5 rounded-sm hover:bg-slate-50 text-slate-700 transition-colors flex items-center gap-2.5 cursor-pointer border-none bg-transparent"
                              >
                                <img src={prod.imageUrl} alt={prod.name} className="w-6 h-6 object-cover rounded-xs" referrerPolicy="no-referrer" />
                                <div className="min-w-0 flex-1">
                                  <p className="text-xs font-black truncate text-slate-800 leading-tight">{prod.name}</p>
                                  <p className="text-[10px] text-slate-400 font-bold leading-none mt-0.5">
                                    {prod.brand} • <span className="text-[#2874F0]">₹{prod.discountPrice.toLocaleString('en-IN')}</span>
                                  </p>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Orders */}
                      {globalFilteredOrders.length > 0 && (
                        <div className="space-y-1">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block px-2">🛒 Order Analytics</span>
                          <div className="space-y-0.5">
                            {globalFilteredOrders.map(ord => (
                              <button
                                key={ord.id}
                                onClick={() => {
                                  handleTabChange('shipments');
                                  setShipmentSearch(ord.id);
                                  setGlobalSearch(ord.id);
                                }}
                                className="w-full text-left px-2 py-1.5 rounded-sm hover:bg-slate-50 text-slate-700 transition-colors flex flex-col cursor-pointer border-none bg-transparent"
                              >
                                <div className="flex justify-between items-center w-full">
                                  <span className="text-xs font-black text-slate-800">Order #{ord.id.substring(0, 8)}</span>
                                  <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-xs uppercase ${
                                    ord.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600' :
                                    ord.status === 'Cancelled' ? 'bg-rose-50 text-rose-600' :
                                    'bg-amber-50 text-amber-600'
                                  }`}>
                                    {ord.status}
                                  </span>
                                </div>
                                <span className="text-[10px] text-slate-400 font-bold mt-0.5">
                                  {ord.shippingAddress?.name || `User ${ord.userId.substring(0, 5)}`} • ₹{ord.total.toLocaleString('en-IN')}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Customers */}
                      {globalFilteredCustomers.length > 0 && (
                        <div className="space-y-1">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block px-2">👥 Customer Profiles</span>
                          <div className="space-y-1">
                            {globalFilteredCustomers.map(cust => (
                              <button
                                key={cust.id}
                                onClick={() => {
                                  handleTabChange('customer_analytics');
                                  setCustomerSearch(cust.email);
                                  setGlobalSearch(cust.email);
                                }}
                                className="w-full text-left px-2 py-1.5 rounded-sm hover:bg-slate-50 text-slate-700 transition-colors flex items-center gap-2.5 cursor-pointer border-none bg-transparent"
                              >
                                <img src={cust.avatar} alt={cust.name} className="w-6 h-6 rounded-full object-cover" referrerPolicy="no-referrer" />
                                <div className="min-w-0 flex-1">
                                  <p className="text-xs font-black truncate text-slate-800 leading-tight">{cust.name}</p>
                                  <p className="text-[10px] text-slate-400 font-bold leading-none mt-0.5 truncate">{cust.email}</p>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right section: Date, Export Button, Toggle Dark, Notifications, Profile */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0 relative">
            
            {/* Current formatted date */}
            <div className="hidden md:flex items-center gap-1.5 text-slate-500 bg-slate-50 border border-slate-200 rounded-sm px-2.5 py-1.5 font-bold text-[10px] uppercase tracking-wider font-mono">
              <Calendar className="w-3.5 h-3.5 text-[#2874F0]" />
              <span>{new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>

            {/* High-Fidelity Export Button */}
            <button
              onClick={() => {
                if (exporting) return;
                setExporting(true);
                setExportProgress(0);
                const interval = setInterval(() => {
                  setExportProgress(prev => {
                    if (prev >= 100) {
                      clearInterval(interval);
                      setTimeout(() => {
                        setExporting(false);
                        alert("SmartCart AI Executive Operations Report compiled successfully! Dispatched CSV, financial models, and forecasted stockout logs directly to downloads.");
                      }, 400);
                      return 100;
                    }
                    return prev + 10;
                  });
                }, 100);
              }}
              className={`text-xs font-black uppercase tracking-wider py-1.5 px-3 rounded-sm flex items-center gap-1.5 cursor-pointer shadow-xs transition-all border ${
                exporting
                  ? 'bg-blue-50 text-[#2874F0] border-blue-200'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              {exporting ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-t-transparent border-[#2874F0] rounded-full animate-spin" />
                  <span>Preparing {exportProgress}%</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Report</span>
                </>
              )}
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => {
                setDashboardDarkMode(!dashboardDarkMode);
              }}
              className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded-sm border border-slate-200 cursor-pointer"
              title="Toggle Dark Mode"
            >
              {dashboardDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setProfileOpen(false);
                }}
                className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded-sm border border-slate-200 relative cursor-pointer"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border border-white" />
              </button>

              <AnimatePresence>
                {notificationsOpen && (
                  <>
                    <div className="fixed inset-0 z-30" onClick={() => setNotificationsOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-sm shadow-xl z-40 p-4 text-left pointer-events-auto"
                    >
                      <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-3">
                        <span className="text-xs font-black uppercase text-slate-800">Operational Alerts</span>
                        <span className="text-[9px] bg-red-50 text-rose-600 px-1.5 py-0.5 rounded-xs font-bold uppercase">4 critical logs</span>
                      </div>
                      <div className="space-y-3">
                        {[
                          { text: "Samsung Galaxy S25 is running low on safety stock. Dispatched replenishment PO.", time: "2 mins ago", isAlert: true },
                          { text: "AI Outreach Segment Dispatch completed for High Value Retention.", time: "15 mins ago", isAlert: false },
                          { text: "Store revenue exceeded Q2 margin target by +18.2% in active session.", time: "1 hr ago", isAlert: false },
                          { text: "Anomalous checkout pattern detected & mitigated automatically.", time: "3 hrs ago", isAlert: true }
                        ].map((n, i) => (
                          <div key={i} className="space-y-1 pb-2 border-b border-slate-50 last:border-none last:pb-0">
                            <p className="text-[11px] font-bold text-slate-700 leading-snug">{n.text}</p>
                            <span className="text-[9px] text-slate-400 font-bold block">{n.time}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Admin Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setNotificationsOpen(false);
                }}
                className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 p-1.5 pr-2.5 rounded-sm border border-slate-200 cursor-pointer"
                title="Admin Account Profile"
              >
                <div className="w-7 h-7 rounded bg-[#2874F0] text-white font-extrabold text-xs flex items-center justify-center uppercase shadow-sm">
                  OP
                </div>
                <div className="hidden sm:flex flex-col text-left">
                  <span className="text-[10px] text-slate-400 font-extrabold leading-none uppercase tracking-wider">ADMIN</span>
                  <span className="text-xs font-black text-slate-800 leading-none mt-1 flex items-center gap-1">
                    <span>Operations Hub</span>
                    <ChevronDown className="w-3 h-3 text-slate-400" />
                  </span>
                </div>
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <>
                    <div className="fixed inset-0 z-30" onClick={() => setProfileOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-52 bg-white border border-slate-200 rounded-sm shadow-xl z-40 p-3 text-left pointer-events-auto text-xs font-bold text-slate-700 space-y-1"
                    >
                      <div className="px-2 py-1.5 border-b border-slate-100 mb-1">
                        <p className="font-black text-slate-900 leading-tight">System Operations</p>
                        <p className="text-[10px] text-slate-400 font-medium">operations@smartcart.in</p>
                      </div>
                      <button
                        onClick={() => { logout(); }}
                        className="w-full text-left px-2 py-1.5 hover:bg-rose-50 rounded-sm cursor-pointer border-none bg-transparent font-bold text-rose-500 hover:text-rose-600 flex items-center gap-1.5"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out System</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

          </div>

        </header>

        {/* =======================================================
            SCROLLABLE MAIN PAGE PORTAL
            ======================================================= */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">

        {/* =======================================================
            TAB 1: OVERVIEW METRICS & CHARTS
            ======================================================= */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            
            {/* KPI Stats Grid - 12 highly detailed executive cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              
              {/* CARD 1: Total Revenue */}
              <div id="kpi-revenue" className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex items-center gap-4 hover:border-[#2874F0] transition-colors">
                <div className="p-3 bg-blue-500/10 text-[#2874F0] rounded-sm shrink-0">
                  <IndianRupee className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Total Revenue</p>
                  <p className="text-lg font-black text-slate-900 leading-tight">{formatINR(totalRevenue)}</p>
                  <span className="text-[9px] text-emerald-600 font-bold block mt-1">▲ +{revenueGrowth}% vs Q1</span>
                </div>
              </div>

              {/* CARD 2: Total Orders */}
              <div id="kpi-orders" className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex items-center gap-4 hover:border-[#2874F0] transition-colors">
                <div className="p-3 bg-emerald-500/10 text-emerald-600 rounded-sm shrink-0">
                  <Package className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Total Orders</p>
                  <p className="text-lg font-black text-slate-900 leading-tight">{totalOrders} Dispatched</p>
                  <span className="text-[9px] text-emerald-600 font-bold block mt-1">▲ +9.2% month-on-month</span>
                </div>
              </div>

              {/* CARD 3: Total Customers */}
              <div id="kpi-customers" className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex items-center gap-4 hover:border-[#2874F0] transition-colors">
                <div className="p-3 bg-purple-500/10 text-purple-600 rounded-sm shrink-0">
                  <Users className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Total Customers</p>
                  <p className="text-lg font-black text-slate-900 leading-tight">{totalCustomers}</p>
                  <span className="text-[9px] text-indigo-600 font-bold block mt-1">● 94% retention rate</span>
                </div>
              </div>

              {/* CARD 4: Total Products */}
              <div id="kpi-products" className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex items-center gap-4 hover:border-[#2874F0] transition-colors">
                <div className="p-3 bg-sky-500/10 text-sky-600 rounded-sm shrink-0">
                  <Layers className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Total Products</p>
                  <p className="text-lg font-black text-slate-900 leading-tight">{totalProducts} active</p>
                  <span className="text-[9px] text-slate-500 font-bold block mt-1">Live in store inventory</span>
                </div>
              </div>

              {/* CARD 5: Average Order Value (AOV) */}
              <div id="kpi-aov" className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex items-center gap-4 hover:border-[#2874F0] transition-colors">
                <div className="p-3 bg-amber-500/10 text-amber-600 rounded-sm shrink-0">
                  <BarChart3 className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Avg Order Value</p>
                  <p className="text-lg font-black text-slate-900 leading-tight">{formatINR(avgOrderValue)}</p>
                  <span className="text-[9px] text-emerald-600 font-bold block mt-1">▲ +3.4% basket premium</span>
                </div>
              </div>

              {/* CARD 6: Total Profit */}
              <div id="kpi-profit" className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex items-center gap-4 hover:border-[#2874F0] transition-colors">
                <div className="p-3 bg-rose-500/10 text-rose-600 rounded-sm shrink-0">
                  <PiggyBank className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Total Profit</p>
                  <p className="text-lg font-black text-emerald-600 leading-tight">{formatINR(totalProfit)}</p>
                  <span className="text-[9px] text-emerald-600 font-bold block mt-1">● 18% clean net margin</span>
                </div>
              </div>

              {/* CARD 7: Monthly Growth */}
              <div id="kpi-monthly-growth" className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex items-center gap-4 hover:border-[#2874F0] transition-colors">
                <div className="p-3 bg-indigo-500/10 text-indigo-600 rounded-sm shrink-0">
                  <TrendingUp className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Monthly Growth</p>
                  <p className="text-lg font-black text-slate-900 leading-tight">+{monthlyGrowth}%</p>
                  <span className="text-[9px] text-slate-500 font-bold block mt-1">Calculated MOM compound</span>
                </div>
              </div>

              {/* CARD 8: Revenue Growth */}
              <div id="kpi-rev-growth" className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex items-center gap-4 hover:border-[#2874F0] transition-colors">
                <div className="p-3 bg-cyan-500/10 text-cyan-600 rounded-sm shrink-0">
                  <LineChart className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Revenue Growth</p>
                  <p className="text-lg font-black text-slate-900 leading-tight">+{revenueGrowth}%</p>
                  <span className="text-[9px] text-emerald-600 font-bold block mt-1">▲ Exceeding fiscal targets</span>
                </div>
              </div>

              {/* CARD 9: Today's Orders */}
              <div id="kpi-todays-orders" className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex items-center gap-4 hover:border-[#2874F0] transition-colors">
                <div className="p-3 bg-yellow-500/10 text-yellow-600 rounded-sm shrink-0">
                  <Clock className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Today's Orders</p>
                  <p className="text-lg font-black text-slate-900 leading-tight">{todaysOrders} sales</p>
                  <span className="text-[9px] text-blue-600 font-bold block mt-1">● Active logistics queue</span>
                </div>
              </div>

              {/* CARD 10: Low Stock Products */}
              <div id="kpi-low-stock" className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex items-center gap-4 hover:border-[#2874F0] transition-colors">
                <div className="p-3 bg-orange-500/10 text-orange-600 rounded-sm shrink-0">
                  <AlertTriangle className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Low Stock Products</p>
                  <p className={`text-lg font-black leading-tight ${lowStockCount > 0 ? 'text-rose-600' : 'text-slate-950'}`}>{lowStockCount} alert{lowStockCount !== 1 ? 's' : ''}</p>
                  <span className="text-[9px] text-slate-500 font-bold block mt-1">Critical threshold ≤ 5 units</span>
                </div>
              </div>

              {/* CARD 11: Top Selling Product */}
              <div id="kpi-top-selling" className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex items-center gap-4 hover:border-[#2874F0] transition-colors col-span-1 sm:col-span-2 md:col-span-1 lg:col-span-1">
                <div className="p-3 bg-red-500/10 text-red-600 rounded-sm shrink-0">
                  <Award className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Top Selling Product</p>
                  <p className="text-sm font-black text-slate-900 leading-tight truncate" title={topSellingProductText}>{topSellingProductText}</p>
                  <span className="text-[9px] text-slate-500 font-bold block mt-1 truncate">Highest conversion velocity</span>
                </div>
              </div>

              {/* CARD 12: Best Category */}
              <div id="kpi-best-category" className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex items-center gap-4 hover:border-[#2874F0] transition-colors">
                <div className="p-3 bg-teal-500/10 text-teal-600 rounded-sm shrink-0">
                  <Tag className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Best Category</p>
                  <p className="text-lg font-black text-slate-900 leading-tight">{bestCategory}</p>
                  <span className="text-[9px] text-teal-600 font-bold block mt-1">▲ Largest market footprint</span>
                </div>
              </div>

            </div>

            {/* AI Summary Recommendation banner */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-5 rounded-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex gap-3 items-start">
                <span className="p-2.5 rounded-full bg-blue-500/15 text-[#2874F0] shrink-0">
                  <Sparkles className="w-5 h-5 fill-[#2874F0]/10" />
                </span>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] bg-[#2874F0] text-white px-2 py-0.5 rounded-sm font-black uppercase tracking-wider">AI Copilot</span>
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide">Intelligent Predictive Demand Alert</h4>
                  </div>
                  <p className="text-xs text-slate-600 font-medium max-w-2xl leading-relaxed">
                    Mobiles are projected to experience a <strong className="text-[#2874F0]">24% spike in purchase velocity</strong> next week. Current stock level of iPhone 15 Pro Max: <strong className="text-rose-600">24 left</strong>. Our algorithms recommend immediate restocking to prevent ₹3.5 Lakh in lost revenue.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setActiveTab('ai_insights')}
                className="py-2 px-4 bg-[#2874F0] hover:bg-[#1259c3] text-white rounded-sm text-[10px] font-extrabold uppercase tracking-wider whitespace-nowrap shadow cursor-pointer border-none"
              >
                Review Recommendations
              </button>
            </div>

            {/* Graphics Rows */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Sales Curve AreaChart */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4 lg:col-span-2">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-450 flex items-center gap-1.5">
                    <BarChart2 className="w-4.5 h-4.5 text-[#2874F0]" />
                    <span>Monthly Sales & AI Projections (INR)</span>
                  </h4>
                  <span className="text-[9px] bg-blue-50 text-[#2874F0] px-2 py-0.5 rounded-sm font-bold uppercase tracking-wider">Real-time</span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueHistoryData}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2874F0" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#2874F0" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eaeaea" />
                      <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} />
                      <YAxis stroke="#888888" fontSize={10} tickLine={false} />
                      <Tooltip formatter={(v) => formatINR(Number(v))} />
                      <Legend verticalAlign="top" height={36} iconType="circle" />
                      <Area name="Actual Revenue" type="monotone" dataKey="revenue" stroke="#2874F0" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                      <Area name="AI Predicted Forecast" type="monotone" dataKey="forecast" stroke="#ff9f00" strokeDasharray="5 5" fillOpacity={0} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Fulfillment Distribution PieChart */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4 flex flex-col justify-between lg:col-span-1">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-450 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500" />
                    <span>Fulfillment Breakdown</span>
                  </h4>
                  <span className="text-[9px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-sm font-bold uppercase tracking-wider">Orders</span>
                </div>
                <div className="h-56 relative flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={orderFulfillmentData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {orderFulfillmentData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Absolute Center Metric */}
                  <div className="absolute text-center">
                    <p className="text-lg font-black text-slate-900">{totalOrders}</p>
                    <p className="text-[8px] text-slate-400 font-extrabold uppercase">Total Dispatched</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] font-bold text-slate-500 pt-2 border-t border-slate-100">
                  {orderFulfillmentData.map((item, index) => (
                    <div key={item.name} className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }} />
                      <span className="truncate">{item.name}: {item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Category distribution chart */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4 lg:col-span-3">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-450 flex items-center gap-1.5">
                    <Grid className="w-4.5 h-4.5 text-yellow-500" />
                    <span>Sales Demands by Product Verticals</span>
                  </h4>
                  <span className="text-[9px] bg-yellow-50 text-yellow-600 px-2 py-0.5 rounded-sm font-bold uppercase tracking-wider">Categories</span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryDistributionData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eaeaea" />
                      <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} />
                      <YAxis stroke="#888888" fontSize={10} tickLine={false} />
                      <Tooltip formatter={(v) => formatINR(Number(v))} />
                      <Bar name="Sales Total" dataKey="sales" fill="#ff9f00" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* Low stock alerts dashboard */}
            {lowStockItems.length > 0 && (
              <div className="bg-rose-50 border border-rose-100 p-5 rounded-sm space-y-3">
                <div className="flex items-center gap-2 text-rose-600">
                  <AlertTriangle className="w-5 h-5 text-rose-500" />
                  <h4 className="text-xs font-black uppercase tracking-wider">Live Inventory Shortage Warnings ({lowStockItems.length} Products)</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {lowStockItems.map(p => (
                    <div key={p.id} className="bg-white border border-slate-150 p-3.5 rounded-sm flex items-center justify-between shadow-sm text-xs font-bold text-slate-700">
                      <div className="truncate flex-1 pr-2">
                        <p className="text-slate-900 font-bold truncate">{p.name}</p>
                        <span className="text-[10px] text-slate-400 font-semibold">{p.category}</span>
                      </div>
                      <span className="bg-rose-100 text-rose-600 px-2.5 py-1 rounded-sm text-[10px] font-black uppercase shrink-0">
                        {p.stock === 0 ? 'Out of Stock' : `${p.stock} units`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

        {/* =======================================================
            TAB 1.5: INTERACTIVE SALES ANALYTICS
            ======================================================= */}
        {activeTab === 'sales_analytics' && (
          <div className="space-y-6">

            {/* Title Block */}
            <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="text-[10px] text-[#2874F0] font-black uppercase tracking-widest flex items-center gap-1">
                  <BarChart2 className="w-3.5 h-3.5" />
                  Live Executive Dashboard
                </span>
                <h3 className="text-base font-black text-slate-900 leading-tight">Interactive Sales & Market Velocity Analytics</h3>
                <p className="text-xs text-slate-500 font-semibold mt-0.5">
                  Deep intelligence metrics calibrated across real inventory channels, category velocity multipliers, and historical consumer demand.
                </p>
              </div>

              {/* Quick CSV Export */}
              <button
                onClick={() => alert("CSV Export executed successfully! 142 rows of transaction analytics prepared for download.")}
                className="bg-[#2874F0] hover:bg-blue-700 text-white font-extrabold text-[11px] uppercase tracking-wider py-2 px-4 rounded-sm shadow transition-all cursor-pointer border-none flex items-center gap-1.5 shrink-0"
              >
                <FileText className="w-4 h-4" />
                <span>Export Transaction Log</span>
              </button>
            </div>

            {/* Interactive Filters Bar */}
            <div className="bg-white border border-slate-200 p-4 rounded-sm shadow-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
              
              {/* Category Filter */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5 text-[#2874F0]" />
                  <span>Segment Category</span>
                </label>
                <select
                  value={selectedAnalyticsCategory}
                  onChange={(e) => setSelectedAnalyticsCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-2.5 text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#2874F0]"
                >
                  {analyticsCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Brand Filter */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-[#ff9f00]" />
                  <span>Manufacturer Brand</span>
                </label>
                <select
                  value={selectedAnalyticsBrand}
                  onChange={(e) => setSelectedAnalyticsBrand(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-2.5 text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#2874F0]"
                >
                  {analyticsBrands.map(br => (
                    <option key={br} value={br}>{br}</option>
                  ))}
                </select>
              </div>

              {/* Main Timeline Pivot */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Timeframe Aggregation</span>
                </label>
                <div className="grid grid-cols-4 gap-1 bg-slate-50 border border-slate-200 p-1 rounded-sm text-[10px] font-bold">
                  {(['daily', 'weekly', 'monthly', 'yearly'] as const).map(time => (
                    <button
                      key={time}
                      onClick={() => setSelectedTimeframe(time)}
                      className={`py-1 rounded-sm capitalize border-none cursor-pointer transition-all ${
                        selectedTimeframe === time
                          ? 'bg-[#2874F0] text-white font-extrabold shadow-sm'
                          : 'text-slate-500 hover:text-slate-800 bg-transparent'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Controls */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedAnalyticsCategory('All');
                    setSelectedAnalyticsBrand('All');
                    setSelectedTimeframe('monthly');
                  }}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-[11px] uppercase tracking-wider rounded-sm transition-all border border-slate-200 cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>

            </div>

            {/* Secondary Multiplier KPI banner */}
            <div className="bg-blue-50/70 border border-blue-100 p-3.5 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs font-bold text-[#2874F0]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500/10" />
                <span>
                  Active Segment contains <strong>{filteredAnalyticsProducts.length}</strong> of <strong>{products.length}</strong> registered catalog products ({(filterMultiplier * 100).toFixed(0)}% footprint).
                </span>
              </div>
              <span className="text-[10px] bg-[#2874F0] text-white px-2 py-0.5 rounded-sm uppercase tracking-wider">
                Charts are calibrated live
              </span>
            </div>

            {/* =============================================
                ROW A: DAILY & WEEKLY VELOCITY TRENDS
                ============================================= */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* 1. Daily Sales Velocity (Hour-by-hour area chart) */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#2874F0]" />
                    <span>Hourly Daily Sales Velocity</span>
                  </h4>
                  <span className="text-[9px] bg-blue-50 text-[#2874F0] px-2 py-0.5 rounded-sm font-bold uppercase">24-Hour Cycle</span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={dailySalesData}>
                      <defs>
                        <linearGradient id="dailyRevG" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2874F0" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#2874F0" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f3f6" />
                      <XAxis dataKey="hour" stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <Tooltip formatter={(v) => formatINR(Number(v))} />
                      <Legend wrapperStyle={{ fontSize: 9, fontWeight: 'bold' }} />
                      <Area name="Projected Revenue" type="monotone" dataKey="revenue" stroke="#2874F0" strokeWidth={2} fillOpacity={1} fill="url(#dailyRevG)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* 2. Weekly Sales Breakdown (Mon-Sun Bar) */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <BarChart3 className="w-4 h-4 text-emerald-600" />
                    <span>Weekly Revenue Trends (Days)</span>
                  </h4>
                  <span className="text-[9px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-sm font-bold uppercase">Mon-Sun Split</span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklySalesData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f3f6" />
                      <XAxis dataKey="day" stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <Tooltip formatter={(v) => formatINR(Number(v))} />
                      <Legend wrapperStyle={{ fontSize: 9, fontWeight: 'bold' }} />
                      <Bar name="Sales Volume (INR)" dataKey="revenue" fill="#10b981" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* =============================================
                ROW B: MONTHLY & YEARLY HISTORIC TIMELINE
                ============================================= */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* 3. Monthly Performance Curve */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <LucideLineChart className="w-4 h-4 text-[#ff9f00]" />
                    <span>Monthly Fiscal Aggregations</span>
                  </h4>
                  <span className="text-[9px] bg-amber-50 text-amber-600 px-2 py-0.5 rounded-sm font-bold uppercase">Jan-Dec Cycle</span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlySalesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f3f6" vertical={false} />
                      <XAxis dataKey="month" stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <Tooltip formatter={(v) => formatINR(Number(v))} />
                      <Legend wrapperStyle={{ fontSize: 9, fontWeight: 'bold' }} />
                      <Line name="Monthly Gross Revenue" type="monotone" dataKey="revenue" stroke="#ff9f00" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                      <Line name="Net Net Profit" type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* 4. Yearly Timeline Progression (2024-2026 grouped) */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-purple-600" />
                    <span>Year-over-Year Performance Dynamics</span>
                  </h4>
                  <span className="text-[9px] bg-purple-50 text-purple-600 px-2 py-0.5 rounded-sm font-bold uppercase">Historic Overview</span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={yearlySalesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f3f6" vertical={false} />
                      <XAxis dataKey="year" stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <Tooltip formatter={(v) => formatINR(Number(v))} />
                      <Legend wrapperStyle={{ fontSize: 9, fontWeight: 'bold' }} />
                      <Bar name="Annual Gross Sales" dataKey="revenue" fill="#8b5cf6" radius={[3, 3, 0, 0]} />
                      <Bar name="Annual Cash Profit" dataKey="profit" fill="#06b6d4" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* =============================================
                ROW C: REVENUE TRENDS VS TARGETS & CATEGORY FOOTPRINT
                ============================================= */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* 5. Revenue Trend Vs Target */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4 lg:col-span-2">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-[#2874F0]" />
                    <span>Revenue Tracking vs High-Target Projections</span>
                  </h4>
                  <span className="text-[9px] bg-blue-50 text-[#2874F0] px-2 py-0.5 rounded-sm font-bold uppercase">Cumulative Weeks</span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={revenueTrendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f3f6" vertical={false} />
                      <XAxis dataKey="period" stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <Tooltip formatter={(v) => formatINR(Number(v))} />
                      <Legend wrapperStyle={{ fontSize: 9, fontWeight: 'bold' }} />
                      <Line name="Actual Logged Revenue" type="monotone" dataKey="revenue" stroke="#2874F0" strokeWidth={3} dot={{ r: 4 }} />
                      <Line name="Target Floor Baseline" type="monotone" dataKey="target" stroke="#ec4899" strokeWidth={1.5} strokeDasharray="3 3" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* 6. Sales by Category (Share distribution) */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4 flex flex-col justify-between lg:col-span-1">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Grid className="w-4 h-4 text-teal-600" />
                    <span>Sales Category Share</span>
                  </h4>
                  <span className="text-[9px] bg-teal-50 text-teal-600 px-2 py-0.5 rounded-sm font-bold uppercase">Volume %</span>
                </div>
                
                {salesByCategoryData.length === 0 ? (
                  <p className="text-center text-xs text-slate-400 font-semibold my-12">No category data matching active filter.</p>
                ) : (
                  <>
                    <div className="h-44 relative flex items-center justify-center">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={salesByCategoryData}
                            cx="50%"
                            cy="50%"
                            innerRadius={45}
                            outerRadius={65}
                            paddingAngle={4}
                            dataKey="value"
                          >
                            {salesByCategoryData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(v) => formatINR(Number(v))} />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="absolute text-center">
                        <p className="text-[9px] text-slate-400 font-extrabold uppercase">Total Share</p>
                        <p className="text-xs font-black text-slate-900">100% Raw</p>
                      </div>
                    </div>
                    
                    <div className="space-y-1.5 text-[10px] font-bold text-slate-500 pt-3 border-t border-slate-100">
                      {salesByCategoryData.map((item, index) => (
                        <div key={item.name} className="flex justify-between items-center">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }} />
                            <span className="text-slate-700">{item.name}</span>
                          </div>
                          <span>{formatINR(item.value)}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

            </div>

            {/* =============================================
                ROW D: BRAND LEADERBOARDS & DETAILED RADAR
                ============================================= */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* 7. Sales by Brand (Horizontal bar list) */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span>Brand Gross Revenue Leaderboard</span>
                  </h4>
                  <span className="text-[9px] bg-amber-50 text-amber-600 px-2 py-0.5 rounded-sm font-bold uppercase">Dynamic Manufacturers</span>
                </div>
                
                {salesByBrandData.length === 0 ? (
                  <p className="text-center text-xs text-slate-400 font-semibold py-12">No active brand matching filter.</p>
                ) : (
                  <div className="space-y-4 pt-1">
                    {salesByBrandData.map((brand, index) => {
                      const maxRevenue = Math.max(...salesByBrandData.map(b => b.revenue));
                      const percentageWidth = maxRevenue > 0 ? (brand.revenue / maxRevenue) * 100 : 0;
                      return (
                        <div key={brand.name} className="space-y-1">
                          <div className="flex justify-between items-center text-xs font-bold">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] bg-slate-100 text-slate-600 w-4.5 h-4.5 rounded-full flex items-center justify-center font-black">{index + 1}</span>
                              <span className="text-slate-800">{brand.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-slate-400 text-[10px] font-semibold">{brand.volume} units sold</span>
                              <span className="text-slate-900">{formatINR(brand.revenue)}</span>
                            </div>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div
                              className="bg-[#2874F0] h-full rounded-full transition-all duration-500"
                              style={{ width: `${percentageWidth}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 11. Top Categories Multi-Dimensional Radar */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Grid className="w-4 h-4 text-purple-600" />
                    <span>Category Segment Efficiency Analysis</span>
                  </h4>
                  <span className="text-[9px] bg-purple-50 text-purple-600 px-2 py-0.5 rounded-sm font-bold uppercase">Radar Metrics</span>
                </div>
                <div className="h-64 flex justify-center items-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="75%" data={topCategoriesDetailedData}>
                      <PolarGrid stroke="#e2e8f0" />
                      <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fontWeight: 'bold', fill: '#475569' }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 8 }} />
                      <Radar name="Profit Margin (%)" dataKey="margin" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                      <Radar name="Conversion Efficiency" dataKey="efficiency" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.25} />
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: 9, fontWeight: 'bold' }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* =============================================
                ROW E: PRODUCT REVENUE CONTRIBUTION BAR
                ============================================= */}
            <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-[#2874F0]" />
                  <span>10. Individual Product Revenue Contributions</span>
                </h4>
                <span className="text-[9px] bg-blue-50 text-[#2874F0] px-2 py-0.5 rounded-sm font-bold uppercase">Top performers</span>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={productRevenueData} barSize={25}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f3f6" vertical={false} />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={8} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                    <Tooltip formatter={(v) => formatINR(Number(v))} />
                    <Legend wrapperStyle={{ fontSize: 9, fontWeight: 'bold' }} />
                    <Bar name="Product Sales Revenue (INR)" dataKey="revenue" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* =============================================
                ROW F: TOP VS LEAST SELLING PRODUCTS COMPARATIVE PANEL
                ============================================= */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* 8. Top Selling Products (Velocity list) */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-emerald-600 flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-emerald-500 fill-emerald-500/15" />
                    <span>Top Selling Store Products</span>
                  </h4>
                  <span className="text-[9px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-sm font-bold uppercase">Highest Velocity</span>
                </div>

                {topPerformingProducts.length === 0 ? (
                  <p className="text-center text-xs text-slate-400 font-semibold py-12">No active products match criteria.</p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {topPerformingProducts.map((prod) => (
                      <div key={`top-${prod.id}`} className="py-3 flex items-center gap-3">
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="w-10 h-10 object-contain bg-slate-50 border border-slate-100 rounded-sm"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start gap-2">
                            <h5 className="text-xs font-extrabold text-slate-900 truncate">{prod.brand} {prod.name}</h5>
                            <span className="text-xs font-black text-slate-950 shrink-0">{formatINR(prod.discountPrice)}</span>
                          </div>
                          <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold mt-1">
                            <span>{prod.category}</span>
                            <span className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-xs font-black">
                              {prod.salesCount} sold this month (★ {prod.rating || 4.5})
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 9. Least Selling Products (Risk calibration list) */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-rose-600 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-500" />
                    <span>Least Selling Products (Slow Movers)</span>
                  </h4>
                  <span className="text-[9px] bg-rose-50 text-rose-600 px-2 py-0.5 rounded-sm font-bold uppercase">Risk calibration</span>
                </div>

                {leastPerformingProducts.length === 0 ? (
                  <p className="text-center text-xs text-slate-400 font-semibold py-12">No active products match criteria.</p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {leastPerformingProducts.map((prod) => (
                      <div key={`least-${prod.id}`} className="py-3 flex items-center gap-3">
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="w-10 h-10 object-contain bg-slate-50 border border-slate-100 rounded-sm"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start gap-2">
                            <h5 className="text-xs font-extrabold text-slate-900 truncate">{prod.brand} {prod.name}</h5>
                            <span className="text-xs font-black text-slate-950 shrink-0">{formatINR(prod.discountPrice)}</span>
                          </div>
                          <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold mt-1">
                            <span>Stock: {prod.stock} left</span>
                            <div className="flex items-center gap-1.5">
                              <span className="text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded-xs font-black">
                                Only {prod.salesCount} sold (★ {prod.rating || 3.8})
                              </span>
                              <button
                                onClick={() => handleOpenEditModal(prod)}
                                className="text-[9px] bg-[#2874F0] text-white py-0.5 px-1.5 rounded-xs border-none font-bold cursor-pointer hover:bg-blue-600 transition-colors"
                              >
                                Edit Price
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* =============================================
                ROW G: 12. SALES TIMING HEATMAP GRID
                ============================================= */}
            <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#2874F0]" />
                    <span>Peak Customer Shopping Matrix (Daily vs Hourly Heatmap)</span>
                  </h4>
                  <p className="text-[10px] text-slate-400 font-bold">
                    Hover over any cell block to check real-time order concentration logs. Saturday and Sundays show elevated velocities.
                  </p>
                </div>
                <span className="text-[9px] bg-blue-50 text-[#2874F0] px-2 py-0.5 rounded-sm font-bold uppercase">Grid Analysis</span>
              </div>

              {/* Heatmap Grid Wrapper */}
              <div className="overflow-x-auto pt-1">
                <div className="min-w-[640px] space-y-2">
                  
                  {/* Grid Header Days */}
                  <div className="grid grid-cols-8 gap-2 text-center text-[9px] font-black text-slate-450 uppercase tracking-wider">
                    <div className="text-left font-extrabold text-slate-400">Shift Hours</div>
                    {heatmapDays.map(day => (
                      <div key={day} className="py-1 bg-slate-50 rounded-sm border border-slate-100">{day}</div>
                    ))}
                  </div>

                  {/* Heatmap Rows */}
                  {heatmapHours.map(hour => (
                    <div key={hour.id} className="grid grid-cols-8 gap-2 items-center">
                      
                      {/* Left Column Hour Label */}
                      <div className="text-[10px] font-black text-slate-800 pr-1 text-left leading-tight truncate" title={hour.label}>
                        {hour.label}
                      </div>

                      {/* Mon-Sun Cell block values */}
                      {heatmapDays.map(day => {
                        const score = getHeatmapIntensity(day, hour.id);
                        
                        // Pick background shade depending on score
                        let bgClass = "bg-blue-50/50 text-slate-400 border-slate-100/50";
                        if (score > 40) bgClass = "bg-blue-600 text-white border-blue-700 shadow-sm";
                        else if (score > 30) bgClass = "bg-blue-400 text-white border-blue-500";
                        else if (score > 20) bgClass = "bg-blue-200 text-blue-800 border-blue-300";
                        else if (score > 10) bgClass = "bg-blue-100 text-blue-700 border-blue-200";

                        return (
                          <div
                            key={day}
                            onMouseEnter={() => setHoveredHeatmapCell({ day, hour: hour.label, sales: score })}
                            onMouseLeave={() => setHoveredHeatmapCell(null)}
                            className={`py-3.5 rounded-sm border text-center text-xs font-black uppercase tracking-wider cursor-crosshair transition-all duration-250 transform hover:scale-[1.03] ${bgClass}`}
                          >
                            {score}
                          </div>
                        );
                      })}

                    </div>
                  ))}

                </div>
              </div>

              {/* Live status bar for hovered cell */}
              <div className="bg-slate-50 border border-slate-150 p-3 rounded-sm flex items-center justify-between text-xs font-bold text-slate-600">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#2874F0]" />
                  <span>Interactive HUD Tracker:</span>
                  {hoveredHeatmapCell ? (
                    <span className="text-slate-900">
                      <strong>{hoveredHeatmapCell.day}</strong> at <strong>{hoveredHeatmapCell.hour}</strong> generated <strong className="text-[#2874F0]">{hoveredHeatmapCell.sales} units</strong>.
                    </span>
                  ) : (
                    <span className="text-slate-400 font-semibold">Hover over any matrix block above to read load coefficients.</span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-[10px] font-black uppercase">
                  <div className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-blue-50 border border-slate-200" /> <span>Low</span></div>
                  <div className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-blue-100" /> <span>Moderate</span></div>
                  <div className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-blue-400" /> <span>High Peak</span></div>
                  <div className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-blue-600" /> <span>Max Load</span></div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* =======================================================
            TAB 1.6: DETAILED PRODUCT ANALYTICS
            ======================================================= */}
        {activeTab === 'product_analytics' && (
          <div className="space-y-6">

            {/* Title Banner */}
            <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="text-[10px] text-[#2874F0] font-black uppercase tracking-widest flex items-center gap-1">
                  <Package className="w-3.5 h-3.5" />
                  Inventory & Catalog Intelligence
                </span>
                <h3 className="text-base font-black text-slate-900 leading-tight">Catalog Intelligence & Product Analytics</h3>
                <p className="text-xs text-slate-500 font-semibold mt-0.5">
                  Analyze dynamic ratings distributions, category market shares, brand margins, and execute inventory re-stock controls.
                </p>
              </div>

              {/* Reset Catalog Statistics */}
              <button
                onClick={() => alert("Re-syncing product analytics data with database warehouse cache...")}
                className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-extrabold text-[11px] uppercase tracking-wider py-2 px-4 rounded-sm shadow-sm transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#2874F0]" />
                <span>Re-sync Cache</span>
              </button>
            </div>

            {/* Inventory Status Dashboard Grid */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              
              {/* Stat 1: Total Catalog Items */}
              <div className="bg-white border border-slate-200 p-4 rounded-sm shadow-sm hover:border-[#2874F0] transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Total Products</span>
                  <div className="p-1 bg-blue-50 text-[#2874F0] rounded-xs"><Package className="w-4 h-4" /></div>
                </div>
                <p className="text-xl font-black text-slate-900 mt-2">{totalCatalogCount}</p>
                <span className="text-[9px] text-emerald-600 font-bold flex items-center gap-0.5 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>100% catalog coverage</span>
                </span>
              </div>

              {/* Stat 2: Total Stock Units */}
              <div className="bg-white border border-slate-200 p-4 rounded-sm shadow-sm hover:border-emerald-500 transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Total Stock Units</span>
                  <div className="p-1 bg-emerald-50 text-emerald-600 rounded-xs"><Layers className="w-4 h-4" /></div>
                </div>
                <p className="text-xl font-black text-slate-900 mt-2">{totalStockUnits}</p>
                <span className="text-[9px] text-slate-400 font-bold flex items-center gap-0.5 mt-1">
                  <span>Units in warehouse</span>
                </span>
              </div>

              {/* Stat 3: Estimated Asset Value */}
              <div className="bg-white border border-slate-200 p-4 rounded-sm shadow-sm hover:border-amber-500 transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Asset Valuation</span>
                  <div className="p-1 bg-amber-50 text-amber-500 rounded-xs"><IndianRupee className="w-4 h-4" /></div>
                </div>
                <p className="text-xl font-black text-slate-900 mt-2 truncate">{formatINR(totalAssetValue)}</p>
                <span className="text-[9px] text-amber-600 font-bold flex items-center gap-0.5 mt-1">
                  <span>Valued at discount price</span>
                </span>
              </div>

              {/* Stat 4: Out of Stock */}
              <div className="bg-white border border-slate-200 p-4 rounded-sm shadow-sm hover:border-rose-500 transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Out of Stock</span>
                  <div className={`p-1 rounded-xs ${outOfStockCount > 0 ? 'bg-rose-50 text-rose-600 animate-bounce' : 'bg-slate-50 text-slate-450'}`}>
                    <AlertTriangle className="w-4 h-4 animate-pulse" />
                  </div>
                </div>
                <p className={`text-xl font-black mt-2 ${outOfStockCount > 0 ? 'text-rose-600' : 'text-slate-900'}`}>{outOfStockCount}</p>
                <span className={`text-[9px] font-bold flex items-center gap-0.5 mt-1 ${outOfStockCount > 0 ? 'text-rose-500' : 'text-slate-400'}`}>
                  <span>Requires instant action</span>
                </span>
              </div>

              {/* Stat 5: Low Stock */}
              <div className="bg-white border border-slate-200 p-4 rounded-sm shadow-sm hover:border-amber-600 transition-all col-span-2 md:col-span-1">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Low Stock alerts</span>
                  <div className="p-1 bg-amber-50 text-amber-600 rounded-xs"><AlertTriangle className="w-4 h-4" /></div>
                </div>
                <p className="text-xl font-black text-slate-900 mt-2">{lowStockAlertCount}</p>
                <span className="text-[9px] text-amber-500 font-bold flex items-center gap-0.5 mt-1">
                  <span>Stock level ≤ 5 units</span>
                </span>
              </div>

            </div>

            {/* =======================================================
                ROW 1: PRODUCT PERFORMANCE & REVENUE CONTRIBUTIONS
                ======================================================= */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Recharts Product Revenue Share */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4 lg:col-span-2">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <BarChart3 className="w-4 h-4 text-[#2874F0]" />
                    <span>Product Revenue Performance Index</span>
                  </h4>
                  <span className="text-[9px] bg-blue-50 text-[#2874F0] px-2 py-0.5 rounded-sm font-bold uppercase">Estimated Retail Contribution</span>
                </div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={productPerformance.slice(0, 10).map(p => ({
                        name: p.name.length > 15 ? p.name.substring(0, 13) + '...' : p.name,
                        revenue: p.revenue,
                        salesCount: p.salesCount
                      }))}
                      margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f3f6" vertical={false} />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <Tooltip formatter={(v) => formatINR(Number(v))} />
                      <Legend wrapperStyle={{ fontSize: 9, fontWeight: 'bold' }} />
                      <Bar name="Est. Revenue (INR)" dataKey="revenue" fill="#2874F0" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Right Column: Performance Highlights */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4 lg:col-span-1 flex flex-col justify-between">
                <div className="border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500/10" />
                    <span>Performance Leaders</span>
                  </h4>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Top performing assets driving active cash flow margins.</p>
                </div>

                <div className="space-y-3.5 flex-1 pt-2">
                  {productPerformance.slice(0, 4).map((p, index) => (
                    <div key={p.id} className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-700">
                        {index + 1}
                      </div>
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-9 h-9 object-contain bg-slate-50 border border-slate-100 p-0.5 rounded-sm"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-800 truncate leading-tight">{p.name}</p>
                        <p className="text-[10px] text-[#2874F0] font-black">{formatINR(p.revenue)} <span className="text-slate-400 font-semibold">({p.salesCount} units)</span></p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 bg-slate-50 p-2.5 rounded-xs mt-2 text-[10px] font-bold text-slate-500 flex justify-between items-center">
                  <span>Overall Top Contributor:</span>
                  <span className="text-slate-900 font-black">{productPerformance[0]?.brand} ({productPerformance[0]?.category})</span>
                </div>
              </div>

            </div>

            {/* =======================================================
                ROW 2: BRAND & CATEGORY PERFORMANCE LEADERBOARDS
                ======================================================= */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Brand Performance Table */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-[#ff9f00]" />
                    <span>Brand Performance Metrics Matrix</span>
                  </h4>
                  <span className="text-[9px] bg-amber-50 text-amber-600 px-2 py-0.5 rounded-sm font-bold uppercase">Corporate Leaders</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-400 font-extrabold uppercase tracking-wider text-[9px]">
                        <th className="py-2">Brand Name</th>
                        <th className="py-2 text-center">Catalog Vol</th>
                        <th className="py-2 text-center">Avg Rating</th>
                        <th className="py-2 text-center">Avg Discount</th>
                        <th className="py-2 text-right">Est. Sales Value</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-bold text-slate-650">
                      {brandPerformance.map(b => (
                        <tr key={b.name} className="hover:bg-slate-50/50">
                          <td className="py-2.5 font-extrabold text-slate-800">{b.name}</td>
                          <td className="py-2.5 text-center">{b.productCount} SKUs</td>
                          <td className="py-2.5 text-center text-amber-500">★ {b.avgRating}</td>
                          <td className="py-2.5 text-center text-indigo-600">{b.avgDiscount}% Off</td>
                          <td className="py-2.5 text-right text-slate-900 font-black">{formatINR(b.revenue)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Category Performance Table */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Grid className="w-4 h-4 text-emerald-600" />
                    <span>Category Market share & Revenue Yield</span>
                  </h4>
                  <span className="text-[9px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-sm font-bold uppercase">Category Segments</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-400 font-extrabold uppercase tracking-wider text-[9px]">
                        <th className="py-2">Category</th>
                        <th className="py-2 text-center">SKU Count</th>
                        <th className="py-2 text-center">Avg Rating</th>
                        <th className="py-2 text-center">Yield Share</th>
                        <th className="py-2 text-right">Est. Revenue</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-bold text-slate-650">
                      {categoryPerformance.map(c => (
                        <tr key={c.name} className="hover:bg-slate-50/50">
                          <td className="py-2.5 font-extrabold text-slate-800">{c.name}</td>
                          <td className="py-2.5 text-center">{c.productCount} active</td>
                          <td className="py-2.5 text-center text-amber-500">★ {c.avgRating}</td>
                          <td className="py-2.5 text-center">
                            <span className="text-[10px] bg-blue-50 text-[#2874F0] px-1.5 py-0.5 rounded-sm font-black">{c.share}%</span>
                          </td>
                          <td className="py-2.5 text-right text-slate-900 font-black">{formatINR(c.revenue)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            {/* =======================================================
                ROW 3: DISCOUNT ANALYSIS & PRODUCT RATINGS DISTRIBUTION
                ======================================================= */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Discount Analysis: Bar Chart */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Percent className="w-4 h-4 text-indigo-600" />
                    <span>Price Markdown Velocity Analysis</span>
                  </h4>
                  <span className="text-[9px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-sm font-bold uppercase">Discount brackets</span>
                </div>
                <p className="text-[10px] text-slate-400 font-bold">
                  Observe how average monthly product unit sales fluctuate based on specific catalog discount tiers.
                </p>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={discountAnalysis} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f3f6" vertical={false} />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: 9, fontWeight: 'bold' }} />
                      <Bar name="Average Units Sold" dataKey="avgSales" fill="#818cf8" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Product Ratings Distribution: Bar list */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4 flex flex-col justify-between">
                <div className="border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-yellow-500" />
                    <span>Customer Satisfaction Ratings Spread</span>
                  </h4>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Categorization of overall catalog assets into customer-sentiment bands.</p>
                </div>

                <div className="space-y-4 flex-1 pt-2">
                  {ratingsDistribution.map((bracket, index) => {
                    const totalCounts = ratingsDistribution.reduce((s, b) => s + b.count, 0) || 1;
                    const percentWidth = (bracket.count / totalCounts) * 100;
                    
                    // Distinct bar colors
                    let barColor = "bg-[#2874F0]";
                    if (index === 1) barColor = "bg-emerald-500";
                    else if (index === 2) barColor = "bg-amber-400";
                    else if (index === 3) barColor = "bg-rose-500";

                    return (
                      <div key={bracket.name} className="space-y-1">
                        <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                          <span>{bracket.name}</span>
                          <span>{bracket.count} Products ({percentWidth.toFixed(0)}%)</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div
                            className={`${barColor} h-full rounded-full transition-all duration-500`}
                            style={{ width: `${percentWidth}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-amber-50 border border-amber-100 p-2.5 rounded-sm text-[10px] font-bold text-amber-700 mt-2 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Products rated under ★3.5 should be reviewed or targeted with exclusive campaigns.</span>
                </div>
              </div>

            </div>

            {/* =======================================================
                ROW 4: OPERATIONAL STOCK CONTROL PANELS (INVENTORY CONTROL)
                ======================================================= */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Low Stock Watchlist (Stock 1 to 5) */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-amber-600 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Low Stock Watchlist (Action Required)</span>
                  </h4>
                  <span className="text-[9px] bg-amber-50 text-amber-600 px-2 py-0.5 rounded-sm font-bold uppercase">Threshold ≤ 5</span>
                </div>

                {lowStockProducts.length === 0 ? (
                  <p className="text-center text-xs text-slate-400 font-semibold py-12">All active products have robust stock reserves. Good job!</p>
                ) : (
                  <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto pr-1">
                    {lowStockProducts.map(p => (
                      <div key={`low-${p.id}`} className="py-3.5 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="w-9 h-9 object-contain bg-slate-50 border border-slate-100 rounded-sm shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="min-w-0">
                            <h5 className="text-xs font-extrabold text-slate-900 truncate">{p.brand} {p.name}</h5>
                            <span className="text-[10px] text-slate-400 font-bold">{p.category} • </span>
                            <span className="text-rose-600 font-extrabold text-[10px] bg-rose-50 px-1 py-0.2 rounded-xs">
                              {p.stock} units left
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleQuickRestock(p.id, p.stock)}
                          className="bg-[#2874F0] hover:bg-blue-700 text-white font-extrabold text-[10px] uppercase tracking-wider py-1.5 px-3 rounded-sm shadow-sm transition-all border-none cursor-pointer flex items-center gap-1 hover:scale-105"
                        >
                          <PlusCircle className="w-3.5 h-3.5" />
                          <span>Restock +25</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Out of Stock Recovery (Stock === 0) */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-rose-600 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Out of Stock Products (Lost Sales Risk)</span>
                  </h4>
                  <span className="text-[9px] bg-rose-50 text-rose-600 px-2 py-0.5 rounded-sm font-bold uppercase">Immediate Recovery</span>
                </div>

                {outOfStockProducts.length === 0 ? (
                  <p className="text-center text-xs text-slate-400 font-semibold py-12">No products are out of stock. Operational flows pristine.</p>
                ) : (
                  <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto pr-1">
                    {outOfStockProducts.map(p => (
                      <div key={`out-${p.id}`} className="py-3.5 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="w-9 h-9 object-contain bg-slate-50 border border-slate-100 rounded-sm grayscale shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="min-w-0">
                            <h5 className="text-xs font-extrabold text-slate-900 truncate">{p.brand} {p.name}</h5>
                            <span className="text-[10px] text-slate-400 font-bold">{p.category} • </span>
                            <span className="text-rose-600 font-black text-[10px] uppercase bg-rose-50 px-1.5 py-0.5 rounded-xs tracking-wider">
                              Sold Out
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleQuickRestock(p.id, p.stock)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[10px] uppercase tracking-wider py-1.5 px-3 rounded-sm shadow-sm transition-all border-none cursor-pointer flex items-center gap-1 hover:scale-105 animate-pulse"
                        >
                          <PlusCircle className="w-3.5 h-3.5" />
                          <span>Supply +25</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* =======================================================
                ROW 5: FAST VS SLOW MOVING INVENTORY CORRELATION
                ======================================================= */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Fast Moving Inventory */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-emerald-600 flex items-center gap-1.5">
                    <Flame className="w-4 h-4" />
                    <span>Fast-Moving Inventory (High Velocity)</span>
                  </h4>
                  <span className="text-[9px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-sm font-bold uppercase">Peak turnover</span>
                </div>

                <div className="divide-y divide-slate-100">
                  {fastMovingProducts.map(p => (
                    <div key={`fast-${p.id}`} className="py-3 flex items-center gap-3">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-10 h-10 object-contain bg-slate-50 border border-slate-100 p-0.5 rounded-sm shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-1">
                          <h5 className="text-xs font-black text-slate-800 truncate">{p.brand} {p.name}</h5>
                          <span className="text-xs font-black text-slate-900 shrink-0">{formatINR(p.discountPrice)}</span>
                        </div>
                        <div className="flex justify-between items-center mt-1 text-[10px]">
                          <span className="text-slate-400 font-semibold">{p.category} • Rating: ★ {p.rating}</span>
                          <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-xs font-black">
                            {p.salesCount} units sold this cycle
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slow Moving Inventory Recovery */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-[#ff9f00] flex items-center gap-1.5">
                    <TrendingDown className="w-4 h-4" />
                    <span>Slow-Moving Assets (Promotions Recommended)</span>
                  </h4>
                  <span className="text-[9px] bg-amber-50 text-amber-600 px-2 py-0.5 rounded-sm font-bold uppercase">Low Turnover</span>
                </div>

                <div className="divide-y divide-slate-100">
                  {slowMovingProducts.map(p => (
                    <div key={`slow-${p.id}`} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-10 h-10 object-contain bg-slate-50 border border-slate-100 p-0.5 rounded-sm shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0">
                          <h5 className="text-xs font-black text-slate-800 truncate">{p.brand} {p.name}</h5>
                          <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                            Stock: {p.stock} units • {p.salesCount} units sold
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => handlePromoteProduct(p)}
                        className="bg-white hover:bg-slate-50 text-[#2874F0] border border-[#2874F0] font-black text-[9px] uppercase tracking-wider py-1.5 px-3 rounded-sm shadow-sm transition-all cursor-pointer shrink-0 hover:scale-105"
                        title="Add 10% Extra Discount to accelerate turnover"
                      >
                        ⚡ Promote (+10% Off)
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* =======================================================
            TAB 2: AI ANALYTICS & INTELLIGENCE DASHBOARD
            ======================================================= */}
        {activeTab === 'ai_insights' && (
          <div className="space-y-6">
            
            {/* Title Banner */}
            <div className="bg-slate-900 text-white p-6 rounded-sm shadow-md border border-slate-800 relative overflow-hidden">
              <div className="absolute right-0 top-0 opacity-10 pointer-events-none -translate-y-1/4 translate-x-1/4">
                <Brain className="w-96 h-96 text-[#2874F0]" />
              </div>
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <span className="text-[10px] text-[#2874F0] font-black uppercase tracking-widest flex items-center gap-1.5 mb-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400/20" />
                    SmartCart Neural Operations Hub
                  </span>
                  <h3 className="text-xl font-black text-white leading-tight">Advanced Retail AI Analytics & Insights</h3>
                  <p className="text-xs text-slate-400 max-w-2xl font-medium mt-1">
                    Harnessing deep machine learning pipelines to synthesize store transactional logs. Experience future sales projections, categories demand forecasting, automated recommendation vectors, and inventory out-of-stock preventions.
                  </p>
                </div>
                <div className="bg-slate-800/80 border border-slate-700/50 px-4 py-2.5 rounded-sm shrink-0 flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <div className="text-left">
                    <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wide">Model Pipeline</p>
                    <p className="text-xs font-black text-white">Gemini-Pro-Retail v4.2</p>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Module Sub-navigation tabs */}
            <div className="flex border-b border-slate-200 bg-white p-1 rounded-sm shadow-xs overflow-x-auto gap-1">
              {[
                { id: 'insights_trends', label: '🧠 Strategic Insights & Trends', desc: 'Real-time anomalies & search interest' },
                { id: 'sales_growth', label: '📈 Sales & Growth Projections', desc: 'Interactive simulation & actual vs forecasted' },
                { id: 'demand_inventory', label: '📋 Demand & Stock Forecast', desc: 'Category demand index & depletion velocities' },
                { id: 'recommendation_engine', label: '🔌 Smart Recommendation Engine', desc: 'Association rules & bundle builder' }
              ].map(sub => (
                <button
                  key={sub.id}
                  onClick={() => setAiSubTab(sub.id as any)}
                  className={`flex-1 text-left px-4 py-3 rounded-sm transition-all cursor-pointer border-none min-w-[200px] ${
                    aiSubTab === sub.id
                      ? 'bg-slate-50 border-b-2 border-b-[#2874F0] shadow-xs'
                      : 'hover:bg-slate-50/50'
                  }`}
                >
                  <p className={`text-xs font-black ${aiSubTab === sub.id ? 'text-[#2874F0]' : 'text-slate-800'}`}>
                    {sub.label}
                  </p>
                  <p className="text-[9px] text-slate-400 font-bold mt-0.5 truncate">{sub.desc}</p>
                </button>
              ))}
            </div>

            {/* SUBTAB 1: STRATEGIC INSIGHTS & TRENDS */}
            {aiSubTab === 'insights_trends' && (
              <div className="space-y-6">
                
                {/* Section title */}
                <div className="flex justify-between items-center bg-white p-4 border border-slate-200 rounded-sm shadow-xs">
                  <div>
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">Dynamic Strategic Insights Panel</h4>
                    <p className="text-[10px] text-slate-500 font-bold mt-0.5">Automated diagnostic anomalies synthesized from real-time sales curves and shopping carts activity.</p>
                  </div>
                  <span className="text-[10px] bg-blue-50 text-[#2874F0] px-2.5 py-1 rounded-sm font-black uppercase tracking-wider border border-blue-100">5 Anomalies Found</span>
                </div>

                {/* Insight cards grid (THE 5 CORE CARDS REQUESTED BY USER) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  
                  {/* Card 1: Future Sales Prediction Insight */}
                  <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm hover:border-[#2874F0] transition-all flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute right-0 top-0 p-3 opacity-10">
                      <TrendingUp className="w-16 h-16 text-emerald-500" />
                    </div>
                    <div className="space-y-3 relative z-10">
                      <div className="flex justify-between items-center">
                        <span className="bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase px-2.5 py-1 rounded-sm tracking-wider border border-emerald-100 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          Growth Alert
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">Confidence: 94.2%</span>
                      </div>
                      <h5 className="text-sm font-black text-slate-900 leading-snug">Sales are expected to increase next month.</h5>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">
                        Macroeconomic retail indicators, localized festive seasonality, and search-volume spikes project a <strong>+18.5% sales expansion</strong> across our catalog next month.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 mt-4 flex justify-between items-center text-[10px] font-bold text-slate-400">
                      <span>METRIC: +1.8x velocity</span>
                      <button onClick={() => setAiSubTab('sales_growth')} className="text-[#2874F0] hover:underline uppercase tracking-wider text-[9px] font-extrabold bg-transparent border-none cursor-pointer flex items-center gap-0.5">
                        Simulate Forecast <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Card 2: Highest Revenue generating category */}
                  <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm hover:border-[#2874F0] transition-all flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute right-0 top-0 p-3 opacity-10">
                      <Laptop className="w-16 h-16 text-[#2874F0]" />
                    </div>
                    <div className="space-y-3 relative z-10">
                      <div className="flex justify-between items-center">
                        <span className="bg-blue-50 text-[#2874F0] text-[9px] font-black uppercase px-2.5 py-1 rounded-sm tracking-wider border border-blue-100 flex items-center gap-1">
                          <Laptop className="w-3 h-3" />
                          Revenue Leader
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">Confidence: 98.5%</span>
                      </div>
                      <h5 className="text-sm font-black text-slate-900 leading-snug">Laptops are the highest revenue generating category.</h5>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">
                        Laptops contributed <strong>32.5% of total store revenue</strong> this quarter, driven by MacBook Air and enterprise workstation upgrades. Margins remain stable.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 mt-4 flex justify-between items-center text-[10px] font-bold text-slate-400">
                      <span>SHARE: 32.5% of gross value</span>
                      <button onClick={() => setAiSubTab('insights_trends')} className="text-[#2874F0] hover:underline uppercase tracking-wider text-[9px] font-extrabold bg-transparent border-none cursor-pointer flex items-center gap-0.5">
                        Deep Dive <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Card 3: Cross-sell attachment */}
                  <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm hover:border-[#2874F0] transition-all flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute right-0 top-0 p-3 opacity-10">
                      <Zap className="w-16 h-16 text-violet-500" />
                    </div>
                    <div className="space-y-3 relative z-10">
                      <div className="flex justify-between items-center">
                        <span className="bg-violet-50 text-violet-600 text-[9px] font-black uppercase px-2.5 py-1 rounded-sm tracking-wider border border-violet-100 flex items-center gap-1">
                          <Zap className="w-3 h-3" />
                          Cross-Sell Affinity
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">Confidence: 87.1%</span>
                      </div>
                      <h5 className="text-sm font-black text-slate-900 leading-snug">Customers purchasing smartphones frequently purchase wireless earbuds.</h5>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">
                        Association mining discovered a <strong>42% cart overlap</strong>. Prompting wireless earbuds as a post-addition pop-up increases attachment rate by <strong>14.5%</strong>.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 mt-4 flex justify-between items-center text-[10px] font-bold text-slate-400">
                      <span>LIFT INDEX: 2.4x</span>
                      <button onClick={() => setAiSubTab('recommendation_engine')} className="text-[#2874F0] hover:underline uppercase tracking-wider text-[9px] font-extrabold bg-transparent border-none cursor-pointer flex items-center gap-0.5">
                        Configure Rules <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Card 4: Profitability Winner */}
                  <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm hover:border-[#2874F0] transition-all flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute right-0 top-0 p-3 opacity-10">
                      <Award className="w-16 h-16 text-amber-500" />
                    </div>
                    <div className="space-y-3 relative z-10">
                      <div className="flex justify-between items-center">
                        <span className="bg-amber-50 text-amber-600 text-[9px] font-black uppercase px-2.5 py-1 rounded-sm tracking-wider border border-amber-100 flex items-center gap-1">
                          <Award className="w-3 h-3" />
                          Profitability Maxima
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">Confidence: 95.3%</span>
                      </div>
                      <h5 className="text-sm font-black text-slate-900 leading-snug">Apple products generated maximum profit this month.</h5>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">
                        Apple accessories and hardware yielded a premium <strong>42.8% gross margin contribution</strong>, outpacing competitors. We suggest highlighting them in banners.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 mt-4 flex justify-between items-center text-[10px] font-bold text-slate-400">
                      <span>MARGIN: 42.8% Average</span>
                      <button onClick={() => alert("Highlighting Apple products across front store banners...")} className="text-[#2874F0] hover:underline uppercase tracking-wider text-[9px] font-extrabold bg-transparent border-none cursor-pointer flex items-center gap-0.5">
                        Boost Category <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Card 5: Inventory depletion alert */}
                  <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm hover:border-[#2874F0] transition-all flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute right-0 top-0 p-3 opacity-10">
                      <AlertTriangle className="w-16 h-16 text-rose-500" />
                    </div>
                    <div className="space-y-3 relative z-10">
                      <div className="flex justify-between items-center">
                        <span className="bg-rose-50 text-rose-600 text-[9px] font-black uppercase px-2.5 py-1 rounded-sm tracking-wider border border-rose-100 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          Stockout Risk
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">Confidence: 99.1%</span>
                      </div>
                      <h5 className="text-sm font-black text-slate-900 leading-snug">Inventory of Samsung Galaxy S25 is running low.</h5>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">
                        Velocity surged to <strong>4.5 units/day</strong>. Remaining 12 stock units will be completely depleted in <strong>2.6 days</strong>. Order pipeline has not triggered yet.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 mt-4 flex justify-between items-center text-[10px] font-bold text-slate-400">
                      <span>STATUS: 2.6 days coverage left</span>
                      <button onClick={() => setAiSubTab('demand_inventory')} className="text-[#2874F0] hover:underline uppercase tracking-wider text-[9px] font-extrabold bg-transparent border-none cursor-pointer flex items-center gap-0.5">
                        Stock replenishment <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Card 6: Cart Abandonment Time Window */}
                  <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm hover:border-[#2874F0] transition-all flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute right-0 top-0 p-3 opacity-10">
                      <Clock className="w-16 h-16 text-indigo-500" />
                    </div>
                    <div className="space-y-3 relative z-10">
                      <div className="flex justify-between items-center">
                        <span className="bg-indigo-50 text-indigo-600 text-[9px] font-black uppercase px-2.5 py-1 rounded-sm tracking-wider border border-indigo-100 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Cart Behavior
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">Confidence: 89.4%</span>
                      </div>
                      <h5 className="text-sm font-black text-slate-900 leading-snug">Cart abandonment is highest between 8 PM and 10 PM.</h5>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">
                        Data shows customers add items to cart and browse but bounce before paying. Recommendation: trigger a micro-coupon code push during this window.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 mt-4 flex justify-between items-center text-[10px] font-bold text-slate-400">
                      <span>BOUNCE RATE: 48% Peak</span>
                      <button onClick={() => alert("Creating a 2-hour localized night voucher automation workflow...")} className="text-[#2874F0] hover:underline uppercase tracking-wider text-[9px] font-extrabold bg-transparent border-none cursor-pointer flex items-center gap-0.5">
                        Schedule Push <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                </div>

                {/* Trend Analysis Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Left Column: Search interest momentum */}
                  <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm lg:col-span-2 space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                      <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <Activity className="w-4 h-4 text-[#2874F0]" />
                        <span>Real-Time Consumer Search Momentum & Trend Analysis</span>
                      </h4>
                      <span className="text-[9px] bg-blue-50 text-[#2874F0] px-2 py-0.5 rounded-sm font-bold uppercase">Keywords interest</span>
                    </div>

                    <div className="space-y-3">
                      {[
                        { keyword: 'active noise cancelling headphones', category: 'Audio Tech', score: 98, change: '+142% spike', rank: 1, recommendation: 'Deploy PPC ad-budget allocation boost' },
                        { keyword: 'ultra slim mechanical keycaps', category: 'Computer Acc', score: 85, change: '+88% YoY', rank: 2, recommendation: 'Recommend stock-up on customized brands' },
                        { keyword: 'magnetic wireless power bank', category: 'Mobile Acc', score: 79, change: '+65% MoM', rank: 3, recommendation: 'Bundle with smartphone catalog arrivals' },
                        { keyword: 'instant brew single estate drip', category: 'Grocery Premium', score: 64, change: '+34% spike', rank: 4, recommendation: 'Feature on high-conversion home panels' },
                      ].map(trend => (
                        <div key={trend.keyword} className="border border-slate-100 p-3 rounded-sm flex items-center justify-between hover:bg-slate-50/50 transition-all">
                          <div className="flex items-center gap-3.5 min-w-0 flex-1">
                            <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-xs font-black text-slate-500">#{trend.rank}</span>
                            <div className="min-w-0">
                              <p className="text-xs font-black text-slate-900 truncate">{trend.keyword}</p>
                              <p className="text-[10px] text-slate-400 font-semibold">{trend.category} • {trend.recommendation}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 shrink-0 text-right ml-4">
                            <div>
                              <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-xs font-black">{trend.change}</span>
                              <div className="w-16 bg-slate-100 h-1 rounded-full overflow-hidden mt-1">
                                <div className="h-full bg-[#2874F0] rounded-full" style={{ width: `${trend.score}%` }} />
                              </div>
                            </div>
                            <button
                              onClick={() => alert(`Launching targeted SEM & Catalog boosting for keyterm: "${trend.keyword}"!`)}
                              className="bg-white hover:bg-[#2874F0] hover:text-white text-[#2874F0] border border-[#2874F0] hover:border-transparent font-extrabold text-[9px] uppercase tracking-wider py-1.5 px-2.5 rounded-sm shadow-xs transition-all cursor-pointer"
                            >
                              ⚡ Capture
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: AI Action Quick Deployer */}
                  <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                        <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                          <Brain className="w-4 h-4 text-violet-500" />
                          <span>AI Agent Operations Logs</span>
                        </h4>
                        <span className="text-[9px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-sm font-bold uppercase">Agent State</span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-bold mt-2">
                        Real-time telemetry of retail autonomous actions dispatched by AI pipeline:
                      </p>
                    </div>

                    <div className="space-y-3 flex-grow pt-3 text-[10px] font-mono font-bold text-slate-500">
                      <div className="border-l-2 border-emerald-500 pl-2.5 space-y-0.5">
                        <p className="text-slate-800">[11:10 UTC] PRICE_ENG_TRIGGERED</p>
                        <p className="text-slate-400">Re-calibrated Macbook Air conversion parameters to 22% expected conversion lift.</p>
                      </div>
                      <div className="border-l-2 border-emerald-500 pl-2.5 space-y-0.5">
                        <p className="text-slate-800">[10:45 UTC] CART_COHORT_COMPILED</p>
                        <p className="text-slate-400">Associated Smartphone and Earbuds basket overlap rules. Computed affinity support index = 38%.</p>
                      </div>
                      <div className="border-l-2 border-blue-500 pl-2.5 space-y-0.5">
                        <p className="text-slate-800">[09:20 UTC] STOCK_LOGISTICS_CHECK</p>
                        <p className="text-slate-400">Dispatched Stock depletion warnings for Galaxy S25. Flagged depletion speed = 4.5 items/day.</p>
                      </div>
                    </div>

                    <button
                      onClick={() => alert("Re-syncing AI intelligence layers with store telemetry logs...")}
                      className="w-full mt-2 py-2 bg-slate-100 hover:bg-[#2874F0] hover:text-white text-slate-700 rounded-sm font-black text-xs uppercase tracking-wider transition-all border border-slate-200 cursor-pointer text-center"
                    >
                      🔄 Refresh Neural Pipeline
                    </button>
                  </div>

                </div>

              </div>
            )}

            {/* SUBTAB 2: SALES & GROWTH PROJECTIONS */}
            {aiSubTab === 'sales_growth' && (
              <div className="space-y-6">
                
                {/* Simulated forecast controls */}
                <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2.5 mb-4 flex items-center gap-1.5">
                    <Settings className="w-4 h-4 text-[#2874F0]" />
                    <span>Dynamic Interactive Future Sales Prediction Sandbox</span>
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-bold text-slate-700">
                    
                    {/* Control 1: Multiplier */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label>PPC Marketing Budget Multiplier</label>
                        <span className="text-[#2874F0] font-black bg-blue-50 px-2 py-0.5 rounded-sm">{marketingMultiplier}x budget</span>
                      </div>
                      <input
                        type="range"
                        min={0.8}
                        max={2.5}
                        step={0.1}
                        value={marketingMultiplier}
                        onChange={(e) => setMarketingMultiplier(parseFloat(e.target.value))}
                        className="w-full accent-[#2874F0] cursor-pointer"
                      />
                      <p className="text-[10px] text-slate-400 font-semibold">Simulate aggressive Customer Acquisition via search ads.</p>
                    </div>

                    {/* Control 2: Pricing discount depth */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label>Avg Discount Calibration</label>
                        <span className="text-[#2874F0] font-black bg-blue-50 px-2 py-0.5 rounded-sm">{pricingDiscountInput}% Off</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={30}
                        step={5}
                        value={pricingDiscountInput}
                        onChange={(e) => setPricingDiscountInput(parseInt(e.target.value))}
                        className="w-full accent-[#2874F0] cursor-pointer"
                      />
                      <p className="text-[10px] text-slate-400 font-semibold">Simulate elasticity impacts of aggregate product pricing cuts.</p>
                    </div>

                    {/* Control 3: Seasonalities */}
                    <div className="space-y-2.5">
                      <label>Environmental Seasonality Multipliers</label>
                      <div className="grid grid-cols-2 gap-2">
                        <div
                          onClick={() => setSeasonalSurgeActive(!seasonalSurgeActive)}
                          className={`p-2.5 rounded-sm border text-[11px] flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                            seasonalSurgeActive
                              ? 'bg-blue-50 text-[#2874F0] border-[#2874F0]'
                              : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          <div className={`w-2.5 h-2.5 rounded-full ${seasonalSurgeActive ? 'bg-[#2874F0]' : 'bg-slate-300'}`} />
                          <span>Monsoon Season</span>
                        </div>
                        <div
                          onClick={() => setFestiveSurgeActive(!festiveSurgeActive)}
                          className={`p-2.5 rounded-sm border text-[11px] flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                            festiveSurgeActive
                              ? 'bg-emerald-50 text-emerald-600 border-emerald-500'
                              : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          <div className={`w-2.5 h-2.5 rounded-full ${festiveSurgeActive ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                          <span>Festive Surge</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Future Sales Prediction & Business Growth Prediction Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Left Box: Chart visualization */}
                  <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm lg:col-span-2 space-y-4">
                    <div className="flex justify-between items-center pb-2.5 border-b border-slate-100">
                      <div>
                        <h5 className="text-xs font-black uppercase tracking-wider text-slate-800">Dynamic 90-Day Predictive Sales Forecast Curve</h5>
                        <p className="text-[10px] text-slate-400 font-bold">Past Actuals matched with interactive confidence intervals of AI future sales predictions.</p>
                      </div>
                      <span className="text-[10px] bg-indigo-50 text-indigo-600 border border-indigo-100 px-2 py-0.5 rounded-sm font-black uppercase">Live Simulation</span>
                    </div>

                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={[
                            { name: 'Jan 2026', actualSales: 1200000, forecastedSales: null },
                            { name: 'Feb 2026', actualSales: 1450000, forecastedSales: null },
                            { name: 'Mar 2026', actualSales: 1350000, forecastedSales: null },
                            { name: 'Apr 2026', actualSales: 1680000, forecastedSales: null },
                            { name: 'May 2026', actualSales: 1820000, forecastedSales: null },
                            { name: 'Jun 2026', actualSales: 1950000, forecastedSales: 1950000 },
                            {
                              name: 'Jul 2026',
                              actualSales: null,
                              forecastedSales: Math.round(
                                2100000 * marketingMultiplier * (1 + (pricingDiscountInput / 100) * 0.4) * (seasonalSurgeActive ? 1.15 : 1.0) * (festiveSurgeActive ? 1.3 : 1.0)
                              ),
                              lowerBound: Math.round(
                                1800000 * marketingMultiplier * (1 + (pricingDiscountInput / 100) * 0.4) * (seasonalSurgeActive ? 1.1 : 1.0) * (festiveSurgeActive ? 1.25 : 1.0)
                              ),
                              upperBound: Math.round(
                                2350000 * marketingMultiplier * (1 + (pricingDiscountInput / 100) * 0.4) * (seasonalSurgeActive ? 1.2 : 1.0) * (festiveSurgeActive ? 1.35 : 1.0)
                              )
                            },
                            {
                              name: 'Aug 2026',
                              actualSales: null,
                              forecastedSales: Math.round(
                                2300000 * marketingMultiplier * (1 + (pricingDiscountInput / 100) * 0.3) * (seasonalSurgeActive ? 1.2 : 1.0) * (festiveSurgeActive ? 1.35 : 1.0)
                              ),
                              lowerBound: Math.round(
                                1950000 * marketingMultiplier * (1 + (pricingDiscountInput / 100) * 0.3) * (seasonalSurgeActive ? 1.15 : 1.0) * (festiveSurgeActive ? 1.3 : 1.0)
                              ),
                              upperBound: Math.round(
                                2600000 * marketingMultiplier * (1 + (pricingDiscountInput / 100) * 0.3) * (seasonalSurgeActive ? 1.25 : 1.0) * (festiveSurgeActive ? 1.4 : 1.0)
                              )
                            },
                            {
                              name: 'Sep 2026',
                              actualSales: null,
                              forecastedSales: Math.round(
                                2550000 * marketingMultiplier * (1 + (pricingDiscountInput / 100) * 0.25) * (seasonalSurgeActive ? 1.1 : 1.0) * (festiveSurgeActive ? 1.45 : 1.0)
                              ),
                              lowerBound: Math.round(
                                2100000 * marketingMultiplier * (1 + (pricingDiscountInput / 100) * 0.25) * (seasonalSurgeActive ? 1.05 : 1.0) * (festiveSurgeActive ? 1.35 : 1.0)
                              ),
                              upperBound: Math.round(
                                2950000 * marketingMultiplier * (1 + (pricingDiscountInput / 100) * 0.25) * (seasonalSurgeActive ? 1.15 : 1.0) * (festiveSurgeActive ? 1.55 : 1.0)
                              )
                            },
                          ]}
                          margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient id="actualsGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#2874F0" stopOpacity={0.15}/>
                              <stop offset="95%" stopColor="#2874F0" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="forecastGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#818cf8" stopOpacity={0.15}/>
                              <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f1f3f6" vertical={false} />
                          <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} />
                          <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
                          <Tooltip formatter={(v) => v ? [formatINR(v as number), 'Revenue'] : ['-', 'Revenue']} />
                          <Legend wrapperStyle={{ fontSize: 9, fontWeight: 'bold' }} />
                          <Area name="Historical Sales (Actual)" type="monotone" dataKey="actualSales" stroke="#2874F0" strokeWidth={2.5} fill="url(#actualsGrad)" />
                          <Area name="AI Predicted Sales" type="monotone" dataKey="forecastedSales" stroke="#6366f1" strokeWidth={2.5} strokeDasharray="5 5" fill="url(#forecastGrad)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Right Box: Business Growth Prediction Metrics */}
                  <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center border-b border-slate-100 pb-2.5">
                        <h5 className="text-xs font-black uppercase tracking-wider text-slate-800">Business Growth KPI Projections</h5>
                        <span className="text-[9px] bg-emerald-50 text-emerald-600 border border-emerald-100 px-1.5 py-0.2 rounded-xs font-bold uppercase">CAGR 18.2%</span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-bold mt-2">
                        Forward-looking metrics synthesized for next quarter operational review:
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs font-bold">
                        <span className="text-slate-500">Predicted Gross Margin</span>
                        <span className="text-slate-900 font-black">₹32,45,000</span>
                      </div>
                      <div className="flex justify-between items-center text-xs font-bold">
                        <span className="text-slate-500">Customer Lifetime Value (LTV)</span>
                        <span className="text-emerald-600 font-black">₹48,200 (+14% YoY)</span>
                      </div>
                      <div className="flex justify-between items-center text-xs font-bold">
                        <span className="text-slate-500">Acquisition Efficiency Index</span>
                        <span className="text-slate-900 font-black">4.8x (ROI standard)</span>
                      </div>
                      <div className="flex justify-between items-center text-xs font-bold">
                        <span className="text-slate-500">Avg Basket size (AOV)</span>
                        <span className="text-slate-900 font-black">₹8,450</span>
                      </div>
                      <div className="flex justify-between items-center text-xs font-bold">
                        <span className="text-slate-500">Forecast Precision Rating</span>
                        <span className="text-[#2874F0] font-black">94.8% Accurate</span>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-sm border border-slate-100 text-[10px] text-slate-500 font-semibold leading-relaxed">
                      💡 <strong>Growth Prediction Insight:</strong> Increasing PPC search spend to <strong>{marketingMultiplier}x</strong> combined with <strong>{pricingDiscountInput}%</strong> targeted discount will likely trigger high volume elasticity. Projected conversion lift of <strong>+24.5%</strong> will expand net margin by <strong>₹1.4L</strong> next month.
                    </div>

                    <button
                      onClick={() => alert(`Saving calibrated growth targets and disptaching to Store Marketing managers!`)}
                      className="w-full mt-1 py-2 bg-[#2874F0] hover:bg-[#1259c3] text-white rounded-sm font-black text-xs uppercase tracking-wider transition-all border-none cursor-pointer text-center"
                    >
                      🚀 Deploy Marketing Budget Targets
                    </button>
                  </div>

                </div>

              </div>
            )}

            {/* SUBTAB 3: DEMAND & STOCK FORECAST */}
            {aiSubTab === 'demand_inventory' && (
              <div className="space-y-6">
                
                {/* Demand and Inventory Forecast Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Left Column: Category Demand Forecast */}
                  <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                      <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <Gauge className="w-4 h-4 text-[#2874F0]" />
                        <span>60-Day Forward Categories Demand Forecast Index</span>
                      </h4>
                      <span className="text-[9px] bg-blue-50 text-[#2874F0] px-2 py-0.5 rounded-sm font-bold uppercase">Volume index</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-bold">
                      Expected categories purchasing index over next 60 days. Select slider to simulate market conditions.
                    </p>

                    <div className="flex items-center gap-4 text-xs font-bold text-slate-700 mb-2 bg-slate-50 p-2.5 rounded-sm border border-slate-100">
                      <label className="shrink-0">Simulate Festive Holiday Wave: </label>
                      <input
                        type="checkbox"
                        checked={festiveSurgeActive}
                        onChange={() => setFestiveSurgeActive(!festiveSurgeActive)}
                        className="w-4 h-4 accent-[#2874F0] cursor-pointer"
                      />
                      <span className="text-[10px] text-slate-400">({festiveSurgeActive ? "Active (+30% Tech surge)" : "Inactive"})</span>
                    </div>

                    <div className="h-60">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart
                          cx="50%"
                          cy="50%"
                          outerRadius="80%"
                          data={[
                            { subject: 'Tech Hardware', indexVal: festiveSurgeActive ? 100 : 78, fullMark: 100 },
                            { subject: 'Mobile Devices', indexVal: festiveSurgeActive ? 95 : 82, fullMark: 100 },
                            { subject: 'Premium Audio', indexVal: 72, fullMark: 100 },
                            { subject: 'Home Logistics', indexVal: 54, fullMark: 100 },
                            { subject: 'Premium Grocery', indexVal: 88, fullMark: 100 },
                            { subject: 'Fashion Wear', indexVal: 64, fullMark: 100 }
                          ]}
                        >
                          <PolarGrid stroke="#e2e8f0" />
                          <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={9} fontWeight="bold" />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#94a3b8" fontSize={8} />
                          <Radar name="Demand Index" dataKey="indexVal" stroke="#2874F0" fill="#2874F0" fillOpacity={0.3} />
                          <Tooltip />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Right Column: Inventory Stock Depletion Velocity Table */}
                  <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                      <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-rose-500" />
                        <span>Inventory Forecast & Depletion Velocity Monitoring</span>
                      </h4>
                      <span className="text-[9px] bg-rose-50 text-rose-600 px-2 py-0.5 rounded-sm font-bold uppercase">Depletion metrics</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-bold">
                      Automatic detection of safety-stock levels and days-to-stockout indicators.
                    </p>

                    <div className="space-y-3 pt-2">
                      {[
                        { product: 'Samsung Galaxy S25', stock: 12, velocity: '4.5 units/day', daysLeft: 2.6, status: 'LOW STOCK RED ALERT', orderQty: 60, isSevere: true },
                        { product: 'Daawat Basmati Premium Rice', stock: 250, velocity: '85.0 kg/day', daysLeft: 2.9, status: 'LOW STOCK RED ALERT', orderQty: 1000, isSevere: true },
                        { product: 'MacBook Air M2 Silver', stock: 18, velocity: '2.1 units/day', daysLeft: 8.5, status: 'Stock Warning', orderQty: 25, isSevere: false },
                        { product: 'Sony WH-1000XM5 Premium', stock: 32, velocity: '1.8 units/day', daysLeft: 17.7, status: 'Safe Cover', orderQty: 0, isSevere: false }
                      ].map(item => (
                        <div key={item.product} className={`p-3 border rounded-sm flex justify-between items-center hover:bg-slate-50 transition-all ${item.daysLeft <= 3.0 ? 'bg-rose-50/20 border-rose-100' : 'border-slate-100 bg-white'}`}>
                          <div className="space-y-0.5 min-w-0 flex-1 pr-3">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-black text-slate-800">{item.product}</span>
                              <span className={`text-[8px] font-black uppercase tracking-wide px-1.5 py-0.2 rounded-xs ${item.daysLeft <= 3.0 ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'}`}>{item.status}</span>
                            </div>
                            <p className="text-[10px] text-slate-400 font-bold">
                              Current Stock: <strong>{item.stock} items</strong> • Depletion Velocity: <strong className="text-slate-600">{item.velocity}</strong>
                            </p>
                          </div>

                          <div className="flex items-center gap-3 shrink-0 ml-4">
                            <div className="text-right">
                              <p className={`text-xs font-black ${item.daysLeft <= 3.0 ? 'text-rose-600' : 'text-slate-700'}`}>{item.daysLeft} days left</p>
                              <p className="text-[9px] text-slate-400 font-bold">Coverage Span</p>
                            </div>
                            {item.orderQty > 0 ? (
                              <button
                                onClick={() => alert(`Replenishment purchase order dispatched to distributors for ${item.orderQty} units of "${item.product}"!`)}
                                className="bg-[#2874F0] hover:bg-[#1259c3] text-white font-extrabold text-[9px] uppercase tracking-wider py-1.5 px-3 rounded-sm shadow-xs transition-all cursor-pointer whitespace-nowrap"
                              >
                                Reorder {item.orderQty}
                              </button>
                            ) : (
                              <span className="text-[9px] text-emerald-600 bg-emerald-50 px-2 py-1 rounded-sm font-black border border-emerald-100">OPTIMAL</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* SUBTAB 4: SMART RECOMMENDATION ENGINE */}
            {aiSubTab === 'recommendation_engine' && (
              <div className="space-y-6">
                
                {/* Recommendation Engine controller */}
                <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-3 border-b border-slate-100">
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-wider text-slate-950 flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-[#2874F0]" />
                        <span>AI Cross-Sell Association Mapping & Recommendation Engine</span>
                      </h4>
                      <p className="text-[10px] text-slate-400 font-bold mt-0.5">Select a catalog product to visualize high-affinity supplements and configure checkout bundles.</p>
                    </div>

                    {/* Selector */}
                    <div className="flex items-center gap-2 w-full md:w-auto shrink-0 text-xs font-bold text-slate-700">
                      <label>Anchor Product: </label>
                      <select
                        value={selectedAnchorProduct}
                        onChange={(e) => setSelectedAnchorProduct(e.target.value)}
                        className="bg-slate-50 border border-slate-200 rounded-sm px-2.5 py-1.5 text-xs font-bold text-slate-700 focus:outline-none cursor-pointer"
                      >
                        <option value="Samsung Galaxy S25">Samsung Galaxy S25 Ultra</option>
                        <option value="MacBook Air M2">MacBook Air M2 13.6-Inch</option>
                        <option value="iPhone 16 Pro">Apple iPhone 16 Pro</option>
                      </select>
                    </div>
                  </div>

                  {/* Layout */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* Visual Affinity Tree */}
                    <div className="bg-slate-50 p-4 border border-slate-200 rounded-sm lg:col-span-2 space-y-3.5 flex flex-col justify-between">
                      <div className="space-y-1">
                        <span className="text-[9px] text-[#2874F0] font-black uppercase tracking-wider">Visual Affinity Map</span>
                        <h5 className="text-xs font-black text-slate-800">Affinity associations targeting "{selectedAnchorProduct}"</h5>
                      </div>

                      {/* Display affinity pairings based on choice */}
                      <div className="space-y-3 flex-1 pt-2">
                        {selectedAnchorProduct === 'Samsung Galaxy S25' && [
                          { title: 'Samsung Galaxy Buds 2 Pro (ANC Earbuds)', support: '38.6%', confidence: '87.1%', lift: '2.4x', category: 'Audio Tech', icon: '🎧' },
                          { title: 'Super Fast Charger 45W Plus USB-C', support: '42.1%', confidence: '94.2%', lift: '3.1x', category: 'Power Acc', icon: '🔌' },
                          { title: 'Premium Tempered Glass Screen Protector', support: '58.2%', confidence: '91.0%', lift: '1.8x', category: 'Protective Acc', icon: '📱' },
                        ].map(rec => (
                          <div key={rec.title} className="bg-white border border-slate-150 p-3 rounded-sm flex items-center justify-between hover:border-[#2874F0] transition-all">
                            <div className="flex items-center gap-3">
                              <span className="text-xl">{rec.icon}</span>
                              <div>
                                <h6 className="text-xs font-extrabold text-slate-900 leading-tight">{rec.title}</h6>
                                <p className="text-[10px] text-slate-400 font-semibold">{rec.category} • Association support index: {rec.support}</p>
                              </div>
                            </div>
                            <div className="text-right flex items-center gap-3 shrink-0 ml-4">
                              <div>
                                <p className="text-xs font-black text-[#2874F0]">{rec.confidence} Conf</p>
                                <p className="text-[9px] text-slate-400 font-bold">{rec.lift} Basket Lift</p>
                              </div>
                              <button
                                onClick={() => alert(`Injected checkout bundle prompt rules for: "${rec.title}" with Galaxy S25!`)}
                                className="bg-slate-50 hover:bg-[#2874F0] hover:text-white text-slate-600 border border-slate-200 hover:border-transparent font-black text-[9px] uppercase tracking-wider py-1.5 px-2.5 rounded-sm transition-all cursor-pointer"
                              >
                                🔌 Inject
                              </button>
                            </div>
                          </div>
                        ))}

                        {selectedAnchorProduct === 'MacBook Air M2' && [
                          { title: 'USB-C Hub Multiport Adapter (HDMI + SD)', support: '34.2%', confidence: '82.5%', lift: '2.1x', category: 'Connectivity', icon: '🔌' },
                          { title: 'Minimalist Water-Resistant Laptop Sleeve', support: '28.5%', confidence: '78.1%', lift: '1.9x', category: 'Protective', icon: '💼' },
                          { title: 'Sleek Bluetooth Ergonomic Mouse', support: '22.0%', confidence: '71.4%', lift: '1.5x', category: 'Peripherals', icon: '🖱️' },
                        ].map(rec => (
                          <div key={rec.title} className="bg-white border border-slate-150 p-3 rounded-sm flex items-center justify-between hover:border-[#2874F0] transition-all">
                            <div className="flex items-center gap-3">
                              <span className="text-xl">{rec.icon}</span>
                              <div>
                                <h6 className="text-xs font-extrabold text-slate-900 leading-tight">{rec.title}</h6>
                                <p className="text-[10px] text-slate-400 font-semibold">{rec.category} • Association support index: {rec.support}</p>
                              </div>
                            </div>
                            <div className="text-right flex items-center gap-3 shrink-0 ml-4">
                              <div>
                                <p className="text-xs font-black text-[#2874F0]">{rec.confidence} Conf</p>
                                <p className="text-[9px] text-slate-400 font-bold">{rec.lift} Basket Lift</p>
                              </div>
                              <button
                                onClick={() => alert(`Injected checkout bundle prompt rules for: "${rec.title}" with MacBook Air!`)}
                                className="bg-slate-50 hover:bg-[#2874F0] hover:text-white text-slate-600 border border-slate-200 hover:border-transparent font-black text-[9px] uppercase tracking-wider py-1.5 px-2.5 rounded-sm transition-all cursor-pointer"
                              >
                                🔌 Inject
                              </button>
                            </div>
                          </div>
                        ))}

                        {selectedAnchorProduct === 'iPhone 16 Pro' && [
                          { title: 'Apple AirPods Pro 2nd Gen (USB-C)', support: '52.8%', confidence: '93.5%', lift: '3.4x', category: 'Audio Premium', icon: '🎧' },
                          { title: 'Sleek MagSafe Leather Back Case', support: '45.3%', confidence: '89.0%', lift: '2.6x', category: 'Protective Acc', icon: '📱' },
                          { title: 'MagSafe Wireless Compact Power Bank', support: '31.0%', confidence: '81.2%', lift: '2.2x', category: 'Power Premium', icon: '⚡' },
                        ].map(rec => (
                          <div key={rec.title} className="bg-white border border-slate-150 p-3 rounded-sm flex items-center justify-between hover:border-[#2874F0] transition-all">
                            <div className="flex items-center gap-3">
                              <span className="text-xl">{rec.icon}</span>
                              <div>
                                <h6 className="text-xs font-extrabold text-slate-900 leading-tight">{rec.title}</h6>
                                <p className="text-[10px] text-slate-400 font-semibold">{rec.category} • Association support index: {rec.support}</p>
                              </div>
                            </div>
                            <div className="text-right flex items-center gap-3 shrink-0 ml-4">
                              <div>
                                <p className="text-xs font-black text-[#2874F0]">{rec.confidence} Conf</p>
                                <p className="text-[9px] text-slate-400 font-bold">{rec.lift} Basket Lift</p>
                              </div>
                              <button
                                onClick={() => alert(`Injected checkout bundle prompt rules for: "${rec.title}" with iPhone 16 Pro!`)}
                                className="bg-slate-50 hover:bg-[#2874F0] hover:text-white text-slate-600 border border-slate-200 hover:border-transparent font-black text-[9px] uppercase tracking-wider py-1.5 px-2.5 rounded-sm transition-all cursor-pointer"
                              >
                                🔌 Inject
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                    </div>

                    {/* Operational controls box */}
                    <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-xs flex flex-col justify-between">
                      <div>
                        <h5 className="text-xs font-black text-slate-800 border-b border-slate-100 pb-2 mb-3">Recommendation Rule Controller</h5>
                        <p className="text-[10px] text-slate-400 font-bold leading-relaxed mb-3">
                          Deploy neural cross-sell bundle rules store-wide to automatically hook buyers during their active checkout process.
                        </p>

                        <div className="space-y-3.5 text-xs font-bold text-slate-700 pt-1">
                          <div className="space-y-1">
                            <label>Affinity Trigger Minimum Support %</label>
                            <select className="w-full bg-slate-50 border border-slate-200 rounded-sm px-2 py-1.5 text-xs font-bold text-slate-700">
                              <option>10% Support overlap (Strictly targeted)</option>
                              <option>25% Support overlap (Highly targeted)</option>
                              <option>5% Support overlap (Permissive broad)</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label>Post-Cart Action Display Layout</label>
                            <select className="w-full bg-slate-50 border border-slate-200 rounded-sm px-2 py-1.5 text-xs font-bold text-slate-700">
                              <option>Modal popup with direct checkout coupon</option>
                              <option>Inline sidebar widgets checklist</option>
                              <option>Checkout sliding tray incentive</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4">
                        <button
                          onClick={() => alert(`Deploying calibrated Recommendation models. All checkout portals will now execute association rules for: "${selectedAnchorProduct}"!`)}
                          className="w-full py-3 bg-[#2874F0] hover:bg-[#1259c3] text-white rounded-sm text-xs font-black uppercase tracking-wider transition-all border-none cursor-pointer text-center"
                        >
                          🚀 Deploy Cross-Sell rules store-wide
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            )}

          </div>
        )}

        {/* =======================================================
            TAB 3: PRODUCT CATALOG MANAGER
            ======================================================= */}
        {activeTab === 'catalog' && (
          <div className="space-y-4 bg-white border border-slate-200 p-5 rounded-sm shadow-sm">
            
            <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
              <div className="relative w-full md:w-80">
                <input
                  type="text"
                  placeholder="Search catalog by name or brand..."
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 pl-4 pr-10 text-xs focus:outline-none focus:ring-1 focus:ring-[#2874F0] text-slate-800 font-semibold"
                />
                <Search className="w-4 h-4 text-slate-400 absolute right-3 top-2.5 pointer-events-none" />
              </div>

              <button
                onClick={handleOpenAddModal}
                className="py-2.5 px-4 bg-[#2874F0] hover:bg-[#1259c3] text-white rounded-sm text-xs font-extrabold uppercase tracking-wider shadow flex items-center gap-1.5 cursor-pointer border-none"
              >
                <PlusCircle className="w-4 h-4" />
                Add New Product
              </button>
            </div>

            {/* List catalog table */}
            <div className="border border-slate-100 rounded-sm overflow-hidden">
              <div className="overflow-x-auto text-xs font-bold text-slate-700">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-400 uppercase tracking-wider text-left border-b border-slate-100">
                      <th className="py-3 px-4">Item Details</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Original price</th>
                      <th className="py-3 px-4">Discount price</th>
                      <th className="py-3 px-4">Stock</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-semibold">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/50">
                        <td className="py-3.5 px-4 flex gap-3 items-center">
                          <img src={p.images[0]} className="w-9 h-9 object-contain rounded bg-slate-50 p-1 border" referrerPolicy="no-referrer" />
                          <div className="max-w-[200px] truncate">
                            <p className="font-bold text-slate-900 truncate leading-tight">{p.name}</p>
                            <span className="text-[9px] text-slate-400 uppercase tracking-widest">{p.brand}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">{p.category}</td>
                        <td className="py-3.5 px-4 text-slate-400 line-through">{formatINR(p.originalPrice)}</td>
                        <td className="py-3.5 px-4 text-slate-950 font-black">{formatINR(p.discountPrice)}</td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2 py-0.5 rounded font-black text-[9px] uppercase ${
                            p.stock === 0 ? 'bg-rose-100 text-rose-600' :
                            p.stock <= 5 ? 'bg-amber-100 text-amber-600' :
                            'bg-emerald-100 text-emerald-600'
                          }`}>
                            {p.stock === 0 ? 'Out' : `${p.stock} units`}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex gap-1.5 justify-end">
                            <button
                              onClick={() => handleOpenEditModal(p)}
                              className="p-1.5 bg-slate-50 hover:text-blue-500 text-slate-400 rounded-lg cursor-pointer border-none"
                              title="Modify product specs"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-1.5 bg-slate-50 hover:text-rose-500 text-slate-400 rounded-lg cursor-pointer border-none"
                              title="Delete Product"
                            >
                              <Trash2 className="w-4 h-4" />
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
            TAB 1.7: CUSTOMER ANALYTICS & DIRECTORY
            ======================================================= */}
        {activeTab === 'customer_analytics' && (
          <div className="space-y-6">

            {/* Title Banner & Controls */}
            <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div>
                <span className="text-[10px] text-[#2874F0] font-black uppercase tracking-widest flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  Demographics & Lifetime Value Intelligence
                </span>
                <h3 className="text-base font-black text-slate-900 leading-tight">Customer Intelligence & Retention Analytics</h3>
                <p className="text-xs text-slate-500 font-semibold mt-0.5">
                  Understand customer growth, purchase frequencies, lifetime value bands, and segment metrics to deploy optimized CRM campaigns.
                </p>
              </div>

              {/* Timeframe selector & actions */}
              <div className="flex items-center gap-2.5 shrink-0 w-full lg:w-auto">
                <div className="flex bg-slate-100 border border-slate-200 p-0.5 rounded-sm text-xs font-bold w-full lg:w-auto justify-between">
                  {[
                    { id: '30_days', label: 'Last 30 Days' },
                    { id: '90_days', label: 'Last 90 Days' },
                    { id: 'all_time', label: 'All Time' }
                  ].map(tf => (
                    <button
                      key={tf.id}
                      onClick={() => setCustomerTimeframe(tf.id as any)}
                      className={`px-3 py-1.5 rounded-sm transition-all cursor-pointer text-[11px] whitespace-nowrap border-none ${
                        customerTimeframe === tf.id
                          ? 'bg-white text-[#2874F0] font-black shadow-xs'
                          : 'text-slate-500 hover:text-slate-800 bg-transparent'
                      }`}
                    >
                      {tf.label}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => alert("Re-syncing CRM data warehouses with marketing platforms...")}
                  className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-extrabold text-[11px] uppercase tracking-wider py-2 px-3 rounded-sm shadow-sm transition-all cursor-pointer flex items-center gap-1 shrink-0"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#2874F0]" />
                  <span>Sync CRM</span>
                </button>
              </div>
            </div>

            {/* Metrics Cards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              
              {/* Stat 1: New Customers */}
              <div className="bg-white border border-slate-200 p-4 rounded-sm shadow-sm hover:border-[#2874F0] transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">New Customers</span>
                  <div className="p-1 bg-blue-50 text-[#2874F0] rounded-xs"><Users className="w-4 h-4" /></div>
                </div>
                <p className="text-xl font-black text-slate-900 mt-2">{getCustomerGrowthMetrics().newCount}</p>
                <span className="text-[9px] text-emerald-600 font-bold flex items-center gap-0.5 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>{getCustomerGrowthMetrics().newTrend} growth</span>
                </span>
              </div>

              {/* Stat 2: Returning Customers */}
              <div className="bg-white border border-slate-200 p-4 rounded-sm shadow-sm hover:border-emerald-500 transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Repeat Buyers</span>
                  <div className="p-1 bg-emerald-50 text-emerald-600 rounded-xs"><Users className="w-4 h-4" /></div>
                </div>
                <p className="text-xl font-black text-slate-900 mt-2">{getCustomerGrowthMetrics().returningCount}</p>
                <span className="text-[9px] text-emerald-600 font-bold flex items-center gap-0.5 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>{getCustomerGrowthMetrics().returningTrend} repeat rate</span>
                </span>
              </div>

              {/* Stat 3: Customer Growth Rate */}
              <div className="bg-white border border-slate-200 p-4 rounded-sm shadow-sm hover:border-violet-500 transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Growth Rate</span>
                  <div className="p-1 bg-violet-50 text-violet-600 rounded-xs"><TrendingUp className="w-4 h-4" /></div>
                </div>
                <p className="text-xl font-black text-slate-900 mt-2">{getCustomerGrowthMetrics().growthRate}</p>
                <span className="text-[9px] text-violet-600 font-bold flex items-center gap-0.5 mt-1">
                  <span>{getCustomerGrowthMetrics().growthTrend}</span>
                </span>
              </div>

              {/* Stat 4: Average Spending (AOV) */}
              <div className="bg-white border border-slate-200 p-4 rounded-sm shadow-sm hover:border-amber-500 transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Avg Spending</span>
                  <div className="p-1 bg-amber-50 text-amber-500 rounded-xs"><IndianRupee className="w-4 h-4" /></div>
                </div>
                <p className="text-xl font-black text-slate-900 mt-2">{formatINR(getCustomerGrowthMetrics().avgSpend)}</p>
                <span className="text-[9px] text-amber-600 font-bold flex items-center gap-0.5 mt-1">
                  <span>{getCustomerGrowthMetrics().avgSpendTrend} spending power</span>
                </span>
              </div>

              {/* Stat 5: Purchase Frequency */}
              <div className="bg-white border border-slate-200 p-4 rounded-sm shadow-sm hover:border-indigo-600 transition-all col-span-2 md:col-span-1">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Purchase Freq</span>
                  <div className="p-1 bg-indigo-50 text-indigo-600 rounded-xs"><Clock className="w-4 h-4" /></div>
                </div>
                <p className="text-xl font-black text-slate-900 mt-2">{getCustomerGrowthMetrics().frequency}</p>
                <span className="text-[9px] text-indigo-600 font-bold flex items-center gap-0.5 mt-1">
                  <span>{getCustomerGrowthMetrics().frequencyTrend} repeat loop</span>
                </span>
              </div>

            </div>

            {/* Interactive Charts: Customer Growth & Purchase Frequency */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Left Chart: Customer Growth Trend */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-[#2874F0]" />
                    <span>Customer Growth & Engagement Velocity</span>
                  </h4>
                  <span className="text-[9px] bg-blue-50 text-[#2874F0] px-2 py-0.5 rounded-sm font-bold uppercase">Time-series Trend</span>
                </div>
                <p className="text-[10px] text-slate-400 font-bold">
                  Observe registrations and returning loyalty check-ins over the designated calendar timeline.
                </p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={getCustomerGrowthChartData()} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2874F0" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#2874F0" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorRet" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f3f6" vertical={false} />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: 9, fontWeight: 'bold' }} />
                      <Area name="New Customers" type="monotone" dataKey="newCustomers" stroke="#2874F0" fillOpacity={1} fill="url(#colorNew)" strokeWidth={2} />
                      <Area name="Returning Customers" type="monotone" dataKey="returningCustomers" stroke="#10b981" fillOpacity={1} fill="url(#colorRet)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Right Chart: Customer Purchase Frequency Distribution */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-indigo-600" />
                    <span>Customer Purchase Frequency cohort Distribution</span>
                  </h4>
                  <span className="text-[9px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-sm font-bold uppercase">Transaction loop</span>
                </div>
                <p className="text-[10px] text-slate-400 font-bold">
                  Observe how overall customers distribute across aggregate orders count in their lifespan.
                </p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={getCustomerFrequencyDistribution()} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f3f6" vertical={false} />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                      <Tooltip formatter={(v) => [`${v} Customers`, 'Volume']} />
                      <Legend wrapperStyle={{ fontSize: 9, fontWeight: 'bold' }} />
                      <Bar name="Customer Count" dataKey="count" fill="#818cf8" radius={[3, 3, 0, 0]}>
                        {getCustomerFrequencyDistribution().map((entry, index) => {
                          const colors = ['#a5b4fc', '#818cf8', '#6366f1', '#4f46e5', '#3730a3'];
                          return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />;
                        })}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* Row 3: CLV and Segmentation */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Left Column: Customer Lifetime Value (CLV) Tiers */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span>Customer Lifetime Value (CLV) Cohort Mix</span>
                  </h4>
                  <span className="text-[9px] bg-amber-50 text-amber-600 px-2 py-0.5 rounded-sm font-bold uppercase">Valuation spread</span>
                </div>
                <p className="text-[10px] text-slate-400 font-bold">
                  Analyze dynamic segmentation based on total cumulative currency invested in catalog products.
                </p>
                <div className="flex flex-col md:flex-row items-center justify-around gap-4 h-64 pt-2">
                  <div className="w-1/2 h-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={getCLVTiersData()}
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={75}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {getCLVTiersData().map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(v) => [`${v} Customers`, 'Count']} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="w-full md:w-1/2 space-y-2.5">
                    {getCLVTiersData().map((tier) => (
                      <div key={tier.name} className="flex items-center justify-between text-xs font-semibold">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: tier.color }} />
                          <span className="text-slate-700 font-bold">{tier.name}</span>
                        </div>
                        <span className="text-slate-900 font-black">{tier.value} users</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Customer Segmentation Interactive Campaign Dispatcher */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#2874F0]" />
                      <span>CRM Behavioral Customer Segmentation Matrix</span>
                    </h4>
                    <span className="text-[9px] bg-blue-50 text-[#2874F0] px-2 py-0.5 rounded-sm font-bold uppercase">AI Targeted</span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-bold mt-2">
                    Our dynamic RFM engine automatically segments customer indices. Deploy instant target coupon triggers.
                  </p>
                </div>

                <div className="space-y-3.5 flex-1 pt-4">
                  {getCustomerSegmentationSummary().map((seg) => (
                    <div key={seg.name} className="border border-slate-100 p-3 rounded-sm flex justify-between items-center hover:bg-slate-50 transition-all">
                      <div className="space-y-0.5 min-w-0 flex-1 pr-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-slate-800">{seg.name}</span>
                          <span className="text-[10px] bg-slate-100 text-slate-700 px-1.5 py-0.2 rounded-xs font-bold">{seg.count} users ({seg.share}%)</span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-semibold truncate">{seg.desc}</p>
                      </div>

                      <button
                        onClick={() => handleLaunchCampaign(seg.name)}
                        className="bg-white hover:bg-slate-50 text-[#2874F0] border border-[#2874F0] hover:border-blue-700 hover:text-blue-700 font-extrabold text-[9px] uppercase tracking-wider py-1.5 px-3 rounded-sm shadow-xs transition-all cursor-pointer whitespace-nowrap"
                      >
                        ⚡ Campaign
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Fourth Row: Directory & Detailed CRM Search/Sort Table */}
            <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
              
              {/* Directory Filter Controls */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-3 border-b border-slate-100">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#2874F0]" />
                    <span>Active CRM Customers Directory</span>
                  </h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">Filter, search, sort, and launch individual outreach workflows for each registered buyer.</p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
                  {/* Search input */}
                  <div className="relative w-full md:w-48">
                    <input
                      type="text"
                      placeholder="Search name, email..."
                      value={customerSearch}
                      onChange={(e) => setCustomerSearch(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-sm py-1.5 pl-3 pr-8 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#2874F0] text-slate-800"
                    />
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-2 pointer-events-none" />
                  </div>

                  {/* Segment Dropdown Filter */}
                  <select
                    value={customerSegmentFilter}
                    onChange={(e) => setCustomerSegmentFilter(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-sm px-2.5 py-1.5 text-xs font-bold text-slate-700 focus:outline-none cursor-pointer"
                  >
                    <option value="All">All Segments</option>
                    <option value="Champions">Champions (VIP)</option>
                    <option value="Loyal">Loyal Customers</option>
                    <option value="Promising">Promising / New</option>
                    <option value="Attention">Need Attention</option>
                    <option value="Risk">At Risk</option>
                  </select>

                  {/* Sort Field */}
                  <select
                    value={customerSortField}
                    onChange={(e) => setCustomerSortField(e.target.value as any)}
                    className="bg-slate-50 border border-slate-200 rounded-sm px-2.5 py-1.5 text-xs font-bold text-slate-700 focus:outline-none cursor-pointer"
                  >
                    <option value="totalSpent">Sort by Spend (CLV)</option>
                    <option value="totalOrders">Sort by Orders Count</option>
                    <option value="engagementScore">Sort by Engagement Score</option>
                  </select>

                  {/* Sort Order Button */}
                  <button
                    onClick={() => setCustomerSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
                    className="bg-white hover:bg-slate-50 border border-slate-200 rounded-sm px-3 py-1.5 text-xs font-black text-slate-700 transition-all cursor-pointer"
                    title={customerSortOrder === 'desc' ? 'Descending' : 'Ascending'}
                  >
                    {customerSortOrder === 'desc' ? 'Desc ▼' : 'Asc ▲'}
                  </button>
                </div>
              </div>

              {/* Directory Table */}
              <div className="overflow-x-auto rounded-sm border border-slate-100">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-400 font-black uppercase tracking-wider text-[9px]">
                      <th className="py-3 px-4">Customer profile</th>
                      <th className="py-3 px-4">Joined Date</th>
                      <th className="py-3 px-4">Loyalty segment</th>
                      <th className="py-3 px-4 text-center">Orders</th>
                      <th className="py-3 px-4 text-center">Engagement</th>
                      <th className="py-3 px-4 text-right">Lifetime Spent (CLV)</th>
                      <th className="py-3 px-4 text-right">CRM Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-bold text-slate-600">
                    {getFilteredCustomers().length === 0 ? (
                      <tr>
                        <td colSpan={7} className="text-center text-slate-400 py-12">No registered customers match the query. Try adjusting search or filters.</td>
                      </tr>
                    ) : (
                      getFilteredCustomers().map(c => {
                        // Badge colors
                        let segmentBadge = "bg-blue-50 text-[#2874F0] border-blue-100";
                        if (c.segment.includes('Loyal')) segmentBadge = "bg-emerald-50 text-emerald-600 border-emerald-100";
                        else if (c.segment.includes('Promising')) segmentBadge = "bg-purple-50 text-purple-600 border-purple-100";
                        else if (c.segment.includes('Attention')) segmentBadge = "bg-amber-50 text-amber-600 border-amber-100";
                        else if (c.segment.includes('Risk')) segmentBadge = "bg-rose-50 text-rose-600 border-rose-100";

                        return (
                          <tr key={c.id} className="hover:bg-slate-50/50 transition-all">
                            
                            {/* Profile details */}
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={c.avatar}
                                  alt={c.name}
                                  className="w-9 h-9 object-cover rounded-full border border-slate-100 shrink-0"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="min-w-0">
                                  <h5 className="text-xs font-extrabold text-slate-900 leading-tight flex items-center gap-1.5">
                                    <span>{c.name}</span>
                                    {c.totalSpent > 50000 && (
                                      <span className="text-[8px] bg-amber-500 text-white font-black px-1 py-0.2 rounded-xs uppercase tracking-wide">Elite</span>
                                    )}
                                  </h5>
                                  <p className="text-[10px] text-slate-400 font-semibold truncate mt-0.5">{c.email}</p>
                                </div>
                              </div>
                            </td>

                            {/* Joined Date */}
                            <td className="py-3.5 px-4 text-slate-500 font-semibold">{c.joined}</td>

                            {/* Segment Badge */}
                            <td className="py-3.5 px-4">
                              <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-sm border ${segmentBadge}`}>
                                {c.segment}
                              </span>
                            </td>

                            {/* Orders Count */}
                            <td className="py-3.5 px-4 text-center text-slate-800 font-black">{c.totalOrders} placed</td>

                            {/* Engagement Score */}
                            <td className="py-3.5 px-4">
                              <div className="flex flex-col items-center gap-1">
                                <span className="text-[10px] font-black text-slate-700">{c.engagementScore}%</span>
                                <div className="w-16 bg-slate-100 h-1 rounded-full overflow-hidden">
                                  <div
                                    className={`h-full rounded-full ${c.engagementScore >= 80 ? 'bg-emerald-500' : c.engagementScore >= 50 ? 'bg-amber-400' : 'bg-rose-500'}`}
                                    style={{ width: `${c.engagementScore}%` }}
                                  />
                                </div>
                              </div>
                            </td>

                            {/* Lifetime Spent (CLV) */}
                            <td className="py-3.5 px-4 text-right text-slate-900 font-black text-xs">
                              {formatINR(c.totalSpent)}
                            </td>

                            {/* Direct Action buttons */}
                            <td className="py-3.5 px-4 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => {
                                    setSelectedAnalyticsCustomer(c);
                                    alert(`Direct Promo Code GENERATED for ${c.name}!\n\nUse Code: LOYAL${Math.round(c.totalSpent / 1000)}Y\nBenefit: Extra 15% Exclusive Discount Code dispatched to ${c.email}.`);
                                  }}
                                  className="bg-slate-50 hover:bg-[#2874F0] hover:text-white text-slate-600 border border-slate-200 hover:border-transparent font-black text-[9px] uppercase tracking-wider py-1 px-2.5 rounded-sm shadow-xs transition-all cursor-pointer"
                                  title="Issue Custom Loyalty coupon code"
                                >
                                  🎁 Promo Code
                                </button>
                                <button
                                  onClick={() => alert(`Opening simulated SMTP email composer to ${c.email}...`)}
                                  className="bg-slate-50 hover:bg-slate-150 text-slate-600 border border-slate-200 font-black text-[9px] uppercase tracking-wider py-1 px-2.5 rounded-sm shadow-xs transition-all cursor-pointer"
                                >
                                  📧 Email
                                </button>
                              </div>
                            </td>

                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* =======================================================
            TAB 4: LIVE DELIVERIES DISPATCHER
            ======================================================= */}
        {activeTab === 'shipments' && (
          <div className="space-y-4 bg-white border border-slate-200 p-5 rounded-sm shadow-sm">
            
            {/* Search filter orders */}
            <div className="relative max-w-sm">
              <input
                type="text"
                placeholder="Find orders by ID, status, customer..."
                value={shipmentSearch}
                onChange={(e) => setShipmentSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 pl-4 pr-10 text-xs font-bold placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#2874F0] text-slate-800"
              />
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-2.5 pointer-events-none" />
            </div>

            {/* Orders dispatcher block */}
            <div className="border border-slate-100 rounded-sm overflow-hidden">
              <div className="overflow-x-auto text-xs font-bold text-slate-700">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-400 uppercase tracking-wider text-left border-b border-slate-100">
                      <th className="py-3 px-4">Invoice ID</th>
                      <th className="py-3 px-4">Customer Destination</th>
                      <th className="py-3 px-4">Settlement Amount</th>
                      <th className="py-3 px-4">Transit Status</th>
                      <th className="py-3 px-4 text-right">Modify Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-semibold">
                    {filteredOrders.map((o) => (
                      <tr key={o.id} className="hover:bg-slate-50/50">
                        <td className="py-3.5 px-4 font-mono font-bold text-slate-950 flex items-center gap-2">
                          <span>{o.id}</span>
                          {/* Invoice html helper link */}
                          <a
                            href={`/api/orders/${o.id}/invoice`}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1 hover:bg-[#2874F0]/10 text-[#2874F0] rounded"
                            title="View HTML Invoice Receipt"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </a>
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-bold text-slate-950 leading-tight">{o.shippingAddress.name}</p>
                          <span className="text-[10px] text-slate-400">{o.shippingAddress.phone} | {o.shippingAddress.city}</span>
                        </td>
                        <td className="py-3.5 px-4 text-[#2874F0] font-black">{formatINR(o.total)}</td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-1.5">
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              o.status === 'Ordered' ? 'bg-amber-400' :
                              o.status === 'Shipped' ? 'bg-blue-500' :
                              o.status === 'Delivered' ? 'bg-emerald-500' : 'bg-rose-500'
                            }`} />
                            <p className={`text-[10px] font-black uppercase tracking-wider ${
                              o.status === 'Ordered' ? 'text-amber-500' :
                              o.status === 'Shipped' ? 'text-blue-500' :
                              o.status === 'Delivered' ? 'text-emerald-500' : 'text-rose-500'
                            }`}>{o.status}</p>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          {o.status !== 'Cancelled' ? (
                            <select
                              value={o.status}
                              onChange={(e) => handleStatusChange(o.id, e.target.value as any)}
                              className="bg-slate-50 border border-slate-200 rounded-sm px-2.5 py-1 font-bold focus:outline-none cursor-pointer text-xs text-slate-800"
                            >
                              <option value="Ordered">⏳ Ordered & Packaging</option>
                              <option value="Packed">📦 Packed & Dispatched</option>
                              <option value="Shipped">🚚 Shipped / In Transit</option>
                              <option value="Delivered">✅ Delivered & Settled</option>
                              <option value="Cancelled">🛑 Cancelled Transaction</option>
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

        {/* =======================================================
            TAB: REPORTS GENERATOR & ARCHIVES HUB
            ======================================================= */}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            
            <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#2874F0]" />
                <span>Executive Operations Report Center</span>
              </h3>
              <p className="text-xs font-bold text-slate-400 mt-1.5 leading-relaxed">
                Compile on-demand retail audits, net-margin margins summaries, low-safety inventory forecasts, and high-frequency consumer cohort metrics.
              </p>

              {/* Form custom compiler */}
              <form onSubmit={(e) => {
                e.preventDefault();
                setCompilingReport(true);
                setCompileSuccess(false);
                setTimeout(() => {
                  setCompilingReport(false);
                  setCompileSuccess(true);
                }, 1500);
              }} className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-5 text-xs font-bold text-slate-700 bg-slate-50 p-4 border border-slate-150 rounded-sm">
                <div className="space-y-1.5">
                  <label>Date Range Interval</label>
                  <select
                    value={reportDateRange}
                    onChange={(e) => setReportDateRange(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-sm px-2.5 py-2 focus:outline-none focus:ring-1 focus:ring-[#2874F0] cursor-pointer"
                  >
                    <option value="Today">Today (Real-time telemetry)</option>
                    <option value="This Week">This Active Week</option>
                    <option value="This Month">This Current Month</option>
                    <option value="Q2 Forecast">Q2 Forecast Target Window</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label>Product Category Node</label>
                  <select
                    value={reportCategory}
                    onChange={(e) => setReportCategory(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-sm px-2.5 py-2 focus:outline-none focus:ring-1 focus:ring-[#2874F0] cursor-pointer"
                  >
                    <option value="All Categories">All Catalog Nodes</option>
                    <option value="Electronics">Electronics Hardware</option>
                    <option value="Mobiles">Mobiles & Accessories</option>
                    <option value="Grocery">Premium Grocery</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label>Target Audit Metric</label>
                  <select
                    value={reportMetric}
                    onChange={(e) => setReportMetric(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-sm px-2.5 py-2 focus:outline-none focus:ring-1 focus:ring-[#2874F0] cursor-pointer"
                  >
                    <option value="Net Revenue">Net Revenue Margin</option>
                    <option value="Safety Stock Velocity">Safety Stock depletion velocity</option>
                    <option value="AOV Conversion">AOV Basket Conversion Lift</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={compilingReport}
                    className="w-full bg-[#2874F0] hover:bg-[#1259c3] text-white font-extrabold text-xs uppercase tracking-wider py-2.5 px-4 rounded-sm transition-all border-none cursor-pointer text-center h-[38px] flex items-center justify-center shadow-md active:scale-95"
                  >
                    {compilingReport ? (
                      <div className="flex items-center gap-2">
                        <div className="w-3.5 h-3.5 border-2 border-t-transparent border-white rounded-full animate-spin" />
                        <span>Compiling...</span>
                      </div>
                    ) : "Compile Custom Audit"}
                  </button>
                </div>
              </form>

              {compileSuccess && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold p-3 rounded-sm mt-4 flex items-center justify-between animate-fadeIn">
                  <span>Custom {reportMetric} report compiled for {reportDateRange} ({reportCategory})! Downloading compiled XLSX...</span>
                  <button onClick={() => setCompileSuccess(false)} className="text-emerald-500 hover:text-emerald-700 bg-transparent border-none cursor-pointer font-black">X</button>
                </div>
              )}
            </div>

            {/* List archived reports */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4">
                <h4 className="text-xs font-black uppercase text-slate-800 tracking-wider">Archived Executive Reports</h4>
                <div className="space-y-3 pt-1">
                  {[
                    { title: "Q2 Operations Financial Statement & Audit", size: "2.4 MB", type: "PDF Summary", date: "Jun 28, 2026" },
                    { title: "AI Stock Replenishment Forecast (60 Days)", size: "840 KB", type: "XLSX Ledger", date: "Jun 25, 2026" },
                    { title: "Customer Cohorts Retention Matrix", size: "1.2 MB", type: "CSV Database", date: "Jun 15, 2026" },
                    { title: "Dynamic Elasticity Pricing Report", size: "3.1 MB", type: "PDF Analysis", date: "Jun 10, 2026" },
                  ].map((rep, idx) => (
                    <div key={idx} className="border border-slate-100 p-3.5 rounded-sm flex items-center justify-between hover:bg-slate-50/50 transition-all">
                      <div className="min-w-0 pr-3">
                        <p className="text-xs font-black text-slate-900 truncate leading-tight">{rep.title}</p>
                        <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-wider">{rep.type} • Compiled: {rep.date}</p>
                      </div>
                      <button
                        onClick={() => alert(`Downloading archived ledger "${rep.title}" (${rep.size})`)}
                        className="bg-slate-50 hover:bg-[#2874F0] hover:text-white text-slate-600 border border-slate-200 hover:border-transparent font-black text-[9px] uppercase tracking-wider py-1.5 px-3 rounded-sm transition-all cursor-pointer whitespace-nowrap active:scale-95"
                      >
                        Download ({rep.size})
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Static business report KPIs */}
              <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-4 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-black uppercase text-slate-800 tracking-wider">Automated Daily Subscriptions</h4>
                  <p className="text-[10px] text-slate-400 font-semibold mt-1">
                    System operations triggers automatic data dispatch to registered shareholders at 00:00 UTC daily.
                  </p>
                </div>
                
                <div className="space-y-3.5 text-xs font-bold text-slate-700">
                  <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                    <span className="text-slate-500">Warehouse Safety Ledger</span>
                    <span className="text-emerald-600">Active SMTP Dispatch</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                    <span className="text-slate-500">AOV Price Optimization Log</span>
                    <span className="text-emerald-600">Active SMTP Dispatch</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                    <span className="text-slate-500">Anomalous Security Telemetry</span>
                    <span className="text-[#2874F0]">Enterprise Slack Trigger</span>
                  </div>
                </div>

                <div className="bg-blue-50/50 p-3 rounded-sm border border-blue-100 text-[10px] text-slate-500 font-semibold leading-relaxed">
                  💡 <strong>Operations Ledger Notice:</strong> Automated report compiling is connected securely to Flipkart Operations APIs. Custom queries will not affect live catalog read speeds.
                </div>
              </div>

            </div>

          </div>
        )}

        {/* =======================================================
            TAB: OPERATIONS SETTINGS CONTROL PANEL
            ======================================================= */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            
            <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
                <Settings className="w-5 h-5 text-[#2874F0]" />
                <span>SmartCart Operations Parameters</span>
              </h3>
              <p className="text-xs font-bold text-slate-400 mt-1.5 leading-relaxed">
                Control safety stock triggers, average pricing optimization margins, marketing automation discount coupon bounds, and telemetry notification logs channel states.
              </p>

              <form onSubmit={(e) => {
                e.preventDefault();
                setSettingsSuccess(true);
                setTimeout(() => setSettingsSuccess(false), 5000);
              }} className="space-y-6 mt-5 text-xs font-bold text-slate-700">
                
                {/* System variables */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  <div className="space-y-2">
                    <label className="text-slate-600 block">Operational Safety Stock Limit (units)</label>
                    <input
                      type="number"
                      required
                      value={safetyStockLimit}
                      onChange={(e) => setSafetyStockLimit(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-[#2874F0] text-slate-800 font-black"
                    />
                    <p className="text-[10px] text-slate-400 font-semibold leading-normal">
                      Dispatches Safety-Stock Red Alerts when a product inventory drops below this parameter.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-slate-600 block">Pricing Optimization Margin Floor (%)</label>
                    <input
                      type="number"
                      required
                      value={dynamicPricingFloor}
                      onChange={(e) => setDynamicPricingFloor(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-[#2874F0] text-slate-800 font-black"
                    />
                    <p className="text-[10px] text-slate-400 font-semibold leading-normal">
                      Specifies the minimum acceptable gross profit margin floor for dynamic automated sales price optimization.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-slate-600 block">AI Marketing Voucher Attachment</label>
                    <select
                      value={aiCouponConfig}
                      onChange={(e) => setAiCouponConfig(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 focus:outline-none text-slate-800 font-black cursor-pointer"
                    >
                      <option value="RETENTION15">RETENTION15 — 15% Standard coupon</option>
                      <option value="WINBACK25">WINBACK25 — 25% Win-back coupon</option>
                      <option value="LOYALSHIP">LOYALSHIP — Free shipping code</option>
                    </select>
                    <p className="text-[10px] text-slate-400 font-semibold leading-normal">
                      Attaches this active promotion coupon code to churn mitigation email automation sequences.
                    </p>
                  </div>

                </div>

                {/* Automation Toggles */}
                <div className="border-t border-slate-100 pt-5 space-y-4">
                  <h4 className="text-xs font-black uppercase text-slate-800 tracking-wider">Operations Notification Channels</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    <div className="flex items-center justify-between p-3.5 border border-slate-150 rounded-sm hover:bg-slate-50/50 transition-all bg-slate-50/20">
                      <div className="pr-3">
                        <p className="text-slate-900 leading-snug">SMTP Daily Dispatching</p>
                        <span className="text-[10px] text-slate-400 font-semibold leading-normal block mt-0.5">Sends automated Q2 logs at 00:00 UTC.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={smtpLogsEnabled}
                        onChange={() => setSmtpLogsEnabled(!smtpLogsEnabled)}
                        className="w-4 h-4 accent-[#2874F0] cursor-pointer shrink-0"
                      />
                    </div>

                    <div className="flex items-center justify-between p-3.5 border border-slate-150 rounded-sm hover:bg-slate-50/50 transition-all bg-slate-50/20">
                      <div className="pr-3">
                        <p className="text-slate-900 leading-snug">WhatsApp Business API</p>
                        <span className="text-[10px] text-slate-400 font-semibold leading-normal block mt-0.5">Dispatches safety messages to mobile.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={whatsappApiEnabled}
                        onChange={() => setWhatsappApiEnabled(!whatsappApiEnabled)}
                        className="w-4 h-4 accent-[#2874F0] cursor-pointer shrink-0"
                      />
                    </div>

                    <div className="flex items-center justify-between p-3.5 border border-slate-150 rounded-sm hover:bg-slate-50/50 transition-all bg-slate-50/20">
                      <div className="pr-3">
                        <p className="text-slate-900 leading-snug">Push Notification Triggers</p>
                        <span className="text-[10px] text-slate-400 font-semibold leading-normal block mt-0.5">Enables active browser popup status logs.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={pushTriggersEnabled}
                        onChange={() => setPushTriggersEnabled(!pushTriggersEnabled)}
                        className="w-4 h-4 accent-[#2874F0] cursor-pointer shrink-0"
                      />
                    </div>

                  </div>
                </div>

                <div className="pt-4 flex justify-between items-center gap-4 border-t border-slate-100">
                  <span className="text-[10px] text-slate-400 font-bold max-w-md">
                    ⚠️ Settings modification takes immediate effect on active operations telemetry streams.
                  </span>
                  <button
                    type="submit"
                    className="py-2.5 px-6 bg-[#2874F0] hover:bg-[#1259c3] text-white rounded-sm text-xs font-black uppercase tracking-wider border-none shadow transition-colors cursor-pointer active:scale-95"
                  >
                    Save Operations Parameters
                  </button>
                </div>

              </form>

              {settingsSuccess && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold p-3 rounded-sm mt-4 flex items-center justify-between animate-fadeIn">
                  <span>SmartCart Operations configurations updated and compiled successfully project-wide!</span>
                  <button onClick={() => setSettingsSuccess(false)} className="text-emerald-500 hover:text-emerald-700 bg-transparent border-none cursor-pointer font-black">X</button>
                </div>
              )}
            </div>

          </div>
        )}

      </div> {/* Closes scrollable page portal */}
    </div> {/* Closes body frame */}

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
              className="fixed inset-6 md:inset-x-auto md:w-3/5 md:mx-auto max-w-2xl bg-white border border-slate-200 rounded-sm p-6 z-50 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                <h3 className="font-black text-xs uppercase tracking-wider text-slate-800">
                  {editingProduct ? '✏️ Edit Catalog Specifications' : '➕ Insert New Catalog Product'}
                </h3>
                <button
                  onClick={() => setShowProductModal(false)}
                  className="p-1 bg-slate-100 text-slate-500 rounded-sm text-xs font-bold px-2 py-1 cursor-pointer border-none"
                >
                  X
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-4 text-xs font-bold text-slate-700">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label>Product Name</label>
                    <input
                      type="text"
                      required
                      value={pName}
                      onChange={(e) => setPName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 font-semibold"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label>Brand Manufacturer</label>
                    <input
                      type="text"
                      required
                      value={pBrand}
                      onChange={(e) => setPBrand(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 font-semibold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label>Catalog Category Node</label>
                    <select
                      value={pCategory}
                      onChange={(e) => setPCategory(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 cursor-pointer font-semibold"
                    >
                      <option>Mobiles</option>
                      <option>Laptops</option>
                      <option>Headphones</option>
                      <option>Smart Watches</option>
                      <option>Televisions</option>
                      <option>Women's Fashion</option>
                      <option>Men's Fashion</option>
                      <option>Groceries</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label>Main Image Unsplash URL</label>
                    <input
                      type="text"
                      required
                      value={pImage1}
                      onChange={(e) => setPImage1(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 font-semibold"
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
                    className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 font-medium"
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
                        if (pDiscountPrice > 0 && original > 0) {
                          setPDiscountPercentage(Math.round(((original - pDiscountPrice) / original) * 100));
                        }
                      }}
                      className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 font-semibold"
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
                      className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 font-semibold"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label>Discount percentage (%)</label>
                    <input
                      type="number"
                      value={pDiscountPercentage}
                      onChange={(e) => setPDiscountPercentage(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 font-semibold"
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
                      className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 font-semibold"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label>Transit Days</label>
                    <input
                      type="number"
                      required
                      value={pDeliveryDays}
                      onChange={(e) => setPDeliveryDays(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 font-semibold"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label>Registered Seller Name</label>
                    <input
                      type="text"
                      required
                      value={pSellerName}
                      onChange={(e) => setPSellerName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 font-semibold"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-4 py-3 bg-[#2874F0] hover:bg-[#1259c3] text-white rounded-sm text-xs uppercase tracking-widest font-extrabold shadow-md cursor-pointer transition-colors border-none"
                >
                  Confirm Specifications update
                </button>

              </form>

            </motion.div>
          </>
        )}

        {/* =======================================================
            MODAL: CAMPAIGN LAUNCHER & DISPATCH FLOWS
            ======================================================= */}
        {campaignModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setCampaignModalOpen(false)}
              className="fixed inset-0 bg-black/60 z-50 pointer-events-auto"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white w-full max-w-lg p-6 rounded-sm shadow-2xl z-50 border border-slate-200 pointer-events-auto overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#2874F0]" />
                    <span>Compile Marketing Outreach Campaign</span>
                  </h3>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">Target segment: <strong className="text-[#2874F0]">{selectedCampaignSegment}</strong></p>
                </div>
                <button
                  onClick={() => setCampaignModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 bg-transparent border-none cursor-pointer text-lg font-black"
                >
                  &times;
                </button>
              </div>

              <div className="mt-4 space-y-4 text-xs font-bold text-slate-700">
                <div className="space-y-1">
                  <label>Outreach Medium / Channels</label>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="border border-[#2874F0] bg-blue-50/50 p-2.5 rounded-sm flex items-center gap-2 cursor-pointer">
                      <div className="w-3 h-3 rounded-full bg-[#2874F0]" />
                      <span>SMTP Email Sequence</span>
                    </div>
                    <div className="border border-slate-200 p-2.5 rounded-sm flex items-center gap-2 cursor-not-allowed opacity-50">
                      <div className="w-3 h-3 rounded-full bg-slate-300" />
                      <span>WhatsApp push (Requires API)</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label>Outreach Promotion Coupon Code</label>
                  <select
                    value={promoCouponValue}
                    onChange={(e) => setPromoCouponValue(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 text-xs font-bold text-slate-800 focus:outline-none"
                  >
                    <option value="15%">15% Off (RECOMMENDED) — code: RETENTION15</option>
                    <option value="25%">25% Rescue Discount — code: WINBACK25</option>
                    <option value="FreeShipping">Free Express Shipping — code: LOYALSHIP</option>
                    <option value="None">No Coupon Code attachment</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label>Email template subject</label>
                  <input
                    type="text"
                    defaultValue={`Exclusive smart perks for our SmartCart ${selectedCampaignSegment}! 🛍️`}
                    className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 text-xs font-semibold text-[#2874F0] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label>Personalized Body Layout (Markdown & Dynamic Merges)</label>
                  <textarea
                    rows={6}
                    defaultValue={`Hello {{customer_name}},\n\nWe love having you as a top buyer in our SmartCart community! To celebrate our latest arrivals, we've dispatched an exclusive perk code valid for the next 48 hours:\n\n🎟️ Code: RETENTION15 (Extra 15% Off)\n\nDiscover the best tech, fashion, and accessory deals with free premium express shipping.\n\nWarm regards,\nThe SmartCart Operations Team`}
                    className="w-full bg-slate-50 border border-slate-200 rounded-sm py-2 px-3 text-xs font-semibold text-slate-800 focus:outline-none font-mono"
                  />
                </div>

                <div className="bg-slate-50 p-3 rounded-sm border border-slate-100 text-[10px] text-slate-500 font-semibold leading-relaxed">
                  ⚠️ <strong>Operational Notice:</strong> Clicking "Execute Segment Dispatch" will query our database for all users categorized as <strong>{selectedCampaignSegment}</strong>, perform template syntax merges, and pipe SMTP records immediately.
                </div>

                <button
                  onClick={handleExecuteCampaignInUI}
                  className="w-full mt-2 py-3 bg-[#2874F0] hover:bg-[#1259c3] text-white rounded-sm text-xs uppercase tracking-widest font-extrabold shadow-md cursor-pointer transition-all border-none"
                >
                  Execute Segment Dispatch
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};
