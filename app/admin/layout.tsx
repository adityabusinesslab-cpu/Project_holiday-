'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Sidebar } from '@/components/admin/Sidebar';
import { Header } from '@/components/admin/Header';
import { Breadcrumbs } from '@/components/admin/Breadcrumbs';
import { RealtimeProvider } from '@/features/shared/context/RealtimeContext';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isLoginPage = pathname === '/admin/login';

  if (isLoginPage) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-900 selection:bg-sky-100 selection:text-sky-900">
        {children}
      </div>
    );
  }

  return (
    <RealtimeProvider>
      <div className="min-h-screen bg-slate-50 flex font-sans antialiased text-slate-900 selection:bg-sky-100 selection:text-sky-900">
        {/* Admin Navigation Sidebar (Desktop + Mobile Drawer) */}
        <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <Header onMobileMenuToggle={() => setMobileOpen(true)} />
          <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
            <Breadcrumbs />
            {children}
          </main>
        </div>
      </div>
    </RealtimeProvider>
  );
}
