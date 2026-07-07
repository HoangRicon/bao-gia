'use client';

import * as React from 'react';
import { Wallet } from 'lucide-react';
import { cn, formatCurrencyFull, formatDate } from '@/lib/utils';
import { payables, purchaseOrders } from '@/data/mock-data';
import { StatCard } from '@/components/ui/StatCard';
import { Badge } from '@/components/ui/Badge';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { DataTable, Column } from '@/components/ui/DataTable';
import { useToast } from '@/components/ui/Toast';
import type { Payable, PayableDebtStatus } from '@/types';

function PayableStatusBadge({ status, days }: { status: PayableDebtStatus; days: number }) {
  const config: Record<PayableDebtStatus, { label: string; variant: 'success' | 'warning' | 'danger' | 'muted' | 'info' | 'default' | 'primary' }> = {
    normal: { label: days === 0 ? 'Đã thanh toán' : 'Bình thường', variant: 'success' },
    warning: { label: 'Sắp đến hạn', variant: 'warning' },
    overdue: { label: 'Quá hạn', variant: 'danger' },
    locked: { label: 'Khóa nợ', variant: 'muted' },
  };
  const { label, variant } = config[status];
  return <Badge variant={variant} dot size="sm">{label}</Badge>;
}

interface PaymentModalProps {
  payable: Payable;
  onClose: () => void;
  onSuccess: () => void;
}

function PaymentModal({ payable, onClose, onSuccess }: PaymentModalProps) {
  const { success } = useToast();
  const [amount, setAmount] = React.useState(String(payable.totalOutstanding));
  const [date, setDate] = React.useState(new Date().toISOString().split('T')[0]);
  const [method, setMethod] = React.useState<'cash' | 'transfer'>('cash');
  const [notes, setNotes] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    success(
      'Thanh toán thành công',
      `Đã chi ${formatCurrencyFull(Number(amount))} cho ${payable.supplierName}`
    );
    setSubmitting(false);
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div
        className="bg-surface rounded-xl border border-border shadow-xl w-full max-w-md mx-4 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Chi tiền thanh toán</h3>
          <button onClick={onClose} className="h-7 w-7 flex items-center justify-center rounded hover:bg-accent transition-colors text-muted-foreground">
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
            <div>
              <p className="text-sm font-medium text-foreground">{payable.supplierName}</p>
              <p className="text-xs text-muted-foreground">{payable.supplierPhone}</p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1">Số tiền thanh toán</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              placeholder="Nhập số tiền"
              required
              min={1}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Còn nợ: <span className="text-danger font-medium">{formatCurrencyFull(payable.totalOutstanding)}</span>
            </p>
          </div>

          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1">Ngày thanh toán</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">Phương thức thanh toán</label>
            <div className="flex gap-2">
              {(['cash', 'transfer'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMethod(m)}
                  className={cn(
                    'flex-1 h-9 rounded-lg border text-sm font-medium transition-colors',
                    method === m
                      ? 'bg-primary/10 border-primary text-primary'
                      : 'bg-background border-border text-muted-foreground hover:bg-accent'
                  )}
                >
                  {m === 'cash' ? 'Tiền mặt' : 'Chuyển khoản'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1">Ghi chú</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
              rows={2}
              placeholder="Thêm ghi chú (không bắt buộc)"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
              Hủy
            </Button>
            <Button type="submit" variant="success" className="flex-1" disabled={submitting}>
              {submitting ? 'Đang xử lý...' : 'Xác nhận chi tiền'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function PayablesPage() {
  const [expandedKey, setExpandedKey] = React.useState<string | null>(null);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<string>('all');
  const [selectedPayable, setSelectedPayable] = React.useState<Payable | null>(null);

  const statusOptions = [
    { value: 'all', label: 'Tất cả' },
    { value: 'normal', label: 'Bình thường' },
    { value: 'warning', label: 'Sắp đến hạn' },
    { value: 'overdue', label: 'Quá hạn' },
    { value: 'paid', label: 'Đã thanh toán' },
  ];

  const filteredPayables = React.useMemo(() => {
    return payables.filter((p) => {
      const matchesSearch =
        searchQuery === '' ||
        p.supplierName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.supplierPhone.includes(searchQuery);

      if (statusFilter === 'all') return matchesSearch;
      if (statusFilter === 'paid') return matchesSearch && p.totalOutstanding === 0;
      return matchesSearch && p.status === statusFilter;
    });
  }, [searchQuery, statusFilter]);

  const totalPayable = payables.reduce((sum, p) => sum + p.totalOutstanding, 0);
  const overdueTotal = payables.filter((p) => p.status === 'overdue').reduce((sum, p) => sum + p.totalOutstanding, 0);
  const warningTotal = payables.filter((p) => p.status === 'warning').reduce((sum, p) => sum + p.totalOutstanding, 0);
  const paidTotal = payables.filter((p) => p.totalOutstanding === 0).reduce((sum, p) => sum + p.totalPaid, 0);
  const overdueCount = payables.filter((p) => p.status === 'overdue').length;

  const getSupplierOrders = (supplierId: string) => {
    return purchaseOrders
      .filter((po) => po.supplierId === supplierId)
      .map((po) => ({
        code: po.code,
        date: po.purchaseDate,
        total: po.total,
        paid: po.status === 'received' ? po.total : po.status === 'partial' ? po.total * 0.5 : 0,
        status: po.status,
      }))
      .sort((a, b) => b.date.localeCompare(a.date));
  };

  const columns: Column<Payable>[] = [
    {
      key: 'supplierName',
      label: 'Nhà cung cấp',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-medium text-sm">{row.supplierName}</p>
          <p className="text-xs text-muted-foreground">{row.supplierPhone}</p>
        </div>
      ),
    },
    {
      key: 'totalBilled',
      label: 'Tổng phát sinh',
      sortable: true,
      align: 'right',
      render: (row) => (
        <span className="text-sm">{formatCurrencyFull(row.totalBilled)}</span>
      ),
    },
    {
      key: 'totalPaid',
      label: 'Đã thanh toán',
      sortable: true,
      align: 'right',
      render: (row) => (
        <span className="text-sm text-success">{formatCurrencyFull(row.totalPaid)}</span>
      ),
    },
    {
      key: 'totalOutstanding',
      label: 'Còn nợ',
      sortable: true,
      align: 'right',
      render: (row) => (
        <div className="flex flex-col items-end gap-0.5">
          <span className={cn(
            'font-semibold text-sm',
            row.totalOutstanding === 0 ? 'text-success' : 'text-danger'
          )}>
            {formatCurrencyFull(row.totalOutstanding)}
          </span>
          {row.overdueDays > 0 && (
            <span className="text-xs text-danger">Quá hạn {row.overdueDays} ngày</span>
          )}
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (row) => <PayableStatusBadge status={row.status} days={row.overdueDays} />,
    },
    {
      key: 'invoiceCount',
      label: 'Đơn nhập',
      align: 'center',
      render: (row) => (
        <span className="text-xs text-muted-foreground bg-slate-100 px-2 py-0.5 rounded-full">
          {row.invoiceCount} đơn
        </span>
      ),
    },
    {
      key: 'lastActivity',
      label: 'Cập nhật cuối',
      render: (row) => (
        <div className="text-xs text-muted-foreground">
          {row.lastPaymentDate ? (
            <div>
              <p className="text-success">Thanh toán: {formatDate(row.lastPaymentDate)}</p>
            </div>
          ) : row.lastPurchaseDate ? (
            <div>
              <p>Nhập hàng: {formatDate(row.lastPurchaseDate)}</p>
            </div>
          ) : '—'}
        </div>
      ),
    },
    {
      key: 'actions',
      label: '',
      width: '110px',
      align: 'right',
      render: (row) => (
        row.totalOutstanding > 0 ? (
          <Button
            size="sm"
            variant="success"
            onClick={(e) => { e.stopPropagation(); setSelectedPayable(row); }}
          >
            Chi tiền
          </Button>
        ) : (
          <Button size="sm" variant="outline" disabled>
            Đã thanh toán
          </Button>
        )
      ),
    },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <PageHeader
        title="Công nợ phải trả"
        subtitle={`${payables.length} nhà cung cấp · ${overdueCount} quá hạn`}
      />

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Tổng phải trả"
          value={formatCurrencyFull(totalPayable)}
          icon={Wallet}
          iconColor="text-primary"
        />
        <StatCard
          label="Quá hạn"
          value={formatCurrencyFull(overdueTotal)}
          icon={Wallet}
          iconColor="text-danger"
          className={cn(overdueTotal > 0 && 'border-danger/30')}
        />
        <StatCard
          label="Sắp đến hạn"
          value={formatCurrencyFull(warningTotal)}
          icon={Wallet}
          iconColor="text-warning"
        />
        <StatCard
          label="Đã thanh toán"
          value={formatCurrencyFull(paidTotal)}
          icon={Wallet}
          iconColor="text-success"
        />
      </div>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo tên hoặc số điện thoại nhà cung cấp..."
            className="w-full h-10 pl-10 pr-4 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">🔍</span>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 px-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary cursor-pointer"
        >
          {statusOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={filteredPayables}
        expandable
        expandedKey={expandedKey}
        onRowClick={(row) => {
          setExpandedKey(expandedKey === row.id ? null : row.id);
        }}
        rowKey={(row) => row.id}
        emptyMessage="Không có công nợ nào"
        renderExpandedRow={(row) => {
          const history = getSupplierOrders(row.supplierId);
          if (history.length === 0) {
            return (
              <div className="px-4 py-6 text-center">
                <p className="text-sm text-muted-foreground">Không có lịch sử đơn nhập</p>
              </div>
            );
          }
          return (
            <div className="px-4 py-4 space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Lịch sử đơn nhập</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Mã đơn</th>
                      <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Ngày</th>
                      <th className="text-right py-2 px-3 text-xs font-medium text-muted-foreground">Tổng tiền</th>
                      <th className="text-right py-2 px-3 text-xs font-medium text-muted-foreground">Đã trả</th>
                      <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((h) => (
                      <tr key={h.code} className="border-b border-border/50 last:border-0">
                        <td className="py-2 px-3 font-mono text-xs">{h.code}</td>
                        <td className="py-2 px-3 text-muted-foreground">{formatDate(h.date)}</td>
                        <td className="py-2 px-3 text-right font-medium">{formatCurrencyFull(h.total)}</td>
                        <td className="py-2 px-3 text-right text-success">{formatCurrencyFull(h.paid)}</td>
                        <td className="py-2 px-3">
                          <Badge
                            variant={
                              h.status === 'received' ? 'success' :
                              h.status === 'partial' ? 'warning' :
                              h.status === 'ordered' ? 'info' :
                              h.status === 'returned' ? 'danger' : 'muted'
                            }
                            size="sm"
                          >
                            {
                              h.status === 'received' ? 'Đã nhận' :
                              h.status === 'partial' ? 'Nhận một phần' :
                              h.status === 'ordered' ? 'Đã đặt' :
                              h.status === 'returned' ? 'Trả lại' : 'Nháp'
                            }
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        }}
      />

      {/* Payment modal */}
      {selectedPayable && (
        <PaymentModal
          payable={selectedPayable}
          onClose={() => setSelectedPayable(null)}
          onSuccess={() => {}}
        />
      )}
    </div>
  );
}
