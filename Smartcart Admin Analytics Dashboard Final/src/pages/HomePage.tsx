/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BannerSlider } from '../components/BannerSlider';
import { CategoryChips } from '../components/CategoryChips';
import { ProductCard } from '../components/ProductCard';
import { Filter, Star, RefreshCw, SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';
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
    setSearchQuery
  } = useApp();

  // Mobile Filters Modal State
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Price Range slider local state (to avoid lag during drags)
  const [tempMinPrice, setTempMinPrice] = useState(priceRange[0]);
  const [tempMaxPrice, setTempMaxPrice] = useState(priceRange[1]);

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

  return (
    <div className="bg-[#F1F3F6] text-slate-800 transition-colors duration-300 min-h-screen">
      
      {/* 1. SCROLLABLE CATEGORIES BAR */}
      <CategoryChips />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* 2. HERO SLIDER */}
        <div className="mb-6">
          <BannerSlider />
        </div>

        {/* 3. CORE PORTAL GRID */}
        <div className="flex gap-6 items-start">
          
          {/* A. DESKTOP STICKY FILTERS SIDEBAR */}
          <aside className="hidden lg:block w-60 shrink-0 bg-white border border-slate-200 p-5 rounded-sm shadow-sm sticky top-20 space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 font-black text-xs uppercase tracking-wider">
                <Filter className="w-4 h-4 text-[#2874F0]" />
                <span>Filters</span>
              </div>
              <button
                onClick={handleResetFilters}
                className="text-[10px] text-rose-500 font-bold hover:underline flex items-center gap-1 cursor-pointer border-none bg-transparent"
              >
                <RefreshCw className="w-3 h-3" />
                Reset All
              </button>
            </div>

            {/* Price Filter */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Price Threshold</h4>
              <div className="space-y-4">
                <div className="flex gap-2 items-center text-[10px] font-bold">
                  <div className="flex-1 bg-slate-100 py-1.5 px-2 rounded-sm text-center">
                    Min: {formatINR(tempMinPrice)}
                  </div>
                  <span className="text-slate-300">—</span>
                  <div className="flex-1 bg-slate-100 py-1.5 px-2 rounded-sm text-center">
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
                    className="w-full accent-[#2874F0] h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                  />
                  <input
                    type="range"
                    min="1000"
                    max="200000"
                    step="1000"
                    value={tempMaxPrice}
                    onChange={(e) => setTempMaxPrice(Number(e.target.value))}
                    className="w-full accent-[#2874F0] h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <button
                  onClick={handlePriceApply}
                  className="w-full py-1.5 bg-slate-100 hover:bg-[#2874F0] hover:text-white border border-slate-200 rounded-sm text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer"
                >
                  Apply Price
                </button>
              </div>
            </div>

            {/* Rating Filter */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Minimum Rating</h4>
              <div className="space-y-1.5">
                {[4, 3, 2].map((stars) => (
                  <button
                    key={stars}
                    onClick={() => setSelectedRating(stars)}
                    className={`w-full flex items-center justify-between p-2 rounded-sm text-[10px] font-bold border transition-all cursor-pointer ${
                      selectedRating === stars
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'border-slate-100 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      <div className="flex text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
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
              <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Sort Ordering</h4>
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
                    className={`w-full text-left p-2 rounded-sm font-bold transition-all border-none bg-transparent cursor-pointer ${
                      sortOption === opt.value
                        ? 'bg-blue-50 text-[#2874F0]'
                        : 'hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

          </aside>

          {/* B. MAIN SHOPPING GRID COLUMN */}
          <div className="flex-1 space-y-4">
            
            {/* Catalog Info Header */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between bg-white border border-slate-200 p-4 rounded-sm shadow-sm">
              <div className="space-y-0.5">
                <div className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">
                  SmartCart Catalogue
                </div>
                <h3 className="text-base font-black text-slate-900">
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
                  className="flex lg:hidden items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-[#2874F0] hover:text-white rounded-sm text-xs font-bold uppercase tracking-wider transition-all w-full justify-center border border-slate-200 cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Configure Filters
                </button>

                <div className="hidden lg:flex items-center gap-2 bg-slate-50 p-1.5 rounded-sm border border-slate-200/50">
                  <ArrowUpDown className="w-4 h-4 text-[#2874F0]" />
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="bg-transparent border-none text-xs font-bold text-slate-700 focus:outline-none cursor-pointer pr-4"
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
                <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Active Filters:</span>
                {selectedCategory !== 'All' && (
                  <span className="inline-flex items-center gap-1 bg-[#2874F0] text-white px-2.5 py-0.5 rounded-sm text-[10px] font-black uppercase shadow-sm">
                    {selectedCategory}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCategory('All')} />
                  </span>
                )}
                {selectedRating > 0 && (
                  <span className="inline-flex items-center gap-1 bg-emerald-600 text-white px-2.5 py-0.5 rounded-sm text-[10px] font-black uppercase shadow-sm">
                    {selectedRating}★ & Up
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedRating(0)} />
                  </span>
                )}
                {searchQuery && (
                  <span className="inline-flex items-center gap-1 bg-indigo-600 text-white px-2.5 py-0.5 rounded-sm text-[10px] font-black uppercase shadow-sm">
                    Search: "{searchQuery}"
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSearchQuery('')} />
                  </span>
                )}
                {(priceRange[0] > 0 || priceRange[1] < 200000) && (
                  <span className="inline-flex items-center gap-1 bg-amber-600 text-white px-2.5 py-0.5 rounded-sm text-[10px] font-black uppercase shadow-sm">
                    {formatINR(priceRange[0])} - {formatINR(priceRange[1])}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => { setPriceRange([0, 200000]); setTempMinPrice(0); setTempMaxPrice(200000); }} />
                  </span>
                )}
                <button
                  onClick={handleResetFilters}
                  className="text-[11px] font-bold text-rose-500 hover:underline ml-auto border-none bg-transparent cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* Products grid */}
            {catalogLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="bg-white border border-slate-200 rounded-sm overflow-hidden shadow-sm p-4 space-y-4 animate-pulse">
                    <div className="bg-slate-100 aspect-square w-full rounded-sm" />
                    <div className="space-y-2">
                      <div className="bg-slate-100 h-3 w-1/4 rounded-full" />
                      <div className="bg-slate-100 h-4 w-3/4 rounded-full" />
                      <div className="bg-slate-100 h-3 w-1/2 rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white border border-slate-200 rounded-sm p-12 text-center max-w-lg mx-auto shadow-sm"
              >
                <SlidersHorizontal className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h4 className="text-base font-black text-slate-800">No Matching Products</h4>
                <p className="text-slate-400 text-xs mt-1 mb-6 font-semibold leading-relaxed">
                  We couldn't find any items matching your selected filter guidelines. Try adjusting your parameters.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-[#2874F0] hover:bg-[#1259c3] text-white px-6 py-2.5 rounded-sm font-bold text-xs uppercase tracking-wider shadow cursor-pointer border-none"
                >
                  Reset Catalog Filters
                </button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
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
              className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 rounded-t-sm p-6 z-50 max-h-[85vh] overflow-y-auto space-y-6 text-slate-800"
            >
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2 font-black text-xs uppercase tracking-wider">
                  <Filter className="w-4 h-4 text-[#2874F0]" />
                  <span>Configure Filters</span>
                </div>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1 bg-slate-100 rounded-full text-slate-500 cursor-pointer border-none"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Price Filter */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Price Threshold</h4>
                <div className="space-y-4">
                  <div className="flex gap-2 items-center text-xs font-bold">
                    <div className="flex-1 bg-slate-100 p-2 rounded-sm text-center">
                      Min: {formatINR(tempMinPrice)}
                    </div>
                    <span className="text-slate-300">—</span>
                    <div className="flex-1 bg-slate-100 p-2 rounded-sm text-center">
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
                      className={`flex flex-col items-center justify-center p-3 rounded-sm text-xs font-bold border transition-all cursor-pointer border-none bg-transparent ${
                        selectedRating === stars
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : 'border-slate-100 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-sm font-black">{stars}★</span>
                      <span className="text-[10px] text-slate-400">& Up</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="flex gap-4 pt-4 border-t border-slate-100">
                <button
                  onClick={handleResetFilters}
                  className="flex-1 py-3 bg-rose-50 text-rose-600 rounded-sm text-xs font-bold uppercase tracking-wider cursor-pointer border-none"
                >
                  Reset All
                </button>
                <button
                  onClick={() => {
                    handlePriceApply();
                    setMobileFiltersOpen(false);
                  }}
                  className="flex-1 py-3 bg-[#2874F0] text-white rounded-sm text-xs font-bold uppercase tracking-wider shadow cursor-pointer border-none"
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
