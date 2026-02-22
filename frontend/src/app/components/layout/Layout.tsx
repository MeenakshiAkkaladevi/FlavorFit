import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { SoraAssistant } from '../SoraAssistant';
import { Outlet } from 'react-router';

export function Layout() {
  return (
    <div className="flex flex-col min-h-screen font-inter bg-[#F8FAFC] selection:bg-[#2FA7A0] selection:text-white">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <SoraAssistant />
    </div>
  );
}
