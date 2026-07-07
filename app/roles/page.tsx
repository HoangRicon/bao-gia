'use client';

import * as React from 'react';
import { Shield, Check } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { DataTable, Column } from '@/components/ui/DataTable';
import { roles } from '@/data/mock-data';
import { cn } from '@/lib/utils';
import type { Role } from '@/types';

const ALL_MODULES = [
  'dashboard', 'orders', 'delivery', 'purchase', 'inventory',
  'customers', 'products', 'suppliers', 'employees', 'receivables', 'reports', 'settings',
];

const MODULE_LABELS: Record<string, string> = {
  dashboard: 'Tổng quan',
  orders: 'Đơn hàng',
  delivery: 'Giao hàng',
  purchase: 'Phiếu nhập',
  inventory: 'Kho hàng',
  customers: 'Khách hàng',
  products: 'Sản phẩm',
  suppliers: 'Nhà cung cấp',
  employees: 'Nhân viên',
  receivables: 'Công nợ',
  reports: 'Báo cáo',
  settings: 'Cài đặt',
};

const PERM_LABELS: Record<string, string> = {
  create: 'Tạo',
  read: 'Xem',
  update: 'Sửa',
  delete: 'Xóa',
};

export default function RolesPage() {
  return (
    <div className="p-4 lg:p-6 space-y-6">
      <PageHeader
        title="Phân quyền"
        subtitle="Quản lý vai trò và quyền truy cập"
      />

      {/* Role cards grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {roles.map((role) => {
          const hasAll = role.code === 'admin';
          const hasCRUD = role.code === 'sales';
          const hasFinance = role.code === 'accountant';
          const hasWarehouse = role.code === 'warehouse';

          return (
            <div key={role.id} className="bg-surface border border-border rounded-[var(--radius-lg)] p-4 space-y-3">
              {/* Role header */}
              <div className="flex items-center gap-2">
                <div className={cn(
                  'h-10 w-10 rounded-full flex items-center justify-center shrink-0',
                  hasAll
                    ? 'bg-danger/10 text-danger'
                    : hasCRUD
                      ? 'bg-primary/10 text-primary'
                      : hasFinance
                        ? 'bg-info/10 text-sky-600'
                        : 'bg-success/10 text-success'
                )}>
                  <Shield className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm">{role.name}</p>
                  <p className="text-xs text-muted-foreground">{role.userCount} người dùng</p>
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">{role.description}</p>

              {/* Permissions summary */}
              <div className="pt-3 border-t border-border">
                <p className="text-xs font-medium text-muted-foreground mb-2">Quyền truy cập:</p>
                <div className="flex flex-wrap gap-1">
                  {ALL_MODULES.filter((mod) => (role.permissions[mod] || []).length > 0).map((mod) => (
                    <Badge key={mod} variant="default" size="sm">
                      {MODULE_LABELS[mod]} ({(role.permissions[mod] || []).length})
                    </Badge>
                  ))}
                  {Object.keys(role.permissions).filter((mod) => (role.permissions[mod] || []).length === 0).length > 0 && (
                    <span className="text-xs text-muted-foreground italic">—</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Permission matrix */}
      <div>
        <div className="mb-3">
          <h3 className="text-base font-semibold text-foreground">Ma trận quyền truy cập</h3>
          <p className="text-sm text-muted-foreground">Xem chi tiết quyền của từng vai trò theo module</p>
        </div>

        <DataTable
          columns={buildMatrixColumns()}
          data={roles}
          rowKey={(row) => row.id}
          emptyMessage="Không có dữ liệu vai trò"
        />
      </div>
    </div>
  );
}

function buildMatrixColumns(): Column<Role>[] {
  const roleCol: Column<Role> = {
    key: 'name',
    label: 'Vai trò',
    render: (row) => (
      <div className="flex items-center gap-2">
        <Shield className={cn(
          'h-4 w-4 shrink-0',
          row.code === 'admin' ? 'text-danger' :
          row.code === 'sales' ? 'text-primary' :
          row.code === 'accountant' ? 'text-sky-600' : 'text-success'
        )} />
        <span className="font-medium text-sm">{row.name}</span>
      </div>
    ),
  };

  const moduleCols: Column<Role>[] = ALL_MODULES.map((mod) => ({
    key: `perm_${mod}`,
    label: MODULE_LABELS[mod] || mod,
    width: '100px',
    align: 'center' as const,
    render: (row) => {
      const perms = row.permissions[mod] || [];
      const hasAll = perms.length === 4;
      const hasCRUD = perms.length >= 2;

      if (perms.length === 0) {
        return <span className="text-slate-300">—</span>;
      }

      return (
        <div className="flex items-center justify-center gap-1 flex-wrap">
          {hasAll ? (
            <span className="text-[10px] font-semibold text-primary bg-primary/10 px-1.5 py-0.5 rounded">Full</span>
          ) : hasCRUD ? (
            <span className="text-[10px] font-semibold text-info bg-sky-50 px-1.5 py-0.5 rounded">CRUD</span>
          ) : (
            perms.map((p) => (
              <span
                key={p}
                className="text-[10px] font-medium text-slate-600 bg-slate-100 px-1 py-0.5 rounded"
                title={PERM_LABELS[p]}
              >
                {PERM_LABELS[p]}
              </span>
            ))
          )}
        </div>
      );
    },
  }));

  return [roleCol, ...moduleCols];
}
