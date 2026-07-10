/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from '../src/types';

export const RAW_PRODUCTS: Product[] = [
  // MOBILES (8 products)
  {
    id: "mob-1",
    brand: "Apple",
    name: "iPhone 15 Pro Max (256 GB)",
    description: "Experience titanium design, ground-breaking A17 Pro chip, customisable Action button, and the most powerful iPhone camera system ever.",
    category: "Mobiles",
    originalPrice: 159900,
    discountPrice: 148900,
    discountPercentage: 7,
    rating: 4.8,
    reviewsCount: 1248,
    stock: 24,
    deliveryDays: 1,
    sellerName: "Appario Retail Pvt Ltd",
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Model Name": "iPhone 15 Pro Max",
      "Color": "Natural Titanium",
      "Storage": "256 GB",
      "Screen Size": "6.7 Inches",
      "Processor": "A17 Pro Chip",
      "Camera": "48MP + 12MP + 12MP"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "mob-2",
    brand: "Samsung",
    name: "Galaxy S24 Ultra 5G (512 GB)",
    description: "Welcome to the era of mobile AI. With Galaxy S24 Ultra in your hands, you can unleash whole new levels of creativity, productivity and possibility.",
    category: "Mobiles",
    originalPrice: 139999,
    discountPrice: 129999,
    discountPercentage: 7,
    rating: 4.7,
    reviewsCount: 856,
    stock: 18,
    deliveryDays: 2,
    sellerName: "Darshita Electronics",
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1583573636246-18cb2246697f?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Model Name": "Galaxy S24 Ultra",
      "Color": "Titanium Gray",
      "Storage": "512 GB",
      "Screen Size": "6.8 Inches",
      "Processor": "Snapdragon 8 Gen 3",
      "Camera": "200MP + 50MP + 12MP + 10MP"
    },
    isTrending: true,
    isFreeDelivery: true
  },
  {
    id: "mob-3",
    brand: "OnePlus",
    name: "OnePlus 12 (Flowy Emerald, 16GB RAM, 512GB)",
    description: "The new OnePlus 12 delivers flagship performance with Snapdragon 8 Gen 3, a premium 2K 120Hz ProXDR display, and 4th Gen Hasselblad Camera for Mobile.",
    category: "Mobiles",
    originalPrice: 69999,
    discountPrice: 64999,
    discountPercentage: 7,
    rating: 4.6,
    reviewsCount: 412,
    stock: 35,
    deliveryDays: 2,
    sellerName: "OnePlus Official Store",
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Model Name": "OnePlus 12",
      "Color": "Flowy Emerald",
      "RAM": "16 GB",
      "Storage": "512 GB",
      "Screen Size": "6.82 Inches",
      "Processor": "Snapdragon 8 Gen 3"
    },
    isFreeDelivery: true
  },
  {
    id: "mob-4",
    brand: "Google",
    name: "Pixel 8 Pro (Bay, 128 GB)",
    description: "The all-pro phone engineered by Google. It has the best of Google AI, the most advanced Pixel Camera yet, and a polished aluminum frame with matte glass.",
    category: "Mobiles",
    originalPrice: 106999,
    discountPrice: 93999,
    discountPercentage: 12,
    rating: 4.5,
    reviewsCount: 233,
    stock: 12,
    deliveryDays: 3,
    sellerName: "Flashtech Retail",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1565849906461-09a2850293f9?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Model Name": "Pixel 8 Pro",
      "Color": "Bay Blue",
      "Storage": "128 GB",
      "Screen Size": "6.7 Inches",
      "Processor": "Google Tensor G3",
      "Camera": "50MP + 48MP + 48MP"
    },
    isFreeDelivery: true
  },
  {
    id: "mob-5",
    brand: "Xiaomi",
    name: "Redmi Note 13 Pro+ 5G (8GB, 256GB)",
    description: "Superb 200MP camera with OIS, 1.5K 120Hz Curved AMOLED display, and 120W HyperCharge that charges 100% in just 19 minutes.",
    category: "Mobiles",
    originalPrice: 33999,
    discountPrice: 29999,
    discountPercentage: 11,
    rating: 4.4,
    reviewsCount: 1540,
    stock: 50,
    deliveryDays: 2,
    sellerName: "RetailNet Store",
    images: [
      "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Model Name": "Redmi Note 13 Pro+",
      "Color": "Fusion Purple",
      "RAM": "8 GB",
      "Storage": "256 GB",
      "Battery": "5000 mAh",
      "Camera": "200MP Main"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "mob-6",
    brand: "Apple",
    name: "iPhone 13 (Blue, 128 GB)",
    description: "Super Retina XDR display, advanced dual-camera system with 12MP Wide and Ultra Wide cameras, and lightning-fast A15 Bionic chip.",
    category: "Mobiles",
    originalPrice: 59900,
    discountPrice: 48999,
    discountPercentage: 18,
    rating: 4.6,
    reviewsCount: 5890,
    stock: 60,
    deliveryDays: 1,
    sellerName: "Appario Retail Pvt Ltd",
    images: [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Model Name": "iPhone 13",
      "Color": "Blue",
      "Storage": "128 GB",
      "Screen Size": "6.1 Inches"
    },
    isFreeDelivery: true
  },
  {
    id: "mob-7",
    brand: "Motorola",
    name: "Moto Edge 50 Pro 5G (12GB, 256GB)",
    description: "World's first Pantone validated 1.5K display and camera. Powered by Snapdragon 7 Gen 3 and equipped with 125W TurboPower charging.",
    category: "Mobiles",
    originalPrice: 35999,
    discountPrice: 31999,
    discountPercentage: 11,
    rating: 4.3,
    reviewsCount: 92,
    stock: 14,
    deliveryDays: 3,
    sellerName: "Motorola India Store",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Model Name": "Edge 50 Pro",
      "Color": "Black Beauty",
      "RAM": "12 GB"
    },
    isFreeDelivery: true
  },
  {
    id: "mob-8",
    brand: "Nothing",
    name: "Nothing Phone (2) (12GB RAM, 256GB)",
    description: "The unique Glyph Interface meets premium specifications. Powered by Snapdragon 8+ Gen 1, dual 50MP cameras, and pure Nothing OS.",
    category: "Mobiles",
    originalPrice: 44999,
    discountPrice: 38999,
    discountPercentage: 13,
    rating: 4.5,
    reviewsCount: 312,
    stock: 15,
    deliveryDays: 2,
    sellerName: "Darshita Electronics",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Model Name": "Phone (2)",
      "Color": "Dark Gray",
      "RAM": "12 GB",
      "Storage": "256 GB",
      "Screen Size": "6.7 Inches"
    },
    isFreeDelivery: true
  },

  // LAPTOPS (4 products)
  {
    id: "lap-1",
    brand: "Apple",
    name: "MacBook Air M3 (13.6-inch, 8GB RAM, 256GB)",
    description: "The incredibly thin MacBook Air with M3 chip is a portable powerhouse that glides through work and play. Supercharged by Apple Silicon.",
    category: "Laptops",
    originalPrice: 114900,
    discountPrice: 104900,
    discountPercentage: 8,
    rating: 4.8,
    reviewsCount: 312,
    stock: 10,
    deliveryDays: 2,
    sellerName: "Appario Retail Pvt Ltd",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Model Name": "MacBook Air",
      "Processor": "M3 Chip",
      "RAM": "8 GB Unified",
      "Storage": "256 GB SSD",
      "Display": "13.6-inch Liquid Retina"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "lap-2",
    brand: "HP",
    name: "HP Pavilion 15 (AMD Ryzen 7, 16GB RAM, 1TB SSD)",
    description: "Premium performance in a sleek design. Perfect for multitasking, creative productivity, and entertainment with a stunning micro-edge display.",
    category: "Laptops",
    originalPrice: 79999,
    discountPrice: 69990,
    discountPercentage: 12,
    rating: 4.4,
    reviewsCount: 520,
    stock: 16,
    deliveryDays: 2,
    sellerName: "Flashtech Retail",
    images: [
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Processor": "AMD Ryzen 7-5700U",
      "RAM": "16 GB DDR4",
      "Storage": "1 TB SSD",
      "OS": "Windows 11 Home"
    },
    isFreeDelivery: true
  },

  // HEADPHONES (4 products)
  {
    id: "head-1",
    brand: "Sony",
    name: "Sony WH-1000XM5 Wireless Headphones",
    description: "Industry-leading noise cancelling with two processors controlling 8 microphones. Magnificent high-resolution sound quality.",
    category: "Headphones",
    originalPrice: 34990,
    discountPrice: 28990,
    discountPercentage: 17,
    rating: 4.7,
    reviewsCount: 2311,
    stock: 45,
    deliveryDays: 1,
    sellerName: "Sony India",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Type": "Over Ear",
      "Connectivity": "Bluetooth 5.2",
      "Battery Life": "Up to 30 Hours",
      "Noise Cancelling": "Industry Leading ANC"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "head-2",
    brand: "boAt",
    name: "boAt Rockerz 450 Wireless Bluetooth Headphones",
    description: "Enjoy high definition immersive audio with 40mm dynamic drivers. Features up to 15 hours playback, comfortable ear cups, and sleek design.",
    category: "Headphones",
    originalPrice: 3990,
    discountPrice: 1499,
    discountPercentage: 62,
    rating: 4.1,
    reviewsCount: 14820,
    stock: 120,
    deliveryDays: 2,
    sellerName: "boAt Lifestyle Store",
    images: [
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Driver Size": "40 mm",
      "Playback": "15 Hours",
      "Bluetooth": "v5.0"
    },
    isFreeDelivery: true
  },

  // SMART WATCHES (4 products)
  {
    id: "wat-1",
    brand: "Apple",
    name: "Apple Watch Series 9 GPS (45mm)",
    description: "Smarter. Brighter. Mightier. The most powerful chip in Apple Watch ever. A magical new way to use your watch without touching the screen.",
    category: "Smart Watches",
    originalPrice: 44900,
    discountPrice: 41900,
    discountPercentage: 6,
    rating: 4.7,
    reviewsCount: 421,
    stock: 14,
    deliveryDays: 1,
    sellerName: "Appario Retail Pvt Ltd",
    images: [
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Size": "45 mm",
      "Display": "Always-On Retina display",
      "Water Resistance": "Swimproof (50m)"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },

  // WOMEN'S FASHION (4 products)
  {
    id: "wom-1",
    brand: "BIBA",
    name: "BIBA Women Cotton Anarkali Suit Set",
    description: "Exquisite cotton block-printed floral Anarkali kurta complete with elegant dupatta and churidar. Lightweight, breathable, and highly fashionable.",
    category: "Women's Fashion",
    originalPrice: 4999,
    discountPrice: 2499,
    discountPercentage: 50,
    rating: 4.4,
    reviewsCount: 230,
    stock: 45,
    deliveryDays: 3,
    sellerName: "BIBA Lifestyle Store",
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Material": "100% Cotton",
      "Style": "Anarkali",
      "Occasion": "Festive / Daily Wear"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },

  // MEN'S FASHION (4 products)
  {
    id: "men-1",
    brand: "Van Heusen",
    name: "Van Heusen Men's Formal Slim Fit Shirt",
    description: "Classic premium cotton spread collar formal shirt. Breathable non-iron tech ensures you stay sharp, professional, and crisp all day.",
    category: "Men's Fashion",
    originalPrice: 2299,
    discountPrice: 1299,
    discountPercentage: 43,
    rating: 4.3,
    reviewsCount: 3120,
    stock: 110,
    deliveryDays: 2,
    sellerName: "Van Heusen Premium",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1620012253295-c05518e99309?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Fabric": "100% Cotton",
      "Fit": "Slim Fit"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },

  // GROCERIES (4 products)
  {
    id: "groc-1",
    brand: "Daawat",
    name: "Daawat Rozana Super Basmati Rice (5kg)",
    description: "Premium aromatic long grain Indian basmati rice. Extensively aged to perfection, ideal for daily rich biryanis and pulaos.",
    category: "Groceries",
    originalPrice: 550,
    discountPrice: 399,
    discountPercentage: 27,
    rating: 4.4,
    reviewsCount: 14210,
    stock: 250,
    deliveryDays: 1,
    sellerName: "Groco SuperMart",
    images: [
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Pack Weight": "5 kg Bag",
      "Rice Grain Type": "Aged Long Basmati Grain"
    },
    isBestSeller: true,
    isFreeDelivery: true
  }
];
