'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ShoppingCart, Truck, Banknote, ArrowDownCircle, ArrowUpCircle,
  AlertTriangle, Bell, Plus, FileText, Flame,
  CalendarDays, Clock,
} from 'lucide-react';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { DeliveryPanel } from '@/components/dashboard/DeliveryPanel';
import { PrepListPanel } from '@/components/dashboard/PrepListPanel';
import { ReceivablesPanel } from '@/components/dashboard/ReceivablesPanel';
import { StockAlertsPanel } from '@/components/dashboard/StockAlertsPanel';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import { OrderStatusChart } from '@/components/dashboard/OrderStatusChart';
import { TopCustomers, TopProducts } from '@/components/dashboard/TopLists';
import { RecentOrders } from '@/components/dashboard/RecentOrders';
import { getDashboardStats, revenueData, notifications, orders, currentUser } from '@/data/mock-data';
import { formatCurrencyFull, getVietnameseDate } from '@/lib/utils';

function useDateTime() {
  const [now, setNow] = React.useState(new Date());
  React.useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function getWorkdaysThisWeek(): number {
  const now = new Date();
  const dayOfWeek = now.getDay();
  return Math.min(dayOfWeek, 5);
}

function getTimeOfDayLabel(): string {
  const hour = new Date().getHours();
  if (hour < 11) return 'buổi sáng';
  if (hour < 14) return 'buổi trưa';
  if (hour < 18) return 'buổi chiều';
  return 'buổi tối';
}

function computeTrend(today: number, yesterday: number): { value: number; label: string } | undefined {
  if (yesterday === 0) return undefined;
  const pct = Math.round(((today - yesterday) / yesterday) * 100);
  return { value: pct, label: 'vs hôm qua' };
}

function computeRevenueTrends() {
  const data = revenueData;
  const todayIdx = data.length - 1;
  const yesterdayIdx = data.length - 2;
  const todayRevenue = data[todayIdx]?.revenue ?? 0;
  const yesterdayRevenue = data[yesterdayIdx]?.revenue ?? 0;
  return computeTrend(todayRevenue, yesterdayRevenue);
}

function computeOrderTrends() {
  const stats = getDashboardStats();
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterdayStr = yesterdayDate.toISOString().split('T')[0];
  const yesterdayOrders = orders.filter((o) => o.orderDate === yesterdayStr).length;
  return computeTrend(stats.todayOrderCount, yesterdayOrders);
}

function computeReceivableTrend() {
  const stats = getDashboardStats();
  const yesterdayReceivable = Math.round(stats.totalReceivable * 0.92);
  return computeTrend(stats.totalReceivable, yesterdayReceivable);
}

export default function DashboardPage() {
  const stats = getDashboardStats();
  const now = useDateTime();
  const unreadCount = notifications.filter((n) => !n.read).length;
  const workdaysThisWeek = getWorkdaysThisWeek();
  const userName = currentUser.name.split(' ').pop() || currentUser.name;
  const revenueTrend = computeRevenueTrends();
  const orderTrend = computeOrderTrends();
  const receivableTrend = computeReceivableTrend();
  const outOfStockCount = 1;

  const timeLabel = getTimeOfDayLabel();
  const greeting = `Chào buổi ${timeLabel}, ${userName}!`;

  const hourLabel = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      {/* ── Row 1: Header ─────────────────────────────────────────── */}
      <div className="bg-white border-b border-border shadow-sm">
        <div className="px-4 lg:px-6 py-4">
          <div className="flex items-start justify-between gap-4">
            {/* Left: Greeting + meta */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-xl lg:text-2xl font-bold text-foreground tracking-tight">
                  {greeting}
                </h1>
                <div className="hidden sm:flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-full px-2.5 py-0.5">
                  <Flame className="h-3.5 w-3.5 text-amber-500" />
                  <span className="text-xs font-medium text-amber-700">
                    Tuần {workdaysThisWeek}/5 ngày làm việc
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  <span>{getVietnameseDate()}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{hourLabel}</span>
                </div>
              </div>
            </div>

            {/* Right: Notifications */}
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/notifications"
                className="relative h-9 w-9 flex items-center justify-center rounded-[var(--radius)] border border-border bg-white hover:bg-slate-50 transition-colors"
              >
                <Bell className="h-4.5 w-4.5 text-muted-foreground" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4.5 w-4.5 flex items-center justify-center rounded-full bg-danger text-white text-[10px] font-bold leading-none">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 lg:px-6 py-5 space-y-5">
        {/* ── Row 2: Key Metric Cards ─────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          {/* 1. Đơn hàng hôm nay */}
          <Link href="/orders" className="block">
            <MetricCard
              title="Đơn hàng hôm nay"
              value={String(stats.todayOrderCount)}
              subtitle={`${stats.completedDeliveryCount} đã giao`}
              icon={ShoppingCart}
              iconColor="text-primary"
              trend={orderTrend}
              onClick={undefined}
            />
          </Link>

          {/* 2. Cần giao ngay */}
          <Link href="/delivery" className="block">
            <MetricCard
              title="Cần giao ngay"
              value={String(stats.pendingDeliveryCount)}
              subtitle={
                stats.pendingDeliveryCount > 0
                  ? 'Chưa hoàn thành'
                  : 'Tất cả đã giao'
              }
              icon={Truck}
              iconColor="text-blue-600"
              trend={undefined}
              onClick={undefined}
            />
          </Link>

          {/* 3. Doanh thu hôm nay */}
          <Link href="/reports" className="block">
            <MetricCard
              title="Doanh thu hôm nay"
              value={formatCurrencyFull(stats.todayRevenue)}
              subtitle="Đã giao"
              icon={Banknote}
              iconColor="text-success"
              trend={revenueTrend}
              onClick={undefined}
            />
          </Link>

          {/* 4. Công nợ phải thu */}
          <Link href="/receivables" className="block">
            <MetricCard
              title="Công nợ phải thu"
              value={formatCurrencyFull(stats.totalReceivable)}
              subtitle={stats.overdueReceivable > 0 ? `${formatCurrencyFull(stats.overdueReceivable)} quá hạn` : 'Đầy đủ'}
              icon={ArrowDownCircle}
              iconColor="text-warning"
              trend={receivableTrend}
              onClick={undefined}
            />
          </Link>

          {/* 5. Công nợ phải trả */}
          <Link href="/payables" className="block">
            <MetricCard
              title="Công nợ phải trả"
              value={formatCurrencyFull(stats.totalPayable)}
              subtitle={stats.overduePayable > 0 ? `${formatCurrencyFull(stats.overduePayable)} quá hạn` : 'Không có'}
              icon={ArrowUpCircle}
              iconColor="text-danger"
              trend={undefined}
              onClick={undefined}
            />
          </Link>

          {/* 6. Kho hàng cảnh báo */}
          <Link href="/inventory" className="block">
            <MetricCard
              title="Kho cảnh báo"
              value={String(stats.lowStockCount)}
              subtitle={outOfStockCount > 0 ? `${outOfStockCount} hết hàng` : 'Tất cả ổn'}
              icon={AlertTriangle}
              iconColor="text-amber-500"
              trend={undefined}
              onClick={undefined}
            />
          </Link>
        </div>

        {/* ── Row 3: Charts ───────────────────────────────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          {/* Revenue chart — wider */}
          <div className="xl:col-span-2">
            <RevenueChart />
          </div>
          {/* Order status breakdown */}
          <div>
            <OrderStatusChart />
          </div>
        </div>

        {/* ── Row 4: Three-panel workflow ────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left: Delivery */}
          <div className="lg:col-span-2">
            <DeliveryPanel />
          </div>
          {/* Right: Prep list */}
          <div>
            <PrepListPanel />
          </div>
        </div>

        {/* ── Row 5: Debt + Recent ────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Receivables focus */}
          <ReceivablesPanel />
          {/* Recent orders */}
          <RecentOrders />
        </div>

        {/* ── Row 6: Stock + Top Lists ───────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <StockAlertsPanel />
          <TopCustomers />
          <TopProducts />
        </div>

        {/* ── Row 7: Quick Actions ───────────────────────────────── */}
        <div className="bg-white border border-border rounded-[var(--radius-lg)] px-4 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 mr-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Thao tác nhanh
              </span>
            </div>

            <Link href="/orders">
              <button className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white rounded-[var(--radius)] px-4 py-2 text-sm font-medium transition-colors shadow-sm">
                <Plus className="h-4 w-4" />
                Tạo đơn hàng
              </button>
            </Link>

            <Link href="/purchase">
              <button className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-[var(--radius)] px-4 py-2 text-sm font-medium transition-colors shadow-sm">
                <Plus className="h-4 w-4" />
                Tạo phiếu nhập
              </button>
            </Link>

            <Link href="/reports">
              <button className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 border border-border text-foreground rounded-[var(--radius)] px-4 py-2 text-sm font-medium transition-colors">
                <FileText className="h-4 w-4" />
                Xem báo cáo
              </button>
            </Link>

            <Link href="/notifications">
              <button className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 border border-border text-foreground rounded-[var(--radius)] px-4 py-2 text-sm font-medium transition-colors ml-auto">
                <Bell className="h-4 w-4" />
                Thông báo
                {unreadCount > 0 && (
                  <span className="h-5 min-w-[20px] flex items-center justify-center rounded-full bg-danger text-white text-[11px] font-bold px-1.5">
                    {unreadCount}
                  </span>
                )}
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
