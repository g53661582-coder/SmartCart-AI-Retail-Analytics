/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { BannerSlider } from '../components/BannerSlider';
import { CategoryChips } from '../components/CategoryChips';
import { ProductCard } from '../components/ProductCard';
import { Filter, Star, RefreshCw, SlidersHorizontal, X, ArrowUpDown, Gift, Ticket, Sparkles, Clock, Heart, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const HomePage: React.FC = () => {
  const {
    products,
    catalogLoading,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    selectedRating,
    setSelectedRating,
    sortOption,
    setSortOption,
    searchQuery,
    setSearchQuery,
    fetchProducts,
    cart,
    applyCoupon,
    activeCoupon,
    navigateTo,
    wishlist,
    toggleWishlist,
    addToCart,
    fetchProductById
  } = useApp();

  // Mobile Filters Modal State
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Price Range slider local state (to avoid lag during rapid drags)
  const [tempMinPrice, setTempMinPrice] = useState(priceRange[0]);
  const [tempMaxPrice, setTempMaxPrice] = useState(priceRange[1]);

  const [bannerMessage, setBannerMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleApplyFestivalCoupon = () => {
    setBannerMessage(null);
    const subtotal = cart.reduce((sum, item) => sum + item.product.discountPrice * item.quantity, 0);
    
    if (subtotal > 2000) {
      const success = applyCoupon('SMART500');
      if (success) {
        setBannerMessage({
          type: 'success',
          text: '🎉 Coupon SMART500 applied successfully! You saved ₹500 on your order. Go to Cart to checkout!'
        });
      } else {
        setBannerMessage({
          type: 'error',
          text: 'Could not apply coupon SMART500. Please try again.'
        });
      }
    } else {
      if (cart.length === 0) {
        setBannerMessage({
          type: 'error',
          text: 'Your cart is empty! Add products worth more than ₹2,000 to apply coupon SMART500.'
        });
      } else {
        const remaining = 2000 - subtotal;
        setBannerMessage({
          type: 'error',
          text: `Add items worth ₹${remaining} more to unlock the ₹500 OFF special festival discount!`
        });
      }
    }
  };

  const handlePriceApply = () => {
    setPriceRange([tempMinPrice, tempMaxPrice]);
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setPriceRange([0, 200000]);
    setTempMinPrice(0);
    setTempMaxPrice(200000);
    setSelectedRating(0);
    setSortOption('trending');
  };

  const formatINR = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(num);
  };

  // Flash Sale States and Refs
  const [flashSaleTime, setFlashSaleTime] = useState(10512); // ~2 hours 55 minutes
  const flashScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlashSaleTime((prev) => (prev > 0 ? prev - 1 : 10512));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatFlashTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return {
      hours: h.toString().padStart(2, '0'),
      minutes: m.toString().padStart(2, '0'),
      seconds: s.toString().padStart(2, '0'),
    };
  };

  const { hours: flashHrs, minutes: flashMins, seconds: flashSecs } = formatFlashTime(flashSaleTime);

  const scrollFlashSale = (direction: 'left' | 'right') => {
    if (flashScrollRef.current) {
      const { scrollLeft, clientWidth } = flashScrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth * 0.75 : scrollLeft + clientWidth * 0.75;
      flashScrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const handleProductClick = async (productId: string) => {
    await fetchProductById(productId);
    navigateTo('details');
  };

  const handleViewAllFlashSale = () => {
    handleResetFilters();
    setSortOption('discount');
    const element = document.getElementById('products-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const flashSaleProducts = products.length > 0 
    ? [...products].sort((a, b) => b.discountPercentage - a.discountPercentage).slice(0, 8)
    : [];

  return (
    <div className="bg-[#F1F3F6] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 min-h-screen">
      
      {/* 1. SCROLLABLE CATEGORIES BAR */}
      <CategoryChips />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* 2. HERO SLIDER */}
        <div className="mb-8">
          <BannerSlider />
        </div>

        {/* PREMIUM FLASH SALE SECTION (Flipkart Inspired) */}
        {flashSaleProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8 rounded-2xl bg-gradient-to-r from-orange-500 via-rose-500 to-red-600 p-5 md:p-6 shadow-xl relative overflow-hidden border border-orange-400/20"
          >
            {/* Decorative abstract elements */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-red-800/30 rounded-full blur-3xl pointer-events-none" />

            {/* Header Area */}
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/20 pb-4 mb-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="bg-white/20 p-1.5 rounded-lg backdrop-blur-md">
                    <Clock className="w-5 h-5 text-yellow-300 animate-pulse" />
                  </div>
                  <h3 className="text-lg md:text-xl font-black text-white uppercase tracking-tight font-sans">
                    ⚡ FLASH SALE
                  </h3>
                </div>

                {/* Countdown Timer */}
                <div className="flex items-center gap-2 text-white">
                  <span className="text-[10px] md:text-xs font-black uppercase tracking-widest text-orange-100">ENDS IN:</span>
                  <div className="flex items-center gap-1">
                    <div className="bg-slate-950/80 backdrop-blur-sm px-2.5 py-1 rounded border border-white/20 font-mono font-black text-xs md:text-sm text-yellow-300 shadow">
                      {flashHrs}
                    </div>
                    <span className="font-extrabold text-white text-xs md:text-sm animate-ping">:</span>
                    <div className="bg-slate-950/80 backdrop-blur-sm px-2.5 py-1 rounded border border-white/20 font-mono font-black text-xs md:text-sm text-yellow-300 shadow">
                      {flashMins}
                    </div>
                    <span className="font-extrabold text-white text-xs md:text-sm animate-ping">:</span>
                    <div className="bg-slate-950/80 backdrop-blur-sm px-2.5 py-1 rounded border border-white/20 font-mono font-black text-xs md:text-sm text-yellow-300 shadow">
                      {flashSecs}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Scroll controls & View All button */}
              <div className="flex items-center justify-between sm:justify-end gap-3">
                <div className="hidden md:flex items-center gap-1.5">
                  <button
                    onClick={() => scrollFlashSale('left')}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all border border-white/20 shadow active:scale-95 cursor-pointer"
                    title="Scroll Left"
                  >
                    <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
                  </button>
                  <button
                    onClick={() => scrollFlashSale('right')}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all border border-white/20 shadow active:scale-95 cursor-pointer"
                    title="Scroll Right"
                  >
                    <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>

                <button
                  onClick={handleViewAllFlashSale}
                  className="px-5 py-2 bg-white hover:bg-orange-50 active:scale-95 text-orange-600 font-extrabold text-xs uppercase tracking-wider rounded-lg shadow-md transition-all cursor-pointer border border-transparent shrink-0"
                >
                  View All
                </button>
              </div>
            </div>

            {/* Horizontal Cards Row */}
            <div
              ref={flashScrollRef}
              className="relative z-10 flex gap-4 overflow-x-auto pb-3 scroll-smooth snap-x scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent"
              style={{ scrollbarWidth: 'thin' }}
            >
              {flashSaleProducts.map((prod) => {
                const isWishlisted = wishlist.some(item => item.id === prod.id);
                return (
                  <div
                    key={prod.id}
                    onClick={() => handleProductClick(prod.id)}
                    className="snap-start flex-none w-[170px] sm:w-[210px] bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-xl p-3 border border-transparent dark:border-slate-800/80 flex flex-col justify-between hover:shadow-2xl transition-all duration-300 relative group cursor-pointer"
                  >
                    {/* Wishlist Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(prod);
                      }}
                      className="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm text-slate-400 hover:text-rose-500 hover:scale-115 active:scale-95 transition-all shadow-sm border border-slate-100 dark:border-slate-800"
                      title="Add to Wishlist"
                    >
                      <Heart className={`w-3.5 h-3.5 transition-colors ${isWishlisted ? 'fill-rose-500 stroke-rose-500 text-rose-500' : ''}`} />
                    </button>

                    <div>
                      {/* Product Image */}
                      <div className="w-full aspect-square bg-slate-50 dark:bg-slate-950 rounded-lg overflow-hidden p-2 flex items-center justify-center mb-2.5 relative border border-slate-100/50 dark:border-slate-800/50">
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                        />
                        {/* Discount Overlay Badge */}
                        <div className="absolute bottom-1.5 left-1.5 bg-rose-600 text-white font-extrabold text-[9px] px-2 py-0.5 rounded-sm uppercase tracking-wider shadow">
                          {prod.discountPercentage}% OFF
                        </div>
                      </div>

                      {/* Brand & Name */}
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">
                          {prod.brand}
                        </span>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-2 leading-tight group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors">
                          {prod.name}
                        </h4>
                      </div>
                    </div>

                    {/* Pricing and Cart Action */}
                    <div className="mt-3.5 space-y-2">
                      <div>
                        {/* Prices */}
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-sm font-black text-slate-900 dark:text-white">
                            {formatINR(prod.discountPrice)}
                          </span>
                          {prod.originalPrice > prod.discountPrice && (
                            <span className="text-[10px] text-slate-400 line-through font-semibold">
                              {formatINR(prod.originalPrice)}
                            </span>
                          )}
                        </div>
                        <div className="text-[9px] font-black uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                          Save {formatINR(prod.originalPrice - prod.discountPrice)}
                        </div>
                      </div>

                      {/* Add to Cart Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(prod, 1);
                        }}
                        disabled={prod.stock === 0}
                        className={`w-full py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-1 cursor-pointer border ${
                          prod.stock === 0
                            ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-transparent cursor-not-allowed'
                            : 'bg-gradient-to-r from-orange-500 to-rose-600 text-white hover:from-orange-600 hover:to-rose-700 border-transparent active:scale-[0.97]'
                        }`}
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>{prod.stock === 0 ? 'Sold Out' : 'Add to Cart'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* 3. CORE PORTAL GRID */}
        <div className="flex gap-8 items-start">
          
          {/* A. DESKTOP STICKY FILTERS SIDEBAR */}
          <aside className="hidden lg:block w-64 shrink-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-sm shadow-sm sticky top-24 space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2 font-black text-sm uppercase tracking-wider">
                <Filter className="w-4 h-4 text-[#2874F0]" />
                <span>Filters</span>
              </div>
              <button
                onClick={handleResetFilters}
                className="text-xs text-rose-500 font-bold hover:underline flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                Reset All
              </button>
            </div>

            {/* Price Filter */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Price Threshold</h4>
              <div className="space-y-4">
                <div className="flex gap-2 items-center text-xs font-bold">
                  <div className="flex-1 bg-slate-100 dark:bg-slate-800 p-2 rounded-sm text-center">
                    Min: {formatINR(tempMinPrice)}
                  </div>
                  <span className="text-slate-300">—</span>
                  <div className="flex-1 bg-slate-100 dark:bg-slate-800 p-2 rounded-sm text-center">
                    Max: {formatINR(tempMaxPrice)}
                  </div>
                </div>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="150000"
                    step="500"
                    value={tempMinPrice}
                    onChange={(e) => setTempMinPrice(Number(e.target.value))}
                    className="w-full accent-[#2874F0]"
                  />
                  <input
                    type="range"
                    min="1000"
                    max="200000"
                    step="1000"
                    value={tempMaxPrice}
                    onChange={(e) => setTempMaxPrice(Number(e.target.value))}
                    className="w-full accent-[#2874F0]"
                  />
                </div>
                <button
                  onClick={handlePriceApply}
                  className="w-full py-2 bg-slate-100 dark:bg-slate-800 dark:text-slate-200 hover:bg-[#2874F0] dark:hover:bg-[#2874F0] hover:text-white rounded-sm text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                >
                  Apply Price
                </button>
              </div>
            </div>

            {/* Rating Filter */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Minimum Rating</h4>
              <div className="space-y-2">
                {[4, 3, 2].map((stars) => (
                  <button
                    key={stars}
                    onClick={() => setSelectedRating(stars)}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-xs font-bold border transition-all ${
                      selectedRating === stars
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      <div className="flex text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < stars ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="ml-1">& Up</span>
                    </div>
                    <span>{stars.toFixed(1)}★</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Filter */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Sort Ordering</h4>
              <div className="space-y-1 text-xs">
                {[
                  { value: 'trending', label: '🔥 Trending Products' },
                  { value: 'rating', label: '⭐ Highest Rated' },
                  { value: 'price_low', label: '📈 Price: Low to High' },
                  { value: 'price_high', label: '📉 Price: High to Low' },
                  { value: 'discount', label: '🏷️ Best Discount %' }
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSortOption(opt.value)}
                    className={`w-full text-left p-2.5 rounded-sm font-bold transition-all cursor-pointer ${
                      sortOption === opt.value
                        ? 'bg-blue-50 dark:bg-blue-950/30 text-[#2874F0]'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

          </aside>

          {/* B. MAIN SHOPPING GRID COLUMN */}
          <div id="products-section" className="flex-1 space-y-6">
            
            {/* Catalog Info Header */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-sm shadow-sm">
              <div className="space-y-1">
                <div className="text-xs text-slate-400 font-extrabold uppercase tracking-widest">
                  SmartCart Catalogue
                </div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {selectedCategory === 'All' ? 'Showing All Products' : `${selectedCategory} Collection`}
                  {searchQuery && ` matching "${searchQuery}"`}
                </h3>
                <p className="text-xs text-slate-400 font-semibold">
                  {products.length} products found in database
                </p>
              </div>

              {/* Mobile and quick sort toggles */}
              <div className="flex items-center gap-2 w-full md:w-auto">
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="flex lg:hidden items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-[#2874F0] hover:text-white rounded-sm text-xs font-bold uppercase tracking-wider transition-all w-full justify-center border border-slate-200 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Configure Filters
                </button>

                <div className="hidden lg:flex items-center gap-2 bg-slate-50 dark:bg-slate-800 p-1.5 rounded-sm border border-slate-200/50 dark:border-slate-700">
                  <ArrowUpDown className="w-4 h-4 text-[#2874F0]" />
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="bg-transparent border-none text-xs font-bold text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer pr-4"
                  >
                    <option value="trending">🔥 Sort: Trending</option>
                    <option value="rating">⭐ Sort: Rating</option>
                    <option value="price_low">📈 Price: Low to High</option>
                    <option value="price_high">📉 Price: High to Low</option>
                    <option value="discount">🏷️ Discount %</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Active search filters indicators */}
            {(selectedCategory !== 'All' || selectedRating > 0 || searchQuery || priceRange[0] > 0 || priceRange[1] < 200000) && (
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Active Filters:</span>
                {selectedCategory !== 'All' && (
                  <span className="inline-flex items-center gap-1.5 bg-[#2874F0] text-white px-3 py-1 rounded-sm text-xs font-bold shadow-sm">
                    {selectedCategory}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCategory('All')} />
                  </span>
                )}
                {selectedRating > 0 && (
                  <span className="inline-flex items-center gap-1.5 bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                    {selectedRating}★ & Up
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedRating(0)} />
                  </span>
                )}
                {searchQuery && (
                  <span className="inline-flex items-center gap-1.5 bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                    Search: "{searchQuery}"
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSearchQuery('')} />
                  </span>
                )}
                {(priceRange[0] > 0 || priceRange[1] < 200000) && (
                  <span className="inline-flex items-center gap-1.5 bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                    {formatINR(priceRange[0])} - {formatINR(priceRange[1])}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => { setPriceRange([0, 200000]); setTempMinPrice(0); setTempMaxPrice(200000); }} />
                  </span>
                )}
                <button
                  onClick={handleResetFilters}
                  className="text-xs font-bold text-rose-500 hover:underline ml-auto"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* Products grid or skeletons */}
            {catalogLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm p-4 space-y-4 animate-pulse">
                    <div className="bg-slate-100 dark:bg-slate-800 aspect-square w-full rounded-xl" />
                    <div className="space-y-2">
                      <div className="bg-slate-100 dark:bg-slate-800 h-3 w-1/4 rounded-full" />
                      <div className="bg-slate-100 dark:bg-slate-800 h-4 w-3/4 rounded-full" />
                      <div className="bg-slate-100 dark:bg-slate-800 h-3 w-1/2 rounded-full" />
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <div className="bg-slate-100 dark:bg-slate-800 h-6 w-1/3 rounded-full" />
                      <div className="bg-slate-100 dark:bg-slate-800 h-8 w-1/3 rounded-xl" />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-12 text-center max-w-lg mx-auto shadow-sm"
              >
                <SlidersHorizontal className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
                <h4 className="text-lg font-black text-slate-800 dark:text-white">No Matching Products</h4>
                <p className="text-slate-400 text-sm mt-1 mb-6">
                  We couldn't find any items matching your selected filter guidelines. Try adjusting your parameters.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-[#2874F0] hover:bg-[#1259c3] text-white px-6 py-2.5 rounded-sm font-bold text-xs uppercase tracking-wider shadow cursor-pointer"
                >
                  Reset Catalog Filters
                </button>
              </motion.div>
            ) : (
              <div className="space-y-8">
                {/* First Section of Products (up to 4 products) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.slice(0, 4).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Festival Special Offers Banner */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 p-6 md:p-8 text-white shadow-xl border border-amber-300/20"
                >
                  {/* Decorative background shapes */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-red-700/20 rounded-full blur-2xl pointer-events-none" />

                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-3 text-center md:text-left">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-xs font-extrabold tracking-wider uppercase text-yellow-100">
                        <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
                        <span>Limited Time Offer</span>
                      </div>
                      
                      <h2 className="text-2xl md:text-3xl font-black tracking-tight drop-shadow-sm font-sans">
                        🎉 Festival Special Offers
                      </h2>
                      
                      <p className="text-base md:text-xl font-bold text-yellow-50 drop-shadow-sm max-w-xl">
                        Extra ₹500 OFF on orders above ₹2000
                      </p>

                      <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
                        <span className="text-xs font-bold text-orange-100">Coupon:</span>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-950/30 backdrop-blur-sm border border-dashed border-white/50 rounded-lg font-mono text-sm font-extrabold tracking-wide text-yellow-300">
                          <Ticket className="w-4 h-4 text-yellow-300" />
                          <span>SMART500</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto shrink-0">
                      <button
                        onClick={handleApplyFestivalCoupon}
                        disabled={activeCoupon?.code === 'SMART500'}
                        className={`w-full md:w-auto px-8 py-3.5 rounded-xl font-black text-sm md:text-base shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer ${
                          activeCoupon?.code === 'SMART500'
                            ? 'bg-emerald-600/90 text-white cursor-not-allowed shadow-emerald-500/10'
                            : 'bg-slate-950 hover:bg-slate-900 text-white hover:shadow-orange-500/10'
                        }`}
                      >
                        <Gift className="w-5 h-5" />
                        <span>{activeCoupon?.code === 'SMART500' ? 'Coupon Applied!' : 'Shop Festival Deals'}</span>
                      </button>
                      
                      {/* Live cart progress tracker */}
                      <span className="text-xs font-semibold text-orange-50">
                        {cart.length === 0 ? (
                          "Your cart is empty"
                        ) : (
                          <>
                            Cart: <span className="font-bold text-white">₹{cart.reduce((sum, item) => sum + item.product.discountPrice * item.quantity, 0)}</span>
                            {cart.reduce((sum, item) => sum + item.product.discountPrice * item.quantity, 0) > 2000 ? (
                              <span className="text-emerald-300 font-extrabold ml-1.5">✓ Eligible!</span>
                            ) : (
                              <span className="text-yellow-200 ml-1.5">
                                (Need ₹{2000 - cart.reduce((sum, item) => sum + item.product.discountPrice * item.quantity, 0)} more)
                              </span>
                            )}
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Feedback Message */}
                  <AnimatePresence>
                    {bannerMessage && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        className={`overflow-hidden p-3.5 rounded-xl text-sm font-bold flex flex-col sm:flex-row items-center justify-between gap-3 shadow-inner ${
                          bannerMessage.type === 'success'
                            ? 'bg-emerald-500/20 text-emerald-100 border border-emerald-500/30'
                            : 'bg-rose-500/20 text-rose-100 border border-rose-500/30'
                        }`}
                      >
                        <span className="text-center sm:text-left">{bannerMessage.text}</span>
                        {bannerMessage.type === 'success' ? (
                          <button
                            onClick={() => navigateTo('cart')}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all shadow shrink-0 cursor-pointer"
                          >
                            View Cart
                          </button>
                        ) : cart.length > 0 ? (
                          <button
                            onClick={() => {
                              const el = document.getElementById('products-section');
                              if (el) el.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="px-4 py-2 bg-rose-600/30 hover:bg-rose-600/50 text-white rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all border border-rose-500/20 shrink-0 cursor-pointer"
                          >
                            Add More Items
                          </button>
                        ) : null}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Second Section of Products (remaining products) */}
                {products.length > 4 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                    {products.slice(4).map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </main>

      {/* C. MOBILE RESPONSIVE SLIDE-UP FILTER DRAWER */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed bottom-0 inset-x-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 rounded-t-sm p-6 z-50 max-h-[85vh] overflow-y-auto space-y-6 text-slate-800 dark:text-slate-100"
            >
              
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-2 font-black text-sm uppercase tracking-wider">
                  <Filter className="w-4 h-4 text-[#2874F0]" />
                  <span>Configure Filters</span>
                </div>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Price Filter */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Price Threshold</h4>
                <div className="space-y-4">
                  <div className="flex gap-2 items-center text-xs font-bold">
                    <div className="flex-1 bg-slate-100 dark:bg-slate-800 p-2 rounded-sm text-center">
                      Min: {formatINR(tempMinPrice)}
                    </div>
                    <span className="text-slate-300">—</span>
                    <div className="flex-1 bg-slate-100 dark:bg-slate-800 p-2 rounded-sm text-center">
                      Max: {formatINR(tempMaxPrice)}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="150000"
                      step="500"
                      value={tempMinPrice}
                      onChange={(e) => setTempMinPrice(Number(e.target.value))}
                      className="w-full accent-[#2874F0]"
                    />
                    <input
                      type="range"
                      min="1000"
                      max="200000"
                      step="1000"
                      value={tempMaxPrice}
                      onChange={(e) => setTempMaxPrice(Number(e.target.value))}
                      className="w-full accent-[#2874F0]"
                    />
                  </div>
                </div>
              </div>

              {/* Rating Filter */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Minimum Rating</h4>
                <div className="grid grid-cols-3 gap-2">
                  {[4, 3, 2].map((stars) => (
                    <button
                      key={stars}
                      onClick={() => setSelectedRating(stars)}
                      className={`flex flex-col items-center justify-center p-3 rounded-sm text-xs font-bold border transition-all cursor-pointer ${
                        selectedRating === stars
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="text-sm font-black">{stars}★</span>
                      <span className="text-[10px] text-slate-400">& Up</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort Filter */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Sort Ordering</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { value: 'trending', label: '🔥 Trending' },
                    { value: 'rating', label: '⭐ Rating' },
                    { value: 'price_low', label: '📈 Price: Low' },
                    { value: 'price_high', label: '📉 Price: High' },
                    { value: 'discount', label: '🏷️ Discount' }
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setSortOption(opt.value)}
                      className={`text-center p-3 rounded-sm font-bold transition-all border cursor-pointer ${
                        sortOption === opt.value
                          ? 'bg-blue-50 dark:bg-blue-950/30 border-[#2874F0] text-[#2874F0]'
                          : 'border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="flex gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={handleResetFilters}
                  className="flex-1 py-3 bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 rounded-sm text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Reset All
                </button>
                <button
                  onClick={() => {
                    handlePriceApply();
                    setMobileFiltersOpen(false);
                  }}
                  className="flex-1 py-3 bg-[#2874F0] text-white rounded-sm text-xs font-bold uppercase tracking-wider shadow cursor-pointer"
                >
                  Apply Filters
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};
