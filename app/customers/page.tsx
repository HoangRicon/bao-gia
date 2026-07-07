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
import { customers as initialCustomers } from '@/data/mock-data';
import type { Customer } from '@/types';
import { formatCurrencyFull } from '@/lib/utils';

interface CustomerFormData {
  code: string;
  name: string;
  phone: string;
  phone2: string;
  address: string;
  district: string;
  city: string;
  email: string;
  taxCode: string;
  customerGroup: 'vip' | 'regular' | 'new';
  debtLimit: number;
  notes: string;
  status: 'active' | 'inactive';
}

const emptyFormData: CustomerFormData = {
  code: '',
  name: '',
  phone: '',
  phone2: '',
  address: '',
  district: '',
  city: 'TP. Hồ Chí Minh',
  email: '',
  taxCode: '',
  customerGroup: 'regular',
  debtLimit: 0,
  notes: '',
  status: 'active',
};

const groupOptions = [
  { value: 'vip', label: 'VIP' },
  { value: 'regular', label: 'Thường' },
  { value: 'new', label: 'Mới' },
];

export default function CustomersPage() {
  const toast = useToast();

  const [customerList, setCustomerList] = React.useState<Customer[]>(initialCustomers);
  const [filters, setFilters] = React.useState({ q: '', group: '', status: '' });
  const [showModal, setShowModal] = React.useState(false);
  const [editingCustomer, setEditingCustomer] = React.useState<Customer | null>(null);
  const [showDelete, setShowDelete] = React.useState(false);
  const [deletingCustomer, setDeletingCustomer] = React.useState<Customer | null>(null);
  const [formData, setFormData] = React.useState<CustomerFormData>(emptyFormData);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [loading, setLoading] = React.useState(false);

  const vipCount = customerList.filter((c) => c.customerGroup === 'vip').length;
  const regularCount = customerList.filter((c) => c.customerGroup === 'regular').length;
  const newCount = customerList.filter((c) => c.customerGroup === 'new').length;

  const filtered = customerList.filter((c) => {
    if (filters.q) {
      const q = filters.q.toLowerCase();
      const match = c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.phone.includes(q);
      if (!match) return false;
    }
    if (filters.group && c.customerGroup !== filters.group) return false;
    if (filters.status && c.status !== filters.status) return false;
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const paginatedData = filtered.slice((page - 1) * pageSize, page * pageSize);

  React.useEffect(() => {
    setPage(1);
  }, [filters]);

  const generateNextCode = () => {
    const maxCode = customerList.reduce((max, c) => {
      const num = parseInt(c.code.replace('KH', ''), 10);
      return isNaN(num) ? max : Math.max(max, num);
    }, 0);
    return `KH${String(maxCode + 1).padStart(3, '0')}`;
  };

  const handleAdd = () => {
    setEditingCustomer(null);
    setFormData({ ...emptyFormData, code: generateNextCode() });
    setShowModal(true);
  };

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setFormData({
      code: customer.code,
      name: customer.name,
      phone: customer.phone,
      phone2: customer.phone2 || '',
      address: customer.address,
      district: customer.district || '',
      city: customer.city,
      email: '',
      taxCode: '',
      customerGroup: customer.customerGroup,
      debtLimit: customer.debtLimit || 0,
      notes: customer.notes || '',
      status: customer.status,
    });
    setShowModal(true);
  };

  const handleDelete = (customer: Customer) => {
    setDeletingCustomer(customer);
    setShowDelete(true);
  };

  const confirmDelete = () => {
    if (!deletingCustomer) return;
    setCustomerList((prev) => prev.filter((c) => c.id !== deletingCustomer.id));
    toast.success('Xóa khách hàng', `Đã xóa khách hàng "${deletingCustomer.name}"`);
    setShowDelete(false);
    setDeletingCustomer(null);
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      toast.error('Lỗi', 'Vui lòng nhập tên khách hàng');
      return;
    }
    if (!formData.phone.trim()) {
      toast.error('Lỗi', 'Vui lòng nhập số điện thoại');
      return;
    }
    if (!formData.address.trim()) {
      toast.error('Lỗi', 'Vui lòng nhập địa chỉ');
      return;
    }
    if (!formData.city.trim()) {
      toast.error('Lỗi', 'Vui lòng nhập thành phố');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      if (editingCustomer) {
        setCustomerList((prev) =>
          prev.map((c) =>
            c.id === editingCustomer.id
              ? {
                  ...c,
                  code: formData.code,
                  name: formData.name,
                  phone: formData.phone,
                  phone2: formData.phone2 || undefined,
                  address: formData.address,
                  district: formData.district || undefined,
                  city: formData.city,
                  customerGroup: formData.customerGroup,
                  debtLimit: formData.debtLimit || undefined,
                  notes: formData.notes || undefined,
                  status: formData.status,
                }
              : c
          )
        );
        toast.success('Cập nhật khách hàng', `Đã cập nhật "${formData.name}"`);
      } else {
        const newId = `C${String(customerList.length + 1).padStart(3, '0')}`;
        const newCustomer: Customer = {
          id: newId,
          code: formData.code,
          name: formData.name,
          phone: formData.phone,
          phone2: formData.phone2 || undefined,
          address: formData.address,
          district: formData.district || undefined,
          city: formData.city,
          customerGroup: formData.customerGroup,
          debtLimit: formData.debtLimit || undefined,
          notes: formData.notes || undefined,
          status: formData.status,
          createdAt: new Date().toISOString(),
        };
        setCustomerList((prev) => [...prev, newCustomer]);
        toast.success('Thêm khách hàng', `Đã thêm "${formData.name}"`);
      }
      setLoading(false);
      setShowModal(false);
    }, 500);
  };

  const handleResetFilters = () => {
    setFilters({ q: '', group: '', status: '' });
  };

  const columns: Column<Customer>[] = [
    {
      key: 'code',
      label: 'Mã KH',
      sortable: true,
      width: '100px',
      render: (row) => <span className="font-mono text-xs">{row.code}</span>,
    },
    {
      key: 'name',
      label: 'Tên khách hàng',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-medium">{row.name}</p>
          {row.customerGroup === 'vip' && (
            <Badge variant="warning" size="sm" className="mt-0.5">
              VIP
            </Badge>
          )}
        </div>
      ),
    },
    {
      key: 'phone',
      label: 'SĐT',
      render: (row) => <span className="text-sm">{row.phone}</span>,
    },
    {
      key: 'address',
      label: 'Địa chỉ',
      render: (row) => (
        <span className="text-sm text-muted-foreground truncate max-w-[200px] block">
          {row.address}
        </span>
      ),
    },
    {
      key: 'customerGroup',
      label: 'Nhóm',
      render: (row) => (
        <Badge
          variant={
            row.customerGroup === 'vip'
              ? 'warning'
              : row.customerGroup === 'new'
              ? 'info'
              : 'default'
          }
          size="sm"
        >
          {row.customerGroup === 'vip' ? 'VIP' : row.customerGroup === 'new' ? 'Mới' : 'Thường'}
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
    <div className="space-y-4">
      <PageHeader
        title="Khách hàng"
        subtitle={`Tổng: ${customerList.length} khách | VIP: ${vipCount} | Thường: ${regularCount} | Mới: ${newCount}`}
        actions={<Button onClick={handleAdd}>+ Thêm khách hàng</Button>}
      />

      <FilterBar
        fields={[
          {
            key: 'group',
            label: 'Nhóm',
            type: 'select',
            placeholder: 'Tất cả nhóm',
            options: [
              { value: 'vip', label: 'VIP' },
              { value: 'regular', label: 'Thường' },
              { value: 'new', label: 'Mới' },
            ],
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
        searchPlaceholder="Tìm tên, mã, SĐT..."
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
        emptyMessage="Không có khách hàng nào"
        emptyDescription="Thử thay đổi bộ lọc hoặc thêm khách hàng mới"
      />

      <FormModal
        open={showModal}
        onOpenChange={setShowModal}
        title={editingCustomer ? 'Sửa khách hàng' : 'Thêm khách hàng'}
        description={editingCustomer ? 'Cập nhật thông tin khách hàng' : 'Điền thông tin khách hàng mới'}
        size="lg"
        onSubmit={handleSubmit}
        submitLabel={editingCustomer ? 'Cập nhật' : 'Thêm mới'}
        loading={loading}
      >
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Mã khách hàng"
            value={formData.code}
            onChange={(e) => setFormData((prev) => ({ ...prev, code: e.target.value }))}
            placeholder="KH001"
          />
          <div /> {/* Spacer */}
          <Input
            label="Tên khách hàng *"
            value={formData.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="Nhập tên khách hàng"
          />
          <SearchableSelect
            label="Nhóm khách hàng *"
            options={groupOptions}
            value={formData.customerGroup}
            onChange={(value) =>
              setFormData((prev) => ({ ...prev, customerGroup: value as CustomerFormData['customerGroup'] }))
            }
            placeholder="Chọn nhóm"
          />
          <Input
            label="Số điện thoại *"
            value={formData.phone}
            onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
            placeholder="0909123456"
          />
          <Input
            label="SĐT 2"
            value={formData.phone2}
            onChange={(e) => setFormData((prev) => ({ ...prev, phone2: e.target.value }))}
            placeholder="02837561234"
          />
          <div className="col-span-2">
            <Input
              label="Địa chỉ *"
              value={formData.address}
              onChange={(e) => setFormData((prev) => ({ ...prev, address: e.target.value }))}
              placeholder="123 Nguyễn Trãi, Quận 1"
            />
          </div>
          <Input
            label="Quận/Huyện"
            value={formData.district}
            onChange={(e) => setFormData((prev) => ({ ...prev, district: e.target.value }))}
            placeholder="Quận 1"
          />
          <Input
            label="Thành phố *"
            value={formData.city}
            onChange={(e) => setFormData((prev) => ({ ...prev, city: e.target.value }))}
            placeholder="TP. Hồ Chí Minh"
          />
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
            placeholder="email@example.com"
          />
          <Input
            label="Mã số thuế"
            value={formData.taxCode}
            onChange={(e) => setFormData((prev) => ({ ...prev, taxCode: e.target.value }))}
            placeholder="0312345678"
          />
          <Input
            label="Hạn mức công nợ"
            type="number"
            value={formData.debtLimit || ''}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, debtLimit: parseInt(e.target.value) || 0 }))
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
              placeholder="Ghi chú thêm về khách hàng..."
              rows={3}
            />
          </div>
        </div>
      </FormModal>

      <ConfirmDialog
        open={showDelete}
        onOpenChange={setShowDelete}
        title="Xóa khách hàng?"
        description={`Bạn có chắc chắn muốn xóa khách hàng "${deletingCustomer?.name}"? Hành động này không thể hoàn tác.`}
        confirmLabel="Xóa"
        cancelLabel="Hủy"
        variant="danger"
        onConfirm={confirmDelete}
      />
    </div>
  );
}
