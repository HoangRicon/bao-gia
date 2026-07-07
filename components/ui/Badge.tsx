'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import type { OrderStatus, ProductType, AlertType, CustomerGroup, PaymentStatus, Receivable } from '@/types';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'muted';
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
}

export function Badge({ children, variant = 'default', size = 'md', dot, className }: BadgeProps) {
  const variants = {
    default: 'bg-slate-100 text-slate-700',
    primary: 'bg-blue-50 text-blue-700',
    success: 'bg-emerald-50 text-emerald-700',
    warning: 'bg-amber-50 text-amber-700',
    danger: 'bg-red-50 text-red-700',
    info: 'bg-sky-50 text-sky-700',
    muted: 'bg-slate-50 text-slate-500',
  };

  const dotColors = {
    default: 'bg-slate-500',
    primary: 'bg-blue-500',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-red-500',
    info: 'bg-sky-500',
    muted: 'bg-slate-400',
  };

  const sizes = {
    sm: 'px-1.5 py-0.5 text-[10px]',
    md: 'px-2 py-0.5 text-xs',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-medium rounded-full whitespace-nowrap',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', dotColors[variant])} />}
      {children}
    </span>
  );
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const config: Record<OrderStatus, { label: string; variant: BadgeProps['variant'] }> = {
    pending: { label: 'Chờ xác nhận', variant: 'warning' },
    confirmed: { label: 'Đã xác nhận', variant: 'info' },
    delivering: { label: 'Đang giao', variant: 'primary' },
    delivered: { label: 'Đã giao', variant: 'success' },
    cancelled: { label: 'Đã hủy', variant: 'muted' },
    returned: { label: 'Trả lại', variant: 'danger' },
  };
  const { label, variant } = config[status];
  return <Badge variant={variant} dot>{label}</Badge>;
}

export function CustomerGroupBadge({ group }: { group: CustomerGroup }) {
  const config: Record<CustomerGroup, { label: string; variant: BadgeProps['variant'] }> = {
    vip: { label: 'VIP', variant: 'warning' },
    regular: { label: 'Thường', variant: 'default' },
    new: { label: 'Mới', variant: 'info' },
  };
  const { label, variant } = config[group];
  return <Badge variant={variant} size="sm">{label}</Badge>;
}

export function ProductTypeBadge({ type }: { type: ProductType }) {
  const config: Record<ProductType, { label: string; variant: BadgeProps['variant'] }> = {
    fresh: { label: 'Hàng tươi', variant: 'info' },
    stored: { label: 'Hàng lưu kho', variant: 'default' },
  };
  const { label, variant } = config[type];
  return <Badge variant={variant} size="sm">{label}</Badge>;
}

export function DebtStatusBadge({ status, days }: { status: Receivable['status']; days: number }) {
  const config: Record<Receivable['status'], { label: string; variant: BadgeProps['variant'] }> = {
    normal: { label: days === 0 ? 'Đã thanh toán' : 'Bình thường', variant: 'success' },
    warning: { label: 'Sắp đến hạn', variant: 'warning' },
    overdue: { label: 'Quá hạn', variant: 'danger' },
    locked: { label: 'Khóa nợ', variant: 'muted' },
  };
  const { label, variant } = config[status];
  return <Badge variant={variant} dot size="sm">{label}</Badge>;
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const config: Record<PaymentStatus, { label: string; variant: BadgeProps['variant'] }> = {
    paid: { label: 'Đã thanh toán', variant: 'success' },
    partial: { label: 'Thanh toán một phần', variant: 'warning' },
    unpaid: { label: 'Chưa thanh toán', variant: 'danger' },
  };
  const { label, variant } = config[status];
  return <Badge variant={variant} dot size="sm">{label}</Badge>;
}

export function AlertBadge({ type }: { type: AlertType }) {
  const config: Record<AlertType, { label: string; variant: BadgeProps['variant'] }> = {
    normal: { label: 'Bình thường', variant: 'success' },
    out_of_stock: { label: 'Hết hàng', variant: 'danger' },
    low_stock: { label: 'Sắp hết', variant: 'warning' },
    overstock: { label: 'Quá tồn', variant: 'muted' },
  };
  const { label, variant } = config[type];
  return <Badge variant={variant} dot size="sm">{label}</Badge>;
}
