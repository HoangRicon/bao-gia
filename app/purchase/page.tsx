'use client';

import * as React from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { DataTable, Column } from '@/components/ui/DataTable';
import { FormModal } from '@/components/ui/FormModal';
import { FilterBar } from '@/components/ui/FilterBar';
import { useToast } from '@/components/ui/Toast';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { SearchableSelect } from '@/components/ui/SearchableSelect';
import { purchaseOrders as initialPurchaseOrders, suppliers, products, employees } from '@/data/mock-data';
import { formatCurrencyFull, cn } from '@/lib/utils';
import { Plus, Pencil, Trash2, PackagePlus } from 'lucide-react';
import type { PurchaseOrder, Supplier, Product, Employee, PurchaseOrderStatus } from '@/types';

type PurchaseOrderStatusKey = PurchaseOrderStatus;

const STATUS_OPTIONS = [
  { value: 'draft', label: 'Nháp' },
  { value: 'ordered', label: 'Đã đặt' },
  { value: 'partial', label: 'Nhận thiếu' },
  { value: 'received', label: 'Đã nhận' },
  { value: 'returned', label: 'Đã trả lại' },
];

interface LineItem {
  id: string;
  productId: string;
  productName: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

const todayStr = new Date().toISOString().split('T')[0];

function NewLineItemRow({
  item,
  onChange,
  onDelete,
}: {
  item: LineItem;
  onChange: (updated: LineItem) => void;
  onDelete: () => void;
}) {
  const productOptions = products.map((p) => ({
    value: p.id,
    label: `${p.name} (${p.code})`,
    description: `${formatCurrencyFull(p.costPrice || p.retailPrice)} / ${p.unit}`,
  }));

  const handleProductChange = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    const unitPrice = product.costPrice || product.retailPrice;
    const total = item.quantity * unitPrice;
    onChange({
      ...item,
      productId,
      productName: product.name,
      unit: product.unit,
      unitPrice,
      total,
    });
  };

  const handleQuantityChange = (quantity: number) => {
    const total = quantity * item.unitPrice;
    onChange({ ...item, quantity, total });
  };

  const handlePriceChange = (unitPrice: number) => {
    const total = item.quantity * unitPrice;
    onChange({ ...item, unitPrice, total });
  };

  return (
    <div className="flex items-center gap-2 py-2 px-1">
      <div className="flex-1 min-w-0">
        <SearchableSelect
          options={productOptions}
          value={item.productId}
          onChange={handleProductChange}
          placeholder="Chọn sản phẩm..."
          size="sm"
        />
      </div>
      <div className="w-20">
        <input
          type="number"
          value={item.quantity}
          onChange={(e) => handleQuantityChange(Number(e.target.value))}
          className="h-8 w-full rounded-[var(--radius)] border border-border bg-surface px-2 text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary/30"
          min={1}
        />
      </div>
      <div className="w-28">
        <input
          type="number"
          value={item.unitPrice}
          onChange={(e) => handlePriceChange(Number(e.target.value))}
          className="h-8 w-full rounded-[var(--radius)] border border-border bg-surface px-2 text-sm text-right focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>
      <div className="w-32 text-right">
        <span className="text-sm font-medium text-primary">
          {formatCurrencyFull(item.total)}
        </span>
      </div>
      <Button
        size="icon"
        variant="ghost"
        className="h-8 w-8 text-danger hover:text-danger shrink-0"
        onClick={onDelete}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}

function CreatePurchaseModal({
  open,
  onOpenChange,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: (po: PurchaseOrder) => void;
}) {
  const [supplierId, setSupplierId] = React.useState('');
  const [purchaseDate, setPurchaseDate] = React.useState(todayStr);
  const [invoiceNumber, setInvoiceNumber] = React.useState('');
  const [deliveryPerson, setDeliveryPerson] = React.useState('');
  const [deliveryPhone, setDeliveryPhone] = React.useState('');
  const [notes, setNotes] = React.useState('');
  const [lineItems, setLineItems] = React.useState<LineItem[]>([
    { id: '1', productId: '', productName: '', unit: '', quantity: 1, unitPrice: 0, total: 0 },
  ]);
  const [vatRate, setVatRate] = React.useState(8);
  const [discount, setDiscount] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const supplierOptions = suppliers.map((s) => ({
    value: s.id,
    label: s.name,
    description: s.phone,
  }));

  const subtotal = lineItems.reduce((sum, item) => sum + item.total, 0);
  const vatAmount = Math.round((subtotal * vatRate) / 100);
  const total = subtotal + vatAmount - discount;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!supplierId) errs.supplier = 'Vui lòng chọn nhà cung cấp';
    if (!purchaseDate) errs.date = 'Vui lòng chọn ngày nhập';
    const validItems = lineItems.filter((item) => item.productId && item.quantity > 0);
    if (validItems.length === 0) errs.items = 'Cần ít nhất 1 dòng sản phẩm';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleAddLine = () => {
    setLineItems((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        productId: '',
        productName: '',
        unit: '',
        quantity: 1,
        unitPrice: 0,
        total: 0,
      },
    ]);
  };

  const handleLineChange = (index: number, updated: LineItem) => {
    setLineItems((prev) => prev.map((item, i) => (i === index ? updated : item)));
  };

  const handleDeleteLine = (index: number) => {
    setLineItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setLoading(true);

    const supplier = suppliers.find((s) => s.id === supplierId);
    const nextNum = initialPurchaseOrders.length + 1;
    const dateCode = todayStr.replace(/-/g, '').slice(2);

    const newPO: PurchaseOrder = {
      id: `PO${String(nextNum).padStart(3, '0')}`,
      code: `PN-${dateCode}-${String(nextNum).padStart(3, '0')}`,
      supplierId,
      supplierName: supplier?.name || '',
      purchaseDate,
      warehouseId: 'WH001',
      warehouseName: 'Kho chính Q.Bình Tân',
      invoiceNumber: invoiceNumber || undefined,
      deliveryPerson: deliveryPerson || undefined,
      deliveryPhone: deliveryPhone || undefined,
      staffId: 'U001',
      staffName: 'Nguyễn Văn Minh',
      status: 'draft',
      subtotal,
      vatRate,
      vatAmount,
      discount,
      total,
      notes: notes || undefined,
      items: lineItems
        .filter((item) => item.productId && item.quantity > 0)
        .map((item, idx) => ({
          id: `PI-NEW-${idx}`,
          productId: item.productId,
          productName: item.productName,
          unit: item.unit,
          quantity: item.quantity,
          receivedQty: 0,
          unitPrice: item.unitPrice,
          total: item.total,
        })),
      createdAt: new Date().toISOString(),
    };

    setTimeout(() => {
      onCreated(newPO);
      setLoading(false);
      onOpenChange(false);
      resetForm();
    }, 300);
  };

  const resetForm = () => {
    setSupplierId('');
    setPurchaseDate(todayStr);
    setInvoiceNumber('');
    setDeliveryPerson('');
    setDeliveryPhone('');
    setNotes('');
    setLineItems([{ id: '1', productId: '', productName: '', unit: '', quantity: 1, unitPrice: 0, total: 0 }]);
    setVatRate(8);
    setDiscount(0);
    setErrors({});
  };

  React.useEffect(() => {
    if (open) resetForm();
  }, [open]);

  return (
    <FormModal
      open={open}
      onOpenChange={onOpenChange}
      title="Tạo phiếu nhập hàng"
      description="Nhập thông tin phiếu nhập hàng mới"
      size="2xl"
      loading={loading}
      onSubmit={handleSubmit}
      submitLabel="Tạo phiếu nhập"
    >
      <div className="space-y-6">
        {/* Top row: supplier + date */}
        <div className="grid grid-cols-2 gap-4">
          <SearchableSelect
            label="Nhà cung cấp *"
            options={supplierOptions}
            value={supplierId}
            onChange={setSupplierId}
            placeholder="Chọn nhà cung cấp..."
            error={errors.supplier}
          />
          <Input
            label="Ngày nhập *"
            type="date"
            value={purchaseDate}
            onChange={(e) => setPurchaseDate(e.target.value)}
            error={errors.date}
          />
        </div>

        {/* Second row: invoice + delivery info */}
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Số hóa đơn"
            value={invoiceNumber}
            onChange={(e) => setInvoiceNumber(e.target.value)}
            placeholder="HD001234"
          />
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-foreground">Người giao hàng</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={deliveryPerson}
                onChange={(e) => setDeliveryPerson(e.target.value)}
                placeholder="Tên người giao"
                className="h-10 w-full rounded-[var(--radius)] border border-border bg-surface px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <input
                type="text"
                value={deliveryPhone}
                onChange={(e) => setDeliveryPhone(e.target.value)}
                placeholder="SĐT"
                className="h-10 w-full rounded-[var(--radius)] border border-border bg-surface px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>
        </div>

        {/* Warehouse (fixed) */}
        <Input
          label="Kho nhập"
          value="Kho chính Q.Bình Tân"
          disabled
        />

        {/* Line items header */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">Danh sách hàng nhập</h3>
            {errors.items && <p className="text-xs text-danger">{errors.items}</p>}
          </div>

          {/* Table header */}
          <div className="flex items-center gap-2 px-1 text-xs font-medium text-muted-foreground uppercase tracking-wide bg-slate-50 rounded-[var(--radius)] py-2">
            <div className="flex-1">Sản phẩm</div>
            <div className="w-20 text-center">SL</div>
            <div className="w-28 text-right">Đơn giá</div>
            <div className="w-32 text-right">Thành tiền</div>
            <div className="w-8" />
          </div>

          {/* Line items */}
          <div className="border border-border rounded-[var(--radius-lg)] overflow-hidden">
            {lineItems.map((item, index) => (
              <NewLineItemRow
                key={item.id}
                item={item}
                onChange={(updated) => handleLineChange(index, updated)}
                onDelete={() => handleDeleteLine(index)}
              />
            ))}
          </div>

          {/* Add line button */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleAddLine}
            className="mt-2"
          >
            <Plus className="h-4 w-4" />
            Thêm dòng
          </Button>
        </div>

        {/* Totals section */}
        <div className="border-t border-border pt-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Tổng tiền hàng</span>
            <span className="font-medium">{formatCurrencyFull(subtotal)}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-muted-foreground shrink-0">Thuế VAT (%)</span>
              <input
                type="number"
                value={vatRate}
                onChange={(e) => setVatRate(Number(e.target.value))}
                className="h-8 w-20 rounded-[var(--radius)] border border-border bg-surface px-2 text-sm text-right focus:outline-none focus:ring-2 focus:ring-primary/30"
                min={0}
                max={100}
              />
            </div>
            <div className="flex items-center gap-2 text-sm min-w-0 ml-auto">
              <span className="text-muted-foreground shrink-0">Tiền VAT</span>
              <span className="font-medium w-36 text-right">{formatCurrencyFull(vatAmount)}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-muted-foreground shrink-0">Giảm giá (đ)</span>
              <input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
                className="h-8 w-32 rounded-[var(--radius)] border border-border bg-surface px-2 text-sm text-right focus:outline-none focus:ring-2 focus:ring-primary/30"
                min={0}
              />
            </div>
            <div className="ml-auto flex items-center gap-2">
              <span className="text-sm font-medium">Tổng cộng</span>
              <span className="text-lg font-bold text-primary">{formatCurrencyFull(total)}</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        <Textarea
          label="Ghi chú"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Nhập ghi chú nếu có..."
          rows={2}
        />
      </div>
    </FormModal>
  );
}

export default function PurchasePage() {
  const toast = useToast();
  const [purchaseOrders, setPurchaseOrders] = React.useState<PurchaseOrder[]>([...initialPurchaseOrders]);
  const [showModal, setShowModal] = React.useState(false);
  const [filters, setFilters] = React.useState({
    q: '',
    status: '',
  });

  const filterFields = [
    {
      key: 'status',
      label: 'Trạng thái',
      type: 'select' as const,
      placeholder: 'Tất cả trạng thái',
      options: STATUS_OPTIONS,
    },
  ];

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setFilters({ q: '', status: '' });
  };

  const handleCreated = (newPO: PurchaseOrder) => {
    setPurchaseOrders((prev) => [newPO, ...prev]);
    toast.success('Tạo phiếu nhập hàng thành công', `Mã phiếu: ${newPO.code}`);
  };

  const filteredData = React.useMemo(() => {
    return purchaseOrders.filter((po) => {
      const q = filters.q.toLowerCase();
      if (q) {
        const matchCode = po.code.toLowerCase().includes(q);
        const matchSupplier = po.supplierName.toLowerCase().includes(q);
        if (!matchCode && !matchSupplier) return false;
      }
      if (filters.status && po.status !== filters.status) return false;
      return true;
    });
  }, [purchaseOrders, filters]);

  const columns: Column<PurchaseOrder>[] = [
    {
      key: 'code',
      label: 'Số phiếu',
      sortable: true,
      render: (row) => (
        <span className="font-mono text-xs font-medium text-foreground">{row.code}</span>
      ),
    },
    {
      key: 'purchaseDate',
      label: 'Ngày nhập',
      sortable: true,
      render: (row) => (
        <span className="text-sm">{row.purchaseDate}</span>
      ),
    },
    {
      key: 'supplierName',
      label: 'Nhà cung cấp',
      sortable: true,
      render: (row) => (
        <span className="font-medium">{row.supplierName}</span>
      ),
    },
    {
      key: 'items',
      label: 'Số hàng',
      align: 'center',
      render: (row) => (
        <span className="text-sm">{row.items.length}</span>
      ),
    },
    {
      key: 'total',
      label: 'Tổng tiền',
      sortable: true,
      align: 'right',
      render: (row) => (
        <span className="font-semibold text-primary">{formatCurrencyFull(row.total)}</span>
      ),
    },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (row) => {
        const config: Record<PurchaseOrderStatus, { label: string; variant: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'muted' }> = {
          draft: { label: 'Nháp', variant: 'muted' },
          ordered: { label: 'Đã đặt', variant: 'info' },
          partial: { label: 'Nhận thiếu', variant: 'warning' },
          received: { label: 'Đã nhận', variant: 'success' },
          returned: { label: 'Đã trả', variant: 'danger' },
        };
        const c = config[row.status];
        return <Badge variant={c.variant} size="sm" dot>{c.label}</Badge>;
      },
    },
    {
      key: 'staffName',
      label: 'Người tạo',
      render: (row) => (
        <span className="text-sm text-muted-foreground">{row.staffName}</span>
      ),
    },
    {
      key: 'actions',
      label: '',
      align: 'right',
      width: '100px',
      render: () => (
        <div className="flex items-center justify-end gap-1">
          <Button size="icon" variant="ghost" className="h-8 w-8" title="Sửa">
            <Pencil className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="ghost" className="h-8 w-8 text-danger hover:text-danger" title="Xóa">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const totalAmount = filteredData.reduce((sum, po) => sum + po.total, 0);

  return (
    <div className="p-4 lg:p-6 space-y-4">
      <PageHeader
        title="Phiếu nhập hàng"
        subtitle={`Tổng: ${purchaseOrders.length} phiếu`}
        actions={
          <Button onClick={() => setShowModal(true)}>
            <PackagePlus className="h-4 w-4" />
            Tạo phiếu nhập
          </Button>
        }
      />

      {/* Filter Bar */}
      <FilterBar
        fields={filterFields}
        values={filters}
        onChange={handleFilterChange}
        onReset={handleReset}
        searchPlaceholder="Tìm số phiếu, nhà cung cấp..."
      />

      {/* Summary row */}
      <div className="flex items-center gap-4 flex-wrap">
        {STATUS_OPTIONS.map((opt) => {
          const count = purchaseOrders.filter((po) => po.status === opt.value).length;
          return (
            <div
              key={opt.value}
              className="flex items-center gap-1.5 text-sm"
            >
              <span className="text-muted-foreground">{opt.label}:</span>
              <span className="font-semibold">{count}</span>
            </div>
          );
        })}
        <div className="ml-auto flex items-center gap-1.5 text-sm">
          <span className="text-muted-foreground">Tổng tiền:</span>
          <span className="font-bold text-primary">{formatCurrencyFull(totalAmount)}</span>
        </div>
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={filteredData}
        emptyMessage="Không có phiếu nhập hàng nào"
        emptyDescription="Thử thay đổi bộ lọc hoặc tạo phiếu nhập mới"
        rowKey={(row) => row.id}
        onRowClick={(row) => {
          toast.info(`Đã chọn phiếu ${row.code}`);
        }}
      />

      {/* Create Modal */}
      <CreatePurchaseModal
        open={showModal}
        onOpenChange={setShowModal}
        onCreated={handleCreated}
      />
    </div>
  );
}
