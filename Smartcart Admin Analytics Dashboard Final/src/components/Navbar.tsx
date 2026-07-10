/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Search, MapPin, Heart, ShoppingCart, Package, User, LogOut, ChevronDown, Menu, ShoppingBag, Shield, Tag, Grid } from 'lucide-react';
import { Product } from '../types';

export const Navbar: React.FC<{ onMenuToggle?: () => void }> = ({ onMenuToggle }) => {
  const {
    currentUser,
    logout,
    cart,
    wishlist,
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
    fetchProductById,
    activePage,
    navigateTo
  } = useApp();

  const [profileOpen, setProfileOpen] = useState(false);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // Format currency in Indian numbering system
  const formatINR = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(num);
  };

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const response = await fetch('/api/products');
        if (response.ok) {
          const contentType = response.headers.get('content-type');
          if (contentType && contentType.includes('application/json')) {
            const data = await response.json();
            if (Array.isArray(data)) {
              setAllProducts(data);
            } else {
              console.warn('Navbar search auto-complete: products data is not an array', data);
            }
          } else {
            console.warn('Navbar search auto-complete: expected JSON but received:', contentType);
          }
        }
      } catch (err) {
        console.error('Failed to load all products for search auto-complete', err);
      }
    };
    fetchAll();
  }, []);

  const query = searchQuery.trim().toLowerCase();

  // Categories suggestions (unique)
  const uniqueCategories: string[] = Array.from(new Set(allProducts.map(p => p.category)));
  const suggestedCategories = query
    ? uniqueCategories.filter(cat => cat.toLowerCase().includes(query)).slice(0, 3)
    : [];

  // Brands suggestions (unique)
  const uniqueBrands: string[] = Array.from(new Set(allProducts.map(p => p.brand)));
  const suggestedBrands = query
    ? uniqueBrands.filter(brand => brand.toLowerCase().includes(query)).slice(0, 3)
    : [];

  // Products suggestions (by name, brand, or category)
  const suggestedProducts = query
    ? allProducts.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.brand.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query)
      ).slice(0, 5)
    : [];

  const hasSuggestions = suggestedCategories.length > 0 || suggestedBrands.length > 0 || suggestedProducts.length > 0;

  // Totals for badges
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  return (
    <header className="sticky top-0 z-50 bg-[#2874F0] text-white shadow-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* BRAND LOGO */}
          <div className="flex items-center gap-4">
            {onMenuToggle && (
              <button onClick={onMenuToggle} className="p-1 md:hidden hover:bg-white/10 rounded-lg">
                <Menu className="w-6 h-6" />
              </button>
            )}
            <div 
              onClick={() => navigateTo(currentUser?.role === 'admin' ? 'admin' : 'home')}
              className="flex items-center gap-2 cursor-pointer select-none active:scale-95 transition-transform"
            >
              <div className="p-1.5 rounded-sm bg-white text-[#2874F0] shadow-sm">
                <ShoppingBag className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-black italic tracking-tight leading-none">
                  Smart<span className="text-yellow-300">Cart</span>
                </span>
                <span className="text-[10px] italic text-blue-100 flex items-center gap-1 leading-none mt-0.5">
                  Explore <span className="text-yellow-300 font-extrabold flex items-center gap-0.5">Plus <span className="text-xs">✦</span></span>
                </span>
              </div>
            </div>
          </div>

          {/* DELIVER TO LOCATION (Only shown for customer/home) */}
          {currentUser?.role === 'customer' && (
            <div className="hidden lg:flex items-center gap-1.5 text-xs text-blue-100 hover:text-white cursor-pointer select-none">
              <MapPin className="w-4 h-4 text-yellow-300" />
              <div>
                <p className="text-[10px] text-blue-200">Deliver to</p>
                <p className="font-bold">Bengaluru 560001</p>
              </div>
            </div>
          )}

          {/* GLOBAL INTEGRATED SEARCH BAR */}
          {currentUser?.role === 'customer' && (
            <div className="flex-1 max-w-lg md:mx-4 relative group">
              <div className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Search for products, brands and more..."
                  value={searchQuery}
                  onFocus={() => setIsOpen(true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setIsOpen(false);
                    }
                  }}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsOpen(true);
                    if (activePage !== 'home') {
                      navigateTo('home');
                    }
                  }}
                  className="w-full bg-white text-slate-800 rounded-sm py-2 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-300 placeholder-slate-400 shadow-sm"
                />
                <Search className="w-4.5 h-4.5 text-[#2874F0] absolute right-3 pointer-events-none" />

                {/* Autocomplete Dropdown */}
                {isOpen && hasSuggestions && (
                  <div className="absolute top-full left-0 right-0 mt-1.5 bg-white text-slate-800 rounded-sm shadow-2xl border border-slate-200 z-50 max-h-[420px] overflow-y-auto divide-y divide-slate-100 font-sans">
                    
                    {/* Categories Section */}
                    {suggestedCategories.length > 0 && (
                      <div className="p-2">
                        <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 px-3 py-1 select-none">
                          Categories
                        </div>
                        <div className="space-y-0.5">
                          {suggestedCategories.map((cat) => (
                            <button
                              key={cat}
                              onClick={() => {
                                setSelectedCategory(cat);
                                setSearchQuery('');
                                setIsOpen(false);
                                if (activePage !== 'home') {
                                  navigateTo('home');
                                }
                              }}
                              className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 rounded-sm flex items-center gap-2 transition-colors cursor-pointer"
                            >
                              <Grid className="w-3.5 h-3.5 text-[#2874F0] shrink-0" />
                              <span className="truncate">{cat}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Brands Section */}
                    {suggestedBrands.length > 0 && (
                      <div className="p-2">
                        <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 px-3 py-1 select-none">
                          Brands
                        </div>
                        <div className="space-y-0.5">
                          {suggestedBrands.map((brand) => (
                            <button
                              key={brand}
                              onClick={() => {
                                setSearchQuery(brand);
                                setSelectedCategory('All');
                                setIsOpen(false);
                                if (activePage !== 'home') {
                                  navigateTo('home');
                                }
                              }}
                              className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 rounded-sm flex items-center gap-2 transition-colors cursor-pointer"
                            >
                              <Tag className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
                              <span className="truncate">{brand}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Products Section */}
                    {suggestedProducts.length > 0 && (
                      <div className="p-2">
                        <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 px-3 py-1 select-none">
                          Suggested Products
                        </div>
                        <div className="space-y-0.5">
                          {suggestedProducts.map((p) => (
                            <button
                              key={p.id}
                              onClick={async () => {
                                setIsOpen(false);
                                await fetchProductById(p.id);
                                navigateTo('details');
                              }}
                              className="w-full text-left px-3 py-2 hover:bg-slate-50 rounded-sm flex items-center gap-3 transition-colors cursor-pointer"
                            >
                              <div className="w-9 h-9 shrink-0 bg-slate-50 border border-slate-100 rounded p-1 flex items-center justify-center">
                                <img src={p.images[0]} alt={p.name} className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-extrabold text-[#2874F0] uppercase tracking-wider text-[8px] mb-0.5 leading-none">{p.brand}</p>
                                <p className="text-xs font-bold text-slate-800 truncate leading-tight">{p.name}</p>
                                <p className="text-[10px] font-black text-slate-900 mt-0.5">{formatINR(p.discountPrice)}</p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                )}
              </div>

              {/* Suggestions Overlay Backdrop */}
              {isOpen && hasSuggestions && (
                <div className="fixed inset-0 z-40 bg-transparent" onClick={() => setIsOpen(false)} />
              )}
            </div>
          )}

          {/* RIGHT ACTION ROW */}
          <div className="flex items-center gap-1 md:gap-3">
            
            {currentUser?.role === 'customer' && (
              <>
                {/* Wishlist Trigger */}
                <button
                  onClick={() => navigateTo('wishlist')}
                  className={`p-2 rounded-full hover:bg-white/10 transition-colors relative ${activePage === 'wishlist' ? 'bg-white/10' : ''}`}
                  title="My Wishlist"
                >
                  <Heart className={`w-5 h-5 ${activePage === 'wishlist' ? 'fill-rose-500 stroke-rose-500' : ''}`} />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#2874F0] shadow">
                      {wishlistCount}
                    </span>
                  )}
                </button>

                {/* Cart Trigger */}
                <button
                  onClick={() => navigateTo('cart')}
                  className={`p-2 rounded-full hover:bg-white/10 transition-colors relative ${activePage === 'cart' ? 'bg-white/10' : ''}`}
                  title="My Cart"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-yellow-300 text-slate-950 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#2874F0] shadow">
                      {cartCount}
                    </span>
                  )}
                </button>

                {/* Orders Tracker */}
                <button
                  onClick={() => navigateTo('orders')}
                  className={`hidden md:flex items-center gap-1 py-1.5 px-3 rounded-lg hover:bg-white/10 transition-colors text-sm font-semibold ${
                    activePage === 'orders' ? 'bg-white/10' : ''
                  }`}
                >
                  <Package className="w-4 h-4" />
                  <span>Orders</span>
                </button>
              </>
            )}

            {currentUser?.role === 'admin' && (
              <div className="flex items-center gap-1 bg-red-600/30 px-3 py-1.5 rounded-lg border border-red-500/20 text-xs font-bold uppercase tracking-wider text-red-200">
                <Shield className="w-3.5 h-3.5" />
                Admin Mode
              </div>
            )}

            {/* Profile Menu Trigger */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-1 py-1.5 px-2 md:px-3 rounded-lg hover:bg-white/10 transition-colors text-sm font-bold select-none cursor-pointer"
              >
                <div className="w-6 h-6 rounded-full bg-yellow-300 text-slate-900 flex items-center justify-center text-xs font-black">
                  {currentUser?.name?.slice(0, 1) || 'U'}
                </div>
                <span className="hidden md:inline max-w-[80px] truncate">{currentUser?.name || 'Account'}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* DROPDOWN OPTIONS */}
              {profileOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setProfileOpen(false)} />
                  <div className="absolute right-0 mt-2 w-48 rounded-md bg-white text-slate-800 shadow-2xl border border-slate-200 py-2 z-20">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="text-sm font-bold truncate">{currentUser?.email}</p>
                    </div>

                    {currentUser?.role === 'customer' && (
                      <>
                        <button
                          onClick={() => { navigateTo('profile'); setProfileOpen(false); }}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-slate-100 flex items-center gap-2 cursor-pointer border-none bg-transparent"
                        >
                          <User className="w-4 h-4 text-slate-400" />
                          My Profile
                        </button>
                        <button
                          onClick={() => { navigateTo('orders'); setProfileOpen(false); }}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-slate-100 flex items-center gap-2 cursor-pointer border-none bg-transparent"
                        >
                          <Package className="w-4 h-4 text-slate-400" />
                          My Orders
                        </button>
                        <button
                          onClick={() => { navigateTo('wishlist'); setProfileOpen(false); }}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-slate-100 flex items-center gap-2 cursor-pointer border-none bg-transparent"
                        >
                          <Heart className="w-4 h-4 text-slate-400" />
                          My Wishlist
                        </button>
                      </>
                    )}

                    {currentUser?.role === 'admin' && (
                      <button
                        onClick={() => { navigateTo('admin'); setProfileOpen(false); }}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-slate-100 flex items-center gap-2 font-bold text-red-600 cursor-pointer border-none bg-transparent"
                      >
                        <Shield className="w-4 h-4" />
                        Admin Panel
                      </button>
                    )}

                    <div className="border-t border-slate-100 my-1" />
                    <button
                      onClick={() => { logout(); setProfileOpen(false); }}
                      className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-2 font-bold cursor-pointer border-none bg-transparent"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
