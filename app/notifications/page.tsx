'use client';

import * as React from 'react';
import { Bell, CheckCheck, ShoppingCart, Package, Wallet } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { StatCard } from '@/components/ui/StatCard';
import { notifications } from '@/data/mock-data';
import { cn } from '@/lib/utils';
import type { Notification } from '@/types';

function formatTimeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Vừa xong';
  if (diffMins < 60) return `${diffMins} phút trước`;
  if (diffHours < 24) return `${diffHours} giờ trước`;
  if (diffDays === 1) return 'Hôm qua';
  if (diffDays < 7) return `${diffDays} ngày trước`;
  return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
}

const TYPE_LABELS: Record<string, string> = {
  order_created: 'Đơn hàng',
  delivery_complete: 'Giao hàng',
  payment_received: 'Công nợ',
  stock_alert: 'Kho',
  debt_overdue: 'Công nợ',
};

type FilterTab = 'all' | 'unread' | 'order_created' | 'stock_alert' | 'debt_overdue';

export default function NotificationsPage() {
  const [notifs, setNotifs] = React.useState<Notification[]>(notifications);
  const [activeTab, setActiveTab] = React.useState<FilterTab>('all');

  const unreadCount = notifs.filter((n) => !n.read).length;

  const todayStr = new Date().toISOString().split('T')[0];
  const todayCount = notifs.filter((n) => n.createdAt.startsWith(todayStr)).length;

  const filtered = React.useMemo(() => {
    if (activeTab === 'all') return notifs;
    if (activeTab === 'unread') return notifs.filter((n) => !n.read);
    return notifs.filter((n) => n.type === activeTab);
  }, [notifs, activeTab]);

  const tabs = [
    { key: 'all' as FilterTab, label: 'Tất cả', count: notifs.length },
    { key: 'unread' as FilterTab, label: 'Chưa đọc', count: unreadCount },
    { key: 'order_created' as FilterTab, label: 'Đơn hàng', count: notifs.filter((n) => n.type === 'order_created').length },
    { key: 'stock_alert' as FilterTab, label: 'Kho', count: notifs.filter((n) => n.type === 'stock_alert').length },
    { key: 'debt_overdue' as FilterTab, label: 'Công nợ', count: notifs.filter((n) => n.type === 'debt_overdue').length },
  ];

  const markAllRead = () => {
    setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifs((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <PageHeader
        title="Thông báo"
        actions={
          unreadCount > 0 ? (
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={markAllRead}>
                <CheckCheck className="h-4 w-4" />
                Đánh dấu đã đọc tất cả
              </Button>
            </div>
          ) : undefined
        }
      />

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard
          label="Tổng thông báo"
          value={notifs.length}
          icon={Bell}
          iconColor="text-primary"
        />
        <StatCard
          label="Chưa đọc"
          value={unreadCount}
          icon={Bell}
          iconColor="text-warning"
          className={cn(unreadCount > 0 && 'border-warning/30')}
        />
        <StatCard
          label="Hôm nay"
          value={todayCount}
          icon={Bell}
          iconColor="text-success"
        />
      </div>

      {/* Filter tabs */}
      <div className="border-b border-border">
        <div className="flex items-center gap-1 -mb-px overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap',
                activeTab === tab.key
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              )}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className={cn(
                  'ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold',
                  activeTab === tab.key
                    ? 'bg-primary/10 text-primary'
                    : 'bg-slate-100 text-muted-foreground'
                )}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Notification list */}
      <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <Bell className="h-12 w-12 text-slate-200 mx-auto mb-3" />
            <p className="text-sm font-medium text-muted-foreground">Không có thông báo nào</p>
          </div>
        ) : (
          filtered.map((n, index) => (
            <div
              key={n.id}
              onClick={() => markRead(n.id)}
              className={cn(
                'flex items-start gap-3 px-4 py-3 border-b border-border last:border-0 hover:bg-slate-50/80 transition-colors cursor-pointer',
                !n.read && 'bg-blue-50/30'
              )}
            >
              {/* Unread dot */}
              {!n.read ? (
                <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
              ) : (
                <div className="ml-5 shrink-0" />
              )}

              {/* Icon */}
              <div className={cn(
                'h-10 w-10 rounded-full flex items-center justify-center shrink-0',
                n.type === 'order_created'
                  ? 'bg-primary/10 text-primary'
                  : n.type === 'stock_alert'
                    ? 'bg-warning/10 text-warning'
                    : 'bg-danger/10 text-danger'
              )}>
                {n.type === 'order_created' ? (
                  <ShoppingCart className="h-5 w-5" />
                ) : n.type === 'stock_alert' ? (
                  <Package className="h-5 w-5" />
                ) : (
                  <Wallet className="h-5 w-5" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm">{n.title}</p>
                  <Badge variant="muted" size="sm">{TYPE_LABELS[n.type] || n.type}</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">{n.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{formatTimeAgo(n.createdAt)}</p>
              </div>

              {/* Unread indicator */}
              {!n.read && (
                <div className="shrink-0">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
