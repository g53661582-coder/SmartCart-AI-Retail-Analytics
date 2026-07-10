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
    name: "Nothing Phone (2a) 5G (8GB, 128GB)",
    description: "Unique transparent glyph interface, custom Nothing OS, powerful Dimensity 7200 Pro processor, and amazing dual 50MP cameras.",
    category: "Mobiles",
    originalPrice: 25999,
    discountPrice: 23999,
    discountPercentage: 7,
    rating: 4.5,
    reviewsCount: 310,
    stock: 40,
    deliveryDays: 2,
    sellerName: "Nothing India Store",
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Model Name": "Phone (2a)",
      "Color": "White",
      "Storage": "128 GB"
    }
  },

  // LAPTOPS (6 products)
  {
    id: "lap-1",
    brand: "Apple",
    name: "MacBook Air M2 (13.6-Inch, 8GB RAM, 256GB SSD)",
    description: "Strikingly thin design with the incredibly fast M2 chip. Up to 18 hours of battery life and a gorgeous Liquid Retina display.",
    category: "Laptops",
    originalPrice: 114900,
    discountPrice: 89900,
    discountPercentage: 21,
    rating: 4.8,
    reviewsCount: 1622,
    stock: 20,
    deliveryDays: 1,
    sellerName: "Appario Retail Pvt Ltd",
    images: [
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Model Name": "MacBook Air M2",
      "Screen Size": "13.6 Inches",
      "Processor": "Apple M2 Chip",
      "RAM": "8 GB",
      "Storage": "256 GB SSD",
      "Battery Life": "Up to 18 Hours"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "lap-2",
    brand: "HP",
    name: "HP Pavilion 15 (Ryzen 5, 16GB RAM, 512GB SSD)",
    description: "Sleek AMD Ryzen 5 laptop built for school and work, featuring AMD Radeon Graphics, audio by B&O, and full-size backlit keyboard.",
    category: "Laptops",
    originalPrice: 65000,
    discountPrice: 49990,
    discountPercentage: 23,
    rating: 4.3,
    reviewsCount: 745,
    stock: 30,
    deliveryDays: 2,
    sellerName: "HP Retail India",
    images: [
      "https://m.media-amazon.com/images/I/71lWuRFiCoL._AC_.jpg"
    ],
    specifications: {
      "Processor": "AMD Ryzen 5-5500U",
      "RAM": "16 GB DDR4",
      "Storage": "512 GB NVMe SSD",
      "OS": "Windows 11 Home",
      "Screen": "15.6 Inch Full HD"
    },
    isFreeDelivery: true
  },
  {
    id: "lap-3",
    brand: "Dell",
    name: "Dell Inspiron 3530 (Intel Core i5, 16GB, 512GB SSD)",
    description: "Highly versatile daily driver laptop with 13th Gen Intel Core i5, gorgeous narrow borders, and responsive comfort-tilt keyboard design.",
    category: "Laptops",
    originalPrice: 68000,
    discountPrice: 53990,
    discountPercentage: 20,
    rating: 4.2,
    reviewsCount: 412,
    stock: 15,
    deliveryDays: 2,
    sellerName: "Dell Premium Seller",
    images: [
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Processor": "Intel Core i5-1335U",
      "RAM": "16 GB DDR4",
      "Storage": "512 GB SSD"
    }
  },
  {
    id: "lap-4",
    brand: "ASUS",
    name: "ASUS ROG Zephyrus G14 Gaming Laptop",
    description: "Ultra-portable ROG gaming powerhouse with AMD Ryzen 7, NVIDIA RTX 4050, 16GB DDR5, and a blazing fast 144Hz ROG Nebula display.",
    category: "Laptops",
    originalPrice: 145000,
    discountPrice: 119990,
    discountPercentage: 17,
    rating: 4.6,
    reviewsCount: 189,
    stock: 8,
    deliveryDays: 3,
    sellerName: "Asus ROG Store",
    images: [
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Processor": "AMD Ryzen 7-7735HS",
      "Graphics": "NVIDIA GeForce RTX 4050",
      "RAM": "16 GB DDR5",
      "Storage": "512 GB SSD"
    },
    isTrending: true,
    isFreeDelivery: true
  },
  {
    id: "lap-5",
    brand: "Lenovo",
    name: "Lenovo IdeaPad Slim 3 (Intel i3, 8GB, 512GB SSD)",
    description: "Slim, travel-ready laptop built with durable structure. Excellent for general media, online classes, and daily office web browsing.",
    category: "Laptops",
    originalPrice: 48000,
    discountPrice: 33490,
    discountPercentage: 30,
    rating: 4.1,
    reviewsCount: 1102,
    stock: 50,
    deliveryDays: 2,
    sellerName: "RetailNet Store",
    images: [
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Processor": "Intel Core i3-1215U",
      "RAM": "8 GB LPDDR5",
      "Storage": "512 GB SSD"
    },
    isFreeDelivery: true
  },
  {
    id: "lap-6",
    brand: "Apple",
    name: "MacBook Pro M3 (14-Inch, 16GB, 1TB SSD)",
    description: "The most advanced laptop chip for demanding workflows. Beautiful Liquid Retina XDR display, up to 22 hours battery, Space Black casing.",
    category: "Laptops",
    originalPrice: 199900,
    discountPrice: 184900,
    discountPercentage: 7,
    rating: 4.9,
    reviewsCount: 310,
    stock: 5,
    deliveryDays: 1,
    sellerName: "Appario Retail Pvt Ltd",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Processor": "Apple M3 Chip",
      "RAM": "16 GB Unified",
      "Storage": "1 TB SSD",
      "Battery": "Up to 22 Hours"
    },
    isFreeDelivery: true,
    isLowStock: true
  },

  // HEADPHONES (6 products)
  {
    id: "head-1",
    brand: "Sony",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    description: "Industry leading noise cancellation with two processors controlling 8 microphones. Magnificent sound engineered to perfection.",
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
    name: "boAt Rockerz 450 Bluetooth On-Ear Headphones",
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
      "Bluetooth": "V5.0"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "head-3",
    brand: "JBL",
    name: "JBL Tune 770NC Wireless Over-Ear ANC Headphones",
    description: "JBL Pure Bass Sound with Adaptive Noise Cancelling. Stream wirelessly for up to 70 hours and fast charge 5 mins for an extra 3 hours of juice.",
    category: "Headphones",
    originalPrice: 9999,
    discountPrice: 5999,
    discountPercentage: 40,
    rating: 4.3,
    reviewsCount: 1540,
    stock: 65,
    deliveryDays: 1,
    sellerName: "JBL Official",
    images: [
      "https://m.media-amazon.com/images/S/aplus-media-library-service-media/c70342b6-8b3b-47cb-8cd2-448419054a64.__CR0,0,1464,600_PT0_SX1464_V1___.jpg"
    ],
    specifications: {
      "Battery": "70 Hours ANC Off",
      "ANC": "Yes, Adaptive"
    },
    isFreeDelivery: true
  },
  {
    id: "head-4",
    brand: "Bose",
    name: "Bose QuietComfort Ultra Wireless ANC Headphones",
    description: "Bose spatialized audio puts what you hear right in front of you. CustomTune technology shapes the sound profile to your ears specifically.",
    category: "Headphones",
    originalPrice: 35900,
    discountPrice: 32900,
    discountPercentage: 8,
    rating: 4.8,
    reviewsCount: 420,
    stock: 15,
    deliveryDays: 2,
    sellerName: "Bose Retail",
    images: [
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Audio Style": "Spatial Immersive",
      "Noise Cancelling": "World-Class Quiet"
    },
    isTrending: true,
    isFreeDelivery: true
  },
  {
    id: "head-5",
    brand: "OnePlus",
    name: "OnePlus Buds 3 Wireless TWS Earbuds",
    description: "Equipped with dual dynamic drivers, high-res audio certification, 49dB adaptive ANC, and up to 44 hours of total playback with case.",
    category: "Headphones",
    originalPrice: 6499,
    discountPrice: 5499,
    discountPercentage: 15,
    rating: 4.5,
    reviewsCount: 945,
    stock: 80,
    deliveryDays: 2,
    sellerName: "OnePlus Official Store",
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "ANC Depth": "49 dB Active",
      "Drivers": "10.4mm + 6mm Dual"
    },
    isFreeDelivery: true
  },
  {
    id: "head-6",
    brand: "Apple",
    name: "Apple AirPods Pro (2nd Generation) USB-C",
    description: "Featuring upgraded H2 chip powering smarter noise cancellation, deeply immersive sound, and up to two times more ANC than original AirPods.",
    category: "Headphones",
    originalPrice: 24900,
    discountPrice: 22900,
    discountPercentage: 8,
    rating: 4.8,
    reviewsCount: 2011,
    stock: 45,
    deliveryDays: 1,
    sellerName: "Appario Retail Pvt Ltd",
    images: [
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Processor": "H2 Headphone Chip",
      "Charging Case": "MagSafe (USB-C)"
    },
    isTrending: true,
    isFreeDelivery: true
  },

  // SMART WATCHES (5 products)
  {
    id: "watch-1",
    brand: "Apple",
    name: "Apple Watch Series 9 GPS (45mm)",
    description: "Smarter, brighter, mightier. Double tap gesture, an even brighter Always-On Retina display, and advanced health sensors.",
    category: "Smart Watches",
    originalPrice: 44900,
    discountPrice: 41900,
    discountPercentage: 6,
    rating: 4.7,
    reviewsCount: 650,
    stock: 14,
    deliveryDays: 1,
    sellerName: "Appario Retail Pvt Ltd",
    images: [
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Size": "45 mm",
      "Display": "Always-On Retina display",
      "Chip": "S9 SiP",
      "Water Resistance": "Swimproof (50m)"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "watch-2",
    brand: "Samsung",
    name: "Samsung Galaxy Watch6 Bluetooth (44mm)",
    description: "Understand your sleep like never before with detailed trackers. Check heart rate rhythm, body composition, and workout performance metrics.",
    category: "Smart Watches",
    originalPrice: 32999,
    discountPrice: 26999,
    discountPercentage: 18,
    rating: 4.4,
    reviewsCount: 512,
    stock: 22,
    deliveryDays: 2,
    sellerName: "Darshita Electronics",
    images: [
      "https://m.media-amazon.com/images/S/aplus-media-library-service-media/5498571b-2e19-47c3-9b20-8c37cce04024.__CR0,0,1464,600_PT0_SX1464_V1___.jpg"
    ],
    specifications: {
      "Size": "44 mm",
      "OS": "Wear OS Powered by Samsung",
      "NFC": "Yes, Samsung Wallet"
    },
    isFreeDelivery: true
  },
  {
    id: "watch-3",
    brand: "Noise",
    name: "Noise ColorFit Pulse 3 Smart Watch",
    description: "Massive 1.96-inch TFT display, bluetooth calling, 150+ watch faces, smart health parameters including heart rate, SpO2 tracker.",
    category: "Smart Watches",
    originalPrice: 5999,
    discountPrice: 1599,
    discountPercentage: 73,
    rating: 4.0,
    reviewsCount: 8430,
    stock: 150,
    deliveryDays: 2,
    sellerName: "Noise Retail Store",
    images: [
       "https://m.media-amazon.com/images/I/61a0UUTEwaL._AC_.jpg"
    ],
    specifications: {
      "Display Size": "1.96 Inches",
      "Calling": "BT Calling Enabled"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "watch-4",
    brand: "Fire-Boltt",
    name: "Fire-Boltt Phoenix Bluetooth Calling Watch",
    description: "Premium round dial smart watch featuring metallic build, 120+ sports modes, voice assistant compatibility, and robust health monitors.",
    category: "Smart Watches",
    originalPrice: 9999,
    discountPrice: 1399,
    discountPercentage: 86,
    rating: 4.1,
    reviewsCount: 12450,
    stock: 200,
    deliveryDays: 3,
    sellerName: "Fire-Boltt Brand Store",
    images: [
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Dial Shape": "Round Display",
      "Sports Modes": "120+ Active Modes"
    },
    isFreeDelivery: true
  },
  {
    id: "watch-5",
    brand: "Amazfit",
    name: "Amazfit GTR 4 Flagship Smartwatch",
    description: "Dual-band circularly polarized GPS tracker, premium anti-glare bezel AMOLED display, ultra-long 14 days battery life, and offline voice control.",
    category: "Smart Watches",
    originalPrice: 19999,
    discountPrice: 16999,
    discountPercentage: 15,
    rating: 4.5,
    reviewsCount: 389,
    stock: 18,
    deliveryDays: 2,
    sellerName: "Amazfit India",
    images: [
      "https://tse2.mm.bing.net/th/id/OIP.C6HkAYqews-Lb57bLt1RFQHaHa?pid=Api&P=0&h=180"
    ],
    specifications: {
      "Battery Life": "Up to 14 Days",
      "GPS": "Dual-Band 6 Satellites"
    },
    isTrending: true
  },

  // TABLETS (4 products)
  {
    id: "tab-1",
    brand: "Apple",
    name: "iPad Air 5th Gen (10.9-Inch, M1, Wi-Fi, 64GB)",
    description: "Fueled by the outstanding Apple M1 chip. 12MP Ultra Wide front camera with Center Stage. Works with Apple Pencil and Magic Keyboard.",
    category: "Tablets",
    originalPrice: 59900,
    discountPrice: 53900,
    discountPercentage: 10,
    rating: 4.8,
    reviewsCount: 812,
    stock: 15,
    deliveryDays: 1,
    sellerName: "Appario Retail Pvt Ltd",
    images: [
      "https://tse4.mm.bing.net/th/id/OIP.-FBUF__Tzjrzbi6hz4BFlQHaEY?pid=Api&P=0&h=180"
    ],
    specifications: {
      "Processor": "Apple M1 Octa-core",
      "Screen": "10.9 Inch Liquid Retina",
      "Storage": "64 GB",
      "OS": "iPadOS 17"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "tab-2",
    brand: "Samsung",
    name: "Samsung Galaxy Tab S9 FE (10.9-Inch, S-Pen)",
    description: "High performance tablet IP68 water resistant build. High resolution LCD display, free Inbox S-Pen for creative artists.",
    category: "Tablets",
    originalPrice: 44999,
    discountPrice: 34999,
    discountPercentage: 22,
    rating: 4.5,
    reviewsCount: 340,
    stock: 25,
    deliveryDays: 2,
    sellerName: "Vandana Electronics",
    images: [
      "https://microless.com/cdn/products/c135c9737c6dd1d277993c9e390e41d6-hi.jpg"
    ],
    specifications: {
      "Display": "10.9 Inch 90Hz",
      "S-Pen": "Included in Box",
      "Durability": "IP68 Certified"
    },
    isFreeDelivery: true
  },
  {
    id: "tab-3",
    brand: "Xiaomi",
    name: "Xiaomi Pad 6 (11-Inch Display, 8GB, 256GB)",
    description: "Snapdragon 870 powerhouse processor, flagship 144Hz 7-stage refresh rate, quad speakers Dolby Atmos, metal unibody.",
    category: "Tablets",
    originalPrice: 41999,
    discountPrice: 28999,
    discountPercentage: 31,
    rating: 4.6,
    reviewsCount: 1109,
    stock: 45,
    deliveryDays: 2,
    sellerName: "RetailNet Store",
    images: [
      "https://m.media-amazon.com/images/I/71LRY1j6UHL._SL1500_.jpg"
    ],
    specifications: {
      "Processor": "Snapdragon 870",
      "Display": "11 Inch 2.8K 144Hz",
      "RAM": "8 GB"
    },
    isTrending: true,
    isFreeDelivery: true
  },
  {
    id: "tab-4",
    brand: "Lenovo",
    name: "Lenovo Tab M10 3rd Gen (10.1-Inch, Wi-Fi)",
    description: "Full HD cinematic visual experience, family-friendly with Google Kids Space, dual speakers calibrated with Dolby Atmos.",
    category: "Tablets",
    originalPrice: 19000,
    discountPrice: 11999,
    discountPercentage: 36,
    rating: 4.0,
    reviewsCount: 890,
    stock: 55,
    deliveryDays: 3,
    sellerName: "Flashtech Retail",
    images: [
      "https://tse4.mm.bing.net/th/id/OIP.8zkKv7cugy5lUfcrSTBe2QHaEl?pid=Api&P=0&h=180"
    ],
    specifications: {
      "Screen Size": "10.1 Inches",
      "Network": "Wi-Fi Only"
    }
  },

  // TELEVISIONS (4 products)
  {
    id: "tv-1",
    brand: "Samsung",
    name: "Samsung 138 cm (55 inches) 4K Ultra HD Smart LED TV",
    description: "Immerse yourself in stunning 4K visuals with Crystal Processor 4K. Features PurColor technology, Smart Hub for seamless app access, and powerful Q-Symphony sound.",
    category: "Televisions",
    originalPrice: 64900,
    discountPrice: 43990,
    discountPercentage: 32,
    rating: 4.4,
    reviewsCount: 1945,
    stock: 12,
    deliveryDays: 3,
    sellerName: "Darshita Electronics",
    images: [
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1461151304267-38535e780c79?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Resolution": "4K Ultra HD (3840 x 2160)",
      "Refresh Rate": "60 Hz",
      "Sound Output": "20 Watts Dolby Digital",
      "Smart TV Features": "Netflix, Prime Video, YouTube"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "tv-2",
    brand: "Sony",
    name: "Sony Bravia 139 cm (55 inches) 4K Google TV",
    description: "Sony's cinematic quality with X1 4K Processor. Lifelike colors with Triluminos Pro, smart voice search with Google TV ecosystem.",
    category: "Televisions",
    originalPrice: 99900,
    discountPrice: 57990,
    discountPercentage: 42,
    rating: 4.8,
    reviewsCount: 922,
    stock: 8,
    deliveryDays: 4,
    sellerName: "Sony India Premium Store",
    images: [
      "https://m.media-amazon.com/images/S/aplus-media-library-service-media/f760b8a4-c4b0-41b5-b4c7-9cc2e2a66922.__CR0,0,1464,600_PT0_SX1464_V1___.jpg"
    ],
    specifications: {
      "Processor": "X1 4K Processor",
      "OS": "Google TV",
      "Sound": "20W Dolby Audio, Bass Reflex Speakers"
    },
    isTrending: true,
    isFreeDelivery: true
  },
  {
    id: "tv-3",
    brand: "Mi",
    name: "Xiaomi Mi A Series 108 cm (43 inches) Full HD TV",
    description: "Super cost-effective smart TV featuring high fidelity Google TV launcher, Premium DTS Virtual:X sound, and near bezel-less metal display.",
    category: "Televisions",
    originalPrice: 29999,
    discountPrice: 19999,
    discountPercentage: 33,
    rating: 4.2,
    reviewsCount: 3820,
    stock: 40,
    deliveryDays: 3,
    sellerName: "RetailNet Store",
    images: [
      "https://m.media-amazon.com/images/I/61T5drqfafL._SL1500_.jpg"
    ],
    specifications: {
      "Resolution": "Full HD (1920x1080)",
      "Smart Features": "Google Assistant, Chromecast Built-in"
    },
    isFreeDelivery: true
  },
  {
    id: "tv-4",
    brand: "LG",
    name: "LG 164 cm (65 inches) 4K Smart OLED TV",
    description: "Self-lit OLED pixels deliver infinite contrast and perfect black. Powerful alpha9 Gen6 AI Processor 4K handles extreme gaming and cinema processing.",
    category: "Televisions",
    originalPrice: 249900,
    discountPrice: 189990,
    discountPercentage: 24,
    rating: 4.9,
    reviewsCount: 145,
    stock: 4,
    deliveryDays: 4,
    sellerName: "Appario Retail Pvt Ltd",
    images: [
      "https://m.media-amazon.com/images/I/81dRPWMZ-qL._SL1500_.jpg"
    ],
    specifications: {
      "Display Tech": "Self-Lit OLED Pixels",
      "Processor": "alpha9 AI Processor 4K",
      "Gaming Features": "G-Sync, FreeSync, VRR"
    },
    isLowStock: true,
    isFreeDelivery: true
  },

  // WOMEN'S FASHION (6 products)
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
      "https://www.biba.in/on/demandware.static/-/Sites-biba-product-catalog/default/dwe885f6af/images/ss24/skdrusticbuta9457ss24red_1.jpg",
      "https://www.biba.in/on/demandware.static/-/Sites-biba-product-catalog/default/dwaa2c864a/images/aw24/skdrjpt10122aw24oldros_4.jpg"
    ],
    specifications: {
      "Material": "100% Cotton",
      "Style": "Anarkali",
      "Occasion": "Festive / Daily Wear",
      "Care Instructions": "Dry Clean Recommended"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "wom-2",
    brand: "Fabindia",
    name: "Fabindia Cotton Printed Straight Kurta",
    description: "Classic handloom block-printed cotton straight cut tunic. Comfortable side slits and authentic wooden buttons.",
    category: "Women's Fashion",
    originalPrice: 2290,
    discountPrice: 1590,
    discountPercentage: 30,
    rating: 4.3,
    reviewsCount: 89,
    stock: 35,
    deliveryDays: 3,
    sellerName: "Fabindia Handloom Store",
    images: [
      "https://assets.myntassets.com/h_200,w_200,c_fill,g_auto/h_1440,q_100,w_1080/v1/assets/images/21470860/2023/2/24/722c645e-644e-4513-bb67-161214555f571677240588784-Fabindia-Women-Kurtas-6841677240588204-1.jpg"
    ],
    specifications: {
      "Fabric": "Handcrafted Cotton",
      "Sleeve": "Three-Quarter Sleeves"
    }
  },
  {
    id: "wom-3",
    brand: "Harpa",
    name: "Harpa Women Polyester A-Line Dress",
    description: "Flattering fit and flare A-line floral dress. Features stylish round collar neckline, keyhole back, and comfortable pleated waist.",
    category: "Women's Fashion",
    originalPrice: 1999,
    discountPrice: 799,
    discountPercentage: 60,
    rating: 4.1,
    reviewsCount: 1450,
    stock: 80,
    deliveryDays: 2,
    sellerName: "FashionNet Retail",
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Material": "Polyester Georgette",
      "Fit": "Regular A-Line Fit"
    },
    isFreeDelivery: true
  },
  {
    id: "wom-4",
    brand: "Zara",
    name: "Zara Oversized Linen Blend Blazer",
    description: "Linen blend long sleeve blazer featuring classic lapel collar, front flap pockets, and single-button front closure.",
    category: "Women's Fashion",
    originalPrice: 6990,
    discountPrice: 4990,
    discountPercentage: 28,
    rating: 4.5,
    reviewsCount: 42,
    stock: 12,
    deliveryDays: 2,
    sellerName: "Zara Authorized Retail",
    images: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Fabric": "60% Linen, 40% Cotton",
      "Fitting": "Oversized Tailored Style"
    },
    isTrending: true
  },
  {
    id: "wom-5",
    brand: "VERO MODA",
    name: "Vero Moda Women High Rise Jeans",
    description: "Premium comfort stretch high-waist mom jeans with tapered legs. Crafted from organic cotton blend denim.",
    category: "Women's Fashion",
    originalPrice: 3499,
    discountPrice: 1999,
    discountPercentage: 42,
    rating: 4.2,
    reviewsCount: 180,
    stock: 30,
    deliveryDays: 3,
    sellerName: "Vero Moda Lifestyle",
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Fit Type": "Tapered Mom Fit",
      "Waist Rise": "High Rise"
    }
  },
  {
    id: "wom-6",
    brand: "W",
    name: "W Women Printed Crepe Kurta & Palazzo Set",
    description: "Gorgeously styled abstract geometric printed pastel blue crepe kurta styled elegantly alongside flared dynamic palazzo pants.",
    category: "Women's Fashion",
    originalPrice: 3999,
    discountPrice: 1799,
    discountPercentage: 55,
    rating: 4.3,
    reviewsCount: 94,
    stock: 22,
    deliveryDays: 3,
    sellerName: "W Brand Store",
    images: [
      "https://img.theloom.in/live/media/catalog/product/cache/62637a37cf1db60549d8015139aaf95f/l/s/lssaw202410_2__1.jpg"
    ],
    specifications: {
      "Material": "Poly-Crepe Blend",
      "Length": "Calf Length Kurta"
    },
    isFreeDelivery: true
  },

  // MEN'S FASHION (6 products)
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
      "Fabric": "100% Giza Cotton",
      "Fit": "Slim Fit",
      "Collar": "Spread Collar",
      "Care": "Machine Washable"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "men-2",
    brand: "Levi's",
    name: "Levi's Men 511 Slim Fit Heavy Jeans",
    description: "The classic American denim. Perfect modern slim fit with room to breathe, crafted from robust indigo dyed performance stretch fabric.",
    category: "Men's Fashion",
    originalPrice: 4299,
    discountPrice: 2499,
    discountPercentage: 41,
    rating: 4.5,
    reviewsCount: 4210,
    stock: 90,
    deliveryDays: 2,
    sellerName: "Levi's India Retail",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Style": "511 Slim Fit",
      "Material": "98% Cotton, 2% Elastane"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "men-3",
    brand: "Allen Solly",
    name: "Allen Solly Men's Solid Cotton Polo Shirt",
    description: "Casual honeycombed cotton collar polo shirt. Sturdy signature brand crest embroidered at the chest, ribbed arm bands.",
    category: "Men's Fashion",
    originalPrice: 1499,
    discountPrice: 799,
    discountPercentage: 46,
    rating: 4.1,
    reviewsCount: 2310,
    stock: 140,
    deliveryDays: 2,
    sellerName: "RetailNet Store",
    images: [
      "https://5.imimg.com/data5/SELLER/PDFImage/2024/5/417907336/TR/RQ/KB/126936681/allen-solly-men-s-regular-fit-polo-1000x1000.png"
    ],
    specifications: {
      "Knit": "Honeycomb Cotton Pique",
      "Sleeve": "Short Sleeves"
    },
    isFreeDelivery: true
  },
  {
    id: "men-4",
    brand: "Puma",
    name: "Puma Active Poly Track Jacket",
    description: "High-performance dryCELL technology wicks moisture from body to keep you sweat-free. Sleek sporty zip style with hand pockets.",
    category: "Men's Fashion",
    originalPrice: 3999,
    discountPrice: 1999,
    discountPercentage: 50,
    rating: 4.2,
    reviewsCount: 390,
    stock: 60,
    deliveryDays: 2,
    sellerName: "Puma Official Outlet",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Technology": "dryCELL Moisture Management",
      "Material": "100% Recycled Polyester"
    }
  },
  {
    id: "men-5",
    brand: "Tommy Hilfiger",
    name: "Tommy Hilfiger Men's Crewneck T-Shirt",
    description: "Premium casual basic crewneck t-shirt. Extremely soft organic cotton jersey knit featuring Tommy flag print across the chest.",
    category: "Men's Fashion",
    originalPrice: 2999,
    discountPrice: 1699,
    discountPercentage: 43,
    rating: 4.4,
    reviewsCount: 180,
    stock: 45,
    deliveryDays: 3,
    sellerName: "Tommy Hilfiger India",
    images: [
      "https://shoptommy.scene7.com/is/image/ShopTommy/7849807_475_DE1?wid=1500&hei=1999&fmt=pjpeg&qlt=85%2C0&resMode=sharp2&op_usm=0.9%2C1.0%2C8%2C0&iccEmbed=0"
    ],
    specifications: {
      "Neckline": "Ribbed Crew Neck",
      "Material": "100% Soft Organic Cotton"
    },
    isTrending: true
  },
  {
    id: "men-6",
    brand: "U.S. Polo Assn.",
    name: "U.S. Polo Assn. Casual Linen Blend Shirt",
    description: "Summery breathable linen cotton blended shirt. Semi-formal curved bottom hem, custom horn-style brand buttons.",
    category: "Men's Fashion",
    originalPrice: 3199,
    discountPrice: 1899,
    discountPercentage: 40,
    rating: 4.3,
    reviewsCount: 220,
    stock: 50,
    deliveryDays: 2,
    sellerName: "Arvind Retail",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Blend": "55% Linen, 45% Cotton",
      "Fit": "Regular Tailored Fit"
    }
  },

  // SHOES (4 products)
  {
    id: "sho-1",
    brand: "Nike",
    name: "Nike Air Zoom Pegasus 40 Running Shoes",
    description: "A springy ride for every run, the Peg's familiar, just-for-you feel returns to help you accomplish your fitness target objectives.",
    category: "Shoes",
    originalPrice: 11995,
    discountPrice: 9495,
    discountPercentage: 21,
    rating: 4.7,
    reviewsCount: 840,
    stock: 32,
    deliveryDays: 2,
    sellerName: "Nike Retail Store",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Purpose": "Running / Sports Training",
      "Sole": "Zoom Air Cushioning Sole",
      "Upper Material": "Engineered Breathable Mesh",
      "Weight": "285g (Size 9)"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "sho-2",
    brand: "Adidas",
    name: "Adidas Men Grand Court Sneaker",
    description: "Vintage court sport style inspired clean retro sneakers. Comfortable Cloudfoam sockliner keeps your steps fully cushioned.",
    category: "Shoes",
    originalPrice: 5999,
    discountPrice: 3899,
    discountPercentage: 35,
    rating: 4.4,
    reviewsCount: 1610,
    stock: 50,
    deliveryDays: 2,
    sellerName: "Adidas India",
    images: [
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Material": "Synthetic Leather Upper",
      "Cushioning": "Cloudfoam Midsole Tech"
    },
    isTrending: true,
    isFreeDelivery: true
  },
  {
    id: "sho-3",
    brand: "Puma",
    name: "Puma Smashic Casual Unisex Sneakers",
    description: "Tennis court layout turned urban icon. Durable leatherette outer body with classic signature Puma formstrip details.",
    category: "Shoes",
    originalPrice: 3999,
    discountPrice: 2199,
    discountPercentage: 45,
    rating: 4.2,
    reviewsCount: 2210,
    stock: 75,
    deliveryDays: 3,
    sellerName: "RetailNet Store",
    images: [
      "https://m.media-amazon.com/images/I/81Yk27-BdPL._AC_UL1500_.jpg"
    ],
    specifications: {
      "Ankle Height": "Low Top",
      "Insole": "SoftFoam+ Optimal Comfort"
    },
    isFreeDelivery: true
  },
  {
    id: "sho-4",
    brand: "Red Tape",
    name: "Red Tape Men's Leather Formal Derby Shoes",
    description: "Finely textured premium genuine leather derby dress shoes. Beautifully styled stitch design, sturdy slip resistant TPR sole.",
    category: "Shoes",
    originalPrice: 4899,
    discountPrice: 1899,
    discountPercentage: 61,
    rating: 4.1,
    reviewsCount: 940,
    stock: 45,
    deliveryDays: 2,
    sellerName: "Red Tape Outlet Store",
    images: [
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Outer Material": "Premium Genuine Leather",
      "Sole Material": "Thermoplastic Rubber (TPR)"
    }
  },

  // BEAUTY PRODUCTS (4 products)
  {
    id: "bea-1",
    brand: "L'Oreal",
    name: "L'Oreal Paris Revitalift Hyaluronic Acid Serum",
    description: "Intensely hydrating serum for plump, youthful, and radiant skin. Visibly reduces fine lines, formulated with concentration of micro-hyaluronic acid.",
    category: "Beauty",
    originalPrice: 999,
    discountPrice: 799,
    discountPercentage: 20,
    rating: 4.5,
    reviewsCount: 3120,
    stock: 90,
    deliveryDays: 2,
    sellerName: "L'Oreal Beauty Store",
    images: [
      "https://tse1.mm.bing.net/th/id/OIP.cCIxD2BRIN1WVMzCxRPYRQHaHa?pid=Api&P=0&h=180",
      "https://www.lorealparisusa.com/-/media/project/loreal/brand-sites/oap/americas/us/products/skin-care/facial-moisturizers/revitalift-derm-intensives-pure-hyaluronic-acid-serum/new-22-04-24/071249377512_new_t4.jpg?w=1440&hash=E3F981396136575D0557B6FB7D249E4E"
    ],
    specifications: {
      "Volume": "30 ml",
      "Key Ingredient": "1.5% Hyaluronic Acid",
      "Skin Type": "Suitable for All Skin Types",
      "Benefit": "Deep Hydration & Plumping"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "bea-2",
    brand: "The Ordinary",
    name: "The Ordinary Niacinamide 10% + Zinc 1%",
    description: "High-strength vitamin and mineral blemish formula. Visibly regulates sebum production and refines large open facial pores.",
    category: "Beauty",
    originalPrice: 650,
    discountPrice: 585,
    discountPercentage: 10,
    rating: 4.6,
    reviewsCount: 1840,
    stock: 60,
    deliveryDays: 2,
    sellerName: "Flashtech Retail",
    images: [
      "https://tse4.mm.bing.net/th/id/OIP.yFMFEWAODUrjVAucIhIgSQHaHa?pid=Api&P=0&h=180"
    ],
    specifications: {
      "Concerns": "Blemishes, Sebum, Enlarged Pores",
      "pH Level": "5.50 - 6.50"
    },
    isTrending: true
  },
  {
    id: "bea-3",
    brand: "Cetaphil",
    name: "Cetaphil Gentle Skin Cleanser (250ml)",
    description: "Dermatologist recommended mild soap-free skin cleanser. Perfectly preserves skin's natural protective barrier while cleansing dirt.",
    category: "Beauty",
    originalPrice: 425,
    discountPrice: 380,
    discountPercentage: 11,
    rating: 4.7,
    reviewsCount: 9480,
    stock: 120,
    deliveryDays: 2,
    sellerName: "Cetaphil Wellness Store",
    images: [
      "https://tse1.mm.bing.net/th/id/OIP.Jj_mvuf1v8UpC6Pxoh-evgHaHa?pid=Api&P=0&h=180"
    ],
    specifications: {
      "Form": "Liquid Gel Cleanser",
      "Specialty": "Soap-free, Fragrance-free"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "bea-4",
    brand: "Maybelline",
    name: "Maybelline New York Lash Sensational Mascara",
    description: "Sensational full-fan visual effect mascara. Features unique curved brush with ten layers of bristles to expand individual lashes.",
    category: "Beauty",
    originalPrice: 599,
    discountPrice: 449,
    discountPercentage: 25,
    rating: 4.4,
    reviewsCount: 4210,
    stock: 80,
    deliveryDays: 3,
    sellerName: "FashionNet Retail",
    images: [
      "https://rich.skulibrary.com/productv2/LORE/Maybelline/B27958/ROW3-IMAGE1.jpg"
    ],
    specifications: {
      "Finish": "Waterproof Pitch Black",
      "Removal": "Easy with Makeup Remover"
    }
  },

  // KITCHEN APPLIANCES (4 products)
  {
    id: "kit-1",
    brand: "Philips",
    name: "Philips Digital Air Fryer HD9252/90",
    description: "Healthy air frying with Rapid Air Technology. Fry with up to 90% less fat. Features digital touch screen with 7 presets, auto-off, and keep warm mode.",
    category: "Kitchen",
    originalPrice: 9999,
    discountPrice: 7499,
    discountPercentage: 25,
    rating: 4.6,
    reviewsCount: 1540,
    stock: 22,
    deliveryDays: 2,
    sellerName: "Philips Consumer Retail",
    images: [
      "https://tse3.mm.bing.net/th/id/OIP.E_Gpanxc_nKoJJ3IMqkRtgHaEl?pid=Api&P=0&h=180",
      "https://m.media-amazon.com/images/I/611y+GGr+tS._SX569_.jpg"
    ],
    specifications: {
      "Capacity": "4.1 Litres",
      "Power": "1400 Watts",
      "Technology": "Rapid Air Circulation",
      "Presets": "7 One-Touch Programs"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "kit-2",
    brand: "Prestige",
    name: "Prestige Iris 3-Jar Mixer Grinder (750W)",
    description: "Heavy duty 750W copper motor with 3 stainless steel jars. Powerful blades make short work of dry grinding, wet batters, and masalas.",
    category: "Kitchen",
    originalPrice: 4895,
    discountPrice: 3299,
    discountPercentage: 32,
    rating: 4.2,
    reviewsCount: 6590,
    stock: 45,
    deliveryDays: 2,
    sellerName: "Prestige Retail India",
    images: [
      "https://tse3.mm.bing.net/th/id/OIP.0DoqG3hy2FPfqbGd5RcRnwHaHe?pid=Api&P=0&h=180"
    ],
    specifications: {
      "Motor Capacity": "750 Watts",
      "No of Jars": "3 Stainless Steel Jars"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "kit-3",
    brand: "Pigeon",
    name: "Pigeon 1.5 Litre Electric Kettle",
    description: "Rapid boiling electric tea kettle with stainless steel inner container, cool touch plastic exterior handle, and automatic boil-dry protection.",
    category: "Kitchen",
    originalPrice: 1195,
    discountPrice: 599,
    discountPercentage: 50,
    rating: 4.0,
    reviewsCount: 12580,
    stock: 150,
    deliveryDays: 2,
    sellerName: "RetailNet Store",
    images: [
      "https://tse4.mm.bing.net/th/id/OIP.-zRnjEOYTdb6I5HCMFKgtQHaHa?pid=Api&P=0&h=180"
    ],
    specifications: {
      "Capacity": "1.5 Litres",
      "Housing": "Double-Wall Insulated"
    },
    isFreeDelivery: true
  },
  {
    id: "kit-4",
    brand: "Kent",
    name: "Kent Instant Egg Boiler (360-Watt)",
    description: "Boil up to 7 eggs simultaneously with 3 boiling modes (Hard, Medium, Soft) based on water quantity indicator.",
    category: "Kitchen",
    originalPrice: 1800,
    discountPrice: 1199,
    discountPercentage: 33,
    rating: 4.4,
    reviewsCount: 1240,
    stock: 35,
    deliveryDays: 2,
    sellerName: "Kent Home Solutions",
    images: [
      "https://tse3.mm.bing.net/th/id/OIP.fc1qeESd5yUv0QZQ0SBKfAHaEl?pid=Api&P=0&h=180"
    ],
    specifications: {
      "Boiling capacity": "7 Eggs",
      "Body Style": "Stainless Steel Flat Base"
    }
  },

  // FURNITURE & HOME DECOR (6 products)
  {
    id: "fur-1",
    brand: "Sleepyhead",
    name: "Sleepyhead Ergonomic Office Study Chair",
    description: "High back ergonomic desk chair featuring contoured mesh back, pneumatic gas lift height adjustments, 2D adjustable armrests, and smart synchro tilt lock.",
    category: "Furniture",
    originalPrice: 14999,
    discountPrice: 6999,
    discountPercentage: 53,
    rating: 4.4,
    reviewsCount: 1120,
    stock: 14,
    deliveryDays: 4,
    sellerName: "Sleepyhead Direct",
    images: [
      "https://mysleepyhead.com/cdn/shop/files/Spin_Grey_PDP_1.jpg?v=1770890596&width=713",
      "https://mysleepyhead.com/cdn/shop/files/Spin_Grey_PDP_2.jpg?v=1770890597&width=1426"
    ],
    specifications: {
      "Type": "Ergonomic High-Back Mesh",
      "Base": "Heavy-Duty Nylon Star Base",
      "Castors": "Pneumatic Nylon Dual Wheels",
      "Weight Capacity": "Up to 125 kg"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "fur-2",
    brand: "Solimo",
    name: "Amazon Brand - Solimo Engineered Wood Wardrobe",
    description: "Sturdy 2-door wardrobe with rich espresso finish. Crafted from premium board, includes hanger rail and multi-level shelving.",
    category: "Furniture",
    originalPrice: 18900,
    discountPrice: 10499,
    discountPercentage: 44,
    rating: 4.1,
    reviewsCount: 310,
    stock: 6,
    deliveryDays: 5,
    sellerName: "Darshita Electronics",
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Material": "Engineered Particle Board",
      "Dimensions": "180cm x 75cm x 45cm"
    },
    isLowStock: true
  },
  {
    id: "fur-3",
    brand: "Decornation",
    name: "Decornation Solid Wood Coffee Table",
    description: "Minimalist mid-century modern solid wood living room center table. Gorgeous walnut visual finish, dual side storage racks.",
    category: "Furniture",
    originalPrice: 8999,
    discountPrice: 4299,
    discountPercentage: 52,
    rating: 4.3,
    reviewsCount: 180,
    stock: 15,
    deliveryDays: 4,
    sellerName: "Decornation Outlet",
    images: [
      "https://images.unsplash.com/photo-1581428982868-e410dd047a90?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Wood Style": "100% Sheesham Wood",
      "Shape": "Rectangular Center Table"
    },
    isFreeDelivery: true
  },
  {
    id: "fur-4",
    brand: "Home Centre",
    name: "Home Centre Fabric 3-Seater Sofa Set",
    description: "Plush polyester fabric upholstered 3-seater sofa. Deep foam cushioning, sturdy pine wood structural inner frame.",
    category: "Furniture",
    originalPrice: 35000,
    discountPrice: 19999,
    discountPercentage: 42,
    rating: 4.5,
    reviewsCount: 88,
    stock: 5,
    deliveryDays: 6,
    sellerName: "Home Centre Retail",
    images: [
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Cushioning": "High-Density HR Polyurethane Foam",
      "Frame Type": "Solid Pine and Engineered Wood"
    },
    isTrending: true,
    isLowStock: true
  },
  {
    id: "dec-1",
    brand: "Philip Hue",
    name: "Philips Hue Smart LED Table Lamp",
    description: "Aesthetic bedside globe smart lamp. Infinite color choices, works beautifully alongside Google Assistant, Apple Homekit, Alexa.",
    category: "Home Decor",
    originalPrice: 12999,
    discountPrice: 9999,
    discountPercentage: 23,
    rating: 4.6,
    reviewsCount: 145,
    stock: 25,
    deliveryDays: 2,
    sellerName: "Philips Consumer Retail",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Visual Colors": "16 Million Smart RGB Colors",
      "Input Mode": "Wi-Fi Hub Connected"
    }
  },
  {
    id: "dec-2",
    brand: "Deco",
    name: "Deco Modern Metal Wall Art Clock",
    description: "Premium large metal visual statement wall art. Integrated abstract geometric silent quartz sweep mechanism wall clock.",
    category: "Home Decor",
    originalPrice: 3999,
    discountPrice: 1999,
    discountPercentage: 50,
    rating: 4.4,
    reviewsCount: 290,
    stock: 18,
    deliveryDays: 3,
    sellerName: "Flashtech Retail",
    images: [
      "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Diameter Size": "24 Inches Wide",
      "Material": "Rust-Free Powder Coated Iron"
    },
    isFreeDelivery: true
  },

  // GROCERIES & HEALTH (5 products)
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
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Pack Weight": "5 kg Bag",
      "Rice Grain Type": "Aged Long Basmati Grain",
      "Origin Country": "India"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "groc-2",
    brand: "Tata",
    name: "Tata Tea Gold Leaf Premium Tea (1kg)",
    description: "Tata tea gold made from choice fine tea leaves with a rich taste and irresistible aroma of real crushed cardamom and rose petals.",
    category: "Groceries",
    originalPrice: 620,
    discountPrice: 499,
    discountPercentage: 20,
    rating: 4.5,
    reviewsCount: 8940,
    stock: 180,
    deliveryDays: 1,
    sellerName: "Groco SuperMart",
    images: [
      "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Tea Type": "CTC Assam Black Tea Blend",
      "Net Weight": "1 kg Pack"
    }
  },
  {
    id: "groc-3",
    brand: "Aashirvaad",
    name: "Aashirvaad Shudh Chakki Atta (10kg)",
    description: "Made with 100% pure premium wheat. Absorbs more water to ensure your rotis remain delightfully soft, fluffy, and fresh.",
    category: "Groceries",
    originalPrice: 520,
    discountPrice: 449,
    discountPercentage: 14,
    rating: 4.6,
    reviewsCount: 22100,
    stock: 300,
    deliveryDays: 1,
    sellerName: "Groco SuperMart",
    images: [
      "https://tse4.mm.bing.net/th/id/OIP.rEnctFBMG5E7BQbkhrmtJQHaHa?pid=Api&P=0&h=180"
    ],
    specifications: {
      "Ingredient": "100% Whole Wheat Grain",
      "Weight": "10 kg Bag"
    },
    isBestSeller: true
  },
  {
    id: "groc-4",
    brand: "Saffola",
    name: "Saffola Gold Healthy Refined Cooking Oil (5L)",
    description: "Blended healthy rice bran and safflower edible cooking oils. Designed with antioxidant multi-nutrients to support cardiorespiratory wellbeing.",
    category: "Groceries",
    originalPrice: 950,
    discountPrice: 799,
    discountPercentage: 16,
    rating: 4.5,
    reviewsCount: 6590,
    stock: 140,
    deliveryDays: 1,
    sellerName: "Groco SuperMart",
    images: [
      "https://images.marico.in/800x0/uploads/saffola-gold-pdp-5lt-1lt-1500x1500px-02-7271.jpg"
    ],
    specifications: {
      "Quantity": "5 Litres Canister",
      "Oil Formula": "80% Rice Bran, 20% Safflower Blend"
    }
  },
  {
    id: "hea-1",
    brand: "Revital",
    name: "Revital H Daily Multi-Vitamin Capsules",
    description: "Comprehensive multivitamin formulation infused with natural premium Ginseng extract to fuel daily energy, physical strength, and mental agility.",
    category: "Health",
    originalPrice: 550,
    discountPrice: 420,
    discountPercentage: 24,
    rating: 4.4,
    reviewsCount: 3120,
    stock: 120,
    deliveryDays: 2,
    sellerName: "Apothecary Drug Store",
    images: [
      "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&auto=format&fit=crop&q=80"
    ],
    specifications: {
      "Pack Count": "60 Softgel Capsules",
      "Core Nutrients": "Ginseng, 10 Vitamins, 9 Minerals"
    },
    isFreeDelivery: true
  },

  // BOOKS (5 products)
  {
    id: "bks-1",
    brand: "Penguin",
    name: "The Psychology of Money by Morgan Housel",
    description: "Timeless lessons on wealth, greed, and happiness. Doing well with money isn’t necessarily about what you know. It’s about how you behave.",
    category: "Books",
    originalPrice: 399,
    discountPrice: 249,
    discountPercentage: 38,
    rating: 4.7,
    reviewsCount: 16420,
    stock: 150,
    deliveryDays: 2,
    sellerName: "Paperback Publishers",
    images: [
      "https://www.afcpe.org/wp-content/uploads/2025/07/psychology-of-money-photo.jpg",
      "https://lifeispositive.com/wp-content/uploads/2024/03/the-psychology-of-money-book-by-morgan-housel-2.jpg"
    ],
    specifications: {
      "Format": "Paperback Novel",
      "Pages Count": "252 Pages",
      "Publisher": "Harriman House"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "bks-2",
    brand: "HarperCollins",
    name: "The Alchemist by Paulo Coelho",
    description: "A magical fable about following your dream. The story of Santiago, an Andalusian shepherd boy who yearns to travel in search of worldly treasure.",
    category: "Books",
    originalPrice: 350,
    discountPrice: 220,
    discountPercentage: 37,
    rating: 4.6,
    reviewsCount: 22480,
    stock: 100,
    deliveryDays: 2,
    sellerName: "Paperback Publishers",
    images: [
      "https://m.media-amazon.com/images/I/81ZtAPCqyGL._SL1500_.jpg"
    ],
    specifications: {
      "Format": "Paperback Style",
      "Original Language": "Portuguese (Translated)"
    }
  },
  {
    id: "bks-3",
    brand: "Bloomsbury",
    name: "Harry Potter and the Philosopher's Stone",
    description: "Escape to Hogwarts with the first legendary magical classic novel by J.K. Rowling that started a worldwide global phenomenon.",
    category: "Books",
    originalPrice: 499,
    discountPrice: 349,
    discountPercentage: 30,
    rating: 4.8,
    reviewsCount: 11450,
    stock: 65,
    deliveryDays: 3,
    sellerName: "Bloomsbury India Store",
    images: [
      "https://m.media-amazon.com/images/I/81q77Q39nEL.jpg"
    ],
    specifications: {
      "Author": "J.K. Rowling",
      "Binding Style": "Special Anniversary Cover"
    },
    isTrending: true
  },
  {
    id: "bks-4",
    brand: "Penguin",
    name: "Atomic Habits by James Clear",
    description: "An easy and proven way to build good habits and break bad ones. Explains how tiny 1% daily changes transform lives.",
    category: "Books",
    originalPrice: 699,
    discountPrice: 449,
    discountPercentage: 35,
    rating: 4.8,
    reviewsCount: 28940,
    stock: 200,
    deliveryDays: 2,
    sellerName: "Paperback Publishers",
    images: [
      "https://pbs.twimg.com/media/FyvsIbQWcAA0wVs.jpg"
    ],
    specifications: {
      "Format": "Paperback Book",
      "Subject Matter": "Self-Improvement / Productivity"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "bks-5",
    brand: "Fingerprint",
    name: "Ikigai: The Japanese Secret to a Long and Happy Life",
    description: "Explore the gentle secret art of finding personal fulfillment, purpose, joy, and healthy physical longevity from active Japanese villages.",
    category: "Books",
    originalPrice: 499,
    discountPrice: 299,
    discountPercentage: 40,
    rating: 4.6,
    reviewsCount: 19410,
    stock: 140,
    deliveryDays: 2,
    sellerName: "Flashtech Retail",
    images: [
      "https://i.etsystatic.com/34014044/r/il/f10e8b/3693058786/il_fullxfull.3693058786_md2b.jpg"
    ],
    specifications: {
      "Format": "Hardcover Edition",
      "Pages": "208 Pages"
    },
    isFreeDelivery: true
  },

  // SPORTS & TOYS (5 products)
  {
    id: "spt-1",
    brand: "Nivia",
    name: "Nivia Storm Football (Size 5)",
    description: "Highly durable rubber football constructed for intense rough playground training. Excellent shape retention, waterproof performance design.",
    category: "Sports",
    originalPrice: 599,
    discountPrice: 389,
    discountPercentage: 35,
    rating: 4.2,
    reviewsCount: 12540,
    stock: 140,
    deliveryDays: 2,
    sellerName: "Nivia Sports Store",
    images: [
      "https://cdn.zeptonow.com/production/ik-seo/tr:w-470,ar-1200-1200,pr-true,f-auto,q-40,dpr-2/cms/product_variant/f46d3e88-322d-4973-ae55-19f783363e1f/Nivia-Storm-Football-Rubberized-Suitable-Hard-Ground-Without-Grass-Training-Football-Size-5-White.jpeg",
      "https://i.ytimg.com/vi/0MBVYlIlOJs/maxresdefault.jpg"
    ],
    specifications: {
      "Ball Size": "Official Size 5",
      "Material": "Natural Rubber Compound",
      "Stitch Style": "32 Panel Construct Panel"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "spt-2",
    brand: "Yonex",
    name: "Yonex ZR 100 Light Badminton Racket Set",
    description: "Includes 2 lightweight carbon-graphite durable badminton rackets and cover case. Excellent balanced tension string tension for power strokes.",
    category: "Sports",
    originalPrice: 2200,
    discountPrice: 1399,
    discountPercentage: 36,
    rating: 4.3,
    reviewsCount: 3940,
    stock: 80,
    deliveryDays: 2,
    sellerName: "Yonex India Store",
    images: [
      "https://m.media-amazon.com/images/I/71KBpb1kB4L._SL1500_.jpg"
    ],
    specifications: {
      "Shaft": "Carbon Fiber Blend",
      "Includes": "2 Rackets with Full Case"
    },
    isFreeDelivery: true
  },
  {
    id: "spt-3",
    brand: "Decathlon",
    name: "Decathlon Kettlebell - 8kg Dumbbell",
    description: "Comfortable ergonomic wide handle design kettlebell. Thick shock absorbent protective rubber jacket casing protects home floor surfaces.",
    category: "Sports",
    originalPrice: 1999,
    discountPrice: 1499,
    discountPercentage: 25,
    rating: 4.6,
    reviewsCount: 890,
    stock: 30,
    deliveryDays: 3,
    sellerName: "Decathlon Direct",
    images: [
      "https://contents.mediadecathlon.com/p188464/k$6af4ff9996c33671bbbe61d2a3a5ec93/sq/kettlebell-8-kg.jpg?format=auto&f=800x0"
    ],
    specifications: {
      "Weight": "8 kg",
      "Casing": "Cast Iron Core with Neoprene Sleeve"
    }
  },
  {
    id: "toy-1",
    brand: "LEGO",
    name: "LEGO Classic Creative Bricks Set (484 Pieces)",
    description: "Unlock endless architectural creativity with classic structural block bricks in 35 dynamic colors. Includes eyes, tires, wheels, doors.",
    category: "Toys",
    originalPrice: 2499,
    discountPrice: 1999,
    discountPercentage: 20,
    rating: 4.8,
    reviewsCount: 1610,
    stock: 45,
    deliveryDays: 2,
    sellerName: "Lego Brand India",
    images: [
      "https://m.media-amazon.com/images/I/618oOqQ9ihL._AC_.jpg"
    ],
    specifications: {
      "Pieces Count": "484 Pieces",
      "Age Range": "4 - 99 Years"
    },
    isBestSeller: true,
    isFreeDelivery: true
  },
  {
    id: "toy-2",
    brand: "Hot Wheels",
    name: "Hot Wheels Pack of 5 Die-cast Toy Cars",
    description: "Premium die-cast visual toy vehicles scaling 1:64 detailed graphics. Built with durable alloy steel frame construct.",
    category: "Toys",
    originalPrice: 899,
    discountPrice: 749,
    discountPercentage: 16,
    rating: 4.5,
    reviewsCount: 4210,
    stock: 90,
    deliveryDays: 2,
    sellerName: "Flashtech Retail",
    images: [
      "https://m.media-amazon.com/images/I/81PxhlJqk-L.jpg"
    ],
    specifications: {
      "Scale Model": "1:64 Scale",
      "Frame Material": "Robust Die-cast visual metal alloy"
    },
    isTrending: true
  }
];
