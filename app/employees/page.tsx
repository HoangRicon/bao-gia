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
import { SearchableSelect } from '@/components/ui/SearchableSelect';
import { employees as initialEmployees, Employee } from '@/data/mock-data';
import { cn } from '@/lib/utils';

type EmployeeForm = Omit<Employee, 'id' | 'createdAt' | 'avatar'> & { id?: string };

const defaultForm: EmployeeForm = {
  code: '',
  name: '',
  phone: '',
  email: '',
  address: '',
  role: 'sales',
  dob: '',
  gender: undefined,
  joinDate: '',
  notes: '',
  status: 'active',
};

const roleOptions = [
  { value: 'admin', label: 'Admin', description: 'Quản trị viên' },
  { value: 'sales', label: 'Bán hàng', description: 'Nhân viên bán hàng' },
  { value: 'accountant', label: 'Kế toán', description: 'Kế toán viên' },
  { value: 'warehouse', label: 'Kho', description: 'Nhân viên kho' },
];

const genderOptions = [
  { value: 'male', label: 'Nam' },
  { value: 'female', label: 'Nữ' },
  { value: 'other', label: 'Khác' },
];

export default function EmployeesPage() {
  const toast = useToast();
  const [data, setData] = React.useState<Employee[]>(() => [...initialEmployees]);
  const [filters, setFilters] = React.useState<Record<string, string>>({ q: '', role: '', status: '' });
  const [showModal, setShowModal] = React.useState(false);
  const [editingEmployee, setEditingEmployee] = React.useState<Employee | null>(null);
  const [form, setForm] = React.useState<EmployeeForm>(defaultForm);
  const [formErrors, setFormErrors] = React.useState<Record<string, string>>({});
  const [deleteTarget, setDeleteTarget] = React.useState<Employee | null>(null);
  const [deleteLoading, setDeleteLoading] = React.useState(false);
  const [submitLoading, setSubmitLoading] = React.useState(false);

  const nextCode = React.useMemo(() => {
    const nums = data
      .map((e) => parseInt(e.code.replace(/\D/g, ''), 10))
      .filter((n) => !isNaN(n));
    const max = nums.length > 0 ? Math.max(...nums) : 0;
    return `NV${String(max + 1).padStart(3, '0')}`;
  }, [data.length]);

  const activeCount = React.useMemo(
    () => data.filter((e) => e.status === 'active').length,
    [data]
  );
  const lockedCount = React.useMemo(
    () => data.filter((e) => e.status === 'locked').length,
    [data]
  );

  const filtered = React.useMemo(() => {
    return data.filter((e) => {
      const q = filters.q.toLowerCase();
      const matchesSearch =
        !q ||
        e.code.toLowerCase().includes(q) ||
        e.name.toLowerCase().includes(q) ||
        e.phone.includes(q) ||
        e.email?.toLowerCase().includes(q) ||
        '';
      const matchesRole = !filters.role || e.role === filters.role;
      const matchesStatus = !filters.status || e.status === filters.status;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [data, filters]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({ q: '', role: '', status: '' });
  };

  const handleAdd = () => {
    setEditingEmployee(null);
    setForm({ ...defaultForm, code: nextCode, joinDate: new Date().toISOString().split('T')[0] });
    setFormErrors({});
    setShowModal(true);
  };

  const handleEdit = (row: Employee) => {
    setEditingEmployee(row);
    setForm({
      id: row.id,
      code: row.code,
      name: row.name,
      phone: row.phone,
      email: row.email || '',
      address: row.address || '',
      role: row.role,
      dob: row.dob || '',
      gender: row.gender,
      joinDate: row.joinDate,
      notes: row.notes || '',
      status: row.status,
    });
    setFormErrors({});
    setShowModal(true);
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = 'Họ tên là bắt buộc';
    if (!form.phone.trim()) errors.phone = 'Số điện thoại là bắt buộc';
    if (!form.role) errors.role = 'Vai trò là bắt buộc';
    if (!form.joinDate) errors.joinDate = 'Ngày vào là bắt buộc';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;
    setSubmitLoading(true);
    setTimeout(() => {
      if (editingEmployee) {
        setData((prev) =>
          prev.map((e) => (e.id === editingEmployee.id ? { ...e, ...form } as Employee : e))
        );
        toast.success('Cập nhật thành công', `Đã cập nhật nhân viên "${form.name}"`);
      } else {
        const newEmployee: Employee = {
          ...form,
          id: `U${String(Date.now()).slice(-3)}`,
          avatar: undefined,
        };
        setData((prev) => [newEmployee, ...prev]);
        toast.success('Thêm mới thành công', `Đã thêm nhân viên "${form.name}"`);
      }
      setShowModal(false);
      setSubmitLoading(false);
    }, 300);
  };

  const handleDelete = (row: Employee) => {
    setDeleteTarget(row);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    setTimeout(() => {
      setData((prev) => prev.filter((e) => e.id !== deleteTarget.id));
      toast.success('Xóa thành công', `Đã xóa nhân viên "${deleteTarget.name}"`);
      setDeleteTarget(null);
      setDeleteLoading(false);
    }, 300);
  };

  const getRoleConfig = (role: Employee['role']) => {
    const configs = {
      admin: { label: 'Admin', variant: 'warning' as const },
      sales: { label: 'Bán hàng', variant: 'primary' as const },
      accountant: { label: 'Kế toán', variant: 'info' as const },
      warehouse: { label: 'Kho', variant: 'default' as const },
    };
    return configs[role];
  };

  const getStatusVariant = (status: Employee['status']) => {
    if (status === 'active') return 'success';
    if (status === 'locked') return 'danger';
    return 'muted';
  };

  const getStatusLabel = (status: Employee['status']) => {
    if (status === 'active') return 'Hoạt động';
    if (status === 'locked') return 'Khóa';
    return 'Nghỉ việc';
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  };

  const columns: Column<Employee>[] = [
    {
      key: 'code',
      label: 'Mã NV',
      sortable: true,
      width: '90px',
      render: (row) => <span className="font-mono text-xs">{row.code}</span>,
    },
    {
      key: 'name',
      label: 'Họ tên',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold shrink-0">
            {getInitials(row.name)}
          </div>
          <div>
            <p className="font-medium">{row.name}</p>
            <p className="text-xs text-muted-foreground">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'phone',
      label: 'SĐT',
      render: (row) => <span>{row.phone}</span>,
    },
    {
      key: 'role',
      label: 'Vai trò',
      render: (row) => {
        const c = getRoleConfig(row.role);
        return (
          <Badge variant={c.variant} size="sm">
            {c.label}
          </Badge>
        );
      },
    },
    {
      key: 'joinDate',
      label: 'Ngày vào',
      sortable: true,
      render: (row) => (
        <span className="text-sm text-muted-foreground">{row.joinDate}</span>
      ),
    },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (row) => (
        <Badge variant={getStatusVariant(row.status)} size="sm" dot>
          {getStatusLabel(row.status)}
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
        title="Nhân viên"
        subtitle={`Tổng: ${data.length} nhân viên | Hoạt động: ${activeCount} | Khóa: ${lockedCount}`}
        actions={
          <Button onClick={handleAdd}>
            <Plus className="h-4 w-4" />
            Thêm nhân viên
          </Button>
        }
      />

      <FilterBar
        fields={[
          {
            key: 'role',
            label: 'Vai trò',
            type: 'select',
            placeholder: 'Chọn vai trò',
            options: roleOptions.map((r) => ({ value: r.value, label: r.label })),
          },
          {
            key: 'status',
            label: 'Trạng thái',
            type: 'select',
            placeholder: 'Chọn trạng thái',
            options: [
              { value: 'active', label: 'Hoạt động' },
              { value: 'inactive', label: 'Nghỉ việc' },
              { value: 'locked', label: 'Khóa' },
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
        emptyMessage="Không có nhân viên"
        emptyDescription="Thử thay đổi bộ lọc hoặc thêm nhân viên mới"
      />

      <FormModal
        open={showModal}
        onOpenChange={setShowModal}
        title={editingEmployee ? 'Chỉnh sửa nhân viên' : 'Thêm nhân viên'}
        description={editingEmployee ? 'Cập nhật thông tin nhân viên' : 'Nhập thông tin nhân viên mới'}
        size="lg"
        loading={submitLoading}
        onSubmit={handleSubmit}
        submitLabel={editingEmployee ? 'Cập nhật' : 'Thêm mới'}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Mã nhân viên"
            value={form.code}
            onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))}
            placeholder="NV001"
          />
          <Input
            label="Họ tên *"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Nguyễn Văn A"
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
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="email@company.vn"
          />
          <Input
            label="Địa chỉ"
            value={form.address}
            onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
            placeholder="123 Đường ABC, Quận X"
            className="md:col-span-2"
          />
          <SearchableSelect
            label="Vai trò *"
            options={roleOptions}
            value={form.role}
            onChange={(value) => setForm((f) => ({ ...f, role: value as Employee['role'] }))}
            placeholder="Chọn vai trò"
            error={formErrors.role}
          />
          <Input
            label="Ngày vào *"
            type="date"
            value={form.joinDate}
            onChange={(e) => setForm((f) => ({ ...f, joinDate: e.target.value }))}
            error={formErrors.joinDate}
          />
          <Input
            label="Ngày sinh"
            type="date"
            value={form.dob}
            onChange={(e) => setForm((f) => ({ ...f, dob: e.target.value }))}
          />
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-foreground">Giới tính</label>
            <div className="flex items-center gap-4 h-10">
              {genderOptions.map((g) => (
                <label key={g.value} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="gender"
                    value={g.value}
                    checked={form.gender === g.value}
                    onChange={() =>
                      setForm((f) => ({ ...f, gender: g.value as Employee['gender'] }))
                    }
                    className="h-4 w-4"
                  />
                  <span className="text-sm">{g.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-foreground">Trạng thái</label>
            <div className="flex items-center gap-4 h-10">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="empStatus"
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
                  name="empStatus"
                  value="inactive"
                  checked={form.status === 'inactive'}
                  onChange={() => setForm((f) => ({ ...f, status: 'inactive' }))}
                  className="h-4 w-4"
                />
                <span className="text-sm">Nghỉ việc</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="empStatus"
                  value="locked"
                  checked={form.status === 'locked'}
                  onChange={() => setForm((f) => ({ ...f, status: 'locked' }))}
                  className="h-4 w-4"
                />
                <span className="text-sm">Khóa</span>
              </label>
            </div>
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
        title="Xóa nhân viên"
        description={`Bạn có chắc chắn muốn xóa nhân viên "${deleteTarget?.name}"? Hành động này không thể hoàn tác.`}
        confirmLabel="Xóa"
        cancelLabel="Hủy"
        variant="danger"
        onConfirm={confirmDelete}
        loading={deleteLoading}
      />
    </div>
  );
}
