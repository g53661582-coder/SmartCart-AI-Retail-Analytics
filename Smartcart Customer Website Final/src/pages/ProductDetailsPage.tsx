/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { Star, Heart, ShoppingCart, ShieldCheck, Truck, RefreshCcw, Tag, ChevronRight, Check } from 'lucide-react';
import { motion } from 'motion/react';

export const ProductDetailsPage: React.FC = () => {
  const {
    currentProduct,
    similarProducts,
    addToCart,
    toggleWishlist,
    wishlist,
    navigateTo,
    setSelectedAddress,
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
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 bg-[#F1F3F6] dark:bg-slate-950 text-slate-800 dark:text-slate-100">
        <div className="w-12 h-12 border-4 border-[#2874F0] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-slate-500 dark:text-slate-400 font-semibold">Loading product specifications...</p>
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
    <div className="bg-[#F1F3F6] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 min-h-screen pb-16">
      
      {/* 1. BREADCRUMBS RAIL */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-3 text-xs font-bold text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-1.5 uppercase tracking-wider">
          <span className="cursor-pointer hover:text-[#2874F0]" onClick={() => navigateTo('home')}>Home</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="cursor-pointer hover:text-[#2874F0]">{currentProduct.category}</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-800 dark:text-slate-200 max-w-xs truncate">{currentProduct.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* 2. MAIN LAYOUT DUAL COLUMNS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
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
                      className={`w-14 h-14 bg-white dark:bg-slate-800 border-2 rounded-sm p-1 overflow-hidden transition-all cursor-pointer ${
                        activeImageIdx === idx ? 'border-[#2874F0] shadow' : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <img src={img} alt="Thumbnail" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}

              {/* Main Zoomable Screen */}
              <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm aspect-square overflow-hidden relative flex items-center justify-center p-6 shadow-sm">
                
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
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-50 dark:bg-slate-800 hover:text-rose-500 shadow-md border border-slate-200 dark:border-slate-700"
                >
                  <Heart className={`w-5 h-5 transition-colors ${isWishlisted ? 'fill-rose-500 stroke-rose-500 text-rose-500' : 'text-slate-400'}`} />
                </button>
              </div>

            </div>

            {/* Action buttons under main slider */}
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => addToCart(currentProduct, quantity)}
                className="py-3.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-black text-sm uppercase tracking-wider rounded-sm shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingCart className="w-5 h-5 stroke-[2.5]" />
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="py-3.5 bg-[#ff9f00] hover:bg-[#e08c00] text-white font-black text-sm uppercase tracking-wider rounded-sm shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
              >
                Buy Now
              </button>
            </div>

          </div>

          {/* COLUMN B: DETAILS & METADATA COLUMN (lg:cols-7) */}
          <div className="lg:col-span-7 space-y-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-sm shadow-sm">
            
            {/* Header Brand and Name */}
            <div className="space-y-1.5 border-b border-slate-100 dark:border-slate-800 pb-4">
              <span className="bg-blue-500/10 text-[#2874F0] px-3 py-1 rounded-sm text-xs font-black uppercase tracking-widest">
                {currentProduct.brand} Brand Partner
              </span>
              <h1 className="text-xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                {currentProduct.name}
              </h1>
              
              {/* Ratings line */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-emerald-600 text-white text-xs font-black px-2 py-0.5 rounded-sm shadow-sm">
                  <span>{currentProduct.rating.toFixed(1)}</span>
                  <Star className="w-3 h-3 fill-white stroke-none" />
                </div>
                <span className="text-sm text-slate-400 font-bold">
                  {currentProduct.reviewsCount.toLocaleString()} Ratings & reviews
                </span>
                <span className="text-slate-300">|</span>
                <span className="text-xs text-emerald-600 font-extrabold uppercase tracking-wider">
                  Verified Purchase Verified
                </span>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="space-y-1 bg-slate-50 dark:bg-slate-800 p-4 rounded-sm border border-slate-100 dark:border-slate-700">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Special Discount Price</span>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-slate-900 dark:text-white">
                  {formatINR(currentProduct.discountPrice)}
                </span>
                {currentProduct.originalPrice > currentProduct.discountPrice && (
                  <>
                    <span className="text-base text-slate-400 line-through font-semibold">
                      {formatINR(currentProduct.originalPrice)}
                    </span>
                    <span className="text-sm text-rose-600 font-extrabold uppercase">
                      {currentProduct.discountPercentage}% Off Deal
                    </span>
                  </>
                )}
              </div>
              <p className="text-[11px] text-slate-400">Inclusive of all local taxes & GST. Instant bank EMI available.</p>
            </div>

            {/* Stock and Seller Information */}
            <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
              <div className="p-3 border border-slate-100 dark:border-slate-800 rounded-sm">
                <span className="text-slate-400 block mb-1">Stock Availability</span>
                {currentProduct.stock === 0 ? (
                  <span className="text-rose-600 font-bold uppercase">Temporarily Out of Stock</span>
                ) : currentProduct.stock <= 5 ? (
                  <span className="text-amber-600 font-black uppercase">Only {currentProduct.stock} Left - Low Stock</span>
                ) : (
                  <span className="text-emerald-600 font-bold uppercase">{currentProduct.stock} Units In Stock</span>
                )}
              </div>
              <div className="p-3 border border-slate-100 dark:border-slate-800 rounded-sm">
                <span className="text-slate-400 block mb-1">Merchant Partner</span>
                <span className="text-slate-700 dark:text-slate-200 font-bold">{currentProduct.sellerName}</span>
              </div>
            </div>

            {/* Quantity Selector */}
            {currentProduct.stock > 0 && (
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Purchase Quantity:</span>
                <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-sm bg-slate-100 dark:bg-slate-800 font-black text-sm">
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="px-3.5 py-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-l-sm"
                  >
                    -
                  </button>
                  <span className="px-4 text-slate-800 dark:text-slate-100">{quantity}</span>
                  <button
                    onClick={() => setQuantity(prev => Math.min(currentProduct.stock, prev + 1))}
                    className="px-3.5 py-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-r-sm"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Product description */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Product Highlight Overview</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                {currentProduct.description}
              </p>
            </div>

            {/* Pincode checker form */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Delivery Geolocation check</h4>
              <form onSubmit={checkPincode} className="flex gap-2 max-w-sm">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit Delivery Pincode"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] flex-1 text-slate-800 dark:text-slate-100 font-semibold"
                />
                <button
                  type="submit"
                  className="bg-[#2874F0] hover:bg-[#1259c3] text-white px-4 rounded-sm text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Verify
                </button>
              </form>

              {pincodeStatus && (
                <div className={`text-xs font-bold flex items-center gap-1.5 ${pincodeStatus.valid ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {pincodeStatus.valid ? <Check className="w-4 h-4 text-emerald-600 stroke-[3]" /> : null}
                  <span>{pincodeStatus.text}</span>
                </div>
              )}
            </div>

            {/* Specifications Tabular mapping */}
            <div className="space-y-3 pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Technical Specifications</h4>
              <div className="border border-slate-100 dark:border-slate-800 rounded-sm overflow-hidden shadow-inner text-xs font-medium">
                {Object.entries(currentProduct.specifications).map(([key, val], idx) => (
                  <div
                    key={idx}
                    className={`flex py-3 px-4 ${
                      idx % 2 === 0 ? 'bg-slate-50/55 dark:bg-slate-800/50' : 'bg-white dark:bg-slate-900'
                    }`}
                  >
                    <div className="w-1/3 text-slate-400 font-bold uppercase tracking-wider">{key}</div>
                    <div className="w-2/3 text-slate-700 dark:text-slate-200 font-bold">{val}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Service badges layout */}
            <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-slate-400 font-black uppercase tracking-wider border-t border-slate-100 pt-6">
              <div className="flex flex-col items-center gap-2">
                <span className="p-3 rounded-full bg-blue-500/5 text-[#2874F0]">
                  <Truck className="w-5 h-5" />
                </span>
                <span>Fast Transit</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <span className="p-3 rounded-full bg-blue-500/5 text-[#2874F0]">
                  <RefreshCcw className="w-5 h-5" />
                </span>
                <span>7-Day Return</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <span className="p-3 rounded-full bg-blue-500/5 text-[#2874F0]">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <span>Secure Warranty</span>
              </div>
            </div>

          </div>

        </div>

        {/* 2.5 PRODUCT REVIEWS & FEEDBACK SYSTEM */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-6 md:p-8 mb-16 shadow-sm">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                Customer Ratings & Reviews
              </h3>
              <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-wider">
                Direct feedback from real verified buyers
              </p>
            </div>
            {currentUser && (
              <a href="#write-review" className="text-xs font-extrabold text-[#2874F0] hover:underline uppercase tracking-wider flex items-center gap-1">
                Write a Review
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* RATING DISTRIBUTION STATISTICS PANEL */}
            <div className="lg:col-span-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 p-6 rounded-sm space-y-6">
              <div className="text-center sm:text-left">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-1">Overall Customer Rating</span>
                <div className="flex items-center justify-center sm:justify-start gap-3">
                  <div className="text-5xl font-black text-slate-950 dark:text-white tracking-tighter">
                    {currentProduct.rating.toFixed(1)}
                  </div>
                  <div>
                    <div className="flex gap-0.5 text-amber-500">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-4.5 h-4.5 ${
                            star <= Math.round(currentProduct.rating) 
                              ? 'fill-amber-400 text-amber-400' 
                              : 'text-slate-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <p className="text-xs text-slate-400 font-bold mt-1">
                      Based on {currentProduct.reviewsCount.toLocaleString()} real reviews
                    </p>
                  </div>
                </div>
              </div>

              {/* Progress bars distribution */}
              <div className="space-y-2.5">
                {[5, 4, 3, 2, 1].map((star) => {
                  const rList = currentProduct.reviews || [];
                  const count = rList.filter(r => r.rating === star).length;
                  const total = rList.length || 1;
                  const percentage = Math.round((count / total) * 100);

                  let barColor = 'bg-emerald-500';
                  if (star === 3) barColor = 'bg-yellow-400';
                  if (star === 2) barColor = 'bg-amber-500';
                  if (star === 1) barColor = 'bg-rose-500';

                  return (
                    <div key={star} className="flex items-center gap-3 text-xs font-bold text-slate-600 dark:text-slate-300">
                      <span className="w-10 text-right flex items-center justify-end gap-1 shrink-0">
                        <span>{star}</span>
                        <Star className="w-3 h-3 fill-slate-400 text-slate-400" />
                      </span>
                      <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className={`h-full ${barColor} rounded-full transition-all duration-500`} style={{ width: `${percentage}%` }} />
                      </div>
                      <span className="w-12 text-slate-400 text-right shrink-0">{percentage}%</span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-slate-200 pt-4 text-center sm:text-left">
                <p className="text-[11px] text-slate-400 font-semibold leading-relaxed">
                  Only customers who bought this item from our certified merchants can leave ratings and comments.
                </p>
              </div>
            </div>

            {/* REVIEWS LIST FEED & FORM COLUMN */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* WRITE NEW REVIEW FORM SECTION */}
              <div id="write-review" className="bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 p-6 rounded-sm scroll-mt-6">
                <h4 className="text-sm font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#2874F0]" />
                  <span>Share Your Experience & Feedback</span>
                </h4>

                {currentUser ? (
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    {/* Star selection rating input */}
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Rate this product (1-5 Stars) *</span>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((star) => {
                          const isLit = star <= (hoverRating || newRating);
                          return (
                            <button
                              type="button"
                              key={star}
                              onMouseEnter={() => setHoverRating(star)}
                              onMouseLeave={() => setHoverRating(0)}
                              onClick={() => setNewRating(star)}
                              className="p-1 focus:outline-none hover:scale-110 active:scale-95 transition-all cursor-pointer bg-transparent border-none"
                            >
                              <Star 
                                className={`w-8 h-8 transition-colors duration-150 ${
                                  isLit 
                                    ? 'fill-amber-400 text-amber-400' 
                                    : 'text-slate-300'
                                  }`} 
                                />
                              </button>
                            );
                          })}
                          {newRating > 0 && (
                            <span className="text-xs font-black text-[#2874F0] uppercase tracking-wider ml-2">
                              {newRating === 5 ? 'Excellent' : newRating === 4 ? 'Very Good' : newRating === 3 ? 'Good' : newRating === 2 ? 'Fair' : 'Poor'}
                            </span>
                          )}
                        </div>
                      </div>
  
                      {/* Feedback comment writeup */}
                      <div className="space-y-1">
                        <label htmlFor="comment" className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Your Written Feedback *</label>
                        <textarea
                          id="comment"
                          rows={4}
                          placeholder="What did you like or dislike about this product? Is it worth buying?"
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-sm px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 shadow-inner"
                        />
                      </div>

                    {reviewError && (
                      <p className="text-xs font-bold text-rose-600">{reviewError}</p>
                    )}

                    {reviewSuccess && (
                      <p className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 p-2.5 rounded-sm">
                        🎉 Review published successfully! Thank you for sharing your feedback.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submittingReview}
                      className="bg-[#2874F0] hover:bg-[#1259c3] text-white px-6 py-2.5 rounded-sm text-xs font-black uppercase tracking-wider shadow-md transition-all active:scale-97 cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50"
                    >
                      {submittingReview ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Publishing...</span>
                        </>
                      ) : (
                        <span>Submit Review</span>
                      )}
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-6">
                    <p className="text-sm font-bold text-slate-500 mb-3">You must be logged in to post reviews & feedback.</p>
                    <button
                      type="button"
                      onClick={() => navigateTo('login')}
                      className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 rounded-sm text-xs font-bold uppercase tracking-wider cursor-pointer shadow-sm transition-all"
                    >
                      Access Account Login
                    </button>
                  </div>
                )}
              </div>

              {/* REVIEWS STREAM FEED LIST */}
              <div className="space-y-5">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                  <span>Customer Reviews Stream ({(currentProduct.reviews || []).length})</span>
                </h4>

                {(currentProduct.reviews || []).length === 0 ? (
                  <div className="text-center py-10 bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 rounded-sm">
                    <p className="text-sm font-bold text-slate-400">No written reviews yet. Be the first to review this product!</p>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-155 dark:border-slate-800 rounded-sm overflow-hidden bg-white dark:bg-slate-900 shadow-sm">
                    {currentProduct.reviews?.map((rev) => {
                      const initial = rev.userName ? rev.userName[0].toUpperCase() : 'U';
                      
                      // Deterministic background for avatar
                      const colors = ['bg-blue-500', 'bg-emerald-500', 'bg-violet-500', 'bg-amber-500', 'bg-rose-500', 'bg-teal-500'];
                      const charCodeSum = rev.userName ? rev.userName.split('').reduce((sum, ch) => sum + ch.charCodeAt(0), 0) : 0;
                      const colorClass = colors[charCodeSum % colors.length];

                      return (
                        <div key={rev.id} className="p-5 space-y-3">
                          <div className="flex items-start justify-between gap-4">
                            
                            <div className="flex items-center gap-3">
                              {/* Avatar circle */}
                              <div className={`w-9 h-9 rounded-full ${colorClass} text-white flex items-center justify-center font-black text-xs shadow-inner shrink-0`}>
                                {initial}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-black text-slate-800 dark:text-slate-200 leading-none">{rev.userName}</span>
                                  <span className="bg-emerald-100 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 text-[9px] font-black uppercase px-1.5 py-0.5 rounded-sm tracking-wide">
                                    Verified Buyer
                                  </span>
                                </div>
                                <span className="text-[10px] text-slate-400 font-bold block mt-1">
                                  Posted {new Date(rev.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </span>
                              </div>
                            </div>

                            {/* Small Rating Badge */}
                            <div className={`flex items-center gap-1 text-white text-xs font-black px-2 py-0.5 rounded-sm shadow-sm ${
                              rev.rating >= 4 ? 'bg-emerald-600' : rev.rating === 3 ? 'bg-yellow-500' : 'bg-rose-500'
                            }`}>
                              <span>{rev.rating}</span>
                              <Star className="w-3 h-3 fill-white stroke-none" />
                            </div>

                          </div>

                          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium pl-12">
                            {rev.comment}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>

        {/* 3. SIMILAR PRODUCTS CAROUSEL ROW */}
        {similarProducts.length > 0 && (
          <div className="space-y-6">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3 flex justify-between items-end">
              <h3 className="text-2xl font-black text-slate-900 dark:text-white leading-none">
                Similar Products You May Like
              </h3>
              <span className="text-xs text-[#2874F0] font-bold uppercase tracking-wider">
                Related Items
              </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {similarProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
