/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { Star, Heart, ShoppingCart, Check, Flame, Award } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, wishlist, addToCart, fetchProductById, navigateTo } = useApp();

  const isWishlisted = wishlist.some(item => item.id === product.id);

  const handleCardClick = async () => {
    await fetchProductById(product.id);
    navigateTo('details');
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  // Format currency in Indian numbering system
  const formatINR = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(num);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={handleCardClick}
      className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-md overflow-hidden shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 flex flex-col h-full cursor-pointer relative group"
    >
      
      {/* WISHLIST TOGGLE BUTTON */}
      <button
        onClick={handleWishlistToggle}
        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 dark:bg-slate-800/90 backdrop-blur-md text-slate-400 dark:text-slate-300 hover:text-rose-500 hover:scale-110 active:scale-95 transition-all shadow-sm border border-slate-100 dark:border-slate-700"
        title="Add to Wishlist"
      >
        <Heart className={`w-4 h-4 transition-colors ${isWishlisted ? 'fill-rose-500 stroke-rose-500 text-rose-500' : ''}`} />
      </button>

      {/* FLOATING STATUS BADGES */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1 items-start pointer-events-none">
        {product.isBestSeller && (
          <span className="flex items-center gap-1 bg-yellow-400 text-slate-950 font-black text-[10px] tracking-wider px-2 py-0.5 rounded-sm uppercase shadow-sm">
            <Award className="w-3 h-3 stroke-[2.5]" />
            Best Seller
          </span>
        )}
        {product.isTrending && (
          <span className="flex items-center gap-1 bg-emerald-500 text-white font-black text-[10px] tracking-wider px-2 py-0.5 rounded-sm uppercase shadow-sm">
            <Flame className="w-3 h-3 fill-white" />
            Trending
          </span>
        )}
      </div>

      {/* PRODUCT IMAGE WRAPPER */}
      <div className="w-full aspect-square bg-slate-50 dark:bg-slate-900 overflow-hidden relative flex items-center justify-center p-4 border-b border-slate-100 dark:border-slate-800">
        <img
          src={product.images[0]}
          alt={product.name}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          loading="lazy"
        ></img>
        {/* Discount overlay percentage badge */}
        {product.discountPercentage > 0 && (
          <div className="absolute bottom-3 left-3 bg-rose-600 text-white font-black text-[10px] tracking-wider px-2.5 py-1 rounded-sm uppercase shadow">
            {product.discountPercentage}% OFF
          </div>
        )}
      </div>

      {/* PRODUCT DATA */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-2.5">
        
        <div className="space-y-1">
          {/* Brand Name */}
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
            {product.brand}
          </span>
          {/* Product Title */}
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 line-clamp-2 leading-snug group-hover:text-[#2874F0] dark:group-hover:text-blue-400 transition-colors">
            {product.name}
          </h3>
          
          {/* Rating & Assured Badge */}
          <div className="flex items-center justify-between gap-1.5 pt-0.5">
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5 bg-emerald-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded-sm">
                <span>{product.rating.toFixed(1)}</span>
                <Star className="w-2.5 h-2.5 fill-white stroke-none" />
              </div>
              <span className="text-xs text-slate-400 font-semibold">
                ({product.reviewsCount.toLocaleString()})
              </span>
            </div>
            {/* Gold Assured badge mimic */}
            <div className="flex items-center gap-0.5 bg-yellow-400/10 border border-yellow-400/40 text-yellow-800 dark:text-yellow-400 text-[9px] font-black px-1.5 py-0.2 rounded-sm uppercase tracking-wider scale-95 origin-right">
              <span>Smart</span>
              <span className="text-[#2874F0] italic">Assured</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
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

          {/* Delivery & Seller Stats */}
          <div className="flex flex-col gap-0.5 text-[11px] text-slate-400 font-semibold">
            {product.isFreeDelivery && (
              <span className="text-emerald-600 flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wide">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                Free Delivery
              </span>
            )}
            <span>Get it in {product.deliveryDays} {product.deliveryDays === 1 ? 'day' : 'days'}</span>
          </div>

          {/* ADD TO CART ACTION BAR */}
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`w-full py-2 rounded-sm text-xs font-bold uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-1.5 border cursor-pointer ${
              product.stock === 0
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 border-transparent cursor-not-allowed'
                : 'bg-[#2874F0] hover:bg-[#1259c3] text-white border-transparent active:scale-[0.98] transition-colors'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>

      </div>

    </motion.div>
  );
};
