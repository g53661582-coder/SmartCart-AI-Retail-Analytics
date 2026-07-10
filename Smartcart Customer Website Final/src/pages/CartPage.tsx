/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, ShoppingCart, Tag, AlertCircle, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const CartPage: React.FC = () => {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    activeCoupon,
    applyCoupon,
    removeCoupon,
    navigateTo
  } = useApp();

  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<boolean>(false);

  // Financial calculations
  const subtotal = cart.reduce((sum, item) => sum + item.product.discountPrice * item.quantity, 0);
  const discount = activeCoupon ? activeCoupon.discount : 0;
  const taxableAmount = Math.max(0, subtotal - discount);
  const gst = Math.round(taxableAmount * 0.18);
  const deliveryCharges = taxableAmount >= 500 || subtotal === 0 ? 0 : 40;
  const total = taxableAmount + gst + deliveryCharges;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    setCouponSuccess(false);

    if (!couponCode) return;

    const success = applyCoupon(couponCode);
    if (success) {
      setCouponSuccess(true);
      setCouponCode('');
    } else {
      setCouponError("Invalid promo code. Try 'SMART50', 'DIWALI200', or 'SMARTCART10'.");
    }
  };

  const handleApplyQuickCoupon = (code: string) => {
    setCouponError(null);
    setCouponSuccess(false);
    const success = applyCoupon(code);
    if (success) {
      setCouponSuccess(true);
      setCouponCode('');
    } else {
      setCouponError("Could not apply promo voucher.");
    }
  };

  const handleProceedToCheckout = () => {
    if (cart.length === 0) return;
    navigateTo('checkout');
  };

  const formatINR = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(num);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F1F3F6] dark:bg-slate-950 p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-10 text-center max-w-md shadow-sm"
        >
          <ShoppingCart className="w-16 h-16 text-slate-300 mx-auto mb-4 stroke-[1.5]" />
          <h2 className="text-xl font-black text-slate-800 dark:text-white">Your Cart is Empty</h2>
          <p className="text-slate-400 text-sm mt-1.5 mb-8 font-medium">
            Looks like you haven't added anything to your cart yet. Explore our curated collections of premium items.
          </p>
          <button
            onClick={() => navigateTo('home')}
            className="w-full bg-[#2874F0] hover:bg-[#1259c3] text-white py-3 rounded-sm font-bold text-xs uppercase tracking-wider shadow cursor-pointer transition-colors"
          >
            Start Smart Shopping
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#F1F3F6] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-8">
          Shopping Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN A: PRODUCTS LIST TABLE (lg:cols-8) */}
          <div className="lg:col-span-8 space-y-4">
            
            {cart.map((item) => (
              <motion.div
                key={item.product.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 md:p-6 rounded-sm shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between"
              >
                
                {/* Visual Thumbnail & Metadata */}
                <div className="flex gap-4 items-center w-full md:w-auto">
                  <div className="w-20 h-20 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-sm p-2 shrink-0 flex items-center justify-center">
                    <img src={item.product.images[0]} alt={item.product.name} className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">{item.product.brand}</span>
                    <h3 
                      onClick={() => navigateTo('details')} 
                      className="text-sm font-bold text-slate-800 dark:text-slate-100 line-clamp-1 hover:text-[#2874F0] dark:hover:text-blue-400 cursor-pointer transition-colors"
                    >
                      {item.product.name}
                    </h3>
                    <p className="text-xs text-slate-400 font-semibold">Seller: {item.product.sellerName}</p>
                    
                    {/* Prices row */}
                    <div className="flex items-baseline gap-2 pt-1">
                      <span className="text-sm font-black text-slate-900 dark:text-white">
                        {formatINR(item.product.discountPrice)}
                      </span>
                      {item.product.originalPrice > item.product.discountPrice && (
                        <span className="text-xs text-slate-400 line-through font-semibold">
                          {formatINR(item.product.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Increments & Destructive Actions Row */}
                <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto border-t md:border-t-0 border-slate-100 dark:border-slate-800 pt-4 md:pt-0">
                  
                  {/* Counter widget */}
                  <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-sm bg-slate-100 dark:bg-slate-800 font-black text-xs">
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                      className="px-3 py-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-l-sm"
                    >
                      -
                    </button>
                    <span className="px-3 text-slate-800 dark:text-slate-100">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                      className="px-3 py-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-r-sm"
                    >
                      +
                    </button>
                  </div>

                  {/* Pricing Total */}
                  <div className="text-right hidden md:block">
                    <p className="text-xs text-slate-400">Total Price</p>
                    <p className="text-sm font-black text-slate-900 dark:text-white">
                      {formatINR(item.product.discountPrice * item.quantity)}
                    </p>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-2.5 rounded-sm text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                </div>

              </motion.div>
            ))}

          </div>

          {/* COLUMN B: PRICE DETAILS & INVOICE SUMMARY BOARD (lg:cols-4) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* 1. COUPON CODES COMPONENT */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-sm shadow-sm space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Apply Promo Voucher</h4>
              
              {!activeCoupon ? (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter Coupon Code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm px-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#2874F0] flex-1 font-bold text-slate-800 dark:text-slate-100 uppercase placeholder-slate-400 dark:placeholder-slate-500"
                  />
                  <button
                    type="submit"
                    className="bg-[#2874F0] hover:bg-[#1259c3] text-white px-4 rounded-sm text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
              ) : (
                <div className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 border border-emerald-200 dark:border-emerald-900 p-3 rounded-sm">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 fill-emerald-500 text-emerald-500" />
                    <div>
                      <p className="text-xs font-extrabold uppercase">{activeCoupon.code} Applied</p>
                      <p className="text-[10px] text-emerald-500 font-semibold">You saved {formatINR(activeCoupon.discount)}</p>
                    </div>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs text-rose-500 font-bold hover:underline"
                  >
                    Remove
                  </button>
                </div>
              )}

              {couponError && (
                <div className="text-[10px] font-bold text-rose-500 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{couponError}</span>
                </div>
              )}

              {couponSuccess && (
                <div className="text-[10px] font-black text-emerald-600">
                  🎉 Promo code applied successfully! Special discounts applied.
                </div>
              )}

              <div className="text-[10px] bg-blue-50 dark:bg-blue-950/30 p-2.5 rounded-sm text-[#2874F0] font-bold space-y-1.5">
                <p>💡 Click an Available Voucher to Auto-Apply:</p>
                <div className="flex flex-col gap-1 pt-1">
                  <button
                    type="button"
                    onClick={() => handleApplyQuickCoupon('SMART50')}
                    className="flex justify-between items-center bg-white dark:bg-slate-800 border border-blue-100 dark:border-blue-900/30 hover:bg-blue-50 dark:hover:bg-blue-950/30 p-1.5 rounded-sm cursor-pointer text-[10px] text-left transition-colors font-bold"
                  >
                    <span>🎟️ <span className="font-extrabold uppercase text-[#2874F0]">SMART50</span></span>
                    <span className="text-slate-500 font-semibold">Flat ₹50 cash off</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyQuickCoupon('SMARTCART10')}
                    className="flex justify-between items-center bg-white dark:bg-slate-800 border border-blue-100 dark:border-blue-900/30 hover:bg-blue-50 dark:hover:bg-blue-950/30 p-1.5 rounded-sm cursor-pointer text-[10px] text-left transition-colors font-bold"
                  >
                    <span>🎟️ <span className="font-extrabold uppercase text-[#2874F0]">SMARTCART10</span></span>
                    <span className="text-slate-500 font-semibold">10% off cart total</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyQuickCoupon('DIWALI200')}
                    className="flex justify-between items-center bg-white dark:bg-slate-800 border border-blue-100 dark:border-blue-900/30 hover:bg-blue-50 dark:hover:bg-blue-950/30 p-1.5 rounded-sm cursor-pointer text-[10px] text-left transition-colors font-bold"
                  >
                    <span>🎟️ <span className="font-extrabold uppercase text-[#2874F0]">DIWALI200</span></span>
                    <span className="text-slate-500 font-semibold">Flat ₹200 savings</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 2. PRICE DETAILS INVOICE BOARD */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-sm shadow-sm space-y-4">
              
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-3">
                Price Summary
              </h3>

              <div className="space-y-3 font-semibold text-xs text-slate-600 dark:text-slate-300">
                <div className="flex justify-between">
                  <span>Price ({cart.length} items)</span>
                  <span className="text-slate-900 dark:text-white font-bold">{formatINR(subtotal)}</span>
                </div>

                {activeCoupon && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Coupon Discount ({activeCoupon.code})</span>
                    <span>- {formatINR(discount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>GST (18% inclusive)</span>
                  <span className="text-slate-900 dark:text-white font-bold">{formatINR(gst)}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span>Delivery Charges</span>
                  {deliveryCharges === 0 ? (
                    <span className="text-emerald-600 font-black uppercase text-[10px]">FREE Shipping</span>
                  ) : (
                    <span className="text-slate-900 dark:text-white font-bold">{formatINR(deliveryCharges)}</span>
                  )}
                </div>

                {deliveryCharges > 0 && (
                  <div className="text-[10px] text-amber-600 font-bold bg-amber-50 dark:bg-amber-950/20 p-2 rounded-sm">
                    Add {formatINR(500 - subtotal + discount)} more to unlock FREE Delivery!
                  </div>
                )}
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 my-4" />

              <div className="flex justify-between items-baseline text-slate-900 dark:text-white">
                <span className="text-sm font-black uppercase tracking-wider">Total Amount</span>
                <span className="text-xl font-black text-[#2874F0]">{formatINR(total)}</span>
              </div>

              {/* checkout action */}
              <button
                onClick={handleProceedToCheckout}
                className="w-full mt-4 py-3.5 bg-[#2874F0] hover:bg-[#1259c3] text-white rounded-sm font-extrabold text-xs uppercase tracking-wider shadow-lg hover:shadow-blue-500/10 transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <p className="text-[10px] text-center text-slate-400 pt-2">
                🔒 Safe payments. Fast transaction processing.
              </p>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
