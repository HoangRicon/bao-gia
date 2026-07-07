'use client';

import * as React from 'react';
import { Truck, MapPin, Phone, ChevronDown, ChevronUp, CheckCircle2, Clock } from 'lucide-react';
import { cn, formatCurrencyFull } from '@/lib/utils';
import { orders, products } from '@/data/mock-data';
import { Badge, OrderStatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useUIStore } from '@/stores/ui-store';
import type { Order, DeliverySlot } from '@/types';

export function DeliveryPanel() {
  const [expanded, setExpanded] = React.useState(true);
  const [slotFilter, setSlotFilter] = React.useState<DeliverySlot | 'all'>('all');
  const { selectOrder, setShowQuickAdd } = useUIStore();

  const todayStr = new Date().toISOString().split('T')[0];
  const todayDeliveries = orders.filter((o) => o.orderDate === todayStr && ['pending', 'confirmed', 'delivering'].includes(o.status));

  const filtered = slotFilter === 'all'
    ? todayDeliveries
    : todayDeliveries.filter((o) => o.deliverySlot === slotFilter);

  const slotCounts = {
    all: todayDeliveries.length,
    morning: todayDeliveries.filter((o) => o.deliverySlot === 'morning').length,
    afternoon: todayDeliveries.filter((o) => o.deliverySlot === 'afternoon').length,
    evening: todayDeliveries.filter((o) => o.deliverySlot === 'evening').length,
  };

  const [expandedOrderId, setExpandedOrderId] = React.useState<string | null>(null);

  return (
    <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden animate-stagger-in">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border flex items-center justify-between bg-white">
        <div className="flex items-center gap-2">
          <Truck className="h-5 w-5 text-primary" />
          <h2 className="font-semibold text-sm">Giao hàng hôm nay</h2>
          <Badge variant="primary" size="sm">{todayDeliveries.length}</Badge>
        </div>
        <div className="flex items-center gap-2">
          {/* Slot filter */}
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-0.5">
            {(['all', 'morning', 'afternoon', 'evening'] as const).map((slot) => (
              <button
                key={slot}
                onClick={() => setSlotFilter(slot)}
                className={cn(
                  'px-2 py-1 text-xs font-medium rounded-md transition-colors',
                  slotFilter === slot
                    ? 'bg-white text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {slot === 'all' ? 'Tất cả' : slot === 'morning' ? 'Sáng' : slot === 'afternoon' ? 'Chiều' : 'Tối'}
                <span className="ml-1 opacity-60">{slotCounts[slot]}</span>
              </button>
            ))}
          </div>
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
          {filtered.length === 0 ? (
            <div className="py-10 text-center">
              <div className="h-12 w-12 mx-auto rounded-full bg-slate-100 flex items-center justify-center mb-3">
                <CheckCircle2 className="h-6 w-6 text-success" />
              </div>
              <p className="text-sm font-medium text-foreground">Không có đơn cần giao</p>
              <p className="text-xs text-muted-foreground mt-1">Tất cả đơn hàng đã được giao xong</p>
            </div>
          ) : (
            filtered.map((order) => (
              <div key={order.id}>
                <div
                  className="px-4 py-3 hover:bg-slate-50/80 transition-colors cursor-pointer"
                  onClick={() => setExpandedOrderId(expandedOrderId === order.id ? null : order.id)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-sm text-foreground truncate">{order.customerName}</span>
                        <span className="text-xs text-muted-foreground bg-slate-100 px-1.5 py-0.5 rounded font-mono">{order.code}</span>
                        <OrderStatusBadge status={order.status} />
                      </div>
                      <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="truncate">{order.customerAddress}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-1">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>
                            {order.deliverySlot === 'morning' ? 'Buổi sáng' : order.deliverySlot === 'afternoon' ? 'Buổi chiều' : 'Buổi tối'}
                          </span>
                        </div>
                        <span className="font-semibold text-sm text-foreground">{formatCurrencyFull(order.total)}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {order.status === 'pending' && (
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={(e) => { e.stopPropagation(); selectOrder(order.id); }}
                        >
                          Xác nhận
                        </Button>
                      )}
                      {order.status === 'confirmed' && (
                        <Button
                          size="sm"
                          variant="success"
                          onClick={(e) => { e.stopPropagation(); selectOrder(order.id); }}
                        >
                          Giao ngay
                        </Button>
                      )}
                      {order.status === 'delivering' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => { e.stopPropagation(); selectOrder(order.id); }}
                        >
                          Chi tiết
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Expanded items */}
                {expandedOrderId === order.id && (
                  <div className="px-4 pb-3 animate-fade-in">
                    <div className="bg-slate-50 rounded-lg p-3 space-y-2">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Danh sách hàng</p>
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between text-sm">
                          <span className="text-foreground">{item.productName}</span>
                          <span className="text-muted-foreground">
                            {item.quantity} {products.find((p) => p.id === item.productId)?.unit} × {formatCurrencyFull(item.unitPrice)}
                          </span>
                        </div>
                      ))}
                      {order.notes && (
                        <p className="text-xs text-muted-foreground pt-2 border-t border-border mt-2">
                          <span className="font-medium">Ghi chú:</span> {order.notes}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {filtered.length > 0 && (
        <div className="px-4 py-2.5 border-t border-border bg-slate-50/50">
          <button
            onClick={() => setShowQuickAdd(true)}
            className="text-xs text-primary font-medium hover:underline"
          >
            + Tạo đơn mới
          </button>
        </div>
      )}
    </div>
  );
}
