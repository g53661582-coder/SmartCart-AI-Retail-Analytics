/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { LogIn, UserPlus, ShieldAlert, Sparkles, ShoppingBag, Mail, Lock, Eye, EyeOff, User } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login, register, authLoading } = useApp();
  
  // Tab control: 'customer' | 'admin'
  const [authRole, setAuthRole] = useState<'customer' | 'admin'>('customer');
  // Sub-state for customer tab: 'login' | 'register'
  const [customerMode, setCustomerMode] = useState<'login' | 'register'>('login');

  // Input states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Quick fill logins
  const handleQuickFill = (role: 'customer' | 'admin') => {
    setErrorMsg(null);
    if (role === 'customer') {
      setEmail('customer@smartcart.com');
      setPassword('customer123');
      setName('John Doe');
      setAuthRole('customer');
      setCustomerMode('login');
    } else {
      setEmail('admin@smartcart.com');
      setPassword('admin123');
      setName('');
      setAuthRole('admin');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!email || !password) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    try {
      if (authRole === 'admin') {

    if (email === "admin@smartcart.com" && password === "admin123") {

        localStorage.setItem("isAdminLoggedIn", "true");

        setSuccessMsg("Admin log in successful! Redirecting...");

        setTimeout(() => {
            window.location.href = "http://localhost:3001";
        }, 1000);

    } else {

        setErrorMsg("Invalid Admin Credentials.");

    }

    return;
}else {
        if (customerMode === 'login') {
          await login(email, password, 'customer');
          setSuccessMsg("Log in successful! Redirecting...");
        } else {
          if (!name) {
            setErrorMsg("Please enter your name.");
            return;
          }
          await register(name, email, password);
          setSuccessMsg("Registration successful! Welcome to SmartCart.");
        }
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Authentication failed. Please check credentials.");
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-[#F1F3F6] dark:bg-slate-950 transition-colors duration-300">
      
      {/* LEFT SIDE - BRAND PROMO & ILLUSTRATION */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-tr from-[#2874F0] via-[#1259c3] to-[#3b82f6] dark:from-slate-900 dark:via-slate-950 dark:to-slate-800 text-white overflow-hidden items-center justify-center p-12">
        {/* Abstract glowing visual elements */}
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-400 opacity-20 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-indigo-300 opacity-25 blur-3xl animate-pulse" />
        <div className="absolute top-1/4 right-1/4 w-72 h-72 rounded-full bg-cyan-300 opacity-15 blur-3xl" />

        {/* Diagonal moving lines overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:30px_30px]" />

        <div className="relative z-10 max-w-lg text-center flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-6 p-4 rounded-sm bg-white/10 dark:bg-slate-900/40 backdrop-blur-md border border-white/20 inline-flex items-center justify-center shadow-2xl"
          >
            <ShoppingBag className="w-16 h-16 text-yellow-300 stroke-[1.5]" />
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-5xl font-extrabold tracking-tight mb-4 font-sans italic"
          >
            Smart<span className="text-yellow-300 font-sans">Cart</span>
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-lg text-blue-100 mb-8 max-w-sm font-medium"
          >
            The ultimate e-commerce experience inspired by India's favorite shopping hubs. Elegant. Seamless. Smart.
          </motion.p>

          {/* Isometric Floating Card Presentation */}
          <motion.div
            initial={{ y: 40, opacity: 0, rotateX: 10, rotateY: -15 }}
            animate={{ y: 0, opacity: 1, rotateX: 0, rotateY: 0 }}
            transition={{ delay: 0.4, duration: 0.8, type: 'spring' }}
            className="w-full bg-white/10 dark:bg-slate-800/40 backdrop-blur-xl border border-white/20 p-6 rounded-sm shadow-2xl flex flex-col items-start gap-4 text-left"
          >
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-full bg-yellow-400/20 text-yellow-300">
                <Sparkles className="w-5 h-5" />
              </span>
              <div className="font-bold text-sm">FESTIVE MEGA SALE IS LIVE</div>
            </div>
            <div className="text-2xl font-bold tracking-tight">Flat 50% Off on Premium Brands</div>
            <div className="text-xs text-blue-100 dark:text-slate-300">Enjoy instant free delivery, flexible UPI payments, card EMI options, and real-time shipment monitoring.</div>
            
            <div className="w-full h-[1px] bg-white/20 my-1" />
            
            <div className="flex justify-between items-center w-full">
              <span className="text-xs text-yellow-300 font-mono font-semibold">COUPON: SMART50</span>
              <span className="text-xs bg-white/20 px-2 py-1 rounded-sm">Only on Orders Above ₹2,000</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* RIGHT SIDE - AUTHENTICATION FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 bg-[#F1F3F6] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
        <div className="w-full max-w-md">
          
          {/* Logo & Mobile Brand Presentation */}
          <div className="text-center lg:text-left mb-8">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-2 lg:hidden">
              <span className="p-2 rounded-sm bg-[#2874F0] text-white">
                <ShoppingBag className="w-8 h-8" />
              </span>
              <span className="text-2xl font-black text-slate-900 dark:text-white font-sans italic">
                Smart<span className="text-[#2874F0] dark:text-blue-400 font-sans">Cart</span>
              </span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">
              Welcome back
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              Select your role below to access the SmartCart portal.
            </p>
          </div>

          {/* ROLE SELECTOR (CUSTOMER VS ADMIN) */}
          <div className="flex bg-slate-200/60 dark:bg-slate-900 p-1 rounded-sm mb-6">
            <button
              onClick={() => {
                setAuthRole('customer');
                setErrorMsg(null);
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-sm transition-all duration-200 cursor-pointer ${
                authRole === 'customer'
                  ? 'bg-white dark:bg-slate-800 text-[#2874F0] dark:text-blue-400 shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <User className="w-4 h-4" />
              Customer Portal
            </button>
            <button
              onClick={() => {
                setAuthRole('admin');
                setErrorMsg(null);
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-sm transition-all duration-200 cursor-pointer ${
                authRole === 'admin'
                  ? 'bg-white dark:bg-slate-800 text-red-600 shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              Admin Panel
            </button>
          </div>

          {/* AUTH FORM CARD */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm shadow-xl p-6 md:p-8 relative">
            
            {/* SUB-TABS FOR CUSTOMERS (LOGIN VS REGISTER) */}
            {authRole === 'customer' && (
              <div className="flex border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setCustomerMode('login');
                    setErrorMsg(null);
                  }}
                  className={`flex-1 text-center font-bold text-sm pb-2 border-b-2 transition-all duration-200 cursor-pointer ${
                    customerMode === 'login'
                      ? 'border-[#2874F0] text-[#2874F0]'
                      : 'border-transparent text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCustomerMode('register');
                    setErrorMsg(null);
                  }}
                  className={`flex-1 text-center font-bold text-sm pb-2 border-b-2 transition-all duration-200 cursor-pointer ${
                    customerMode === 'register'
                      ? 'border-[#2874F0] text-[#2874F0]'
                      : 'border-transparent text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
                  }`}
                >
                  Create Account
                </button>
              </div>
            )}

            {authRole === 'admin' && (
              <div className="flex items-center gap-2 mb-6 text-red-600 bg-red-50 dark:bg-red-950/20 px-3 py-3 rounded-sm border border-red-100 dark:border-red-900/30">
                <ShieldAlert className="w-5 h-5 shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider">Administrative Access Console</span>
              </div>
            )}

            {/* ERROR & SUCCESS ALERTS */}
            {errorMsg && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/30 p-3 rounded-sm text-xs font-medium"
              >
                {errorMsg}
              </motion.div>
            )}

            {successMsg && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/30 p-3 rounded-sm text-xs font-medium"
              >
                {successMsg}
              </motion.div>
            )}

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Full Name (Only for Register) */}
              {authRole === 'customer' && customerMode === 'register' && (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Full Name</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-sm py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0]/50 focus:border-[#2874F0] text-slate-800 dark:text-slate-100 font-semibold"
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  {authRole === 'admin' ? 'Admin Email Address' : 'Email Address'}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={authRole === 'admin' ? 'admin@smartcart.com' : 'yourname@example.com'}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-sm py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0]/50 focus:border-[#2874F0] text-slate-800 dark:text-slate-100 font-semibold"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Password</label>
                  {authRole === 'customer' && customerMode === 'login' && (
                    <button
                      type="button"
                      onClick={() => alert("Simplified: For customers, pass is 'customer123'. For admins, use 'admin123'.")}
                      className="text-xs text-[#2874F0] dark:text-blue-400 font-semibold hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-sm py-2.5 pl-10 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0]/50 focus:border-[#2874F0] text-slate-800 dark:text-slate-100 font-semibold"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              {customerMode === 'login' && authRole === 'customer' && (
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-[#2874F0] focus:ring-[#2874F0] border-slate-300 dark:border-slate-700 rounded-sm bg-white dark:bg-slate-950"
                  />
                  <label htmlFor="remember" className="ml-2 block text-xs text-slate-600 dark:text-slate-400 font-medium cursor-pointer">
                    Remember me on this device
                  </label>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={authLoading}
                className={`w-full py-3 rounded-sm font-bold text-sm shadow-lg text-white transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                  authRole === 'admin'
                    ? 'bg-rose-600 hover:bg-rose-700 hover:shadow-rose-600/20 active:scale-[0.98]'
                    : 'bg-[#2874F0] hover:bg-[#1259c3] hover:shadow-blue-600/20 active:scale-[0.98]'
                } ${authLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {authLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    {authRole === 'admin' ? (
                      <ShieldAlert className="w-4 h-4" />
                    ) : customerMode === 'login' ? (
                      <LogIn className="w-4 h-4" />
                    ) : (
                      <UserPlus className="w-4 h-4" />
                    )}
                    {authRole === 'admin' ? 'Verify Admin Authority' : customerMode === 'login' ? 'Secure Client Log In' : 'Establish SmartCart Account'}
                  </>
                )}
              </button>
            </form>

            {/* Quick Login Assist section */}
            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 text-center">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block mb-3">
                Quick Demonstration Access
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickFill('customer')}
                  className="flex-1 py-2 px-3 rounded-sm bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold border border-slate-200 dark:border-slate-700 hover:bg-blue-500/10 hover:text-blue-600 hover:border-blue-500/20 dark:hover:text-blue-400 transition-all duration-200 cursor-pointer"
                >
                  ⚡ Fast Customer
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickFill('admin')}
                  className="flex-1 py-2 px-3 rounded-sm bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold border border-slate-200 dark:border-slate-700 hover:bg-rose-500/10 hover:text-rose-600 hover:border-rose-500/20 dark:hover:text-rose-400 transition-all duration-200 cursor-pointer"
                >
                  ⚙️ Fast Admin
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};
