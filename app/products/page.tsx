'use client';

import * as React from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { DataTable, Column } from '@/components/ui/DataTable';
import { PageHeader } from '@/components/ui/PageHeader';
import { FilterBar } from '@/components/ui/FilterBar';
import { FormModal, ConfirmDialog } from '@/components/ui/FormModal';
import { useToast } from '@/components/ui/Toast';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { SearchableSelect } from '@/components/ui/SearchableSelect';
import { products as initialProducts } from '@/data/mock-data';
import type { Product, ProductType } from '@/types';
import { formatCurrencyFull } from '@/lib/utils';

interface ProductFormData {
  code: string;
  name: string;
  category: string;
  productType: ProductType;
  unit: string;
  retailPrice: number;
  wholesalePrice: number;
  costPrice: number;
  minStock: number;
  barcode: string;
  notes: string;
  status: 'active' | 'inactive';
}

const emptyFormData: ProductFormData = {
  code: '',
  name: '',
  category: '',
  productType: 'stored',
  unit: '',
  retailPrice: 0,
  wholesalePrice: 0,
  costPrice: 0,
  minStock: 0,
  barcode: '',
  notes: '',
  status: 'active',
};

const productTypeOptions = [
  { value: 'fresh', label: 'Hàng tươi' },
  { value: 'stored', label: 'Hàng lưu kho' },
];

export default function ProductsPage() {
  const toast = useToast();

  const [productList, setProductList] = React.useState<Product[]>(initialProducts);
  const [filters, setFilters] = React.useState({ q: '', type: '', category: '', status: '' });
  const [showModal, setShowModal] = React.useState(false);
  const [editingProduct, setEditingProduct] = React.useState<Product | null>(null);
  const [showDelete, setShowDelete] = React.useState(false);
  const [deletingProduct, setDeletingProduct] = React.useState<Product | null>(null);
  const [formData, setFormData] = React.useState<ProductFormData>(emptyFormData);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [loading, setLoading] = React.useState(false);

  const uniqueCategories = React.useMemo(() => {
    const cats = Array.from(new Set(productList.map((p) => p.category)));
    return cats.map((c) => ({ value: c, label: c }));
  }, [productList]);

  const freshCount = productList.filter((p) => p.productType === 'fresh').length;
  const storedCount = productList.filter((p) => p.productType === 'stored').length;

  const filtered = productList.filter((p) => {
    if (filters.q) {
      const q = filters.q.toLowerCase();
      const match =
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        (p.barcode && p.barcode.includes(q));
      if (!match) return false;
    }
    if (filters.type && p.productType !== filters.type) return false;
    if (filters.category && p.category !== filters.category) return false;
    if (filters.status && p.status !== filters.status) return false;
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const paginatedData = filtered.slice((page - 1) * pageSize, page * pageSize);

  React.useEffect(() => {
    setPage(1);
  }, [filters]);

  const generateNextCode = () => {
    const maxCode = productList.reduce((max, p) => {
      const num = parseInt(p.code.replace('SP', ''), 10);
      return isNaN(num) ? max : Math.max(max, num);
    }, 0);
    return `SP${String(maxCode + 1).padStart(3, '0')}`;
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setFormData({ ...emptyFormData, code: generateNextCode() });
    setShowModal(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      code: product.code,
      name: product.name,
      category: product.category,
      productType: product.productType,
      unit: product.unit,
      retailPrice: product.retailPrice,
      wholesalePrice: product.wholesalePrice || 0,
      costPrice: product.costPrice || 0,
      minStock: product.minStock || 0,
      barcode: product.barcode || '',
      notes: '',
      status: product.status,
    });
    setShowModal(true);
  };

  const handleDelete = (product: Product) => {
    setDeletingProduct(product);
    setShowDelete(true);
  };

  const confirmDelete = () => {
    if (!deletingProduct) return;
    setProductList((prev) => prev.filter((p) => p.id !== deletingProduct.id));
    toast.success('Xóa sản phẩm', `Đã xóa sản phẩm "${deletingProduct.name}"`);
    setShowDelete(false);
    setDeletingProduct(null);
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      toast.error('Lỗi', 'Vui lòng nhập tên sản phẩm');
      return;
    }
    if (!formData.category.trim()) {
      toast.error('Lỗi', 'Vui lòng chọn nhóm sản phẩm');
      return;
    }
    if (!formData.unit.trim()) {
      toast.error('Lỗi', 'Vui lòng nhập đơn vị tính');
      return;
    }
    if (formData.retailPrice <= 0) {
      toast.error('Lỗi', 'Vui lòng nhập giá bán lẻ lớn hơn 0');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      if (editingProduct) {
        setProductList((prev) =>
          prev.map((p) =>
            p.id === editingProduct.id
              ? {
                  ...p,
                  code: formData.code,
                  name: formData.name,
                  category: formData.category,
                  productType: formData.productType,
                  unit: formData.unit,
                  retailPrice: formData.retailPrice,
                  wholesalePrice: formData.wholesalePrice || undefined,
                  costPrice: formData.costPrice || undefined,
                  minStock: formData.minStock || undefined,
                  barcode: formData.barcode || undefined,
                  status: formData.status,
                }
              : p
          )
        );
        toast.success('Cập nhật sản phẩm', `Đã cập nhật "${formData.name}"`);
      } else {
        const newId = `P${String(productList.length + 1).padStart(3, '0')}`;
        const newProduct: Product = {
          id: newId,
          code: formData.code,
          name: formData.name,
          category: formData.category,
          productType: formData.productType,
          unit: formData.unit,
          retailPrice: formData.retailPrice,
          wholesalePrice: formData.wholesalePrice || undefined,
          costPrice: formData.costPrice || undefined,
          minStock: formData.minStock || undefined,
          barcode: formData.barcode || undefined,
          status: formData.status,
          createdAt: new Date().toISOString(),
        };
        setProductList((prev) => [...prev, newProduct]);
        toast.success('Thêm sản phẩm', `Đã thêm "${formData.name}"`);
      }
      setLoading(false);
      setShowModal(false);
    }, 500);
  };

  const handleResetFilters = () => {
    setFilters({ q: '', type: '', category: '', status: '' });
  };

  const columns: Column<Product>[] = [
    {
      key: 'code',
      label: 'Mã hàng',
      sortable: true,
      width: '100px',
      render: (row) => <span className="font-mono text-xs">{row.code}</span>,
    },
    {
      key: 'name',
      label: 'Tên sản phẩm',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-medium">{row.name}</p>
          {row.barcode && <p className="text-xs text-muted-foreground font-mono">{row.barcode}</p>}
        </div>
      ),
    },
    {
      key: 'category',
      label: 'Nhóm',
      sortable: true,
      render: (row) => (
        <Badge variant="default" size="sm">
          {row.category}
        </Badge>
      ),
    },
    {
      key: 'productType',
      label: 'Loại',
      render: (row) => (
        <Badge variant={row.productType === 'fresh' ? 'info' : 'default'} size="sm">
          {row.productType === 'fresh' ? 'Hàng tươi' : 'Hàng lưu kho'}
        </Badge>
      ),
    },
    {
      key: 'unit',
      label: 'ĐVT',
      render: (row) => <span className="text-sm">{row.unit}</span>,
    },
    {
      key: 'retailPrice',
      label: 'Giá lẻ',
      sortable: true,
      align: 'right',
      render: (row) => <span className="font-medium">{formatCurrencyFull(row.retailPrice)}</span>,
    },
    {
      key: 'wholesalePrice',
      label: 'Giá sỉ',
      sortable: true,
      align: 'right',
      render: (row) => (
        <span className="text-muted-foreground">
          {row.wholesalePrice ? formatCurrencyFull(row.wholesalePrice) : '-'}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (row) => (
        <Badge variant={row.status === 'active' ? 'success' : 'muted'} size="sm" dot>
          {row.status === 'active' ? 'Hoạt động' : 'Ngừng'}
        </Badge>
      ),
    },
    {
      key: 'actions',
      label: '',
      align: 'right',
      width: '100px',
      render: (row) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8"
            onClick={() => handleEdit(row)}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 text-danger"
            onClick={() => handleDelete(row)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        title="Sản phẩm"
        subtitle={`Tổng: ${productList.length} | Tươi: ${freshCount} | Lưu kho: ${storedCount}`}
        actions={<Button onClick={handleAdd}>+ Thêm sản phẩm</Button>}
      />

      <FilterBar
        fields={[
          {
            key: 'type',
            label: 'Loại',
            type: 'select',
            placeholder: 'Tất cả loại',
            options: [
              { value: 'fresh', label: 'Hàng tươi' },
              { value: 'stored', label: 'Hàng lưu kho' },
            ],
          },
          {
            key: 'category',
            label: 'Nhóm',
            type: 'select',
            placeholder: 'Tất cả nhóm',
            options: uniqueCategories,
          },
          {
            key: 'status',
            label: 'Trạng thái',
            type: 'select',
            placeholder: 'Tất cả trạng thái',
            options: [
              { value: 'active', label: 'Hoạt động' },
              { value: 'inactive', label: 'Ngừng' },
            ],
          },
        ]}
        values={filters}
        onChange={(key, value) => setFilters((prev) => ({ ...prev, [key]: value }))}
        onReset={handleResetFilters}
        searchPlaceholder="Tìm tên, mã, barcode..."
      />

      <DataTable
        columns={columns}
        data={paginatedData}
        loading={loading}
        page={page}
        pageSize={pageSize}
        total={total}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setPage(1);
        }}
        emptyMessage="Không có sản phẩm nào"
        emptyDescription="Thử thay đổi bộ lọc hoặc thêm sản phẩm mới"
      />

      <FormModal
        open={showModal}
        onOpenChange={setShowModal}
        title={editingProduct ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}
        description={editingProduct ? 'Cập nhật thông tin sản phẩm' : 'Điền thông tin sản phẩm mới'}
        size="lg"
        onSubmit={handleSubmit}
        submitLabel={editingProduct ? 'Cập nhật' : 'Thêm mới'}
        loading={loading}
      >
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Mã hàng"
            value={formData.code}
            onChange={(e) => setFormData((prev) => ({ ...prev, code: e.target.value }))}
            placeholder="SP001"
          />
          <div /> {/* Spacer */}
          <div className="col-span-2">
            <Input
              label="Tên sản phẩm *"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Nhập tên sản phẩm"
            />
          </div>
          <SearchableSelect
            label="Nhóm *"
            options={uniqueCategories}
            value={formData.category}
            onChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
            placeholder="Chọn nhóm"
          />
          <SearchableSelect
            label="Loại sản phẩm *"
            options={productTypeOptions}
            value={formData.productType}
            onChange={(value) =>
              setFormData((prev) => ({ ...prev, productType: value as ProductType }))
            }
            placeholder="Chọn loại"
          />
          <Input
            label="Đơn vị tính *"
            value={formData.unit}
            onChange={(e) => setFormData((prev) => ({ ...prev, unit: e.target.value }))}
            placeholder="kg, chai, gói..."
          />
          <Input
            label="Barcode"
            value={formData.barcode}
            onChange={(e) => setFormData((prev) => ({ ...prev, barcode: e.target.value }))}
            placeholder="8934567890123"
          />
          <Input
            label="Giá bán lẻ *"
            type="number"
            value={formData.retailPrice || ''}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, retailPrice: parseInt(e.target.value) || 0 }))
            }
            placeholder="0"
          />
          <Input
            label="Giá bán sỉ"
            type="number"
            value={formData.wholesalePrice || ''}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, wholesalePrice: parseInt(e.target.value) || 0 }))
            }
            placeholder="0"
          />
          <Input
            label="Giá vốn"
            type="number"
            value={formData.costPrice || ''}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, costPrice: parseInt(e.target.value) || 0 }))
            }
            placeholder="0"
          />
          <Input
            label="Tồn kho tối thiểu"
            type="number"
            value={formData.minStock || ''}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, minStock: parseInt(e.target.value) || 0 }))
            }
            placeholder="0"
          />
          <div className="flex items-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.status === 'active'}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    status: e.target.checked ? 'active' : 'inactive',
                  }))
                }
                className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
              />
              <span className="text-sm text-foreground">Hoạt động</span>
            </label>
          </div>
          <div className="col-span-2">
            <Textarea
              label="Ghi chú"
              value={formData.notes}
              onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
              placeholder="Ghi chú thêm về sản phẩm..."
              rows={3}
            />
          </div>
        </div>
      </FormModal>

      <ConfirmDialog
        open={showDelete}
        onOpenChange={setShowDelete}
        title="Xóa sản phẩm?"
        description={`Bạn có chắc chắn muốn xóa sản phẩm "${deletingProduct?.name}"? Hành động này không thể hoàn tác.`}
        confirmLabel="Xóa"
        cancelLabel="Hủy"
        variant="danger"
        onConfirm={confirmDelete}
      />
    </div>
  );
}
