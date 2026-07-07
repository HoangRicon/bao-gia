'use client';

import * as React from 'react';
import { Trophy, TrendingUp } from 'lucide-react';
import { cn, formatCurrencyFull, getInitials, getAvatarColor } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { getTopCustomers, getTopProducts } from '@/data/mock-data';

export function TopCustomers() {
  const top = getTopCustomers();

  return (
    <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden">
      <div className="px-4 py-3 border-b border-border flex items-center gap-2">
        <Trophy className="h-4 w-4 text-amber-500" />
        <h3 className="font-semibold text-sm">Top khách hàng tháng</h3>
      </div>
      <div className="divide-y divide-border">
        {top.map((customer, index) => (
          <div key={customer.id} className="px-4 py-3 flex items-center gap-3 hover:bg-slate-50/80 transition-colors">
            <div className={cn(
              'h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
              index === 0 ? 'bg-amber-100 text-amber-700' :
              index === 1 ? 'bg-slate-200 text-slate-600' :
              index === 2 ? 'bg-orange-100 text-orange-700' :
              'bg-slate-100 text-slate-500'
            )}>
              {index + 1}
            </div>
            <div
              className={cn(
                'h-8 w-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0',
                getAvatarColor(customer.name)
              )}
            >
              {getInitials(customer.name)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{customer.name}</p>
              <p className="text-xs text-muted-foreground">{customer.orderCount} đơn</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm font-semibold text-foreground">{formatCurrencyFull(customer.revenue)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TopProducts() {
  const top = getTopProducts();

  return (
    <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden">
      <div className="px-4 py-3 border-b border-border flex items-center gap-2">
        <TrendingUp className="h-4 w-4 text-primary" />
        <h3 className="font-semibold text-sm">Top sản phẩm bán chạy</h3>
      </div>
      <div className="divide-y divide-border">
        {top.map((product, index) => (
          <div key={product.id} className="px-4 py-3 flex items-center gap-3 hover:bg-slate-50/80 transition-colors">
            <div className={cn(
              'h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
              index === 0 ? 'bg-amber-100 text-amber-700' :
              index === 1 ? 'bg-slate-200 text-slate-600' :
              index === 2 ? 'bg-orange-100 text-orange-700' :
              'bg-slate-100 text-slate-500'
            )}>
              {index + 1}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
              <p className="text-xs text-muted-foreground">{product.qty} {product.unit}</p>
            </div>
            <Badge variant="default" size="sm">{product.category}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
