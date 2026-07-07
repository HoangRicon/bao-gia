'use client';

import * as React from 'react';
import {
  X, Search, Plus, Minus, ChevronRight, ShoppingBag, MapPin, FileText
} from 'lucide-react';
import { cn, formatCurrencyFull } from '@/lib/utils';
import { customers, products } from '@/data/mock-data';
import { Button } from '@/components/ui/Button';
import { Badge, CustomerGroupBadge, ProductTypeBadge } from '@/components/ui/Badge';
import { useUIStore } from '@/stores/ui-store';
import type { OrderStatus, DeliverySlot } from '@/types';

type Step = 'customer' | 'products' | 'delivery' | 'confirm';

const STEPS: { key: Step; label: string }[] = [
  { key: 'customer', label: 'Khách hàng' },
  { key: 'products', label: 'Sản phẩm' },
  { key: 'delivery', label: 'Giao hàng' },
  { key: 'confirm', label: 'Xác nhận' },
];

interface CartItem {
  productId: string;
  productName: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export function QuickAddOrder() {
  const { showQuickAdd, setShowQuickAdd } = useUIStore();
  const [step, setStep] = React.useState<Step>('customer');
  const [searchCustomer, setSearchCustomer] = React.useState('');
  const [searchProduct, setSearchProduct] = React.useState('');
  const [selectedCustomerId, setSelectedCustomerId] = React.useState<string | null>(null);
  const [cart, setCart] = React.useState<CartItem[]>([]);
  const [deliveryDate, setDeliveryDate] = React.useState(new Date().toISOString().split('T')[0]);
  const [deliverySlot, setDeliverySlot] = React.useState<DeliverySlot>('morning');
  const [notes, setNotes] = React.useState('');

  const currentStepIndex = STEPS.findIndex((s) => s.key === step);

  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(searchCustomer.toLowerCase()) ||
    c.phone.includes(searchCustomer)
  );

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchProduct.toLowerCase())
  );

  const addToCart = (product: typeof products[0]) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id
            ? { ...i, quantity: i.quantity + 1, total: (i.quantity + 1) * i.unitPrice }
            : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          productName: product.name,
          unit: product.unit,
          quantity: 1,
          unitPrice: product.retailPrice,
          total: product.retailPrice,
        },
      ];
    });
  };

  const updateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.productId === productId
            ? { ...i, quantity: Math.max(0, i.quantity + delta), total: Math.max(0, i.quantity + delta) * i.unitPrice }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const subtotal = cart.reduce((sum, i) => sum + i.total, 0);

  const handleClose = () => {
    setShowQuickAdd(false);
    setStep('customer');
    setSelectedCustomerId(null);
    setCart([]);
    setSearchCustomer('');
    setSearchProduct('');
    setNotes('');
  };

  const handleSubmit = () => {
    handleClose();
  };

  if (!showQuickAdd) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm animate-fade-in"
        onClick={handleClose}
      />
      <div className="fixed inset-4 z-50 bg-surface rounded-[var(--radius-xl)] shadow-xl flex flex-col overflow-hidden animate-scale-in max-w-2xl mx-auto">
        {/* Header */}
        <div className="px-6 py-4 border-b border-border flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-lg font-semibold">Tạo đơn hàng mới</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Nhấn <strong>Esc</strong> để đóng
            </p>
          </div>
          <button
            onClick={handleClose}
            className="h-9 w-9 flex items-center justify-center rounded-lg hover:bg-accent transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Stepper */}
        <div className="px-6 py-3 border-b border-border bg-slate-50 shrink-0">
          <div className="flex items-center">
            {STEPS.map((s, i) => (
              <React.Fragment key={s.key}>
                <button
                  onClick={() => {
                    const idx = STEPS.findIndex((x) => x.key === s.key);
                    if (idx <= currentStepIndex) setStep(s.key);
                  }}
                  className={cn(
                    'flex items-center gap-2 text-sm font-medium transition-colors',
                    i <= currentStepIndex ? 'text-primary' : 'text-muted-foreground'
                  )}
                >
                  <div className={cn(
                    'h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                    i < currentStepIndex ? 'bg-primary text-white' :
                    i === currentStepIndex ? 'bg-primary text-white ring-4 ring-primary/20' :
                    'bg-slate-200 text-slate-500'
                  )}>
                    {i < currentStepIndex ? '✓' : i + 1}
                  </div>
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
                {i < STEPS.length - 1 && (
                  <div className={cn(
                    'flex-1 h-0.5 mx-3 mx:mx-4',
                    i < currentStepIndex ? 'bg-primary' : 'bg-slate-200'
                  )} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Step 1: Customer */}
          {step === 'customer' && (
            <div>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Tìm khách hàng (tên, SĐT, mã)..."
                  value={searchCustomer}
                  onChange={(e) => setSearchCustomer(e.target.value)}
                  className="h-10 w-full pl-9 pr-4 rounded-[var(--radius)] border border-border bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  autoFocus
                />
              </div>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {filteredCustomers.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setSelectedCustomerId(c.id);
                      setStep('products');
                    }}
                    className={cn(
                      'w-full text-left p-3 rounded-lg border transition-colors',
                      selectedCustomerId === c.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:bg-accent hover:border-primary/30'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{c.name}</span>
                          <CustomerGroupBadge group={c.customerGroup} />
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{c.phone}</p>
                        <p className="text-xs text-muted-foreground">{c.address}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </button>
                ))}
                {filteredCustomers.length === 0 && searchCustomer && (
                  <div className="text-center py-8">
                    <p className="text-sm text-muted-foreground">Không tìm thấy khách hàng</p>
                    <Button variant="outline" size="sm" className="mt-2">
                      Thêm khách hàng mới
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 2: Products */}
          {step === 'products' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium">
                  Khách: <span className="text-primary">{customers.find((c) => c.id === selectedCustomerId)?.name}</span>
                </p>
                {cart.length > 0 && (
                  <Badge variant="primary">{cart.length} sản phẩm</Badge>
                )}
              </div>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Tìm sản phẩm..."
                  value={searchProduct}
                  onChange={(e) => setSearchProduct(e.target.value)}
                  className="h-10 w-full pl-9 pr-4 rounded-[var(--radius)] border border-border bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  autoFocus
                />
              </div>

              {/* Cart preview */}
              {cart.length > 0 && (
                <div className="mb-4 p-3 bg-slate-50 rounded-lg space-y-2">
                  <p className="text-xs font-medium text-muted-foreground uppercase">Giỏ hàng</p>
                  {cart.map((item) => (
                    <div key={item.productId} className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">{item.productName}</p>
                        <p className="text-xs text-muted-foreground">{formatCurrencyFull(item.unitPrice)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQty(item.productId, -1)}
                          className="h-6 w-6 flex items-center justify-center rounded border border-border hover:bg-accent"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item.productId, 1)}
                          className="h-6 w-6 flex items-center justify-center rounded border border-border hover:bg-accent"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <span className="text-sm font-medium w-16 text-right">{formatCurrencyFull(item.total)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-2 max-h-72 overflow-y-auto">
                {filteredProducts.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => addToCart(p)}
                    className="w-full text-left p-3 rounded-lg border border-border hover:bg-accent hover:border-primary/30 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{p.name}</span>
                          <ProductTypeBadge type={p.productType} />
                        </div>
                        <p className="text-xs text-muted-foreground">{p.category} · {p.unit}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-primary">{formatCurrencyFull(p.retailPrice)}</p>
                        <p className="text-xs text-muted-foreground">/{p.unit}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Delivery */}
          {step === 'delivery' && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium block mb-2">Ngày giao</label>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="h-10 w-full px-3 rounded-[var(--radius)] border border-border bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <div>
                <label className="text-sm font-medium block mb-2">Buổi giao</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['morning', 'afternoon', 'evening'] as DeliverySlot[]).map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setDeliverySlot(slot)}
                      className={cn(
                        'h-10 rounded-[var(--radius)] border text-sm font-medium transition-colors',
                        deliverySlot === slot
                          ? 'border-primary bg-primary text-white'
                          : 'border-border hover:bg-accent'
                      )}
                    >
                      {slot === 'morning' ? 'Sáng (6-12h)' : slot === 'afternoon' ? 'Chiều (12-18h)' : 'Tối (18-22h)'}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium block mb-2">Ghi chú</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ghi chú đơn hàng (tùy chọn)..."
                  rows={3}
                  className="w-full px-3 py-2 rounded-[var(--radius)] border border-border bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                />
              </div>
            </div>
          )}

          {/* Step 4: Confirm */}
          {step === 'confirm' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg space-y-3">
                <div className="flex items-start gap-3">
                  <ShoppingBag className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Khách hàng</p>
                    <p className="text-sm text-muted-foreground">
                      {customers.find((c) => c.id === selectedCustomerId)?.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {customers.find((c) => c.id === selectedCustomerId)?.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Giao hàng</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(deliveryDate).toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {deliverySlot === 'morning' ? 'Buổi sáng (6-12h)' : deliverySlot === 'afternoon' ? 'Buổi chiều (12-18h)' : 'Buổi tối (18-22h)'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-border rounded-lg overflow-hidden">
                <div className="px-4 py-2 bg-slate-50 border-b border-border">
                  <p className="text-xs font-medium text-muted-foreground uppercase">Danh sách hàng ({cart.length})</p>
                </div>
                <div className="divide-y divide-border max-h-48 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.productId} className="px-4 py-2 flex justify-between text-sm">
                      <span>{item.productName}</span>
                      <span>{item.quantity} × {formatCurrencyFull(item.unitPrice)} = <strong>{formatCurrencyFull(item.total)}</strong></span>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-3 bg-slate-50 border-t border-border flex justify-between font-semibold">
                  <span>Tổng cộng</span>
                  <span className="text-primary">{formatCurrencyFull(subtotal)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border flex items-center justify-between bg-slate-50 shrink-0">
          <div>
            {step !== 'customer' && (
              <Button variant="ghost" onClick={() => {
                const idx = STEPS.findIndex((s) => s.key === step);
                setStep(STEPS[idx - 1].key);
              }}>
                ← Quay lại
              </Button>
            )}
          </div>
          <div className="flex items-center gap-3">
            {step === 'confirm' ? (
              <>
                <Button variant="outline" onClick={handleClose}>
                  Hủy
                </Button>
                <Button onClick={handleSubmit}>
                  <FileText className="h-4 w-4" />
                  Tạo đơn hàng
                </Button>
              </>
            ) : (
              <Button
                onClick={() => {
                  const idx = STEPS.findIndex((s) => s.key === step);
                  if (step === 'customer' && !selectedCustomerId) return;
                  if (step === 'products' && cart.length === 0) return;
                  setStep(STEPS[idx + 1].key);
                }}
                disabled={
                  (step === 'customer' && !selectedCustomerId) ||
                  (step === 'products' && cart.length === 0)
                }
              >
                Tiếp tục →
              </Button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
