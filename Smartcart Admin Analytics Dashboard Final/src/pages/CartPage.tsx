/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, ShoppingCart, AlertCircle, Sparkles, ArrowRight } from 'lucide-react';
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
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F1F3F6] p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white border border-slate-200 rounded-sm p-10 text-center max-w-md shadow-sm"
        >
          <ShoppingCart className="w-16 h-16 text-slate-300 mx-auto mb-4 stroke-[1.5]" />
          <h2 className="text-xl font-black text-slate-800">Your Cart is Empty</h2>
          <p className="text-slate-400 text-xs mt-1.5 mb-8 font-semibold">
            Looks like you haven't added anything to your cart yet. Explore our curated collections of premium items.
          </p>
          <button
            onClick={() => navigateTo('home')}
            className="w-full bg-[#2874F0] hover:bg-[#1259c3] text-white py-3 rounded-sm font-bold text-xs uppercase tracking-wider shadow cursor-pointer transition-colors border-none"
          >
            Start Smart Shopping
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#F1F3F6] text-slate-800 transition-colors duration-300 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-2xl font-black tracking-tight text-slate-900 mb-6">
          Shopping Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* COLUMN A: PRODUCTS LIST TABLE (lg:cols-8) */}
          <div className="lg:col-span-8 space-y-4">
            
            {cart.map((item) => (
              <motion.div
                key={item.product.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white border border-slate-200 p-4 md:p-5 rounded-sm shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between"
              >
                
                {/* Visual Thumbnail & Metadata */}
                <div className="flex gap-4 items-center w-full md:w-auto">
                  <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-sm p-1 shrink-0 flex items-center justify-center">
                    <img src={item.product.images[0]} alt={item.product.name} className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400">{item.product.brand}</span>
                    <h3 
                      onClick={() => navigateTo('details')} 
                      className="text-xs font-bold text-slate-800 line-clamp-1 hover:text-[#2874F0] cursor-pointer transition-colors"
                    >
                      {item.product.name}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-semibold">Seller: {item.product.sellerName}</p>
                    
                    {/* Prices row */}
                    <div className="flex items-baseline gap-2 pt-0.5">
                      <span className="text-xs font-black text-slate-900">
                        {formatINR(item.product.discountPrice)}
                      </span>
                      {item.product.originalPrice > item.product.discountPrice && (
                        <span className="text-[10px] text-slate-400 line-through font-semibold">
                          {formatINR(item.product.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Increments & Destructive Actions Row */}
                <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto border-t md:border-t-0 border-slate-100 pt-3 md:pt-0">
                  
                  {/* Counter widget */}
                  <div className="flex items-center border border-slate-200 rounded-sm bg-slate-100 font-black text-xs">
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                      className="px-2.5 py-1 hover:bg-slate-200 rounded-l-sm cursor-pointer border-none bg-transparent"
                    >
                      -
                    </button>
                    <span className="px-3 text-slate-800">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                      className="px-2.5 py-1 hover:bg-slate-200 rounded-r-sm cursor-pointer border-none bg-transparent"
                    >
                      +
                    </button>
                  </div>

                  {/* Pricing Total */}
                  <div className="text-right hidden md:block">
                    <p className="text-[10px] text-slate-400 leading-none mb-1">Total</p>
                    <p className="text-xs font-black text-slate-900 leading-none">
                      {formatINR(item.product.discountPrice * item.quantity)}
                    </p>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-2 rounded-sm text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors border-none bg-transparent cursor-pointer"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                </div>

              </motion.div>
            ))}

          </div>

          {/* COLUMN B: PRICE DETAILS & INVOICE SUMMARY BOARD (lg:cols-4) */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* 1. COUPON CODES COMPONENT */}
            <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-3">
              <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Apply Promo Voucher</h4>
              
              {!activeCoupon ? (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter Coupon Code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-sm px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#2874F0] flex-1 font-bold text-slate-800 uppercase placeholder-slate-400"
                  />
                  <button
                    type="submit"
                    className="bg-[#2874F0] hover:bg-[#1259c3] text-white px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider cursor-pointer border-none"
                  >
                    Apply
                  </button>
                </form>
              ) : (
                <div className="flex items-center justify-between bg-emerald-50 text-emerald-600 border border-emerald-200 p-2.5 rounded-sm">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 fill-emerald-500 text-emerald-500" />
                    <div>
                      <p className="text-[11px] font-extrabold uppercase">{activeCoupon.code} Applied</p>
                      <p className="text-[9px] text-emerald-500 font-semibold">You saved {formatINR(activeCoupon.discount)}</p>
                    </div>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs text-rose-500 font-bold hover:underline border-none bg-transparent cursor-pointer"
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
                  🎉 Promo code applied! Discount is active.
                </div>
              )}

              <div className="text-[10px] bg-blue-50 p-2 rounded-sm text-[#2874F0] font-bold space-y-1.5">
                <p>💡 Click an Available Voucher to Auto-Apply:</p>
                <div className="flex flex-col gap-1 pt-1">
                  <button
                    type="button"
                    onClick={() => handleApplyQuickCoupon('SMART50')}
                    className="flex justify-between items-center bg-white border border-blue-100 hover:bg-blue-50 p-1.5 rounded-sm cursor-pointer text-[10px] text-left transition-colors font-bold"
                  >
                    <span>🎟️ <span className="font-extrabold uppercase text-[#2874F0]">SMART50</span></span>
                    <span className="text-slate-500 font-semibold">Flat ₹50 off</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyQuickCoupon('SMARTCART10')}
                    className="flex justify-between items-center bg-white border border-blue-100 hover:bg-blue-50 p-1.5 rounded-sm cursor-pointer text-[10px] text-left transition-colors font-bold"
                  >
                    <span>🎟️ <span className="font-extrabold uppercase text-[#2874F0]">SMARTCART10</span></span>
                    <span className="text-slate-500 font-semibold">10% off cart</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 2. PRICE DETAILS INVOICE BOARD */}
            <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm space-y-3">
              
              <h3 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-2">
                Price Summary
              </h3>

              <div className="space-y-2 font-semibold text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Price ({cart.length} items)</span>
                  <span className="text-slate-900 font-bold">{formatINR(subtotal)}</span>
                </div>

                {activeCoupon && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Coupon Discount</span>
                    <span>- {formatINR(discount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>GST (18% inclusive)</span>
                  <span className="text-slate-900 font-bold">{formatINR(gst)}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span>Delivery Charges</span>
                  {deliveryCharges === 0 ? (
                    <span className="text-emerald-600 font-black uppercase text-[10px]">FREE Shipping</span>
                  ) : (
                    <span className="text-slate-900 font-bold">{formatINR(deliveryCharges)}</span>
                  )}
                </div>

                {deliveryCharges > 0 && (
                  <div className="text-[9px] text-amber-600 font-bold bg-amber-50 p-1.5 rounded-sm">
                    Add {formatINR(500 - subtotal + discount)} more to unlock FREE Delivery!
                  </div>
                )}
              </div>

              <div className="border-t border-slate-100 my-3" />

              <div className="flex justify-between items-baseline text-slate-900">
                <span className="text-xs font-black uppercase tracking-wider">Total Amount</span>
                <span className="text-lg font-black text-[#2874F0]">{formatINR(total)}</span>
              </div>

              <button
                onClick={handleProceedToCheckout}
                className="w-full mt-3 py-3 bg-[#2874F0] hover:bg-[#1259c3] text-white rounded-sm font-extrabold text-xs uppercase tracking-wider shadow-md hover:shadow-blue-500/10 transition-all flex items-center justify-center gap-2 group cursor-pointer border-none"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <p className="text-[9px] text-center text-slate-400 pt-1 leading-none">
                🔒 Secure payments powered by PCI-compliant merchant channels.
              </p>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
