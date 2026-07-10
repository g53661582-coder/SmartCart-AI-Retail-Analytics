/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrdersPage } from './pages/OrdersPage';
import { WishlistPage } from './pages/WishlistPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminPage } from './pages/AdminPage';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

const AppContent: React.FC = () => {
  const { currentUser, activePage, darkMode, setDarkMode } = useApp();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Direct rendering based on auth and route states
  const renderActivePage = () => {
    if (!currentUser) {
      return <LoginPage />;
    }

    switch (activePage) {
      case 'home':
        return <HomePage />;
      case 'details':
        return <ProductDetailsPage />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'orders':
        return <OrdersPage />;
      case 'wishlist':
        return <WishlistPage />;
      case 'profile':
        return <ProfilePage />;
      case 'admin':
        return <AdminPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F3F6] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* GLOBAL NAVBAR (Only render if user is logged in) */}
      {currentUser && <Navbar />}

      {/* RENDERED ROUTE ACTIVE VIEW */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage + (currentUser ? '-auth' : '-guest')}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="h-full"
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* FOOTER BAR (Only render when logged in for simple clean footer) */}
      {/* FOOTER */}
{/* FOOTER */}
{currentUser && (
  <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 mt-8 transition-colors duration-300">
    <div className="max-w-7xl mx-auto px-6 py-5">

      {/* Top Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {/* Brand */}
        <div>
          <h2 className="text-xl font-black text-[#2874F0]">
            Smart<span className="text-yellow-500">Cart</span>
          </h2>

          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-5">
            Shop smarter with India's trusted online shopping destination.
          </p>
        </div>

        {/* Customer Care */}
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-2">
            Customer Care
          </h3>

          <ul className="space-y-1 text-xs">
            <li>
              <a
                href="#"
                className="text-slate-500 dark:text-slate-400 hover:text-[#2874F0] transition-colors"
              >
                Track Order
              </a>
            </li>

            <li>
              <a
                href="#"
                className="text-slate-500 dark:text-slate-400 hover:text-[#2874F0] transition-colors"
              >
                Returns
              </a>
            </li>

            <li>
              <a
                href="#"
                className="text-slate-500 dark:text-slate-400 hover:text-[#2874F0] transition-colors"
              >
                Help Center
              </a>
            </li>

            <li>
              <a
                href="#"
                className="text-slate-500 dark:text-slate-400 hover:text-[#2874F0] transition-colors"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-2">
            Company
          </h3>

          <ul className="space-y-1 text-xs">
            <li>
              <a
                href="#"
                className="text-slate-500 dark:text-slate-400 hover:text-[#2874F0] transition-colors"
              >
                About Us
              </a>
            </li>

            <li>
              <a
                href="#"
                className="text-slate-500 dark:text-slate-400 hover:text-[#2874F0] transition-colors"
              >
                Careers
              </a>
            </li>

            <li>
              <a
                href="#"
                className="text-slate-500 dark:text-slate-400 hover:text-[#2874F0] transition-colors"
              >
                Privacy Policy
              </a>
            </li>

            <li>
              <a
                href="#"
                className="text-slate-500 dark:text-slate-400 hover:text-[#2874F0] transition-colors"
              >
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-2">
            Contact
          </h3>

          <div className="space-y-1 text-xs text-slate-500 dark:text-slate-400">
            <p>📍 Bengaluru, India</p>
            <p>📞 +91 98765 43210</p>
            <p>✉ support@smartcart.com</p>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-slate-200 dark:border-slate-700 mt-5 pt-4 flex flex-col md:flex-row justify-between items-center gap-3">

        <p className="text-xs text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} SmartCart. All Rights Reserved.
        </p>

        <div className="flex items-center gap-5 text-xs">

          <a
            href="#"
            className="text-slate-500 dark:text-slate-400 hover:text-[#2874F0] transition-colors"
          >
            Privacy
          </a>

          <a
            href="#"
            className="text-slate-500 dark:text-slate-400 hover:text-[#2874F0] transition-colors"
          >
            Terms
          </a>

          <a
            href="#"
            className="text-slate-500 dark:text-slate-400 hover:text-[#2874F0] transition-colors"
          >
            Sitemap
          </a>

        </div>

      </div>

    </div>
  </footer>
)}

      {/* SCROLL TO TOP FLOATING BUTTON */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scroll-to-top"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-50 p-3.5 rounded-full bg-gradient-to-r from-[#2874F0] to-[#1b5cb8] dark:from-amber-500 dark:to-orange-600 text-white shadow-2xl hover:shadow-blue-500/30 dark:hover:shadow-amber-500/30 transition-all duration-300 focus:outline-none border border-white/20 flex items-center justify-center cursor-pointer group"
            id="scroll-to-top-btn"
            title="Scroll to Top"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
