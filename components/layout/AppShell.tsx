'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/stores/ui-store';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { MobileNav } from './MobileNav';
import { OrderDrawer } from '@/components/orders/OrderDrawer';
import { QuickAddOrder } from '@/components/orders/QuickAddOrder';
import { CollectDebtModal } from '@/components/orders/CollectDebtModal';
import { FAB } from '@/components/ui/FAB';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { sidebarCollapsed, selectedOrderId, showQuickAdd, showCollectModal } = useUIStore();

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main content */}
      <div
        className={cn(
          'flex-1 flex flex-col min-h-screen transition-all duration-200',
          'lg:ml-56',
          sidebarCollapsed && 'lg:ml-16'
        )}
      >
        <Header />
        <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      </div>

      {/* FAB */}
      <FAB />

      {/* Modals */}
      <OrderDrawer />
      <QuickAddOrder />
      <CollectDebtModal />
      <MobileNav />
    </div>
  );
}
