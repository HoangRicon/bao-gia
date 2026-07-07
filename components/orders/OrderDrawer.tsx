'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {
  X, MapPin, Phone, Clock, FileText, Printer, Copy,
  ChevronRight, CheckCircle2, Truck, Package
} from 'lucide-react';
import { cn, formatCurrencyFull, formatDate, formatTime } from '@/lib/utils';
import { orders, products, customers } from '@/data/mock-data';
import { Button } from '@/components/ui/Button';
import { Badge, OrderStatusBadge, CustomerGroupBadge } from '@/components/ui/Badge';
import { useUIStore } from '@/stores/ui-store';
import type { OrderStatus } from '@/types';

const STATUS_STEPS: { status: OrderStatus; label: string; icon: React.ElementType }[] = [
  { status: 'pending', label: 'Chờ xác nhận', icon: Clock },
  { status: 'confirmed', label: 'Đã xác nhận', icon: CheckCircle2 },
  { status: 'delivering', label: 'Đang giao', icon: Truck },
  { status: 'delivered', label: 'Đã giao', icon: Package },
];

export function OrderDrawer() {
  const { selectedOrderId, selectOrder } = useUIStore();
  const order = orders.find((o) => o.id === selectedOrderId);

  if (!order) return null;

  const customer = customers.find((c) => c.id === order.customerId);

  const currentStepIndex = STATUS_STEPS.findIndex((s) => s.status === order.status);

  const updateStatus = (newStatus: OrderStatus) => {
    const idx = orders.findIndex((o) => o.id === order.id);
    if (idx !== -1) {
      (orders[idx] as any).status = newStatus;
    }
    selectOrder(null);
  };

  return (
    <DialogPrimitive.Root open={!!selectedOrderId} onOpenChange={(open) => !open && selectOrder(null)}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm animate-fade-in" />
        <DialogPrimitive.Content
          className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-surface shadow-xl animate-slide-in-right flex flex-col"
        >
          {/* Header */}
          <div className="px-5 py-4 border-b border-border flex items-center justify-between shrink-0">
            <div>
              <DialogPrimitive.Title className="text-lg font-semibold text-foreground">
                {order.code}
              </DialogPrimitive.Title>
              <p className="text-xs text-muted-foreground mt-0.5">
                Tạo lúc {formatTime(order.createdAt)} · {formatDate(order.orderDate)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button size="icon" variant="ghost" title="Copy đơn">
                <Copy className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" title="In đơn">
                <Printer className="h-4 w-4" />
              </Button>
              <DialogPrimitive.Close className="h-9 w-9 flex items-center justify-center rounded-lg hover:bg-accent transition-colors">
                <X className="h-5 w-5" />
              </DialogPrimitive.Close>
            </div>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {/* Status timeline */}
            <div className="px-5 py-4 border-b border-border">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">Trạng thái đơn hàng</p>
              <div className="flex items-center">
                {STATUS_STEPS.map((step, i) => {
                  const isCompleted = i <= currentStepIndex;
                  const isCurrent = i === currentStepIndex;
                  const Icon = step.icon;
                  return (
                    <React.Fragment key={step.status}>
                      <div className="flex flex-col items-center">
                        <div
                          className={cn(
                            'h-8 w-8 rounded-full flex items-center justify-center transition-colors',
                            isCompleted ? 'bg-primary text-white' : 'bg-slate-200 text-slate-400',
                            isCurrent && 'ring-4 ring-primary/20'
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className={cn(
                          'text-[10px] mt-1 text-center whitespace-nowrap',
                          isCompleted ? 'text-primary font-medium' : 'text-slate-400'
                        )}>
                          {step.label}
                        </span>
                      </div>
                      {i < STATUS_STEPS.length - 1 && (
                        <div className={cn(
                          'flex-1 h-0.5 mx-1',
                          i < currentStepIndex ? 'bg-primary' : 'bg-slate-200'
                        )} />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Customer info */}
            <div className="px-5 py-4 border-b border-border">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">Khách hàng</p>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-foreground">{order.customerName}</span>
                    {customer && <CustomerGroupBadge group={customer.customerGroup} />}
                  </div>
                  <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                    <Phone className="h-3 w-3 shrink-0" />
                    <span>{order.customerPhone}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span className="truncate">{order.customerAddress}</span>
                  </div>
                </div>
                <OrderStatusBadge status={order.status} />
              </div>
            </div>

            {/* Items */}
            <div className="px-5 py-4 border-b border-border">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">Danh sách hàng</p>
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-foreground">{item.productName}</span>
                        {item.prepared && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-success shrink-0" />
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {item.quantity} {products.find((p) => p.id === item.productId)?.unit} × {formatCurrencyFull(item.unitPrice)}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-foreground shrink-0 ml-3">
                      {formatCurrencyFull(item.total)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="mt-4 pt-3 border-t border-border space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tổng tiền hàng</span>
                  <span>{formatCurrencyFull(order.subtotal)}</span>
                </div>
                {order.discount && order.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Chiết khấu {order.discountType === 'percent' ? `(${order.discount}%)` : ''}</span>
                    <span className="text-success">-{formatCurrencyFull(order.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-semibold pt-1.5 border-t border-border">
                  <span>Tổng thanh toán</span>
                  <span className="text-primary">{formatCurrencyFull(order.total)}</span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground pt-1">
                  <span>Hình thức thanh toán</span>
                  <span className="capitalize">
                    {order.paymentMethod === 'cash' ? 'Tiền mặt' : order.paymentMethod === 'transfer' ? 'Chuyển khoản' : 'Công nợ'}
                  </span>
                </div>
              </div>
            </div>

            {/* Delivery info */}
            <div className="px-5 py-4 border-b border-border">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">Giao hàng</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">Ngày giao</p>
                  <p className="text-sm font-medium">{formatDate(order.deliveryDate)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Buổi</p>
                  <p className="text-sm font-medium">
                    {order.deliverySlot === 'morning' ? 'Buổi sáng' : order.deliverySlot === 'afternoon' ? 'Buổi chiều' : 'Buổi tối'}
                  </p>
                </div>
                {order.deliveryStaffName && (
                  <div className="col-span-2">
                    <p className="text-xs text-muted-foreground">Nhân viên giao</p>
                    <p className="text-sm font-medium">{order.deliveryStaffName}</p>
                  </div>
                )}
              </div>
              {order.notes && (
                <div className="mt-3 p-3 bg-amber-50 rounded-lg">
                  <p className="text-xs font-medium text-amber-700">Ghi chú</p>
                  <p className="text-xs text-amber-600 mt-1">{order.notes}</p>
                </div>
              )}
            </div>
          </div>

          {/* Footer actions */}
          <div className="px-5 py-4 border-t border-border bg-slate-50 shrink-0 space-y-2">
            {order.status === 'pending' && (
              <Button
                className="w-full"
                onClick={() => updateStatus('confirmed')}
              >
                Xác nhận đơn hàng
              </Button>
            )}
            {order.status === 'confirmed' && (
              <Button
                className="w-full"
                variant="success"
                onClick={() => updateStatus('delivering')}
              >
                Bắt đầu giao hàng
              </Button>
            )}
            {order.status === 'delivering' && (
              <Button
                className="w-full"
                variant="success"
                onClick={() => updateStatus('delivered')}
              >
                Xác nhận đã giao
              </Button>
            )}
            {(order.status === 'pending' || order.status === 'confirmed') && (
              <Button
                className="w-full"
                variant="outline"
              >
                <Printer className="h-4 w-4" />
                Xuất phiếu bán hàng
              </Button>
            )}
            {order.status === 'delivered' && (
              <Button
                className="w-full"
                variant="outline"
              >
                <FileText className="h-4 w-4" />
                Xem phiếu bán hàng
              </Button>
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
