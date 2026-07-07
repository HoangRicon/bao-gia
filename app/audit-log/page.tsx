'use client';

import * as React from 'react';
import { ScrollText } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { FilterBar } from '@/components/ui/FilterBar';
import { DataTable, Column } from '@/components/ui/DataTable';
import { Badge } from '@/components/ui/Badge';
import { auditLogs } from '@/data/mock-data';
import { formatDate, formatTime } from '@/lib/utils';
import type { AuditLog } from '@/types';

const ACTION_OPTIONS = [
  { value: 'create', label: 'Tạo mới' },
  { value: 'update', label: 'Cập nhật' },
  { value: 'delete', label: 'Xóa' },
  { value: 'login', label: 'Đăng nhập' },
  { value: 'logout', label: 'Đăng xuất' },
];

export default function AuditLogPage() {
  const [filters, setFilters] = React.useState<Record<string, string>>({
    q: '',
    action: '',
    module: '',
  });

  const filtered = React.useMemo(() => {
    return auditLogs.filter((log) => {
      const q = filters.q.toLowerCase();
      if (q) {
        const match =
          log.userName.toLowerCase().includes(q) ||
          log.action.toLowerCase().includes(q) ||
          log.module.toLowerCase().includes(q) ||
          log.objectName.toLowerCase().includes(q);
        if (!match) return false;
      }
      if (filters.action && log.action !== filters.action) return false;
      if (filters.module && log.module !== filters.module) return false;
      return true;
    });
  }, [filters]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setFilters({ q: '', action: '', module: '' });
  };

  const filterFields = [
    {
      key: 'action',
      label: 'Hành động',
      type: 'select' as const,
      placeholder: 'Chọn hành động',
      options: ACTION_OPTIONS,
    },
  ];

  const columns: Column<AuditLog>[] = [
    {
      key: 'timestamp',
      label: 'Thời gian',
      sortable: true,
      render: (row) => (
        <div>
          <p className="text-sm font-medium text-foreground">{formatDate(row.timestamp)}</p>
          <p className="text-xs text-muted-foreground">{formatTime(row.timestamp)}</p>
        </div>
      ),
    },
    {
      key: 'userName',
      label: 'Người thực hiện',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-medium text-sm">{row.userName}</p>
        </div>
      ),
    },
    {
      key: 'action',
      label: 'Hành động',
      render: (row) => {
        const variantMap: Record<string, 'success' | 'default' | 'danger' | 'info' | 'muted'> = {
          create: 'success',
          update: 'default',
          delete: 'danger',
          login: 'info',
          logout: 'muted',
        };
        const labelMap: Record<string, string> = {
          create: 'Tạo',
          update: 'Sửa',
          delete: 'Xóa',
          login: 'Đăng nhập',
          logout: 'Đăng xuất',
        };
        return <Badge variant={variantMap[row.action] || 'default'} size="sm">{labelMap[row.action] || row.action}</Badge>;
      },
    },
    {
      key: 'module',
      label: 'Module',
      render: (row) => <Badge variant="default" size="sm">{row.module}</Badge>,
    },
    {
      key: 'objectName',
      label: 'Đối tượng',
      render: (row) => (
        <div className="max-w-[200px]">
          <p className="text-sm truncate" title={row.objectName}>{row.objectName}</p>
          {row.details && (
            <p className="text-xs text-muted-foreground truncate" title={row.details}>{row.details}</p>
          )}
        </div>
      ),
    },
    {
      key: 'ipAddress',
      label: 'IP',
      render: (row) => (
        <span className="text-xs font-mono text-muted-foreground">{row.ipAddress}</span>
      ),
    },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <PageHeader
        title="Lịch sử thao tác"
        subtitle="Nhật ký hoạt động của hệ thống"
      />

      <FilterBar
        fields={filterFields}
        values={filters}
        onChange={handleFilterChange}
        onReset={handleReset}
        searchPlaceholder="Tìm người dùng, hành động, module..."
        searchKey="q"
      />

      <DataTable
        columns={columns}
        data={filtered}
        rowKey={(row) => row.id}
        emptyMessage="Không có nhật ký nào"
        emptyDescription="Không tìm thấy bản ghi nào phù hợp với bộ lọc"
      />
    </div>
  );
}
