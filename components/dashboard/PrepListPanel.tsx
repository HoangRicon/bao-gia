'use client';

import * as React from 'react';
import { Package, ChevronDown, ChevronUp, Check, Beef, PackageOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge, ProductTypeBadge } from '@/components/ui/Badge';
import { getPrepList } from '@/data/mock-data';

type PrepItem = ReturnType<typeof getPrepList>[number];

export function PrepListPanel() {
  const [expanded, setExpanded] = React.useState(true);
  const [prepared, setPrepared] = React.useState<Set<string>>(new Set());
  const prepList = getPrepList();

  const totalItems = prepList.length;
  const preparedCount = prepList.filter((item) => {
    const p = prepared.has(item.productId);
    return p || item.preparedQty === item.totalQty;
  }).length;

  const togglePrepared = (productId: string) => {
    setPrepared((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
      } else {
        next.add(productId);
      }
      return next;
    });
  };

  return (
    <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden animate-stagger-in">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between bg-white">
        <div className="flex items-center gap-2">
          <Package className="h-5 w-5 text-blue-600" />
          <h2 className="font-semibold text-sm">Hàng cần chuẩn bị</h2>
          <Badge variant="primary" size="sm">{totalItems}</Badge>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {preparedCount}/{totalItems} đã chuẩn bị
          </span>
          <button
            onClick={() => setExpanded(!expanded)}
            className="h-7 w-7 flex items-center justify-center rounded-md hover:bg-slate-100 transition-colors"
          >
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="divide-y divide-border">
          {prepList.length === 0 ? (
            <div className="py-8 text-center">
              <Check className="h-8 w-8 mx-auto text-success mb-2" />
              <p className="text-sm font-medium text-foreground">Tất cả hàng đã được chuẩn bị xong</p>
            </div>
          ) : (
            prepList.map((item) => {
              const isFullyPrepared = item.preparedQty === item.totalQty || prepared.has(item.productId);
              const percent = Math.round((item.totalQty > 0 ? ((item.preparedQty + (prepared.has(item.productId) ? item.totalQty - item.preparedQty : 0)) / item.totalQty) * 100 : 0));
              const displayPercent = isFullyPrepared ? 100 : percent;

              return (
                <div
                  key={item.productId}
                  className={cn(
                    'px-4 py-3 hover:bg-slate-50/80 transition-colors cursor-pointer',
                    isFullyPrepared && 'bg-slate-50/50'
                  )}
                  onClick={() => !isFullyPrepared && togglePrepared(item.productId)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <button
                        className={cn(
                          'mt-0.5 h-5 w-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors',
                          isFullyPrepared
                            ? 'bg-success border-success text-white'
                            : 'border-border hover:border-success'
                        )}
                        onClick={(e) => { e.stopPropagation(); togglePrepared(item.productId); }}
                      >
                        {isFullyPrepared && <Check className="h-3 w-3" />}
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={cn('font-medium text-sm', isFullyPrepared && 'line-through text-muted-foreground')}>
                            {item.productName}
                          </span>
                          <ProductTypeBadge type={item.productType} />
                        </div>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-muted-foreground">
                            {item.totalQty} {item.unit}
                          </span>
                          <span className={cn('text-sm font-semibold', isFullyPrepared ? 'text-success' : 'text-foreground')}>
                            {isFullyPrepared ? 'Đã xong' : `${displayPercent}%`}
                          </span>
                        </div>
                        {!isFullyPrepared && (
                          <div className="mt-1.5 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-500 rounded-full transition-all duration-300"
                              style={{ width: `${displayPercent}%` }}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className={cn(
                        'text-sm font-bold',
                        isFullyPrepared ? 'text-success' : 'text-foreground'
                      )}>
                        {item.totalQty}
                      </span>
                      <p className="text-xs text-muted-foreground">{item.unit}</p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {prepList.length > 0 && (
        <div className="px-4 py-2.5 border-t border-border bg-slate-50/50">
          <p className="text-xs text-muted-foreground">
            Nhấn vào hàng để đánh dấu đã chuẩn bị xong
          </p>
        </div>
      )}
    </div>
  );
}
