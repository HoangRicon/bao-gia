'use client';

import * as React from 'react';
import { Wallet, ChevronDown, ChevronUp, Phone, Clock } from 'lucide-react';
import { cn, formatCurrencyFull } from '@/lib/utils';
import { Badge, DebtStatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { receivables } from '@/data/mock-data';
import { useUIStore } from '@/stores/ui-store';

export function ReceivablesPanel() {
  const [expanded, setExpanded] = React.useState(true);
  const [filter, setFilter] = React.useState<'all' | 'overdue' | 'warning'>('all');
  const { setShowCollectModal } = useUIStore();

  const outstanding = receivables.filter((r) => r.totalOutstanding > 0);
  const filtered = filter === 'all'
    ? outstanding
    : outstanding.filter((r) => (filter === 'overdue' ? r.status === 'overdue' : r.status === 'warning'));

  const totalOutstanding = filtered.reduce((sum, r) => sum + r.totalOutstanding, 0);

  const overdueCount = outstanding.filter((r) => r.status === 'overdue').length;

  return (
    <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden animate-stagger-in">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between bg-white">
        <div className="flex items-center gap-2">
          <Wallet className="h-5 w-5 text-amber-500" />
          <h2 className="font-semibold text-sm">Thu công nợ</h2>
          <Badge variant={overdueCount > 0 ? 'danger' : 'default'} size="sm">{outstanding.length}</Badge>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-0.5">
            {(['all', 'overdue', 'warning'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  'px-2 py-1 text-xs font-medium rounded-md transition-colors',
                  filter === f
                    ? 'bg-white text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {f === 'all' ? 'Tất cả' : f === 'overdue' ? 'Quá hạn' : 'Sắp hạn'}
                {f === 'overdue' && overdueCount > 0 && <span className="ml-1 text-danger">({overdueCount})</span>}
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

      {/* Total bar */}
      <div className="px-4 py-2.5 bg-amber-50 border-b border-border">
        <div className="flex items-center justify-between">
          <span className="text-xs text-amber-700 font-medium">Tổng công nợ phải thu</span>
          <span className="text-sm font-bold text-amber-800">{formatCurrencyFull(outstanding.reduce((s, r) => s + r.totalOutstanding, 0))}</span>
        </div>
      </div>

      {expanded && (
        <div className="divide-y divide-border max-h-80 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="py-8 text-center">
              <div className="h-10 w-10 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-2">
                <svg className="h-5 w-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-foreground">Không có công nợ</p>
              <p className="text-xs text-muted-foreground mt-1">Tất cả khách hàng đã thanh toán</p>
            </div>
          ) : (
            filtered.map((r) => (
              <div key={r.id} className="px-4 py-3 hover:bg-slate-50/80 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-sm text-foreground truncate">{r.customerName}</span>
                      <DebtStatusBadge status={r.status} days={r.overdueDays} />
                    </div>
                    <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                      <Phone className="h-3 w-3 shrink-0" />
                      <span>{r.customerPhone}</span>
                    </div>
                    {r.overdueDays > 0 && (
                      <div className="flex items-center gap-1 mt-0.5 text-xs text-danger">
                        <Clock className="h-3 w-3" />
                        <span>Quá hạn {r.overdueDays} ngày</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className={cn(
                      'font-semibold text-sm',
                      r.status === 'overdue' ? 'text-danger' : r.status === 'warning' ? 'text-warning' : 'text-foreground'
                    )}>
                      {formatCurrencyFull(r.totalOutstanding)}
                    </span>
                    <Button
                      size="sm"
                      variant="success"
                      onClick={() => setShowCollectModal(true, r.customerId)}
                    >
                      Thu tiền
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {filtered.length > 0 && (
        <div className="px-4 py-2.5 border-t border-border bg-slate-50/50">
          <p className="text-xs text-muted-foreground">
            {filtered.length} khách hàng có công nợ
          </p>
        </div>
      )}
    </div>
  );
}
