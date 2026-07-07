'use client';

import * as React from 'react';
import { Download } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { getPurchaseSummary } from '@/data/mock-data';
import { cn } from '@/lib/utils';

interface PurchaseSummaryItem {
  productId: string;
  productName: string;
  unit: string;
  category: string;
  totalQty: number;
  receivedQty: number;
}

export default function PurchaseSummaryPage() {
  const today = new Date();
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 7);

  const toISO = (d: Date) => d.toISOString().split('T')[0];

  const [dateFrom, setDateFrom] = React.useState(toISO(sevenDaysAgo));
  const [dateTo, setDateTo] = React.useState(toISO(today));
  const [expandedCategories, setExpandedCategories] = React.useState<Set<string>>(new Set());

  const data = React.useMemo(() => getPurchaseSummary(dateFrom, dateTo), [dateFrom, dateTo]);

  const byCategory = React.useMemo(() => {
    return data.reduce((acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    }, {} as Record<string, PurchaseSummaryItem[]>);
  }, [data]);

  const totalProducts = data.length;
  const totalUnits = data.reduce((s, i) => s + i.totalQty, 0);
  const totalReceived = data.reduce((s, i) => s + i.receivedQty, 0);
  const totalNeeded = totalUnits - totalReceived;

  const toggleCategory = (cat: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  };

  const handleExport = () => {
    const lines = ['Sản phẩm, Danh mục, Tổng cần nhập, Đã nhập, Còn thiếu, Đơn vị'];
    data.forEach((item) => {
      lines.push(`${item.productName},${item.category},${item.totalQty},${item.receivedQty},${item.totalQty - item.receivedQty},${item.unit}`);
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tong-hop-nhap-hang-${dateFrom}-${dateTo}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <PageHeader
        title="Tổng hợp nhu cầu nhập hàng"
        subtitle="Tự động tổng hợp hàng cần nhập từ đơn hàng chưa giao"
        actions={
          <Button variant="outline" onClick={handleExport}>
            <Download className="h-4 w-4" />
            Xuất Excel
          </Button>
        }
      />

      {/* Date filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Từ ngày:</label>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="h-9 px-3 rounded-[var(--radius)] border border-border bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Đến ngày:</label>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="h-9 px-3 rounded-[var(--radius)] border border-border bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-surface border border-border rounded-[var(--radius-lg)] p-4">
          <p className="text-sm text-muted-foreground">Sản phẩm cần nhập</p>
          <p className="text-2xl font-bold text-foreground mt-1">{totalProducts}</p>
        </div>
        <div className="bg-surface border border-border rounded-[var(--radius-lg)] p-4">
          <p className="text-sm text-muted-foreground">Tổng số lượng</p>
          <p className="text-2xl font-bold text-foreground mt-1">{totalUnits.toLocaleString()}</p>
        </div>
        <div className="bg-surface border border-border rounded-[var(--radius-lg)] p-4">
          <p className="text-sm text-muted-foreground">Đã nhập</p>
          <p className="text-2xl font-bold text-success mt-1">{totalReceived.toLocaleString()}</p>
        </div>
        <div className="bg-surface border border-border rounded-[var(--radius-lg)] p-4">
          <p className="text-sm text-muted-foreground">Còn cần nhập</p>
          <p className={cn('text-2xl font-bold mt-1', totalNeeded > 0 ? 'text-amber-600' : 'text-success')}>
            {totalNeeded.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Category sections */}
      {Object.keys(byCategory).length === 0 ? (
        <div className="bg-surface border border-border rounded-[var(--radius-lg)] py-16 text-center">
          <p className="text-muted-foreground">Không có nhu cầu nhập hàng trong khoảng thời gian này.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {Object.entries(byCategory).map(([category, items]) => {
            const isExpanded = expandedCategories.has(category);
            const catTotal = items.reduce((s, i) => s + i.totalQty, 0);
            const catReceived = items.reduce((s, i) => s + i.receivedQty, 0);
            const catNeeded = catTotal - catReceived;

            return (
              <div key={category} className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden">
                {/* Category header */}
                <button
                  onClick={() => toggleCategory(category)}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'h-2 w-2 rounded-full transition-transform',
                      isExpanded ? 'rotate-90' : ''
                    )}>
                      <svg className="h-3 w-3 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="font-semibold text-sm">{category}</span>
                    <span className="text-xs text-muted-foreground bg-slate-100 px-2 py-0.5 rounded-full">
                      {items.length} sản phẩm
                    </span>
                  </div>
                  <div className="flex items-center gap-6 text-xs">
                    <span className="text-muted-foreground">
                      Cần: <span className="font-medium text-foreground">{catTotal.toLocaleString()}</span>
                    </span>
                    <span className="text-success">
                      Đã: <span className="font-medium">{catReceived.toLocaleString()}</span>
                    </span>
                    <span className={cn(
                      'font-medium',
                      catNeeded > 0 ? 'text-amber-600' : 'text-success'
                    )}>
                      Còn: {catNeeded.toLocaleString()}
                    </span>
                  </div>
                </button>

                {/* Table */}
                {isExpanded && (
                  <div className="border-t border-border">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-50 border-b border-border">
                          <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Sản phẩm</th>
                          <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Tổng cần nhập</th>
                          <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Đã nhập</th>
                          <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Còn thiếu</th>
                          <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Đơn vị</th>
                        </tr>
                      </thead>
                      <tbody>
                        {items.map((item, idx) => {
                          const needed = item.totalQty - item.receivedQty;
                          return (
                            <tr key={item.productId} className={cn(
                              'border-b border-border last:border-0',
                              idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'
                            )}>
                              <td className="px-4 py-2.5 font-medium">{item.productName}</td>
                              <td className="px-4 py-2.5 text-right">{item.totalQty.toLocaleString()}</td>
                              <td className="px-4 py-2.5 text-right text-success">{item.receivedQty.toLocaleString()}</td>
                              <td className={cn('px-4 py-2.5 text-right font-semibold', needed > 0 ? 'text-amber-600' : 'text-success')}>
                                {needed.toLocaleString()}
                              </td>
                              <td className="px-4 py-2.5 text-muted-foreground">{item.unit}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
