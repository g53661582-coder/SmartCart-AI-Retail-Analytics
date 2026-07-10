/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, Mail, Phone, MapPin, Edit3, Trash2, Shield, ShoppingBag, Heart, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';

export const ProfilePage: React.FC = () => {
  const {
    currentUser,
    orders,
    cart,
    wishlist,
    updateProfile
  } = useApp();

  // Profile forms state
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editPhone, setEditPhone] = useState(currentUser?.phone || '');
  const [editEmail, setEditEmail] = useState(currentUser?.email || '');
  
  // Save form submission state
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveLoading(true);
    setSaveSuccess(false);

    try {
      await updateProfile({
        name: editName,
        phone: editPhone,
        email: editEmail
      });
      setSaveSuccess(true);
      setIsEditing(false);
    } catch (err) {
      console.error("Failed to update profile", err);
    } finally {
      setSaveLoading(false);
    }
  };

  const handleDeleteAddress = async (addrId: string) => {
    if (window.confirm("Remove this shipping destination?")) {
      const remaining = currentUser?.savedAddresses.filter(a => a.id !== addrId) || [];
      await updateProfile({ savedAddresses: remaining });
    }
  };

  return (
    <div className="bg-[#F1F3F6] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-8">
          My Account Profile
        </h1>

        {/* 1. TOP METRIC CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-slate-900 dark:text-white">
          
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-sm shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 text-[#2874F0] dark:text-blue-400 rounded-sm">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider">Orders Tracked</p>
              <p className="text-2xl font-black">{orders.length} Purchases</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-sm shadow-sm flex items-center gap-4">
            <div className="p-3 bg-rose-500/10 text-rose-500 rounded-sm">
              <Heart className="w-6 h-6 fill-rose-500/10" />
            </div>
            <div>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider">Favorites Pinned</p>
              <p className="text-2xl font-black">{wishlist.length} Items</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-sm shadow-sm flex items-center gap-4">
            <div className="p-3 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 rounded-sm">
              <ShoppingCart className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider">In Shopping Basket</p>
              <p className="text-2xl font-black">{cart.reduce((s, i) => s + i.quantity, 0)} Products</p>
            </div>
          </div>

        </div>

        {/* 2. DUAL COLUMN INFO & LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN A: PROFILE CREDENTIALS (lg:cols-5) */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-sm shadow-sm space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-[#2874F0]" />
                <h3 className="font-black text-sm uppercase tracking-wider text-slate-900 dark:text-white">Personal Credentials</h3>
              </div>
              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-1.5 bg-slate-50 dark:bg-slate-850 hover:text-[#2874F0] dark:hover:text-blue-400 rounded-sm text-slate-500 dark:text-slate-400 transition-all cursor-pointer"
                  title="Edit profile information"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* View state or Edit form */}
            {!isEditing ? (
              <div className="space-y-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
                
                {saveSuccess && (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-sm">
                    🎉 Profile credentials synchronized successfully!
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#2874F0] text-white flex items-center justify-center font-black rounded-sm text-lg shadow-md">
                    {currentUser?.name?.slice(0, 1) || 'U'}
                  </div>
                  <div>
                    <h4 className="text-base font-black text-slate-950 dark:text-slate-100 leading-tight">{currentUser?.name}</h4>
                    <span className="text-[10px] text-[#2874F0] font-black uppercase tracking-widest">{currentUser?.role} account</span>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-50 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4.5 h-4.5 text-slate-450 dark:text-slate-400" />
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider">Email Address</p>
                      <p className="text-slate-800 dark:text-slate-200 font-bold">{currentUser?.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4.5 h-4.5 text-slate-450 dark:text-slate-400" />
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider">Contact Number</p>
                      <p className="text-slate-800 dark:text-slate-200 font-bold">{currentUser?.phone || 'Not Configured'}</p>
                    </div>
                  </div>
                </div>

              </div>
            ) : (
              <form onSubmit={handleProfileSave} className="space-y-4 text-xs font-bold text-slate-700 dark:text-slate-300">
                
                <div className="space-y-1.5">
                  <label>Full Username</label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100 font-semibold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label>Email ID</label>
                  <input
                    type="email"
                    required
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100 font-semibold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label>Mobile Contact Number</label>
                  <input
                    type="text"
                    required
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2874F0] text-slate-800 dark:text-slate-100 font-semibold"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="flex-1 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-750 dark:text-slate-200 rounded-sm text-xs uppercase tracking-wider font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saveLoading}
                    className="flex-1 py-2 bg-[#2874F0] hover:bg-[#1259c3] text-white rounded-sm text-xs uppercase tracking-wider font-extrabold shadow cursor-pointer"
                  >
                    {saveLoading ? 'Saving...' : 'Save Profile'}
                  </button>
                </div>

              </form>
            )}

          </div>

          {/* COLUMN B: ADDRESS DIRECTORIES (lg:cols-7) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-sm shadow-sm space-y-6">
            
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
              <MapPin className="w-5 h-5 text-[#2874F0]" />
              <h3 className="font-black text-sm uppercase tracking-wider text-slate-900 dark:text-white">Shipping Address Directory</h3>
            </div>

            <div className="space-y-4">
              {currentUser?.savedAddresses && currentUser.savedAddresses.length > 0 ? (
                currentUser.savedAddresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="border border-slate-100 dark:border-slate-800 rounded-sm p-4 flex justify-between items-center bg-slate-50/50 dark:bg-slate-950/20"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[9px] font-black uppercase bg-[#2874F0]/10 text-[#2874F0] px-2 py-0.5 rounded-sm">
                          {addr.type}
                        </span>
                        {addr.isDefault && (
                          <span className="text-[9px] font-black uppercase bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded-sm">
                            Default Address
                          </span>
                        )}
                      </div>
                      <p className="font-bold text-sm text-slate-950 dark:text-slate-100 mb-0.5">{addr.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">{addr.street}, {addr.city}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">{addr.state} - {addr.zipCode}</p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 font-bold">Contact: {addr.phone}</p>
                    </div>

                    <button
                      onClick={() => handleDeleteAddress(addr.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-sm transition-all cursor-pointer"
                      title="Delete this address location"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 bg-slate-50 dark:bg-slate-950/40 border border-dashed border-slate-200 dark:border-slate-800 rounded-sm text-xs text-slate-400 font-bold">
                  ⚠️ No saved addresses tracked on profile. Add a new shipping destination during payment checkout.
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
