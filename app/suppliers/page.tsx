'use client';

import * as React from 'react';
import { Pencil, Trash2, Plus, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { DataTable, Column } from '@/components/ui/DataTable';
import { PageHeader } from '@/components/ui/PageHeader';
import { FilterBar } from '@/components/ui/FilterBar';
import { FormModal, ConfirmDialog } from '@/components/ui/FormModal';
import { EmptyState } from '@/components/ui/EmptyState';
import { useToast } from '@/components/ui/Toast';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { suppliers as initialSuppliers, Supplier } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type SupplierForm = Omit<Supplier, 'id' | 'createdAt'> & { id?: string };

const defaultForm: SupplierForm = {
  code: '',
  name: '',
  phone: '',
  address: '',
  phone2: '',
  email: '',
  contactPerson: '',
  taxCode: '',
  industry: '',
  notes: '',
  status: 'active',
};

export default function SuppliersPage() {
  const toast = useToast();
  const [data, setData] = React.useState<Supplier[]>(() => [...initialSuppliers]);
  const [filters, setFilters] = React.useState<Record<string, string>>({ q: '', status: '' });
  const [showModal, setShowModal] = React.useState(false);
  const [editingSupplier, setEditingSupplier] = React.useState<Supplier | null>(null);
  const [form, setForm] = React.useState<SupplierForm>(defaultForm);
  const [formErrors, setFormErrors] = React.useState<Record<string, string>>({});
  const [deleteTarget, setDeleteTarget] = React.useState<Supplier | null>(null);
  const [deleteLoading, setDeleteLoading] = React.useState(false);
  const [submitLoading, setSubmitLoading] = React.useState(false);

  const nextCode = React.useMemo(() => {
    const nums = data
      .map((s) => parseInt(s.code.replace(/\D/g, ''), 10))
      .filter((n) => !isNaN(n));
    const max = nums.length > 0 ? Math.max(...nums) : 0;
    return `NCC${String(max + 1).padStart(3, '0')}`;
  }, [data.length]);

  const filtered = React.useMemo(() => {
    return data.filter((s) => {
      const q = filters.q.toLowerCase();
      const matchesSearch =
        !q ||
        s.code.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.phone.includes(q) ||
        s.contactPerson?.toLowerCase().includes(q) ||
        '';
      const matchesStatus = !filters.status || s.status === filters.status;
      return matchesSearch && matchesStatus;
    });
  }, [data, filters]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({ q: '', status: '' });
  };

  const handleAdd = () => {
    setEditingSupplier(null);
    setForm({ ...defaultForm, code: nextCode });
    setFormErrors({});
    setShowModal(true);
  };

  const handleEdit = (row: Supplier) => {
    setEditingSupplier(row);
    setForm({
      id: row.id,
      code: row.code,
      name: row.name,
      phone: row.phone,
      address: row.address,
      phone2: row.phone2 || '',
      email: row.email || '',
      contactPerson: row.contactPerson || '',
      taxCode: row.taxCode || '',
      industry: row.industry || '',
      notes: row.notes || '',
      status: row.status,
    });
    setFormErrors({});
    setShowModal(true);
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = 'Tên nhà cung cấp là bắt buộc';
    if (!form.phone.trim()) errors.phone = 'Số điện thoại là bắt buộc';
    if (!form.address.trim()) errors.address = 'Địa chỉ là bắt buộc';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;
    setSubmitLoading(true);
    setTimeout(() => {
      if (editingSupplier) {
        setData((prev) =>
          prev.map((s) => (s.id === editingSupplier.id ? { ...s, ...form } as Supplier : s))
        );
        toast.success('Cập nhật thành công', `Đã cập nhật nhà cung cấp "${form.name}"`);
      } else {
        const newSupplier: Supplier = {
          ...form,
          id: `S${String(Date.now()).slice(-3)}`,
          createdAt: new Date().toISOString(),
        };
        setData((prev) => [newSupplier, ...prev]);
        toast.success('Thêm mới thành công', `Đã thêm nhà cung cấp "${form.name}"`);
      }
      setShowModal(false);
      setSubmitLoading(false);
    }, 300);
  };

  const handleDelete = (row: Supplier) => {
    setDeleteTarget(row);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    setTimeout(() => {
      setData((prev) => prev.filter((s) => s.id !== deleteTarget.id));
      toast.success('Xóa thành công', `Đã xóa nhà cung cấp "${deleteTarget.name}"`);
      setDeleteTarget(null);
      setDeleteLoading(false);
    }, 300);
  };

  const columns: Column<Supplier>[] = [
    {
      key: 'code',
      label: 'Mã NCC',
      sortable: true,
      width: '100px',
      render: (row) => <span className="font-mono text-xs">{row.code}</span>,
    },
    {
      key: 'name',
      label: 'Tên nhà cung cấp',
      sortable: true,
      render: (row) => <p className="font-medium">{row.name}</p>,
    },
    {
      key: 'phone',
      label: 'SĐT',
      render: (row) => <span>{row.phone}</span>,
    },
    {
      key: 'contactPerson',
      label: 'Người liên hệ',
      render: (row) => (
        <span className="text-sm text-muted-foreground">{row.contactPerson || '-'}</span>
      ),
    },
    {
      key: 'industry',
      label: 'Ngành hàng',
      render: (row) => (
        <Badge variant="default" size="sm">
          {row.industry || '-'}
        </Badge>
      ),
    },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (row) => (
        <Badge
          variant={row.status === 'active' ? 'success' : 'muted'}
          size="sm"
          dot
        >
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
    <div className="p-4 lg:p-6 space-y-4">
      <PageHeader
        title="Nhà cung cấp"
        subtitle={`Tổng: ${data.length} nhà cung cấp`}
        actions={
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4" />
            Thêm nhà cung cấp
          </Button>
        }
      />

      <FilterBar
        fields={[
          {
            key: 'status',
            label: 'Trạng thái',
            type: 'select',
            placeholder: 'Chọn trạng thái',
            options: [
              { value: 'active', label: 'Hoạt động' },
              { value: 'inactive', label: 'Ngừng' },
            ],
          },
        ]}
        values={filters}
        onChange={handleFilterChange}
        onReset={handleResetFilters}
        searchPlaceholder="Tìm tên, mã, SĐT..."
      />

      <DataTable
        columns={columns}
        data={filtered}
        emptyMessage="Không có nhà cung cấp"
        emptyDescription="Thử thay đổi bộ lọc hoặc thêm nhà cung cấp mới"
      />

      <FormModal
        open={showModal}
        onOpenChange={setShowModal}
        title={editingSupplier ? 'Chỉnh sửa nhà cung cấp' : 'Thêm nhà cung cấp'}
        description={editingSupplier ? 'Cập nhật thông tin nhà cung cấp' : 'Nhập thông tin nhà cung cấp mới'}
        size="lg"
        loading={submitLoading}
        onSubmit={handleSubmit}
        submitLabel={editingSupplier ? 'Cập nhật' : 'Thêm mới'}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Mã nhà cung cấp"
            value={form.code}
            onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))}
            placeholder="NCC001"
          />
          <Input
            label="Tên nhà cung cấp *"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Công ty TNHH..."
            error={formErrors.name}
          />
          <Input
            label="Số điện thoại *"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            placeholder="0909123456"
            error={formErrors.phone}
          />
          <Input
            label="Số điện thoại 2"
            value={form.phone2}
            onChange={(e) => setForm((f) => ({ ...f, phone2: e.target.value }))}
            placeholder="02838123456"
          />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="contact@company.vn"
            className="md:col-span-2"
          />
          <Input
            label="Người liên hệ"
            value={form.contactPerson}
            onChange={(e) => setForm((f) => ({ ...f, contactPerson: e.target.value }))}
            placeholder="Nguyễn Văn A"
          />
          <Input
            label="Mã số thuế"
            value={form.taxCode}
            onChange={(e) => setForm((f) => ({ ...f, taxCode: e.target.value }))}
            placeholder="0312345678"
          />
          <Input
            label="Ngành hàng"
            value={form.industry}
            onChange={(e) => setForm((f) => ({ ...f, industry: e.target.value }))}
            placeholder="Thực phẩm tổng hợp"
          />
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-foreground">Trạng thái</label>
            <div className="flex items-center gap-4 h-10">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="active"
                  checked={form.status === 'active'}
                  onChange={() => setForm((f) => ({ ...f, status: 'active' }))}
                  className="h-4 w-4"
                />
                <span className="text-sm">Hoạt động</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="inactive"
                  checked={form.status === 'inactive'}
                  onChange={() => setForm((f) => ({ ...f, status: 'inactive' }))}
                  className="h-4 w-4"
                />
                <span className="text-sm">Ngừng</span>
              </label>
            </div>
          </div>
          <div className="md:col-span-2">
            <Input
              label="Địa chỉ *"
              value={form.address}
              onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
              placeholder="123 Đường ABC, Quận X, TP. HCM"
              error={formErrors.address}
            />
          </div>
          <div className="md:col-span-2">
            <Textarea
              label="Ghi chú"
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
              placeholder="Thông tin bổ sung..."
              rows={3}
            />
          </div>
        </div>
      </FormModal>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={() => setDeleteTarget(null)}
        title="Xóa nhà cung cấp"
        description={`Bạn có chắc chắn muốn xóa nhà cung cấp "${deleteTarget?.name}"? Hành động này không thể hoàn tác.`}
        confirmLabel="Xóa"
        cancelLabel="Hủy"
        variant="danger"
        onConfirm={confirmDelete}
        loading={deleteLoading}
      />
    </div>
  );
}
