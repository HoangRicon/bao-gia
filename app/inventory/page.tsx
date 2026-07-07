'use client';

import * as React from 'react';
import { Plus, Minus } from 'lucide-react';
import { cn, formatCurrencyFull } from '@/lib/utils';
import { inventory } from '@/data/mock-data';
import { Badge, AlertBadge, ProductTypeBadge } from '@/components/ui/Badge';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { DataTable, Column } from '@/components/ui/DataTable';
import { FormModal } from '@/components/ui/FormModal';
import { Select, SelectValue, SelectTrigger, SelectContent, SelectItem } from '@/components/ui/Select';
import { useToast } from '@/components/ui/Toast';
import type { InventoryItem } from '@/types';

type StockTab = 'all' | 'fresh' | 'stored';
type AdjustmentType = 'nhap_bu' | 'hao_hut' | 'kem_ke';

const TABS: { key: StockTab; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 'fresh', label: 'Hàng tươi' },
  { key: 'stored', label: 'Hàng lưu kho' },
];

export default function InventoryPage() {
  const { success } = useToast();
  const [activeTab, setActiveTab] = React.useState<StockTab>('all');
  const [alertFilter, setAlertFilter] = React.useState('all');
  const [showAdjustment, setShowAdjustment] = React.useState(false);
  const [adjustItem, setAdjustItem] = React.useState<InventoryItem | null>(null);
  const [adjustForm, setAdjustForm] = React.useState({
    type: 'nhap_bu' as AdjustmentType,
    quantity: '',
    reason: '',
  });

  const tabCounts = React.useMemo(() => ({
    all: inventory.length,
    fresh: inventory.filter((i) => i.productType === 'fresh').length,
    stored: inventory.filter((i) => i.productType === 'stored').length,
  }), []);

  const filtered = React.useMemo(() => {
    return inventory.filter((item) => {
      if (activeTab !== 'all' && item.productType !== activeTab) return false;
      if (alertFilter !== 'all' && item.alertStatus !== alertFilter) return false;
      return true;
    });
  }, [activeTab, alertFilter]);

  const lowStockCount = inventory.filter((i) => i.alertStatus === 'low_stock' || i.alertStatus === 'out_of_stock').length;

  const openAdjustment = (item: InventoryItem) => {
    setAdjustItem(item);
    setAdjustForm({ type: 'nhap_bu', quantity: '', reason: '' });
    setShowAdjustment(true);
  };

  const handleAdjust = () => {
    if (!adjustItem || !adjustForm.quantity || !adjustForm.reason) return;
    const qty = parseInt(adjustForm.quantity);
    const typeLabel = adjustForm.type === 'nhap_bu' ? 'Nhập bù' : adjustForm.type === 'hao_hut' ? 'Hao hụt' : 'Kiểm kê';
    setShowAdjustment(false);
    success('Đã điều chỉnh', `${typeLabel} ${adjustForm.quantity} ${adjustItem.unit} cho ${adjustItem.productName}`);
    setAdjustItem(null);
  };

  const columns: Column<InventoryItem>[] = [
    {
      key: 'productName',
      label: 'Sản phẩm',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-medium text-sm">{row.productName}</p>
          <p className="text-xs text-muted-foreground">{row.productCode}</p>
        </div>
      ),
    },
    {
      key: 'category',
      label: 'Danh mục',
      render: (row) => (
        <Badge variant="muted" size="sm">{row.category}</Badge>
      ),
    },
    {
      key: 'productType',
      label: 'Loại',
      render: (row) => <ProductTypeBadge type={row.productType} />,
    },
    {
      key: 'location',
      label: 'Vị trí',
      render: (row) => (
        <span className="text-xs text-muted-foreground">{row.location || '—'}</span>
      ),
    },
    {
      key: 'openingStock',
      label: 'Tồn đầu',
      align: 'right',
      render: (row) => (
        <span className="text-sm text-muted-foreground">{row.openingStock} {row.unit}</span>
      ),
    },
    {
      key: 'totalImport',
      label: 'Nhập',
      align: 'right',
      render: (row) => (
        <span className="text-sm text-success font-medium">+{row.totalImport}</span>
      ),
    },
    {
      key: 'totalExport',
      label: 'Xuất',
      align: 'right',
      render: (row) => (
        <span className="text-sm text-danger">-{row.totalExport}</span>
      ),
    },
    {
      key: 'closingStock',
      label: 'Tồn kho',
      sortable: true,
      align: 'right',
      render: (row) => (
        <div className="flex flex-col items-end gap-1">
          <span className={cn(
            'font-semibold',
            row.alertStatus === 'out_of_stock' ? 'text-danger' :
            row.alertStatus === 'low_stock' ? 'text-warning' : 'text-foreground'
          )}>
            {row.closingStock} {row.unit}
          </span>
          {/* Stock level bar */}
          <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={cn(
                'h-full rounded-full transition-all',
                row.alertStatus === 'out_of_stock' ? 'bg-danger' :
                row.alertStatus === 'low_stock' ? 'bg-warning' :
                row.alertStatus === 'overstock' ? 'bg-muted-foreground' : 'bg-success'
              )}
              style={{
                width: `${Math.min(100, Math.round((row.closingStock / (row.minStock * 2)) * 100))}%`,
              }}
            />
          </div>
        </div>
      ),
    },
    {
      key: 'minStock',
      label: 'Tối thiểu',
      align: 'right',
      render: (row) => (
        <span className="text-xs text-muted-foreground">{row.minStock} {row.unit}</span>
      ),
    },
    {
      key: 'avgCost',
      label: 'Giá vốn',
      align: 'right',
      render: (row) => (
        <span className="text-sm text-muted-foreground">{row.avgCost ? formatCurrencyFull(row.avgCost) : '—'}</span>
      ),
    },
    {
      key: 'alertStatus',
      label: 'Cảnh báo',
      render: (row) => <AlertBadge type={row.alertStatus} />,
    },
    {
      key: 'actions',
      label: '',
      width: '100px',
      align: 'right',
      render: (row) => (
        <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); openAdjustment(row); }}>
          Điều chỉnh
        </Button>
      ),
    },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <PageHeader
        title="Quản lý kho"
        subtitle={`${filtered.length} sản phẩm · ${lowStockCount} cảnh báo`}
      />

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex items-center justify-between -mb-px">
          <div className="flex items-center gap-1 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  'px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap',
                  activeTab === tab.key
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                )}
              >
                {tab.label}
                <span className={cn(
                  'ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold',
                  activeTab === tab.key
                    ? 'bg-primary/10 text-primary'
                    : 'bg-slate-100 text-muted-foreground'
                )}>
                  {tabCounts[tab.key]}
                </span>
              </button>
            ))}
          </div>

          {/* Alert filter */}
          <div className="shrink-0">
            <Select value={alertFilter} onValueChange={setAlertFilter}>
              <SelectTrigger className="h-9 text-xs w-auto min-w-[140px]">
                <SelectValue placeholder="Lọc theo cảnh báo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả trạng thái</SelectItem>
                <SelectItem value="normal">Bình thường</SelectItem>
                <SelectItem value="low_stock">Sắp hết</SelectItem>
                <SelectItem value="out_of_stock">Hết hàng</SelectItem>
                <SelectItem value="overstock">Quá tồn</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={filtered}
        rowKey={(row) => row.id}
        emptyMessage="Không có sản phẩm nào"
      />

      {/* Adjustment modal */}
      <FormModal
        open={showAdjustment}
        onOpenChange={setShowAdjustment}
        title="Điều chỉnh tồn kho"
        description={adjustItem ? `${adjustItem.productName} · Hiện tại: ${adjustItem.closingStock} ${adjustItem.unit}` : ''}
        size="sm"
        submitLabel="Xác nhận"
        onSubmit={handleAdjust}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Loại điều chỉnh</label>
            <div className="grid grid-cols-3 gap-2">
              {([
                { key: 'nhap_bu', label: 'Nhập bù', icon: Plus, color: 'text-success' },
                { key: 'hao_hut', label: 'Hao hụt', icon: Minus, color: 'text-danger' },
                { key: 'kem_ke', label: 'Kiểm kê', icon: Minus, color: 'text-warning' },
              ] as const).map(({ key, label, icon: Icon, color }) => (
                <button
                  key={key}
                  onClick={() => setAdjustForm((p) => ({ ...p, type: key }))}
                  className={cn(
                    'h-12 flex flex-col items-center justify-center gap-1 rounded-[var(--radius)] border text-xs font-medium transition-colors',
                    adjustForm.type === key
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:bg-accent'
                  )}
                >
                  <Icon className={cn('h-4 w-4', color)} />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground block mb-1.5">Số lượng</label>
            <input
              type="number"
              min="1"
              value={adjustForm.quantity}
              onChange={(e) => setAdjustForm((p) => ({ ...p, quantity: e.target.value }))}
              placeholder="Nhập số lượng điều chỉnh"
              className="h-10 w-full rounded-[var(--radius)] border border-border bg-surface px-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground block mb-1.5">Lý do / Ghi chú</label>
            <textarea
              value={adjustForm.reason}
              onChange={(e) => setAdjustForm((p) => ({ ...p, reason: e.target.value }))}
              placeholder="VD: Kiểm kê định kỳ, hàng hỏng, nhập bù cho đơn..."
              rows={3}
              className="w-full rounded-[var(--radius)] border border-border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
            />
          </div>
        </div>
      </FormModal>
    </div>
  );
}
