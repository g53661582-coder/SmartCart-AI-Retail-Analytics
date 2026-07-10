/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AdminPage } from './pages/AdminPage';

const RootLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F1F3F6] text-slate-800 font-sans">
      {/* CORE TRANSIT BODY PORTAL */}
      <div className="flex-grow">
        <AdminPage />
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <RootLayout />
    </AppProvider>
  );
}
