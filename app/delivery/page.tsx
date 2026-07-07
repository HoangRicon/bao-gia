'use client';

import * as React from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useToast } from '@/components/ui/Toast';
import { orders } from '@/data/mock-data';
import { formatCurrencyFull } from '@/lib/utils';
import { cn } from '@/lib/utils';
import {
  Plus, Pencil, Trash2, ChevronLeft, ChevronRight,
  PackagePlus, LayoutGrid, List, CalendarDays, X, Phone,
  Truck, Clock, MapPin, FileText, ShoppingCart, CreditCard,
} from 'lucide-react';
import type { Order, OrderStatus, PaymentMethod, PaymentStatus } from '@/types';

// ─── Kanban columns ───────────────────────────────────────────────────────────

const KANBAN_COLUMNS: { key: OrderStatus; label: string; dotColor: string }[] = [
  { key: 'pending', label: 'Chưa giao', dotColor: 'bg-amber-500' },
  { key: 'confirmed', label: 'Đã xác nhận', dotColor: 'bg-sky-500' },
  { key: 'delivering', label: 'Đang giao', dotColor: 'bg-blue-500' },
  { key: 'delivered', label: 'Đã giao', dotColor: 'bg-emerald-500' },
];

const STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; variant: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'muted' }
> = {
  pending: { label: 'Chưa giao', variant: 'warning' },
  confirmed: { label: 'Đã xác nhận', variant: 'info' },
  delivering: { label: 'Đang giao', variant: 'primary' },
  delivered: { label: 'Đã giao', variant: 'success' },
  cancelled: { label: 'Đã hủy', variant: 'muted' },
  returned: { label: 'Trả lại', variant: 'danger' },
};

const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  cash: 'Tiền mặt',
  transfer: 'Chuyển khoản',
  debt: 'Công nợ',
};

const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  paid: 'Đã thanh toán',
  partial: 'Thanh toán một phần',
  unpaid: 'Chưa thanh toán',
};

const SLOT_LABELS = {
  morning: 'Sáng',
  afternoon: 'Chiều',
  evening: 'Tối',
} as const;

// ─── DeliveryCard ─────────────────────────────────────────────────────────────

function DeliveryCard({
  order,
  onStatusChange,
  onClick,
}: {
  order: Order;
  onStatusChange: (id: string, status: OrderStatus) => void;
  onClick: (order: Order) => void;
}) {
  const statusProgression: Record<
    OrderStatus,
    | { next: OrderStatus; nextLabel: string; nextVariant: 'primary' | 'success' }
    | null
  > = {
    pending: { next: 'confirmed', nextLabel: 'Xác nhận', nextVariant: 'primary' },
    confirmed: { next: 'delivering', nextLabel: 'Bắt đầu giao', nextVariant: 'primary' },
    delivering: { next: 'delivered', nextLabel: 'Đã giao', nextVariant: 'success' },
    delivered: null,
    cancelled: null,
    returned: null,
  };

  const config = statusProgression[order.status];

  return (
    <div
      onClick={() => onClick(order)}
      className={cn(
        'bg-surface border border-border rounded-[var(--radius-lg)] p-3 cursor-pointer hover:shadow-md transition-all',
        order.status === 'delivered' && 'opacity-60'
      )}
    >
      <p className="font-medium text-sm truncate">{order.customerName}</p>
      <p className="text-xs text-muted-foreground mt-0.5 truncate">{order.customerAddress}</p>

      {order.deliveryStaffName && (
        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
          <span className="inline-block h-1 w-1 rounded-full bg-muted-foreground shrink-0" />
          {order.deliveryStaffName}
        </p>
      )}

      <div className="flex items-center justify-between mt-2">
        <span className="text-sm font-bold text-primary">{formatCurrencyFull(order.total)}</span>
        <Badge
          variant={
            order.deliverySlot === 'morning'
              ? 'warning'
              : order.deliverySlot === 'afternoon'
              ? 'info'
              : 'default'
          }
          size="sm"
        >
          {SLOT_LABELS[order.deliverySlot || 'morning']}
        </Badge>
      </div>

      {order.items.length > 0 && (
        <p className="text-xs text-muted-foreground mt-1">
          {order.items.length} món
        </p>
      )}

      {config && (
        <Button
          size="sm"
          variant={config.nextVariant}
          className="w-full mt-2"
          onClick={(e) => {
            e.stopPropagation();
            onStatusChange(order.id, config.next!);
          }}
        >
          {config.nextLabel}
        </Button>
      )}
    </div>
  );
}

// ─── KanbanBoard ──────────────────────────────────────────────────────────────

function KanbanBoard({
  ordersByStatus,
  onStatusChange,
  onCardClick,
}: {
  ordersByStatus: Record<string, Order[]>;
  onStatusChange: (id: string, status: OrderStatus) => void;
  onCardClick: (order: Order) => void;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {KANBAN_COLUMNS.map((col) => {
        const cards = ordersByStatus[col.key] || [];
        return (
          <div key={col.key} className="flex flex-col gap-3">
            <div className="flex items-center justify-between px-3 py-2 bg-surface border border-border rounded-[var(--radius)]">
              <div className="flex items-center gap-2">
                <div className={cn('h-2 w-2 rounded-full', col.dotColor)} />
                <span className="text-sm font-medium">{col.label}</span>
                <span className="text-xs text-muted-foreground bg-slate-100 px-1.5 py-0.5 rounded">
                  {cards.length}
                </span>
              </div>
            </div>

            <div className="space-y-2 min-h-[160px]">
              {cards.length === 0 ? (
                <div className="flex flex-col items-center justify-center min-h-[120px] border border-dashed border-border rounded-[var(--radius-lg)]">
                  <p className="text-xs text-muted-foreground">Không có đơn</p>
                </div>
              ) : (
                cards.map((order) => (
                  <DeliveryCard
                    key={order.id}
                    order={order}
                    onStatusChange={onStatusChange}
                    onClick={onCardClick}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── ListView ─────────────────────────────────────────────────────────────────

function ListView({
  filteredOrders,
  onStatusChange,
  onRowClick,
}: {
  filteredOrders: Order[];
  onStatusChange: (id: string, status: OrderStatus) => void;
  onRowClick: (order: Order) => void;
}) {
  return (
    <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-50 border-b border-border">
            <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Khách hàng
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Địa chỉ
            </th>
            <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Ca giao
            </th>
            <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Tổng tiền
            </th>
            <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Trạng thái
            </th>
            <th className="px-4 py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Thao tác
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredOrders.length === 0 ? (
            <tr>
              <td colSpan={6} className="py-12 text-center text-muted-foreground">
                Không có đơn hàng nào trong ngày
              </td>
            </tr>
          ) : (
            filteredOrders.map((order) => {
              const sc = STATUS_CONFIG[order.status];
              return (
                <tr
                  key={order.id}
                  onClick={() => onRowClick(order)}
                  className="border-b border-border last:border-0 hover:bg-slate-50/80 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <p className="font-medium">{order.customerName}</p>
                    <p className="text-xs text-muted-foreground">{order.customerPhone}</p>
                  </td>
                  <td className="px-4 py-3 max-w-[200px]">
                    <p className="text-xs truncate">{order.customerAddress}</p>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge
                      variant={
                        order.deliverySlot === 'morning'
                          ? 'warning'
                          : order.deliverySlot === 'afternoon'
                          ? 'info'
                          : 'default'
                      }
                      size="sm"
                    >
                      {SLOT_LABELS[order.deliverySlot || 'morning']}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-primary">
                    {formatCurrencyFull(order.total)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant={sc.variant} dot size="sm">
                      {sc.label}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        title="Sửa"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-danger hover:text-danger"
                        title="Xóa"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

// ─── WeekView ─────────────────────────────────────────────────────────────────

function WeekView({
  localOrders,
  onDayClick,
  currentDate,
}: {
  localOrders: Order[];
  currentDate: Date;
  onDayClick: (dateStr: string) => void;
}) {
  const today = new Date();

  const getWeekDays = (refDate: Date) => {
    const start = new Date(refDate);
    const day = start.getDay();
    start.setDate(start.getDate() - day);
    const days: Date[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      days.push(d);
    }
    return days;
  };

  const weekDays = getWeekDays(currentDate);

  const getOrderCountForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return localOrders.filter(
      (o) =>
        o.deliveryDate === dateStr &&
        ['pending', 'confirmed', 'delivering', 'delivered'].includes(o.status)
    ).length;
  };

  const viDayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-1 overflow-x-auto pb-2">
        {weekDays.map((day) => {
          const dateStr = day.toISOString().split('T')[0];
          const count = getOrderCountForDate(day);
          const isToday = day.toDateString() === today.toDateString();
          const isFuture = day > today;

          return (
            <button
              key={dateStr}
              onClick={() => onDayClick(dateStr)}
              className={cn(
                'flex flex-col items-center justify-center shrink-0 w-[72px] h-[88px] rounded-[var(--radius-lg)] border transition-all duration-150',
                isToday
                  ? 'bg-primary/10 border-primary shadow-sm'
                  : 'bg-surface border-border hover:border-primary/40 hover:bg-primary/5',
                isFuture && count === 0 && 'opacity-40'
              )}
            >
              <span className={cn(
                'text-[10px] font-medium uppercase tracking-wide',
                isToday ? 'text-primary' : 'text-muted-foreground'
              )}>
                {viDayNames[day.getDay()]}
              </span>
              <span className={cn(
                'text-lg font-bold leading-none mt-0.5',
                isToday ? 'text-primary' : 'text-foreground'
              )}>
                {day.getDate()}
              </span>
              {count > 0 && (
                <span className={cn(
                  'mt-1.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-full',
                  isToday
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                )}>
                  {count} đơn
                </span>
              )}
              {count === 0 && !isFuture && (
                <span className="mt-1.5 text-[10px] text-muted-foreground/50">0 đơn</span>
              )}
              {count === 0 && isFuture && (
                <span className="mt-1.5 text-[10px] text-muted-foreground/30">—</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="bg-muted/30 border border-border rounded-[var(--radius-lg)] p-4 text-center">
        <p className="text-sm text-muted-foreground">
          Nhấn vào ngày để xem đơn giao hàng trong ngày đó
        </p>
      </div>
    </div>
  );
}

// ─── MonthView ────────────────────────────────────────────────────────────────

function MonthView({
  localOrders,
  currentMonth,
  onDayClick,
  onPrevMonth,
  onNextMonth,
}: {
  localOrders: Order[];
  currentMonth: Date;
  onDayClick: (dateStr: string) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}) {
  const today = new Date();

  const getMonthDays = (year: number, month: number) => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startPad = firstDay.getDay();
    const days: (Date | null)[] = [];

    for (let i = 0; i < startPad; i++) days.push(null);
    for (let d = 1; d <= lastDay.getDate(); d++) {
      days.push(new Date(year, month, d));
    }

    const remaining = 7 - (days.length % 7);
    if (remaining < 7) {
      for (let i = 0; i < remaining; i++) days.push(null);
    }

    return days;
  };

  const monthDays = getMonthDays(currentMonth.getFullYear(), currentMonth.getMonth());

  const getOrderCountForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return localOrders.filter(
      (o) =>
        o.deliveryDate === dateStr &&
        ['pending', 'confirmed', 'delivering', 'delivered'].includes(o.status)
    ).length;
  };

  const monthLabel = currentMonth.toLocaleDateString('vi-VN', {
    month: 'long',
    year: 'numeric',
  });

  const viDayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <button
          onClick={onPrevMonth}
          className="h-9 w-9 flex items-center justify-center rounded-[var(--radius)] hover:bg-accent transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-base font-semibold capitalize">{monthLabel}</span>
        <button
          onClick={onNextMonth}
          className="h-9 w-9 flex items-center justify-center rounded-[var(--radius)] hover:bg-accent transition-colors"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-px bg-border border border-border rounded-[var(--radius-lg)] overflow-hidden">
        {viDayNames.map((name) => (
          <div
            key={name}
            className="bg-muted/50 py-2 text-center text-xs font-semibold text-muted-foreground uppercase"
          >
            {name}
          </div>
        ))}

        {monthDays.map((day, idx) => {
          if (!day) {
            return <div key={`pad-${idx}`} className="bg-surface min-h-[72px]" />;
          }

          const dateStr = day.toISOString().split('T')[0];
          const count = getOrderCountForDate(day);
          const isToday = day.toDateString() === today.toDateString();
          const isFuture = day > today;
          const isCurrentMonth = day.getMonth() === currentMonth.getMonth();

          return (
            <button
              key={dateStr}
              onClick={() => onDayClick(dateStr)}
              className={cn(
                'bg-surface min-h-[72px] p-1.5 flex flex-col items-center gap-0.5 transition-colors hover:bg-primary/5',
                isCurrentMonth ? '' : 'opacity-30',
                isFuture && count === 0 && 'opacity-40 cursor-default'
              )}
            >
              <span
                className={cn(
                  'text-xs font-semibold w-6 h-6 flex items-center justify-center rounded-full',
                  isToday && 'bg-primary text-primary-foreground',
                  !isToday && isCurrentMonth && 'text-foreground'
                )}
              >
                {day.getDate()}
              </span>

              {count > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-0.5 mt-0.5">
                  {count <= 3 ? (
                    Array.from({ length: count }).map((_, i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-primary"
                      />
                    ))
                  ) : (
                    <span className="text-[9px] font-bold text-primary leading-none">
                      {count}
                    </span>
                  )}
                </div>
              )}

              {count === 0 && isCurrentMonth && !isFuture && (
                <span className="text-[9px] text-muted-foreground/40">0</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-primary inline-block" />
          Có đơn giao
        </span>
        <span className="text-muted-foreground/50">
          Nhấn ngày để xem chi tiết
        </span>
      </div>
    </div>
  );
}

// ─── OrderDetailModal ──────────────────────────────────────────────────────────

function OrderDetailModal({
  order,
  onClose,
  onStatusChange,
}: {
  order: Order;
  onClose: () => void;
  onStatusChange: (id: string, status: OrderStatus) => void;
}) {
  const sc = STATUS_CONFIG[order.status];

  const statusProgression: Record<
    OrderStatus,
    { next: OrderStatus; nextLabel: string; nextVariant: 'primary' | 'success' | 'danger' } | null
  > = {
    pending: { next: 'confirmed', nextLabel: 'Xác nhận đơn', nextVariant: 'primary' },
    confirmed: { next: 'delivering', nextLabel: 'Bắt đầu giao', nextVariant: 'primary' },
    delivering: { next: 'delivered', nextLabel: 'Hoàn thành giao', nextVariant: 'success' },
    delivered: null,
    cancelled: null,
    returned: null,
  };

  const config = statusProgression[order.status];

  const handleStatusChange = (newStatus: OrderStatus) => {
    onStatusChange(order.id, newStatus);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      <div
        className="relative bg-surface rounded-[var(--radius-xl)] shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between p-5 border-b border-border shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-foreground">{order.code}</h2>
              <Badge variant={sc.variant} dot size="sm">
                {sc.label}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {new Date(order.createdAt).toLocaleString('vi-VN')}
            </p>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 flex items-center justify-center rounded-[var(--radius)] hover:bg-accent transition-colors shrink-0 ml-4"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-[var(--radius)] bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <ShoppingCart className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-0.5">Khách hàng</p>
                <p className="font-semibold text-sm">{order.customerName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-[var(--radius)] bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <Phone className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-0.5">Điện thoại</p>
                <a
                  href={`tel:${order.customerPhone}`}
                  className="font-semibold text-sm text-primary hover:underline"
                >
                  {order.customerPhone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:col-span-2">
              <div className="h-8 w-8 rounded-[var(--radius)] bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-0.5">Địa chỉ giao hàng</p>
                <p className="font-medium text-sm">{order.customerAddress}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-[var(--radius)] bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <Clock className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-0.5">Ca giao</p>
                <p className="font-semibold text-sm">
                  <Badge
                    variant={
                      order.deliverySlot === 'morning'
                        ? 'warning'
                        : order.deliverySlot === 'afternoon'
                        ? 'info'
                        : 'default'
                    }
                    size="sm"
                  >
                    {SLOT_LABELS[order.deliverySlot || 'morning']}
                  </Badge>
                </p>
              </div>
            </div>

            {order.deliveryStaffName && (
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-[var(--radius)] bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Truck className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Nhân viên giao</p>
                  <p className="font-semibold text-sm">{order.deliveryStaffName}</p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-[var(--radius)] bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <CreditCard className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-0.5">Thanh toán</p>
                <p className="font-semibold text-sm">
                  {PAYMENT_METHOD_LABELS[order.paymentMethod]}
                </p>
                <p className="text-xs text-muted-foreground">
                  {PAYMENT_STATUS_LABELS[order.paymentStatus]}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-1.5">
              <FileText className="h-4 w-4" />
              Danh sách sản phẩm
            </h3>
            <div className="border border-border rounded-[var(--radius-lg)] overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/50 border-b border-border">
                    <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      Sản phẩm
                    </th>
                    <th className="px-3 py-2 text-center text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      SL
                    </th>
                    <th className="px-3 py-2 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      Đơn giá
                    </th>
                    <th className="px-3 py-2 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      Thành tiền
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item, idx) => (
                    <tr
                      key={item.id}
                      className={cn(
                        'border-b border-border last:border-0',
                        idx % 2 === 0 ? 'bg-surface' : 'bg-muted/20'
                      )}
                    >
                      <td className="px-3 py-2">
                        <p className="font-medium text-xs">{item.productName}</p>
                        <p className="text-[10px] text-muted-foreground">{item.unit}</p>
                      </td>
                      <td className="px-3 py-2 text-center text-xs">{item.quantity}</td>
                      <td className="px-3 py-2 text-right text-xs text-muted-foreground">
                        {formatCurrencyFull(item.unitPrice)}
                      </td>
                      <td className="px-3 py-2 text-right text-xs font-semibold">
                        {formatCurrencyFull(item.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  {order.discount && order.discount > 0 && (
                    <tr className="border-t border-border bg-muted/30">
                      <td colSpan={3} className="px-3 py-1.5 text-right text-xs text-muted-foreground">
                        Giảm giá
                      </td>
                      <td className="px-3 py-1.5 text-right text-xs font-semibold text-danger">
                        -{formatCurrencyFull(order.discount)}
                      </td>
                    </tr>
                  )}
                  <tr className="border-t-2 border-border bg-primary/5">
                    <td colSpan={3} className="px-3 py-2 text-right text-sm font-bold text-foreground">
                      Tổng cộng
                    </td>
                    <td className="px-3 py-2 text-right text-sm font-bold text-primary">
                      {formatCurrencyFull(order.total)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {order.notes && (
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-1.5">
                <FileText className="h-4 w-4" />
                Ghi chú
              </h3>
              <div className="bg-warning/10 border border-warning/20 rounded-[var(--radius-lg)] p-3">
                <p className="text-sm text-foreground">{order.notes}</p>
              </div>
            </div>
          )}
        </div>

        {config && (
          <div className="p-5 border-t border-border shrink-0">
            <Button
              variant={config.nextVariant}
              className="w-full"
              size="lg"
              onClick={() => handleStatusChange(config.next)}
            >
              {config.nextLabel}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main DeliveryPage ────────────────────────────────────────────────────────

export default function DeliveryPage() {
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = React.useState(
    new Date().toISOString().split('T')[0]
  );
  const [viewMode, setViewMode] = React.useState<'kanban' | 'list' | 'week' | 'month'>('kanban');
  const [localOrders, setLocalOrders] = React.useState<Order[]>([...orders]);
  const [selectedOrder, setSelectedOrder] = React.useState<Order | null>(null);
  const [calendarMonth, setCalendarMonth] = React.useState(new Date());

  const today = new Date();

  const formatDateDisplay = (dateStr: string) => {
    const d = new Date(dateStr);
    const isToday = dateStr === today.toISOString().split('T')[0];
    if (isToday) return `Hôm nay, ${d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })}`;
    return d.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const navigateDate = (delta: number) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + delta);
    setSelectedDate(d.toISOString().split('T')[0]);
  };

  const handleStatusChange = (id: string, newStatus: OrderStatus) => {
    setLocalOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
    );
    if (selectedOrder?.id === id) {
      setSelectedOrder((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
    toast({ type: 'success', title: 'Cập nhật trạng thái thành công' });
  };

  const filteredOrders = localOrders.filter((o) => {
    const matchesDate = o.deliveryDate === selectedDate;
    const matchesStatus = ['pending', 'confirmed', 'delivering', 'delivered'].includes(o.status);
    return matchesDate && matchesStatus;
  });

  const ordersByStatus: Record<string, Order[]> = {};
  for (const col of KANBAN_COLUMNS) {
    ordersByStatus[col.key] = filteredOrders.filter((o) => o.status === col.key);
  }

  const statusCounts = KANBAN_COLUMNS.reduce(
    (acc, col) => {
      acc[col.key] = ordersByStatus[col.key]?.length || 0;
      return acc;
    },
    {} as Record<string, number>
  );

  const tabs = KANBAN_COLUMNS.map((col) => ({
    key: col.key,
    label: col.label,
    count: statusCounts[col.key],
  }));

  const activeTabs = viewMode === 'kanban' || viewMode === 'list';

  const handleWeekDayClick = (dateStr: string) => {
    setSelectedDate(dateStr);
    setViewMode('kanban');
  };

  const handleMonthDayClick = (dateStr: string) => {
    setSelectedDate(dateStr);
    setViewMode('kanban');
  };

  const handlePrevMonth = () => {
    const prev = new Date(calendarMonth);
    prev.setMonth(prev.getMonth() - 1);
    setCalendarMonth(prev);
  };

  const handleNextMonth = () => {
    const next = new Date(calendarMonth);
    next.setMonth(next.getMonth() + 1);
    setCalendarMonth(next);
  };

  return (
    <div className="p-4 lg:p-6 space-y-4">
      {selectedOrder && (
        <OrderDetailModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onStatusChange={handleStatusChange}
        />
      )}

      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-foreground">
            Kế hoạch giao hàng
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {viewMode === 'week'
              ? 'Xem tuần'
              : viewMode === 'month'
              ? 'Xem tháng'
              : `${filteredOrders.length} đơn hàng trong ngày`}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 flex-wrap">
          {(viewMode === 'kanban' || viewMode === 'list') && (
            <div className="flex items-center gap-1 bg-surface border border-border rounded-[var(--radius-lg)] px-1 py-1">
              <button
                onClick={() => navigateDate(-1)}
                className="h-8 w-8 flex items-center justify-center rounded-[var(--radius)] hover:bg-accent transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 px-2 min-w-[200px] justify-center">
                <CalendarDays className="h-4 w-4 text-muted-foreground shrink-0" />
                <span className="text-sm font-medium whitespace-nowrap">
                  {formatDateDisplay(selectedDate)}
                </span>
              </div>

              <button
                onClick={() => navigateDate(1)}
                className="h-8 w-8 flex items-center justify-center rounded-[var(--radius)] hover:bg-accent transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <div className="flex items-center bg-surface border border-border rounded-[var(--radius-lg)] p-1 gap-0.5">
            <button
              onClick={() => setViewMode('kanban')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius)] text-xs font-medium transition-colors',
                viewMode === 'kanban'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent'
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Kanban
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius)] text-xs font-medium transition-colors',
                viewMode === 'list'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent'
              )}
            >
              <List className="h-3.5 w-3.5" />
              Danh sách
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius)] text-xs font-medium transition-colors',
                viewMode === 'week'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent'
              )}
            >
              <CalendarDays className="h-3.5 w-3.5" />
              Tuần
            </button>
            <button
              onClick={() => setViewMode('month')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius)] text-xs font-medium transition-colors',
                viewMode === 'month'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent'
              )}
            >
              <CalendarDays className="h-3.5 w-3.5" />
              Tháng
            </button>
          </div>
        </div>
      </div>

      {activeTabs && (
        <div className="border-b border-border">
          <div className="flex items-center gap-1 -mb-px overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                className={cn(
                  'flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap',
                  'border-transparent text-muted-foreground'
                )}
              >
                <span
                  className={cn(
                    'h-1.5 w-1.5 rounded-full',
                    tab.key === 'pending' && 'bg-amber-500',
                    tab.key === 'confirmed' && 'bg-sky-500',
                    tab.key === 'delivering' && 'bg-blue-500',
                    tab.key === 'delivered' && 'bg-emerald-500'
                  )}
                />
                {tab.label}
                <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-muted-foreground">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {viewMode === 'week' && (
        <WeekView
          localOrders={localOrders}
          currentDate={new Date(selectedDate)}
          onDayClick={handleWeekDayClick}
        />
      )}

      {viewMode === 'month' && (
        <MonthView
          localOrders={localOrders}
          currentMonth={calendarMonth}
          onDayClick={handleMonthDayClick}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
        />
      )}

      {viewMode === 'kanban' && (
        <KanbanBoard
          ordersByStatus={ordersByStatus}
          onStatusChange={handleStatusChange}
          onCardClick={setSelectedOrder}
        />
      )}

      {viewMode === 'list' && (
        <ListView
          filteredOrders={filteredOrders}
          onStatusChange={handleStatusChange}
          onRowClick={setSelectedOrder}
        />
      )}
    </div>
  );
}
