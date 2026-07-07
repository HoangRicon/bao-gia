'use client';

import * as React from 'react';
import { X, Banknote, CreditCard, Building } from 'lucide-react';
import { cn, formatCurrencyFull } from '@/lib/utils';
import { customers, receivables } from '@/data/mock-data';
import { Button } from '@/components/ui/Button';
import { useUIStore } from '@/stores/ui-store';
import type { PaymentMethod } from '@/types';

export function CollectDebtModal() {
  const { showCollectModal, selectedCustomerId, setShowCollectModal } = useUIStore();
  const [amount, setAmount] = React.useState('');
  const [method, setMethod] = React.useState<PaymentMethod>('cash');
  const [notes, setNotes] = React.useState('');
  const [success, setSuccess] = React.useState(false);

  const customer = customers.find((c) => c.id === selectedCustomerId);
  const receivable = receivables.find((r) => r.customerId === selectedCustomerId);

  React.useEffect(() => {
    if (showCollectModal && receivable) {
      setAmount(formatCurrencyFull(receivable.totalOutstanding).replace('₫', '').trim());
    }
  }, [showCollectModal, receivable]);

  const handleClose = () => {
    setShowCollectModal(false);
    setAmount('');
    setMethod('cash');
    setNotes('');
    setSuccess(false);
  };

  const handleSubmit = () => {
    setSuccess(true);
    setTimeout(handleClose, 2000);
  };

  if (!showCollectModal) return null;

  if (success) {
    return (
      <>
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm animate-fade-in" />
        <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-sm bg-surface rounded-[var(--radius-xl)] shadow-xl animate-scale-in p-8 text-center">
          <div className="h-16 w-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-4">
            <svg className="h-8 w-8 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-foreground">Thu tiền thành công!</h3>
          <p className="text-sm text-muted-foreground mt-1">Đã ghi nhận thanh toán</p>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm animate-fade-in" onClick={handleClose} />
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-sm bg-surface rounded-[var(--radius-xl)] shadow-xl animate-scale-in">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Thu tiền</h2>
          <button
            onClick={handleClose}
            className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-accent transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 pb-6 space-y-4">
          {customer && receivable && (
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="font-medium text-sm">{customer.name}</p>
              <p className="text-xs text-muted-foreground">{customer.phone}</p>
              <div className="flex justify-between mt-2 pt-2 border-t border-border">
                <span className="text-xs text-muted-foreground">Còn nợ</span>
                <span className="text-sm font-bold text-danger">{formatCurrencyFull(receivable.totalOutstanding)}</span>
              </div>
            </div>
          )}

          <div>
            <label className="text-sm font-medium block mb-2">Số tiền thu</label>
            <input
              type="text"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="h-12 w-full px-4 rounded-[var(--radius)] border border-border bg-surface text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary/30 text-right"
            />
          </div>

          <div>
            <label className="text-sm font-medium block mb-2">Hình thức thanh toán</label>
            <div className="grid grid-cols-3 gap-2">
              {([
                { key: 'cash' as PaymentMethod, label: 'Tiền mặt', icon: Banknote },
                { key: 'transfer' as PaymentMethod, label: 'Chuyển khoản', icon: Building },
                { key: 'debt' as PaymentMethod, label: 'UNC', icon: CreditCard },
              ]).map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setMethod(key)}
                  className={cn(
                    'h-12 flex flex-col items-center justify-center gap-1 rounded-[var(--radius)] border text-xs font-medium transition-colors',
                    method === key
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border hover:bg-accent'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium block mb-2">Ghi chú (tùy chọn)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ghi chú phiếu thu..."
              rows={2}
              className="w-full px-3 py-2 rounded-[var(--radius)] border border-border bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 flex gap-3">
          <Button variant="outline" className="flex-1" onClick={handleClose}>
            Hủy
          </Button>
          <Button className="flex-1" onClick={handleSubmit} disabled={!amount}>
            Xác nhận thu
          </Button>
        </div>
      </div>
    </>
  );
}
