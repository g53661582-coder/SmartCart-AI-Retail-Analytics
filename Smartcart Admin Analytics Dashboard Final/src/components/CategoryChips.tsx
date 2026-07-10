/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Smartphone,
  Laptop,
  Headphones,
  Tv,
  Sparkles,
  ShoppingBag,
  Grid,
  Wheat,
  Timer
} from 'lucide-react';

interface CategoryItem {
  name: string;
  icon: React.ReactNode;
}

export const CategoryChips: React.FC = () => {
  const { selectedCategory, setSelectedCategory, navigateTo } = useApp();

  const categories: CategoryItem[] = [
    { name: 'All', icon: <Grid className="w-5 h-5" /> },
    { name: 'Mobiles', icon: <Smartphone className="w-5 h-5" /> },
    { name: 'Laptops', icon: <Laptop className="w-5 h-5" /> },
    { name: 'Headphones', icon: <Headphones className="w-5 h-5" /> },
    { name: 'Smart Watches', icon: <Timer className="w-5 h-5" /> },
    { name: 'Televisions', icon: <Tv className="w-5 h-5" /> },
    { name: "Women's Fashion", icon: <ShoppingBag className="w-5 h-5" /> },
    { name: "Men's Fashion", icon: <ShoppingBag className="w-5 h-5" /> },
    { name: 'Groceries', icon: <Wheat className="w-5 h-5" /> }
  ];

  return (
    <div className="w-full bg-white border-b border-slate-200 shadow-sm py-4 overflow-x-auto no-scrollbar scroll-smooth">
      <div className="max-w-7xl mx-auto px-4 flex gap-4 md:gap-8 min-w-max items-center justify-start md:justify-center">
        {categories.map((cat) => {
          const isActive = selectedCategory.toLowerCase() === cat.name.toLowerCase();
          return (
            <button
              key={cat.name}
              onClick={() => {
                setSelectedCategory(cat.name);
                navigateTo('home');
              }}
              className="flex flex-col items-center gap-1 cursor-pointer group select-none focus:outline-none"
            >
              <div className={`w-10 h-12 rounded-lg flex items-center justify-center transition-all duration-300 ${
                isActive 
                  ? 'bg-[#2874F0]/10 text-[#2874F0] scale-105 border-b-2 border-[#2874F0]' 
                  : 'bg-slate-50 text-slate-500 group-hover:scale-105 group-hover:bg-slate-100 group-hover:text-[#2874F0]'
              } px-3`}>
                <div className="flex flex-col items-center gap-1.5">
                  {cat.icon}
                  <span className={`text-[11px] font-black transition-colors leading-none truncate ${
                    isActive ? 'text-[#2874F0]' : 'text-slate-700'
                  }`}>
                    {cat.name}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
