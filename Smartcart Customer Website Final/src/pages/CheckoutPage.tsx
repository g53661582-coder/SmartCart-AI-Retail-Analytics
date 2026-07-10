/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Address, Order } from '../types';
import { CreditCard, Smartphone, ShieldCheck, MapPin, CheckCircle, ArrowLeft, PlusCircle, Building2, Truck, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    currentUser,
    selectedAddress,
    setSelectedAddress,
    placeOrder,
    updateProfile,
    navigateTo
  } = useApp();

  // Address add form local states
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newName, setNewName] = useState(currentUser?.name || '');
  const [newPhone, setNewPhone] = useState('');
  const [newStreet, setNewStreet] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('');
  const [newZipCode, setNewZipCode] = useState('');
  const [newType, setNewType] = useState<'Home' | 'Work' | 'Other'>('Home');

  // Payment method state
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('upi');
  
  // Payment specifics states
  const [upiId, setUpiId] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [selectedBank, setSelectedBank] = useState('State Bank of India');

  // Order submission states
  const [isPlacing, setIsPlacing] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);

  // Financial values
  const subtotal = cart.reduce((sum, item) => sum + item.product.discountPrice * item.quantity, 0);
  const discount = useApp().activeCoupon ? useApp().activeCoupon!.discount : 0;
  const taxableAmount = Math.max(0, subtotal - discount);
  const gst = Math.round(taxableAmount * 0.18);
  const deliveryCharges = taxableAmount >= 500 ? 0 : 40;
  const total = taxableAmount + gst + deliveryCharges;

  // Handle adding new address to user profile
  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhone || !newStreet || !newCity || !newZipCode) return;

    const newAddr: Address = {
      id: `addr-${Date.now()}`,
      name: newName,
      phone: newPhone,
      street: newStreet,
      city: newCity,
      state: newState,
      zipCode: newZipCode,
      type: newType,
      isDefault: (currentUser?.savedAddresses.length === 0)
    };

    try {
      const existingAddresses = currentUser?.savedAddresses || [];
      const updatedAddresses = [...existingAddresses, newAddr];
      await updateProfile({ savedAddresses: updatedAddresses });
      setSelectedAddress(newAddr);
      
      // Reset form states
      setShowAddressForm(false);
      setNewPhone('');
      setNewStreet('');
      setNewCity('');
      setNewState('');
      setNewZipCode('');
    } catch (e) {
      console.error("Error adding address", e);
    }
  };

  // Place order execution
  const handlePlaceOrder = async () => {
    setOrderError(null);
    setIsPlacing(true);

    const activeAddress = selectedAddress || currentUser?.savedAddresses[0];
    if (!activeAddress) {
      setOrderError("Please add or select a shipping address.");
      setIsPlacing(false);
      return;
    }

    // Validate payment inputs
    if (paymentMethod === 'upi' && !upiId.includes('@')) {
      setOrderError("Please enter a valid UPI ID (e.g. name@upi).");
      setIsPlacing(false);
      return;
    }

    if (paymentMethod === 'card' && (!cardNumber || cardNumber.length < 16 || !cardExpiry || !cardCvv)) {
      setOrderError("Please fill in all credit card parameters.");
      setIsPlacing(false);
      return;
    }

    try {
      let payId = `PAY-${Date.now()}`;
      if (paymentMethod === 'upi') payId = `UPI-${upiId.split('@')[0].toUpperCase()}-${Date.now().toString().slice(-4)}`;
      if (paymentMethod === 'card') payId = `CRD-${cardNumber.slice(-4)}-${Date.now().toString().slice(-4)}`;

      const order = await placeOrder(paymentMethod, payId);
      setPlacedOrder(order);
    } catch (err: any) {
      setOrderError(err.message || "Failed to place order.");
    } finally {
      setIsPlacing(false);
    }
  };

  const formatINR = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(num);
  };

  // 1. ORDER SUCCESS SCREEN
  if (placedOrder) {
    return (
      <div className="min-h-screen bg-[#F1F3F6] dark:bg-slate-950 py-16 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-8 md:p-12 text-center max-w-lg shadow-xl space-y-6"
        >
          <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950/20 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-100 dark:border-emerald-900/30 text-emerald-600">
            <CheckCircle className="w-12 h-12 stroke-[2.5] fill-emerald-50" />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white">Order Confirmed!</h1>
            <p className="text-sm text-slate-500 font-medium">
              Thank you for shopping with SmartCart. Your order has been placed successfully.
            </p>
          </div>

          {/* Receipt detail details */}
          <div className="bg-slate-50 dark:bg-slate-800/40 p-5 rounded-sm border border-slate-100 dark:border-slate-800 text-left text-xs space-y-3 font-semibold text-slate-700 dark:text-slate-300">
            <div className="flex justify-between border-b border-slate-200/50 dark:border-slate-800 pb-2">
              <span className="text-slate-400 font-bold uppercase">Transaction Invoice ID</span>
              <span className="text-slate-900 dark:text-slate-200 font-black font-mono">{placedOrder.id}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/50 dark:border-slate-800 pb-2">
              <span className="text-slate-400 font-bold uppercase">Shipping Address</span>
              <span className="text-slate-950 dark:text-slate-100 text-right font-black truncate max-w-[200px]">{placedOrder.shippingAddress.street}, {placedOrder.shippingAddress.city}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200/50 dark:border-slate-800 pb-2">
              <span className="text-slate-400 font-bold uppercase">Payment Channel</span>
              <span className="text-slate-950 dark:text-slate-100 font-black uppercase">{placedOrder.paymentMethod} ({placedOrder.paymentId})</span>
            </div>
            <div className="flex justify-between pt-1">
              <span className="text-slate-400 font-bold uppercase">Net Amount Paid</span>
              <span className="text-base text-[#2874F0] font-black">{formatINR(placedOrder.total)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              onClick={() => navigateTo('home')}
              className="flex-1 py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => navigateTo('orders')}
              className="flex-1 py-3 bg-[#2874F0] hover:bg-[#1259c3] hover:shadow-blue-500/15 text-white rounded-sm text-xs font-bold uppercase tracking-wider shadow transition-all cursor-pointer"
            >
              Track Order Status
            </button>
          </div>

        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#F1F3F6] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header navigation back */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => navigateTo('cart')}
            className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm hover:text-[#2874F0] dark:hover:text-blue-400 transition-all cursor-pointer text-slate-700 dark:text-slate-300"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Back to Shopping Cart</span>
        </div>

        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-8">
          Secure Shipping & Payment Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN A: ADDRESS & PAYMENT (lg:cols-8) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* 1. SHIPPING ADDRESS CONTAINER */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 p-6 md:p-8 rounded-sm shadow-sm space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#2874F0]" />
                  <h3 className="font-black text-sm uppercase tracking-wider text-slate-900 dark:text-white">1. Delivery Address Selection</h3>
                </div>
                {!showAddressForm && (
                  <button
                    onClick={() => setShowAddressForm(true)}
                    className="text-xs text-[#2874F0] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    Add New Address
                  </button>
                )}
              </div>

              {/* Saved Address options */}
              {!showAddressForm && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(currentUser?.savedAddresses && currentUser.savedAddresses.length > 0) ? (
                    currentUser.savedAddresses.map((addr) => {
                      const isSelected = selectedAddress ? selectedAddress.id === addr.id : addr.isDefault;
                      return (
                        <div
                          key={addr.id}
                          onClick={() => setSelectedAddress(addr)}
                          className={`border-2 rounded-sm p-4 cursor-pointer relative transition-all ${
                            isSelected
                              ? 'border-[#2874F0] bg-blue-500/5'
                              : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                          }`}
                        >
                          <span className="absolute top-3 right-3 text-[10px] font-black uppercase bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-sm text-slate-500 dark:text-slate-400 flex items-center gap-1 shadow-sm">
                            <Building2 className="w-3 h-3" />
                            {addr.type}
                          </span>
                          <p className="font-bold text-sm text-slate-900 dark:text-slate-200 mb-1">{addr.name}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">{addr.street}, {addr.city}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">{addr.state} - {addr.zipCode}</p>
                          <p className="text-[11px] text-slate-400 mt-2 font-bold">Phone: {addr.phone}</p>
                        </div>
                      );
                    })
                  ) : (
                    <div className="col-span-2 text-center py-6 bg-slate-50 dark:bg-slate-800/30 p-4 rounded-sm border border-dashed border-slate-200 dark:border-slate-800">
                      <p className="text-slate-400 text-xs font-semibold">No addresses saved. Please add an address to continue checkout.</p>
                      <button
                        onClick={() => setShowAddressForm(true)}
                        className="mt-3 text-xs bg-[#2874F0] text-white hover:bg-[#1259c3] px-4 py-2 rounded-sm font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Add Address Form
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Add Address Form overlay/panel */}
              {showAddressForm && (
                <form onSubmit={handleAddAddress} className="space-y-4 bg-slate-50 dark:bg-slate-800/30 p-4 md:p-6 rounded-sm border border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-2">
                    <h4 className="text-slate-400 uppercase tracking-wider">Configure New Shipping Destination</h4>
                    <button
                      type="button"
                      onClick={() => setShowAddressForm(false)}
                      className="text-rose-500 hover:underline cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label>Receiver Name</label>
                      <input
                        type="text"
                        required
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label>Receiver Phone Number</label>
                      <input
                        type="text"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        value={newPhone}
                        onChange={(e) => setNewPhone(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] font-semibold text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label>Street Address, Building, House No.</label>
                    <input
                      type="text"
                      required
                      value={newStreet}
                      onChange={(e) => setNewStreet(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label>City</label>
                      <input
                        type="text"
                        required
                        value={newCity}
                        onChange={(e) => setNewCity(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label>State</label>
                      <input
                        type="text"
                        required
                        value={newState}
                        onChange={(e) => setNewState(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label>ZIP Pincode</label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={newZipCode}
                        onChange={(e) => setNewZipCode(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] font-semibold text-slate-800 dark:text-slate-100"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 items-center pt-2">
                    <span className="text-xs font-bold text-slate-400">Address Category Type:</span>
                    <div className="flex gap-2">
                      {['Home', 'Work', 'Other'].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setNewType(type as any)}
                          className={`px-4 py-2 border rounded-sm text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                            newType === type
                              ? 'bg-[#2874F0] text-white border-transparent'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-4 py-3 bg-[#2874F0] hover:bg-[#1259c3] text-white rounded-sm text-xs font-extrabold uppercase tracking-widest shadow-md cursor-pointer transition-colors"
                  >
                    Establish Shipping Address Location
                  </button>
                </form>
              )}

            </div>

            {/* 2. SECURE PAYMENT GATEWAY MATRICES */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 p-6 md:p-8 rounded-sm shadow-sm space-y-6">
              
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                <CreditCard className="w-5 h-5 text-[#2874F0]" />
                <h3 className="font-black text-sm uppercase tracking-wider text-slate-900 dark:text-white">2. Secure Transaction Channel</h3>
              </div>

              {/* Payment selector blocks */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { id: 'upi', label: '📱 UPI Payment', desc: 'GooglePay, PhonePe' },
                  { id: 'card', label: '💳 Credit/Debit', desc: 'Secure Card Checkout' },
                  { id: 'netbanking', label: '🏦 Net Banking', desc: 'Major National Banks' },
                  { id: 'cod', label: '🚚 Cash on Delivery', desc: 'CoD Cash Handling' }
                ].map((pay) => (
                  <div
                    key={pay.id}
                    onClick={() => setPaymentMethod(pay.id as any)}
                    className={`border-2 rounded-sm p-3 cursor-pointer text-center space-y-0.5 transition-all ${
                      paymentMethod === pay.id
                        ? 'border-[#2874F0] bg-blue-500/5'
                        : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <p className="text-xs font-black text-slate-900 dark:text-slate-200 leading-tight">{pay.label}</p>
                    <p className="text-[9px] text-slate-400 truncate font-semibold">{pay.desc}</p>
                  </div>
                ))}
              </div>

              {/* Dynamic form based on payment choice */}
              <div className="bg-slate-50 dark:bg-slate-800/40 p-4 md:p-6 border border-slate-100 dark:border-slate-800 rounded-sm text-xs font-bold text-slate-600 dark:text-slate-300 space-y-4">
                
                {paymentMethod === 'upi' && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-slate-800 dark:text-white">
                      <Smartphone className="w-5 h-5 text-blue-500" />
                      <h4 className="font-bold">Instant UPI Transaction Portal</h4>
                    </div>
                    <p className="text-[11px] text-slate-400 font-medium">Verify your payment by providing your unique UPI address handle below.</p>
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase tracking-wider">UPI Address Identifier</label>
                      <input
                        type="text"
                        placeholder="e.g. johndoe@okaxis"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-sm py-2.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] font-mono font-bold"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-slate-800 dark:text-white">
                      <CreditCard className="w-5 h-5 text-blue-500" />
                      <h4 className="font-bold">PCI-Compliant Credit/Debit Interface</h4>
                    </div>
                    <p className="text-[11px] text-slate-400 font-medium">All financial data is processed under secure, high-integrity encrypted tunnels.</p>
                    
                    <div className="space-y-3">
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 uppercase tracking-wider">Cardholder Full Name</label>
                        <input
                          type="text"
                          placeholder="Johnathan Doe"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 uppercase tracking-wider">Credit Card Number (16-Digits)</label>
                        <input
                          type="text"
                          maxLength={16}
                          placeholder="4321 0987 6543 2109"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] font-mono"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] text-slate-400 uppercase tracking-wider">Expiry (MM/YY)</label>
                          <input
                            type="text"
                            maxLength={5}
                            placeholder="12/28"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] font-mono"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] text-slate-400 uppercase tracking-wider">Security CVV (3-Digits)</label>
                          <input
                            type="password"
                            maxLength={3}
                            placeholder="•••"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'netbanking' && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-slate-800 dark:text-white">
                      <Building2 className="w-5 h-5 text-blue-500" />
                      <h4 className="font-bold">Internet Banking Portal Selection</h4>
                    </div>
                    <p className="text-[11px] text-slate-400 font-medium">You will be securely routed to your bank's authenticated credentials panel on placing order.</p>
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase tracking-wider">Select Banking Institution</label>
                      <select
                        value={selectedBank}
                        onChange={(e) => setSelectedBank(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] cursor-pointer"
                      >
                        <option>State Bank of India</option>
                        <option>HDFC Bank</option>
                        <option>ICICI Bank</option>
                        <option>Axis Bank</option>
                        <option>Kotak Mahindra Bank</option>
                      </select>
                    </div>
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-slate-800 dark:text-white">
                      <Truck className="w-5 h-5 text-[#ff9f00]" />
                      <h4 className="font-bold">Cash on Delivery Confirmation</h4>
                    </div>
                    <p className="text-[11px] text-slate-400 font-semibold">Pay with cash or scan dynamic delivery QR code once our dispatch executive arrives at your location.</p>
                    <div className="bg-[#ff9f00]/5 text-[#ff9f00] border border-[#ff9f00]/10 p-3 rounded-sm text-[10px] font-bold">
                      💡 Standard delivery verification OTP will be transmitted to your phone.
                    </div>
                  </div>
                )}

              </div>

            </div>

          </div>

          {/* COLUMN B: SUMMARY BASKET (lg:cols-4) */}
          <div className="lg:col-span-4 space-y-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-sm shadow-sm">
            
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-3">
              Order Receipt Summary
            </h3>

            {/* List cart items compactly */}
            <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-3 items-center justify-between text-xs">
                  <div className="flex gap-2 items-center truncate flex-1">
                    <img src={item.product.images[0]} className="w-8 h-8 rounded bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 p-0.5 object-contain" referrerPolicy="no-referrer" />
                    <span className="font-bold text-slate-800 dark:text-slate-200 truncate">{item.product.name}</span>
                  </div>
                  <span className="text-slate-400 shrink-0">x {item.quantity}</span>
                  <span className="font-bold text-slate-900 dark:text-white shrink-0">{formatINR(item.product.discountPrice * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 my-4" />

            {/* Calculations lines */}
            <div className="space-y-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <div className="flex justify-between">
                <span>Subtotal Items</span>
                <span className="text-slate-900 dark:text-white font-bold">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Coupon Deduction</span>
                  <span>-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>GST (18% inclusive)</span>
                <span className="text-slate-900 dark:text-white font-bold">{formatINR(gst)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Shipping</span>
                <span>{deliveryCharges === 0 ? 'FREE' : formatINR(deliveryCharges)}</span>
              </div>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 my-4" />

            <div className="flex justify-between items-baseline text-slate-900 dark:text-white">
              <span className="text-xs font-black uppercase tracking-widest">Net Total Due</span>
              <span className="text-2xl font-black text-[#2874F0]">{formatINR(total)}</span>
            </div>

            {/* ERRORS */}
            {orderError && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-xl text-xs font-bold leading-relaxed">
                ⚠️ {orderError}
              </div>
            )}

            {/* Place Order CTA */}
            <button
              onClick={handlePlaceOrder}
              disabled={isPlacing}
              className="w-full py-3.5 bg-yellow-400 hover:bg-yellow-500 hover:shadow-yellow-400/15 text-slate-950 rounded-sm font-extrabold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isPlacing ? (
                <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
                  <span>Authorize secure payment</span>
                </>
              )}
            </button>

            <div className="text-[10px] text-center text-slate-400 space-y-1">
              <p>🔒 PCI-DSS & ISO 27001 Certified Gateway</p>
              <p>Safe shopping is our priority.</p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
