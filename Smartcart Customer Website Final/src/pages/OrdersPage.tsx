/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Order } from '../types';
import { Package, Calendar, Clock, ChevronDown, ChevronUp, AlertCircle, RefreshCw, XCircle, FileText, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const OrdersPage: React.FC = () => {
  const { orders, cancelOrder, navigateTo } = useApp();

  // Collapsible accordion tracker state (stores orderIds)
  const [expandedOrders, setExpandedOrders] = useState<Record<string, boolean>>({});

  const toggleExpand = (orderId: string) => {
    setExpandedOrders(prev => ({
      ...prev,
      [orderId]: !prev[orderId]
    }));
  };

  const handleCancel = async (orderId: string) => {
    if (window.confirm("Are you sure you want to request cancellation for this order? This action will immediately restore product stocks.")) {
      try {
        await cancelOrder(orderId);
      } catch (err) {
        console.error("Failed to cancel order", err);
      }
    }
  };

  const formatINR = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(num);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get active step index for the timeline stepper
  const getStatusStepIndex = (status: Order['status']) => {
    switch (status) {
      case 'Ordered': return 1;
      case 'Packed': return 2;
      case 'Shipped': return 3;
      case 'Delivered': return 4;
      case 'Cancelled': return -1;
      default: return 1;
    }
  };

  if (orders.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F1F3F6] dark:bg-slate-950 p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm p-10 text-center max-w-md shadow-sm"
        >
          <Package className="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4 stroke-[1.5]" />
          <h2 className="text-xl font-black text-slate-800 dark:text-white">No Orders Tracked</h2>
          <p className="text-slate-400 dark:text-slate-400 text-sm mt-1.5 mb-8 font-medium">
            You haven't placed any orders yet. Visit our homepage and explore premium deals to start shopping.
          </p>
          <button
            onClick={() => navigateTo('home')}
            className="w-full bg-[#2874F0] hover:bg-[#1259c3] text-white py-3 rounded-sm font-bold text-xs uppercase tracking-wider shadow cursor-pointer transition-colors"
          >
            Explore Hot Offers
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#F1F3F6] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-8">
          My Order History & Tracking
        </h1>

        <div className="space-y-6">
          {orders.map((order) => {
            const isExpanded = !!expandedOrders[order.id];
            const activeStep = getStatusStepIndex(order.status);
            const isCancelled = order.status === 'Cancelled';

            return (
              <div
                key={order.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm shadow-sm overflow-hidden"
              >
                
                {/* Accordion header brief summary */}
                <div
                  onClick={() => toggleExpand(order.id)}
                  className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-850/40 transition-colors select-none"
                >
                  <div className="grid grid-cols-2 md:flex md:items-center gap-4 md:gap-8">
                    
                    <div className="space-y-0.5">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Transaction Code</span>
                      <p className="text-xs font-black text-slate-900 dark:text-slate-200 font-mono">{order.id}</p>
                    </div>

                    <div className="space-y-0.5">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Date Placed</span>
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {new Date(order.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                      </p>
                    </div>

                    <div className="space-y-0.5">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Invoice</span>
                      <p className="text-xs font-black text-[#2874F0]">{formatINR(order.total)}</p>
                    </div>

                    <div className="space-y-0.5 col-span-2 md:col-span-1">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Delivery Status</span>
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${
                          order.status === 'Ordered' ? 'bg-amber-400' :
                          order.status === 'Shipped' ? 'bg-blue-500' :
                          order.status === 'Delivered' ? 'bg-emerald-500' : 'bg-rose-500'
                        }`} />
                        <p className={`text-xs font-black uppercase tracking-wider ${
                          order.status === 'Ordered' ? 'text-amber-500' :
                          order.status === 'Shipped' ? 'text-blue-500' :
                          order.status === 'Delivered' ? 'text-emerald-500' : 'text-rose-500'
                        }`}>{order.status}</p>
                      </div>
                    </div>

                  </div>

                  <div className="flex items-center gap-4 border-t md:border-t-0 border-slate-100 dark:border-slate-800 pt-4 md:pt-0">
                    <span className="text-xs text-slate-400 font-bold hidden md:inline">Click to view items & tracking</span>
                    <button className="p-1.5 bg-slate-50 dark:bg-slate-800 rounded-sm text-slate-500 dark:text-slate-400">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>

                </div>

                {/* Expanded details & horizontal stepper tracking timeline */}
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 p-6 space-y-8"
                  >
                    
                    {/* TIMELINE TRACKING STEPPER */}
                    {!isCancelled ? (
                      <div className="max-w-3xl mx-auto py-4">
                        <div className="relative flex items-center justify-between">
                          
                          {/* Stepper background slider bar */}
                          <div className="absolute left-0 right-0 h-1 bg-slate-200 dark:bg-slate-800 top-1/2 -translate-y-1/2 z-0" />
                          <div 
                            className="absolute left-0 h-1 bg-emerald-500 top-1/2 -translate-y-1/2 z-0 transition-all duration-500"
                            style={{ width: `${(activeStep - 1) * 33.33}%` }}
                          />

                          {/* Steps circles */}
                          {[
                            { step: 1, label: 'Confirmed', desc: 'Securely processed' },
                            { step: 2, label: 'Shipped', desc: 'In transit to hub' },
                            { step: 3, label: 'Out for Delivery', desc: 'Assigned to courier' },
                            { step: 4, label: 'Delivered', desc: 'Safely arrived' }
                          ].map((s) => {
                            const isCompleted = activeStep >= s.step;
                            return (
                              <div key={s.step} className="flex flex-col items-center relative z-10 text-center">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 font-black text-xs transition-all ${
                                  isCompleted
                                    ? 'bg-emerald-500 border-emerald-500 text-white'
                                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500'
                                }`}>
                                  {isCompleted ? <CheckCircle2 className="w-4.5 h-4.5" /> : s.step}
                                </div>
                                <span className={`text-[11px] font-black mt-2 uppercase tracking-wide block ${isCompleted ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}>
                                  {s.label}
                                </span>
                                <span className="text-[9px] text-slate-400 hidden sm:block max-w-[80px] leading-tight font-medium mt-0.5">
                                  {s.desc}
                                </span>
                              </div>
                            );
                          })}

                        </div>
                      </div>
                    ) : (
                      <div className="bg-rose-500/5 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/30 p-4 rounded-sm max-w-xl mx-auto text-center flex items-center justify-center gap-3">
                        <XCircle className="w-8 h-8 text-rose-500 shrink-0" />
                        <div className="text-left font-bold text-xs space-y-0.5">
                          <p className="uppercase tracking-wider">Order Cancelled & Refunded</p>
                          <p className="text-[10px] text-rose-500 dark:text-rose-400/80 font-medium">Refund will be processed to the original payment channel ({order.paymentMethod}) in 2-3 business days.</p>
                        </div>
                      </div>
                    )}

                    {/* ITEMS LIST TABLE */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5 text-slate-900 dark:text-slate-200">
                        <FileText className="w-4 h-4 text-slate-400" />
                        <span>Purchased Package Manifest</span>
                      </h4>

                      <div className="border border-slate-100 dark:border-slate-800 rounded-sm bg-white dark:bg-slate-900 overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
                        {order.items.map((item) => (
                          <div key={item.productId} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            
                            <div className="flex gap-4 items-center">
                              <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 p-1 rounded-sm object-contain shrink-0 flex items-center justify-center">
                                <img src={item.image || item.productImage} className="max-h-full max-w-full" referrerPolicy="no-referrer" />
                              </div>
                              <div>
                                <p className="text-sm font-bold text-slate-950 dark:text-slate-100 line-clamp-1">{item.name || item.productName}</p>
                                <p className="text-xs text-slate-400 font-semibold">Quantity: {item.quantity} | Seller: {item.sellerName || 'SmartCart Merchant'}</p>
                              </div>
                            </div>

                            <div className="text-right flex sm:flex-col justify-between sm:justify-start items-baseline">
                              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block sm:hidden">Item Cost</span>
                              <span className="text-sm font-black text-slate-900 dark:text-white">{formatINR(item.price * item.quantity)}</span>
                            </div>

                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Metadata summary info */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-sm text-xs font-bold text-slate-600 dark:text-slate-300">
                      <div className="space-y-1">
                        <p className="text-slate-400 uppercase tracking-wider text-[10px]">Payment Settlement Details</p>
                        <p className="text-slate-800 dark:text-slate-200 font-black">Method: <span className="uppercase">{order.paymentMethod}</span> ({order.paymentId})</p>
                        <p className="text-slate-800 dark:text-slate-200 font-black">Deliver To: <span className="truncate max-w-[200px]">{order.shippingAddress.name} ({order.shippingAddress.phone})</span></p>
                      </div>

                      {order.status === 'Ordered' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCancel(order.id);
                          }}
                          className="w-full sm:w-auto py-2 px-5 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/30 rounded-sm font-bold uppercase tracking-wider text-[10px] flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Request Cancellation</span>
                        </button>
                      )}
                    </div>

                  </motion.div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
