'use client';

import * as React from 'react';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import { cn, formatCurrencyFull, formatTime } from '@/lib/utils';
import { OrderStatusBadge } from '@/components/ui/Badge';
import { orders } from '@/data/mock-data';
import { useUIStore } from '@/stores/ui-store';

export function RecentOrders() {
  const { selectOrder } = useUIStore();
  const recent = orders.slice(0, 5);

  return (
    <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <h3 className="font-semibold text-sm">Đơn hàng gần đây</h3>
        </div>
        <Link href="/orders" className="text-xs text-primary font-medium hover:underline">
          Xem tất cả →
        </Link>
      </div>
      <div className="divide-y divide-border">
        {recent.map((order) => (
          <div
            key={order.id}
            className="px-4 py-3 flex items-center gap-3 hover:bg-slate-50/80 transition-colors cursor-pointer"
            onClick={() => selectOrder(order.id)}
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono text-muted-foreground">{order.code}</span>
                <span className="text-sm font-medium text-foreground truncate">{order.customerName}</span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-muted-foreground">{formatTime(order.createdAt)}</span>
                <span className="text-xs text-muted-foreground">·</span>
                <OrderStatusBadge status={order.status} />
              </div>
            </div>
            <span className="text-sm font-semibold text-foreground shrink-0">
              {formatCurrencyFull(order.total)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
