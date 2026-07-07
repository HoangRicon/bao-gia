'use client';

import * as React from 'react';
import { AlertTriangle, ChevronDown, ChevronUp, PackagePlus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge, AlertBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { inventory } from '@/data/mock-data';

export function StockAlertsPanel() {
  const [expanded, setExpanded] = React.useState(true);

  const outOfStock = inventory.filter((i) => i.alertStatus === 'out_of_stock');
  const lowStock = inventory.filter((i) => i.alertStatus === 'low_stock');
  const totalAlerts = outOfStock.length + lowStock.length;

  const getStockBarWidth = (closing: number, min: number) => {
    if (min === 0) return closing > 0 ? 100 : 0;
    return Math.min(Math.round((closing / min) * 100), 100);
  };

  return (
    <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden animate-stagger-in">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between bg-white">
        <div className="flex items-center gap-2">
          <AlertTriangle className={cn('h-5 w-5', totalAlerts > 0 ? 'text-warning' : 'text-muted-foreground')} />
          <h2 className="font-semibold text-sm">Cảnh báo kho</h2>
          {totalAlerts > 0 && (
            <Badge variant={outOfStock.length > 0 ? 'danger' : 'warning'} size="sm">{totalAlerts}</Badge>
          )}
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="h-7 w-7 flex items-center justify-center rounded-md hover:bg-slate-100 transition-colors"
        >
          {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
      </div>

      {expanded && (
        <div className="divide-y divide-border max-h-80 overflow-y-auto scrollbar-thin">
          {totalAlerts === 0 ? (
            <div className="py-8 text-center">
              <div className="h-10 w-10 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-2">
                <svg className="h-5 w-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-foreground">Kho hàng ổn định</p>
              <p className="text-xs text-muted-foreground mt-1">Không có cảnh báo nào</p>
            </div>
          ) : (
            <>
              {/* Out of stock */}
              {outOfStock.map((item) => (
                <div key={item.id} className="px-4 py-3 bg-red-50/50">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-sm text-foreground">{item.productName}</span>
                        <AlertBadge type="out_of_stock" />
                      </div>
                      <div className="mt-1.5 h-1.5 w-full bg-red-200 rounded-full overflow-hidden">
                        <div className="h-full bg-danger rounded-full" style={{ width: '0%' }} />
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-danger font-medium">0 {item.unit}</span>
                        <span className="text-xs text-muted-foreground">Tối thiểu: {item.minStock} {item.unit}</span>
                      </div>
                    </div>
                    <Button size="sm" variant="primary">
                      <PackagePlus className="h-3.5 w-3.5" />
                      Nhập hàng
                    </Button>
                  </div>
                </div>
              ))}

              {/* Low stock */}
              {lowStock.map((item) => {
                const barWidth = getStockBarWidth(item.closingStock, item.minStock);
                return (
                  <div key={item.id} className="px-4 py-3 hover:bg-slate-50/80 transition-colors">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-medium text-sm text-foreground">{item.productName}</span>
                          <AlertBadge type="low_stock" />
                        </div>
                        <div className="mt-1.5 h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className={cn(
                              'h-full rounded-full transition-all duration-300',
                              barWidth <= 30 ? 'bg-danger' : 'bg-warning'
                            )}
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          <span className={cn('text-xs font-medium', barWidth <= 30 ? 'text-danger' : 'text-warning')}>
                            {item.closingStock} {item.unit}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            Tối thiểu: {item.minStock} {item.unit}
                          </span>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        <PackagePlus className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>
      )}

      {totalAlerts > 0 && (
        <div className="px-4 py-2.5 border-t border-border bg-slate-50/50">
          <p className="text-xs text-muted-foreground">
            {outOfStock.length} hết hàng, {lowStock.length} sắp hết
          </p>
        </div>
      )}
    </div>
  );
}
