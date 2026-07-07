'use client';

import * as React from 'react';
import { Printer, FileText, X } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { DataTable, Column } from '@/components/ui/DataTable';
import { FilterBar } from '@/components/ui/FilterBar';
import { useToast } from '@/components/ui/Toast';
import { invoices } from '@/data/mock-data';
import { formatCurrencyFull } from '@/lib/utils';
import type { Invoice } from '@/data/mock-data';

export default function InvoicesPage() {
  const { toast } = useToast();
  const [selectedInvoice, setSelectedInvoice] = React.useState<Invoice | null>(null);
  const [filters, setFilters] = React.useState<Record<string, string>>({
    q: '',
    paymentMethod: '',
    dateFrom: '',
    dateTo: '',
  });

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setFilters({ q: '', paymentMethod: '', dateFrom: '', dateTo: '' });
  };

  const filteredData = React.useMemo(() => {
    return invoices.filter((inv) => {
      if (filters.q) {
        const q = filters.q.toLowerCase();
        if (
          !inv.code.toLowerCase().includes(q) &&
          !inv.orderId.toLowerCase().includes(q) &&
          !inv.customerName.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      if (filters.paymentMethod && filters.paymentMethod !== 'all' && inv.paymentMethod !== filters.paymentMethod) {
        return false;
      }
      if (filters.dateFrom && inv.issueDate < filters.dateFrom) return false;
      if (filters.dateTo && inv.issueDate > filters.dateTo) return false;
      return true;
    });
  }, [filters]);

  const handleViewInvoice = (inv: Invoice) => {
    setSelectedInvoice(inv);
  };

  const handlePrint = () => {
    if (!selectedInvoice) return;
    window.print();
  };

  const columns: Column<Invoice>[] = [
    {
      key: 'code',
      label: 'Số phiếu',
      sortable: true,
      render: (row) => <span className="font-mono text-xs font-medium">{row.code}</span>,
    },
    {
      key: 'issueDate',
      label: 'Ngày xuất',
      sortable: true,
      render: (row) => <span className="text-sm">{row.issueDate}</span>,
    },
    {
      key: 'orderId',
      label: 'Mã đơn',
      render: (row) => <span className="font-mono text-xs text-muted-foreground">{row.orderId}</span>,
    },
    {
      key: 'customerName',
      label: 'Khách hàng',
      sortable: true,
      render: (row) => <span className="font-medium">{row.customerName}</span>,
    },
    {
      key: 'total',
      label: 'Tổng tiền',
      sortable: true,
      align: 'right',
      render: (row) => <span className="font-semibold">{formatCurrencyFull(row.total)}</span>,
    },
    {
      key: 'paymentMethod',
      label: 'Thanh toán',
      render: (row) => (
        <Badge
          variant={
            row.paymentMethod === 'cash' ? 'success' : row.paymentMethod === 'transfer' ? 'info' : 'warning'
          }
          size="sm"
        >
          {row.paymentMethod === 'cash' ? 'Tiền mặt' : row.paymentMethod === 'transfer' ? 'Chuyển khoản' : 'Công nợ'}
        </Badge>
      ),
    },
    {
      key: 'paymentStatus',
      label: 'Trạng thái',
      render: (row) => (
        <Badge
          variant={row.paymentStatus === 'paid' ? 'success' : row.paymentStatus === 'partial' ? 'warning' : 'danger'}
          size="sm"
          dot
        >
          {row.paymentStatus === 'paid' ? 'Đã thanh toán' : row.paymentStatus === 'partial' ? 'Một phần' : 'Chưa thanh toán'}
        </Badge>
      ),
    },
    {
      key: 'actions',
      label: '',
      align: 'right',
      width: '100px',
      render: (row) => (
        <Button size="sm" variant="ghost" onClick={() => handleViewInvoice(row)}>
          <FileText className="h-4 w-4 mr-1" />
          Xem
        </Button>
      ),
    },
  ];

  const filterFields = [
    {
      key: 'paymentMethod',
      label: 'Thanh toán',
      type: 'select' as const,
      placeholder: 'Tất cả',
      options: [
        { value: 'cash', label: 'Tiền mặt' },
        { value: 'transfer', label: 'Chuyển khoản' },
        { value: 'debt', label: 'Công nợ' },
      ],
    },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <PageHeader
        title="Phiếu bán hàng"
        subtitle={`Tổng: ${invoices.length} phiếu`}
        actions={
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4" />
            In phiếu đã chọn
          </Button>
        }
      />

      <FilterBar
        fields={filterFields}
        values={filters}
        onChange={handleFilterChange}
        onReset={handleReset}
        searchPlaceholder="Tìm số phiếu, mã đơn, khách hàng..."
      />

      <DataTable
        columns={columns}
        data={filteredData}
        emptyMessage="Không có phiếu bán hàng"
        emptyDescription="Thử thay đổi bộ lọc hoặc tạo đơn hàng mới."
        rowKey={(row) => row.id}
      />

      {/* Invoice Print Preview Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="relative w-full max-w-2xl bg-white rounded-[var(--radius-lg)] shadow-2xl max-h-[95vh] overflow-auto">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-white border-b border-border px-6 py-4 flex items-center justify-between">
              <h2 className="font-semibold text-foreground">Xem phiếu bán hàng</h2>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" onClick={handlePrint}>
                  <Printer className="h-4 w-4 mr-1" />
                  In
                </Button>
                <Button size="icon" variant="ghost" onClick={() => setSelectedInvoice(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Invoice Content */}
            <div className="p-6 print:p-0" id="invoice-print">
              <div className="border border-slate-300 rounded-md p-6 bg-white font-serif text-sm">
                {/* Company Header */}
                <div className="text-center border-b border-slate-300 pb-3 mb-3">
                  <h1 className="font-bold text-base uppercase tracking-wide">Công ty TNHH Thực Phẩm Sạch</h1>
                  <p className="text-xs text-slate-600 mt-0.5">123 Nguyễn Trãi, Quận 1, TP. Hồ Chí Minh</p>
                  <p className="text-xs text-slate-600">MST: 0123456789 | Tel: 02838123456</p>
                </div>

                {/* Title */}
                <div className="text-center border-b border-slate-300 pb-2 mb-3">
                  <h2 className="font-bold text-base uppercase">Phiếu Bán Hàng</h2>
                </div>

                {/* Invoice Info */}
                <div className="mb-4 text-xs space-y-0.5">
                  <div className="flex">
                    <span className="w-24 shrink-0 font-semibold">Số phiếu:</span>
                    <span className="font-mono">{selectedInvoice.code}</span>
                  </div>
                  <div className="flex">
                    <span className="w-24 shrink-0 font-semibold">Ngày xuất:</span>
                    <span>{selectedInvoice.issueDate}</span>
                  </div>
                  <div className="flex">
                    <span className="w-24 shrink-0 font-semibold">Khách hàng:</span>
                    <span>{selectedInvoice.customerName}</span>
                  </div>
                  <div className="flex">
                    <span className="w-24 shrink-0 font-semibold">Địa chỉ:</span>
                    <span>{selectedInvoice.customerAddress}</span>
                  </div>
                  <div className="flex">
                    <span className="w-24 shrink-0 font-semibold">Nhân viên:</span>
                    <span>{selectedInvoice.staffName}</span>
                  </div>
                </div>

                {/* Items Table */}
                <table className="w-full text-xs border border-slate-300 mb-3">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-300">
                      <th className="border-r border-slate-300 px-2 py-1.5 text-left font-semibold w-8">#</th>
                      <th className="border-r border-slate-300 px-2 py-1.5 text-left font-semibold">Tên hàng</th>
                      <th className="border-r border-slate-300 px-2 py-1.5 text-center font-semibold w-12">SL</th>
                      <th className="border-r border-slate-300 px-2 py-1.5 text-right font-semibold w-24">Đơn giá</th>
                      <th className="px-2 py-1.5 text-right font-semibold w-24">Thành tiền</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedInvoice.items.map((item, idx) => (
                      <tr key={item.id} className="border-b border-slate-200 last:border-0">
                        <td className="border-r border-slate-200 px-2 py-1.5 text-center text-slate-500">{idx + 1}</td>
                        <td className="border-r border-slate-200 px-2 py-1.5">{item.productName}</td>
                        <td className="border-r border-slate-200 px-2 py-1.5 text-center">{item.quantity}</td>
                        <td className="border-r border-slate-200 px-2 py-1.5 text-right">{formatCurrencyFull(item.unitPrice)}</td>
                        <td className="px-2 py-1.5 text-right font-medium">{formatCurrencyFull(item.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Totals */}
                <div className="flex justify-end mb-3">
                  <div className="w-64 text-xs space-y-1">
                    <div className="flex justify-between">
                      <span>Tổng tiền:</span>
                      <span>{formatCurrencyFull(selectedInvoice.subtotal)}</span>
                    </div>
                    {selectedInvoice.discount > 0 && (
                      <div className="flex justify-between text-success">
                        <span>Giảm giá:</span>
                        <span>-{formatCurrencyFull(selectedInvoice.discount)}</span>
                      </div>
                    )}
                    {selectedInvoice.vatAmount > 0 && (
                      <div className="flex justify-between">
                        <span>Thuế VAT {selectedInvoice.vatRate}%:</span>
                        <span>{formatCurrencyFull(selectedInvoice.vatAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-bold text-base border-t border-slate-300 pt-1 mt-1">
                      <span>TỔNG CỘNG:</span>
                      <span>{formatCurrencyFull(selectedInvoice.total)}</span>
                    </div>
                  </div>
                </div>

                {/* Payment & Notes */}
                <div className="border-t border-slate-300 pt-3 mb-4">
                  <div className="text-xs space-y-1 mb-3">
                    <div className="flex">
                      <span className="w-28 shrink-0 font-semibold">Hình thức TT:</span>
                      <span>
                        {selectedInvoice.paymentMethod === 'cash' ? 'Tiền mặt' :
                         selectedInvoice.paymentMethod === 'transfer' ? 'Chuyển khoản' : 'Công nợ'}
                      </span>
                    </div>
                    {selectedInvoice.notes && (
                      <div className="flex">
                        <span className="w-28 shrink-0 font-semibold">Ghi chú:</span>
                        <span className="italic text-slate-600">{selectedInvoice.notes}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Signatures */}
                <div className="flex justify-between text-xs pt-2 border-t border-slate-300">
                  <div className="text-center">
                    <p className="font-semibold mb-8">Người nhận hàng</p>
                    <p className="text-slate-500">(Ký & ghi rõ họ tên)</p>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold mb-8">Người giao hàng</p>
                    <p className="text-slate-500">(Ký & ghi rõ họ tên)</p>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold mb-8">Thủ kho</p>
                    <p className="text-slate-500">(Ký & ghi rõ họ tên)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Print styles */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #invoice-print, #invoice-print * { visibility: visible; }
          #invoice-print {
            position: fixed; left: 0; top: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
