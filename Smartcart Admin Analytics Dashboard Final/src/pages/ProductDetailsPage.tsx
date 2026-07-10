/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { Star, Heart, ShoppingCart, ShieldCheck, Truck, RefreshCcw, ChevronRight, Check } from 'lucide-react';
import { motion } from 'motion/react';

export const ProductDetailsPage: React.FC = () => {
  const {
    currentProduct,
    similarProducts,
    addToCart,
    toggleWishlist,
    wishlist,
    navigateTo,
    currentUser,
    submitReview
  } = useApp();

  // Active Image Gallery State
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Pincode Checker States
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState<{ checked: boolean; valid: boolean; text: string } | null>(null);

  // Buy quantity
  const [quantity, setQuantity] = useState(1);

  // Reviews states
  const [newRating, setNewRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [newComment, setNewComment] = useState<string>('');
  const [submittingReview, setSubmittingReview] = useState<boolean>(false);
  const [reviewError, setReviewError] = useState<string>('');
  const [reviewSuccess, setReviewSuccess] = useState<boolean>(false);

  if (!currentProduct) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 bg-[#F1F3F6]">
        <div className="w-12 h-12 border-4 border-[#2874F0] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-slate-500 font-semibold">Loading product specifications...</p>
      </div>
    );
  }

  const isWishlisted = wishlist.some(item => item.id === currentProduct.id);

  // Magnifying Glass Zoom calculation
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({ x, y });
  };

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.length !== 6 || isNaN(Number(pincode))) {
      setPincodeStatus({ checked: true, valid: false, text: "Invalid code. Please enter 6 digits." });
      return;
    }

    // Mock response based on standard pincodes
    const firstDigit = pincode[0];
    if (['5', '6', '1', '4'].includes(firstDigit)) {
      setPincodeStatus({
        checked: true,
        valid: true,
        text: `⚡ Lightning Fast Delivery available! Get it by tomorrow.`
      });
    } else {
      setPincodeStatus({
        checked: true,
        valid: true,
        text: `Standard Free Delivery available. Get it in 2-3 business days.`
      });
    }
  };

  const handleBuyNow = () => {
    addToCart(currentProduct, quantity);
    navigateTo('cart');
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewError('');
    setReviewSuccess(false);

    if (newRating === 0) {
      setReviewError('Please select a star rating between 1 and 5.');
      return;
    }

    if (!newComment.trim()) {
      setReviewError('Please write some feedback comment for the product.');
      return;
    }

    try {
      setSubmittingReview(true);
      await submitReview(currentProduct.id, newRating, newComment);
      setReviewSuccess(true);
      setNewRating(0);
      setNewComment('');
      setTimeout(() => {
        setReviewSuccess(false);
      }, 4000);
    } catch (err: any) {
      setReviewError(err.response?.data?.error || 'Failed to submit review. Please try again.');
    } finally {
      setSubmittingReview(false);
    }
  };

  const formatINR = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(num);
  };

  return (
    <div className="bg-[#F1F3F6] transition-colors duration-300 min-h-screen pb-16">
      
      {/* 1. BREADCRUMBS RAIL */}
      <div className="bg-white border-b border-slate-200 py-3 text-[10px] font-extrabold text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-1.5 uppercase tracking-wider">
          <span className="cursor-pointer hover:text-[#2874F0]" onClick={() => navigateTo('home')}>Home</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="cursor-pointer hover:text-[#2874F0]">{currentProduct.category}</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-800 max-w-xs truncate">{currentProduct.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* 2. MAIN LAYOUT DUAL COLUMNS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* COLUMN A: GALLERY COLUMN (lg:cols-5) */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="flex gap-4">
              
              {/* Vertical Side Selectors */}
              {currentProduct.images.length > 1 && (
                <div className="flex flex-col gap-2 shrink-0">
                  {currentProduct.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => { setActiveImageIdx(idx); }}
                      className={`w-12 h-12 bg-white border rounded-sm p-1 overflow-hidden transition-all cursor-pointer ${
                        activeImageIdx === idx ? 'border-[#2874F0] shadow' : 'border-slate-200'
                      }`}
                    >
                      <img src={img} alt="Thumbnail" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}

              {/* Main Zoomable Screen */}
              <div className="flex-1 bg-white border border-slate-200 rounded-sm aspect-square overflow-hidden relative flex items-center justify-center p-6 shadow-sm">
                
                <div
                  onMouseEnter={() => setIsZoomed(true)}
                  onMouseLeave={() => setIsZoomed(false)}
                  onMouseMove={handleMouseMove}
                  className="w-full h-full cursor-zoom-in overflow-hidden relative flex items-center justify-center"
                >
                  <img
                    src={currentProduct.images[activeImageIdx]}
                    alt={currentProduct.name}
                    className={`max-h-full max-w-full object-contain transition-transform duration-100 ${
                      isZoomed ? 'scale-180' : 'scale-100'
                    }`}
                    style={isZoomed ? {
                      transformOrigin: `${mousePos.x}% ${mousePos.y}%`
                    } : undefined}
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Wishlist toggle badge */}
                <button
                  onClick={() => toggleWishlist(currentProduct)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-slate-50 hover:text-rose-500 shadow-md border border-slate-200 cursor-pointer"
                >
                  <Heart className={`w-5 h-5 transition-colors ${isWishlisted ? 'fill-rose-500 stroke-rose-500 text-rose-500' : 'text-slate-400'}`} />
                </button>
              </div>

            </div>

            {/* Action buttons under main slider */}
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => addToCart(currentProduct, quantity)}
                className="py-3 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-sm shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer border-none"
              >
                <ShoppingCart className="w-4.5 h-4.5 stroke-[2.5]" />
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="py-3 bg-[#ff9f00] hover:bg-[#e08c00] text-white font-black text-xs uppercase tracking-wider rounded-sm shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer border-none"
              >
                Buy Now
              </button>
            </div>

          </div>

          {/* COLUMN B: DETAILS & METADATA COLUMN (lg:cols-7) */}
          <div className="lg:col-span-7 space-y-6 bg-white border border-slate-200 p-6 md:p-8 rounded-sm shadow-sm">
            
            {/* Header Brand and Name */}
            <div className="space-y-1.5 border-b border-slate-100 pb-4">
              <span className="bg-blue-500/10 text-[#2874F0] px-3 py-1 rounded-sm text-[10px] font-black uppercase tracking-widest">
                {currentProduct.brand} Brand Partner
              </span>
              <h1 className="text-xl md:text-2xl font-black tracking-tight text-slate-900 leading-tight">
                {currentProduct.name}
              </h1>
              
              {/* Ratings line */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-emerald-600 text-white text-[11px] font-black px-2 py-0.5 rounded-sm shadow-sm">
                  <span>{currentProduct.rating.toFixed(1)}</span>
                  <Star className="w-3 h-3 fill-white stroke-none" />
                </div>
                <span className="text-xs text-slate-400 font-bold">
                  {currentProduct.reviewsCount.toLocaleString()} Ratings & reviews
                </span>
                <span className="text-slate-300">|</span>
                <span className="text-[10px] text-emerald-600 font-extrabold uppercase tracking-wider">
                  Verified Purchase
                </span>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="space-y-1 bg-slate-50 p-4 rounded-sm border border-slate-100">
              <span className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-widest">Special Price</span>
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-black text-slate-900">
                  {formatINR(currentProduct.discountPrice)}
                </span>
                {currentProduct.originalPrice > currentProduct.discountPrice && (
                  <>
                    <span className="text-xs text-slate-400 line-through font-semibold">
                      {formatINR(currentProduct.originalPrice)}
                    </span>
                    <span className="text-xs text-rose-600 font-extrabold uppercase">
                      {currentProduct.discountPercentage}% Off
                    </span>
                  </>
                )}
              </div>
              <p className="text-[10px] text-slate-400">Inclusive of all local taxes & GST. Instant bank EMI available.</p>
            </div>

            {/* Stock and Seller Information */}
            <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
              <div className="p-3 border border-slate-100 rounded-sm">
                <span className="text-slate-400 block mb-1">Stock Availability</span>
                {currentProduct.stock === 0 ? (
                  <span className="text-rose-600 font-bold uppercase">Temporarily Out of Stock</span>
                ) : currentProduct.stock <= 5 ? (
                  <span className="text-amber-600 font-black uppercase">Only {currentProduct.stock} Left - Low Stock</span>
                ) : (
                  <span className="text-emerald-600 font-bold uppercase">{currentProduct.stock} Units In Stock</span>
                )}
              </div>
              <div className="p-3 border border-slate-100 rounded-sm">
                <span className="text-slate-400 block mb-1">Merchant Partner</span>
                <span className="text-slate-700 font-bold">{currentProduct.sellerName}</span>
              </div>
            </div>

            {/* Quantity Selector */}
            {currentProduct.stock > 0 && (
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Select Quantity:</span>
                <div className="flex items-center border border-slate-200 rounded-sm bg-slate-100 font-black text-xs">
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="px-3 py-1 hover:bg-slate-200 rounded-l-sm cursor-pointer border-none bg-transparent"
                  >
                    -
                  </button>
                  <span className="px-4 text-slate-800">{quantity}</span>
                  <button
                    onClick={() => setQuantity(prev => Math.min(currentProduct.stock, prev + 1))}
                    className="px-3 py-1 hover:bg-slate-200 rounded-r-sm cursor-pointer border-none bg-transparent"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Product description */}
            <div className="space-y-1.5">
              <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Product Highlight Overview</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {currentProduct.description}
              </p>
            </div>

            {/* Pincode checker form */}
            <div className="space-y-2 pt-1">
              <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Delivery Geolocation check</h4>
              <form onSubmit={checkPincode} className="flex gap-2 max-w-sm">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit Delivery Pincode"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-sm px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#2874F0] flex-1 text-slate-800 font-semibold"
                />
                <button
                  type="submit"
                  className="bg-[#2874F0] hover:bg-[#1259c3] text-white px-4 rounded-sm text-xs font-bold uppercase tracking-wider cursor-pointer border-none"
                >
                  Verify
                </button>
              </form>

              {pincodeStatus && (
                <div className={`text-[11px] font-bold flex items-center gap-1.5 ${pincodeStatus.valid ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {pincodeStatus.valid ? <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" /> : null}
                  <span>{pincodeStatus.text}</span>
                </div>
              )}
            </div>

            {/* Specifications Tabular mapping */}
            <div className="space-y-2 pt-2">
              <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Technical Specifications</h4>
              <div className="border border-slate-100 rounded-sm overflow-hidden text-xs font-medium">
                {Object.entries(currentProduct.specifications).map(([key, val], idx) => (
                  <div
                    key={idx}
                    className={`flex py-2.5 px-4 ${
                      idx % 2 === 0 ? 'bg-slate-50/50' : 'bg-white'
                    }`}
                  >
                    <div className="w-1/3 text-slate-400 font-bold uppercase tracking-wider text-[10px]">{key}</div>
                    <div className="w-2/3 text-slate-700 font-bold">{val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Service badges layout */}
            <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-slate-400 font-black uppercase tracking-wider border-t border-slate-100 pt-5">
              <div className="flex flex-col items-center gap-1">
                <span className="p-2 rounded-full bg-blue-500/5 text-[#2874F0]">
                  <Truck className="w-4 h-4" />
                </span>
                <span>Fast Transit</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="p-2 rounded-full bg-blue-500/5 text-[#2874F0]">
                  <RefreshCcw className="w-4 h-4" />
                </span>
                <span>Replacements</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="p-2 rounded-full bg-blue-500/5 text-[#2874F0]">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <span>Warranty</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
