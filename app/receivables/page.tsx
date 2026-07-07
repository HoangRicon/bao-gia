'use client';

import * as React from 'react';
import { Wallet } from 'lucide-react';
import { cn, formatCurrencyFull, formatDate } from '@/lib/utils';
import { receivables, orders } from '@/data/mock-data';
import { StatCard } from '@/components/ui/StatCard';
import { DebtStatusBadge, PaymentStatusBadge } from '@/components/ui/Badge';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { DataTable, Column } from '@/components/ui/DataTable';
import { useUIStore } from '@/stores/ui-store';
import type { Receivable } from '@/types';

export default function ReceivablesPage() {
  const { setShowCollectModal } = useUIStore();
  const [expandedKey, setExpandedKey] = React.useState<string | null>(null);

  // Stats
  const totalReceivable = receivables.reduce((sum, r) => sum + r.totalOutstanding, 0);
  const overdueTotal = receivables.filter((r) => r.status === 'overdue').reduce((sum, r) => sum + r.totalOutstanding, 0);
  const warningTotal = receivables.filter((r) => r.status === 'warning').reduce((sum, r) => sum + r.totalOutstanding, 0);
  const paidTotal = receivables.filter((r) => r.totalOutstanding === 0).reduce((sum, r) => sum + r.totalPaid, 0);
  const overdueCount = receivables.filter((r) => r.status === 'overdue').length;

  const getCustomerOrders = (customerId: string) => {
    return orders
      .filter((o) => o.customerId === customerId && o.status === 'delivered')
      .map((o) => ({
        code: o.code,
        date: o.orderDate,
        total: o.total,
        paid: o.paymentStatus === 'paid' ? o.total : o.paymentStatus === 'partial' ? o.total * 0.5 : 0,
        status: o.paymentStatus,
      }))
      .sort((a, b) => b.date.localeCompare(a.date));
  };

  const columns: Column<Receivable>[] = [
    {
      key: 'customerName',
      label: 'Khách hàng',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-medium text-sm">{row.customerName}</p>
          <p className="text-xs text-muted-foreground">{row.customerPhone}</p>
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
      render: (row) => <DebtStatusBadge status={row.status} days={row.overdueDays} />,
    },
    {
      key: 'invoiceCount',
      label: 'Đơn hàng',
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
          ) : row.lastOrderDate ? (
            <div>
              <p>Đơn: {formatDate(row.lastOrderDate)}</p>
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
            onClick={(e) => { e.stopPropagation(); setShowCollectModal(true, row.customerId); }}
          >
            Thu tiền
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
        title="Công nợ phải thu"
        subtitle={`${receivables.length} khách hàng · ${overdueCount} quá hạn`}
      />

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Tổng phải thu"
          value={formatCurrencyFull(totalReceivable)}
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

      {/* Table */}
      <DataTable
        columns={columns}
        data={receivables}
        expandable
        expandedKey={expandedKey}
        onRowClick={(row) => {
          setExpandedKey(expandedKey === row.id ? null : row.id);
        }}
        rowKey={(row) => row.id}
        emptyMessage="Không có công nợ nào"
        renderExpandedRow={(row) => {
          const history = getCustomerOrders(row.customerId);
          if (history.length === 0) {
            return (
              <div className="px-4 py-6 text-center">
                <p className="text-sm text-muted-foreground">Không có lịch sử đơn hàng</p>
              </div>
            );
          }
          return (
            <div className="px-4 py-4 space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Lịch sử đơn hàng</p>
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
                          <PaymentStatusBadge status={h.status} />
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
    </div>
  );
}
