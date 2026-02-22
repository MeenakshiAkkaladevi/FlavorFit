import React from 'react';
import { Sidebar } from './Sidebar';
import { Outlet } from 'react-router';
import { SoraAssistant } from '../SoraAssistant';

interface DashboardLayoutProps {
  role: 'resident' | 'staff';
}

export function DashboardLayout({ role }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <Sidebar role={role} />
      <div className="flex-1 flex flex-col">
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </main>
        <SoraAssistant />
      </div>
    </div>
  );
}
