'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, ShoppingCart, Truck, PackagePlus, Warehouse,
  Wallet, BarChart3, Settings, Users, Package, TruckIcon,
  ClipboardList, ShoppingBag, UserCog, Bell, ScrollText,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/stores/ui-store';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/orders', label: 'Đơn hàng', icon: ShoppingCart },
  { href: '/delivery', label: 'Giao hàng', icon: TruckIcon },
  { href: '/purchase', label: 'Phiếu nhập', icon: PackagePlus },
  { href: '/purchase-summary', label: 'Tổng hợp nhập', icon: ClipboardList },
  { href: '/invoices', label: 'Phiếu bán hàng', icon: ShoppingBag },
  { href: '/inventory', label: 'Kho hàng', icon: Warehouse },
  { href: '/customers', label: 'Khách hàng', icon: Users },
  { href: '/products', label: 'Sản phẩm', icon: Package },
  { href: '/suppliers', label: 'Nhà cung cấp', icon: Truck },
  { href: '/receivables', label: 'Công nợ', icon: Wallet },
  { href: '/payables', label: 'Công nợ chi', icon: Wallet },
  { href: '/reports', label: 'Báo cáo', icon: BarChart3 },
  { href: '/notifications', label: 'Thông báo', icon: Bell },
  { href: '/employees', label: 'Nhân viên', icon: UserCog },
  { href: '/roles', label: 'Phân quyền', icon: ScrollText },
  { href: '/audit-log', label: 'Lịch sử thao tác', icon: ScrollText },
  { href: '/settings', label: 'Cài đặt', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen bg-surface border-r border-border transition-all duration-200 flex flex-col',
        sidebarCollapsed ? 'w-16' : 'w-56'
      )}
    >
      {/* Logo */}
      <div className="h-14 flex items-center justify-between px-3 border-b border-border shrink-0">
        {!sidebarCollapsed && (
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <div>
              <span className="font-semibold text-sm text-foreground">Báo Giá</span>
              <p className="text-[10px] text-muted-foreground leading-tight">Quản lý bán hàng</p>
            </div>
          </div>
        )}
        {sidebarCollapsed && (
          <div className="h-8 w-8 mx-auto rounded-lg bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">B</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto scrollbar-thin">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 h-10 rounded-lg transition-colors group relative',
                isActive
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-primary rounded-r" />
              )}
              <Icon className={cn('h-5 w-5 shrink-0', isActive ? 'text-primary' : '')} />
              {!sidebarCollapsed && (
                <span className="text-sm">{item.label}</span>
              )}
              {sidebarCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div className="p-2 border-t border-border shrink-0">
        <button
          onClick={toggleSidebar}
          className="flex items-center justify-center h-9 w-full rounded-lg hover:bg-accent transition-colors text-muted-foreground"
          title={sidebarCollapsed ? 'Mở rộng' : 'Thu gọn'}
        >
          {sidebarCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <ChevronLeft className="h-4 w-4" />
              <span>Thu gọn</span>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}
