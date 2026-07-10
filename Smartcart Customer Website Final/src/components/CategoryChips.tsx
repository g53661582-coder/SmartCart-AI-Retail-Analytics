/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Grid,
  Smartphone,
  ShoppingBag,
  Armchair,
  CookingPot,
  Wheat,
  Sparkles,
  BookOpen,
  Dumbbell
} from 'lucide-react';

interface CategoryItem {
  name: string;
  icon: React.ReactNode;
}

export const CategoryChips: React.FC = () => {
  const { selectedCategory, setSelectedCategory, navigateTo } = useApp();

  const categories: CategoryItem[] = [
    { name: 'All', icon: <Grid className="w-5 h-5" /> },
    { name: 'Electronics', icon: <Smartphone className="w-5 h-5" /> },
    { name: 'Fashion', icon: <ShoppingBag className="w-5 h-5" /> },
    { name: 'Home & Furniture', icon: <Armchair className="w-5 h-5" /> },
    { name: 'Kitchen', icon: <CookingPot className="w-5 h-5" /> },
    { name: 'Groceries', icon: <Wheat className="w-5 h-5" /> },
    { name: 'Beauty', icon: <Sparkles className="w-5 h-5" /> },
    { name: 'Books', icon: <BookOpen className="w-5 h-5" /> },
    { name: 'Sports', icon: <Dumbbell className="w-5 h-5" /> }
  ];

  const getGroupedActiveState = (catName: string): boolean => {
    const selectedLower = selectedCategory.toLowerCase();
    const catLower = catName.toLowerCase();
    
    if (selectedLower === catLower) return true;
    
    // Group mappings
    const mappings: { [key: string]: string[] } = {
      'electronics': ['mobiles', 'laptops', 'headphones', 'smart watches', 'televisions', 'tablets'],
      'fashion': ["men's fashion", "women's fashion", 'shoes'],
      'home & furniture': ['furniture', 'home decor'],
      'kitchen': ['kitchen'],
      'groceries': ['groceries'],
      'beauty': ['beauty'],
      'books': ['books'],
      'sports': ['sports']
    };
    
    if (mappings[catLower] && mappings[catLower].includes(selectedLower)) {
      return true;
    }
    
    return false;
  };

  return (
    <div id="category-chips-bar" className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-300 py-4 overflow-x-auto no-scrollbar scroll-smooth">
      <div id="category-chips-list" className="max-w-7xl mx-auto px-6 flex gap-6 md:gap-10 min-w-max items-center justify-start md:justify-center">
        {categories.map((cat) => {
          const isActive = getGroupedActiveState(cat.name);
          return (
            <button
              id={`category-chip-${cat.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              key={cat.name}
              onClick={() => {
                setSelectedCategory(cat.name);
                navigateTo('home');
                setTimeout(() => {
                  const element = document.getElementById('products-section');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }, 100);
              }}
              className="flex flex-col items-center gap-1.5 cursor-pointer group select-none focus:outline-none"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                isActive 
                  ? 'bg-[#2874F0] text-white scale-105 shadow-md shadow-blue-500/20' 
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:scale-105 group-hover:bg-slate-100 dark:group-hover:bg-slate-700'
              }`}>
                {cat.icon}
              </div>
              <span className={`text-xs font-bold transition-colors ${
                isActive ? 'text-[#2874F0] font-extrabold' : 'text-gray-700 dark:text-slate-300 group-hover:text-[#2874F0] dark:group-hover:text-blue-400'
              }`}>
                {cat.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
