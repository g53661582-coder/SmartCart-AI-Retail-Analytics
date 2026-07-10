/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { Heart, Trash2, ShoppingCart, Star, Award, Flame } from 'lucide-react';
import { motion } from 'motion/react';

export const WishlistPage: React.FC = () => {
  const { wishlist, removeFromWishlist, toggleWishlist, addToCart, navigateTo } = useApp();

  const handleAddToCart = (product: any) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
  };

  const formatINR = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(num);
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F1F3F6] dark:bg-slate-950 p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-10 text-center max-w-md shadow-sm"
        >
          <Heart className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4 stroke-[1.5]" />
          <h2 className="text-xl font-black text-slate-800 dark:text-white">Your Wishlist is Empty</h2>
          <p className="text-slate-400 dark:text-slate-400 text-sm mt-1.5 mb-8 font-medium">
            Keep track of premium products you love. Pin items of interest here and monitor them easily.
          </p>
          <button
            onClick={() => navigateTo('home')}
            className="w-full bg-[#2874F0] hover:bg-[#1259c3] text-white py-3 rounded-sm font-bold text-xs uppercase tracking-wider shadow cursor-pointer transition-colors"
          >
            Find Beautiful Deals
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#F1F3F6] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-8">
          My Wishlisted Favorites ({wishlist.length} {wishlist.length === 1 ? 'item' : 'items'})
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-500/20 transition-all duration-300 flex flex-col h-full relative group"
            >
              
              {/* REMOVE TRIGGER ACCENT */}
              <button
                onClick={() => removeFromWishlist(product.id)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/70 dark:bg-slate-800/80 backdrop-blur-md text-rose-500 hover:scale-110 active:scale-95 transition-all shadow-sm border border-slate-100 dark:border-slate-700 cursor-pointer"
                title="Remove from Wishlist"
              >
                <Trash2 className="w-4 h-4 text-rose-500" />
              </button>

              {/* Status Indicator */}
              <div className="absolute top-3 left-3 z-10 flex flex-col gap-1 items-start pointer-events-none text-[10px]">
                {product.isBestSeller && (
                  <span className="flex items-center gap-1 bg-yellow-400 text-slate-950 font-black tracking-wider px-2 py-0.5 rounded-sm uppercase shadow-sm">
                    <Award className="w-3 h-3 stroke-[2.5]" />
                    Best Seller
                  </span>
                )}
              </div>

              {/* Image Frame */}
              <div 
                onClick={() => { navigateTo('details'); }}
                className="w-full aspect-square bg-slate-50 dark:bg-slate-950 overflow-hidden relative flex items-center justify-center p-4 cursor-pointer"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Data parameters */}
              <div className="p-4 flex flex-col flex-1 justify-between gap-2.5">
                
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                    {product.brand}
                  </span>
                  <h3 
                    onClick={() => { navigateTo('details'); }}
                    className="text-sm font-bold text-slate-800 dark:text-slate-200 line-clamp-2 leading-snug hover:text-[#2874F0] dark:hover:text-blue-400 cursor-pointer transition-colors"
                  >
                    {product.name}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1.5 pt-0.5">
                    <div className="flex items-center gap-0.5 bg-emerald-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded-sm">
                      <span>{product.rating.toFixed(1)}</span>
                      <Star className="w-2.5 h-2.5 fill-white stroke-none" />
                    </div>
                    <span className="text-xs text-slate-400 font-semibold">
                      ({product.reviewsCount.toLocaleString()} reviews)
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {/* Prices */}
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-black text-slate-900 dark:text-white">
                      {formatINR(product.discountPrice)}
                    </span>
                    {product.originalPrice > product.discountPrice && (
                      <span className="text-xs text-slate-400 line-through font-semibold">
                        {formatINR(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  {/* Add to Cart CTA */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full py-2 bg-blue-50 dark:bg-slate-800 text-[#2874F0] dark:text-blue-400 border border-blue-200 dark:border-slate-700 hover:bg-[#2874F0] hover:text-white dark:hover:bg-blue-600 dark:hover:text-white rounded-sm text-xs font-black uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>Move to Cart</span>
                  </button>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};
