/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Gift, Tag, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface PromoSlide {
  id: number;
  title: string;
  tagline: string;
  offer: string;
  badge: string;
  color: string;
  bgImage: string;
  icon: React.ReactNode;
}

export const BannerSlider: React.FC = () => {
  const { navigateTo, setSelectedCategory } = useApp();
  const slides: PromoSlide[] = [
    {
      id: 1,
      title: "GRAND FESTIVAL CELEBRATION",
      tagline: "Celebrate with India's Largest Festive Mega Event",
      offer: "Up to 80% Off on Top Brands + Instant 10% UPI Cashback",
      badge: "FESTIVAL SPECIAL",
      color: "from-amber-600 via-red-600 to-rose-700",
      bgImage: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&auto=format&fit=crop&q=80",
      icon: <Gift className="w-5 h-5 text-yellow-300" />
    },
    {
      id: 2,
      title: "PREMIUM ELECTRONICS SALE",
      tagline: "Upgrade to Flagship Devices & Intelligent Gadgets",
      offer: "Dell Laptops, Apple iPhones, Sony Noise Cancelling Audio",
      badge: "BEST VALUE TECH",
      color: "from-[#2874F0] via-indigo-600 to-blue-800",
      bgImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600&auto=format&fit=crop&q=80",
      icon: <Zap className="w-5 h-5 text-yellow-300" />
    },
    {
      id: 3,
      title: "TRENDING FASHION BLOWOUT",
      tagline: "Define Your Persona with Curated Wardrobes",
      offer: "Premium Silk Sarees, Cotton Kurta Sets, Nike & Adidas Footwear",
      badge: "STYLE DISCOVERY",
      color: "from-pink-600 via-purple-600 to-indigo-700",
      bgImage: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&auto=format&fit=crop&q=80",
      icon: <Sparkles className="w-5 h-5 text-pink-300" />
    },
    {
      id: 4,
      title: "ORGANIC GROCERY SPECIALS",
      tagline: "Pure Ingredients for Harmonious Indian Kitchens",
      offer: "Aged Basmati Rice, Shudh Whole Atta, Cold Pressed Oils",
      badge: "KITCHEN FRESH",
      color: "from-emerald-600 via-teal-600 to-cyan-700",
      bgImage: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&auto=format&fit=crop&q=80",
      icon: <Tag className="w-5 h-5 text-green-300" />
    }
  ];

  const [current, setCurrent] = useState(0);

  // Auto-slide interval
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => {
    setCurrent(prev => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrent(prev => (prev + 1) % slides.length);
  };

  return (
    <div className="relative w-full h-[260px] md:h-[400px] overflow-hidden rounded-sm bg-slate-100 shadow-md">
      
      {/* Background slide elements */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
            index === current ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-105'
          }`}
        >
          {/* Cover image overlay */}
          <div className="absolute inset-0 bg-black/55 z-10" />
          <img
            src={slide.bgImage}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />

          {/* Banner content overlay */}
          <div className="absolute inset-0 z-20 flex flex-col justify-center px-6 md:px-16 text-white">
            <div className="max-w-2xl space-y-2 md:space-y-4">
              
              {/* Promo tag */}
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-xs font-black tracking-widest text-yellow-300 uppercase">
                {slide.icon}
                <span>{slide.badge}</span>
              </div>

              {/* Title */}
              <h2 className="text-2xl md:text-5xl font-black tracking-tight leading-tight uppercase font-sans">
                {slide.title}
              </h2>

              {/* Tagline */}
              <p className="text-sm md:text-xl text-slate-200 font-medium max-w-xl">
                {slide.tagline}
              </p>

              {/* Offer Detail */}
              <p className="text-xs md:text-lg text-yellow-300 font-extrabold bg-yellow-400/10 border border-yellow-400/20 px-3 py-1.5 rounded-sm inline-block">
                {slide.offer}
              </p>

              {/* Call to Action button */}
              <div className="pt-2 md:pt-4">
                <button
                  onClick={() => {
                    const categoryMap: { [key: number]: string } = {
                      1: 'All',
                      2: 'Mobiles',
                      3: "Women's Fashion",
                      4: 'Groceries'
                    };
                    const targetCat = categoryMap[slide.id] || 'All';
                    setSelectedCategory(targetCat);
                    navigateTo('home');
                  }}
                  className="bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-5 md:px-8 py-2 md:py-3 rounded-sm font-extrabold text-xs md:text-sm shadow-lg hover:shadow-yellow-400/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 uppercase tracking-wider cursor-pointer"
                >
                  Shop Mega Offers Now
                </button>
              </div>

            </div>
          </div>
        </div>
      ))}

      {/* Manual navigational arrow controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 hover:bg-white/25 border border-white/10 text-white backdrop-blur-md transition-all active:scale-95"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 hover:bg-white/25 border border-white/10 text-white backdrop-blur-md transition-all active:scale-95"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Numerical indicator navigation dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              index === current ? 'bg-yellow-400 w-6' : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>

    </div>
  );
};
