'use client';

import * as React from 'react';
import { Clock, MapPin, Phone, User, Truck } from 'lucide-react';
import { cn, formatCurrencyFull, formatDate, formatTime } from '@/lib/utils';
import { orders, products, customers } from '@/data/mock-data';
import { Button } from '@/components/ui/Button';
import { Badge, OrderStatusBadge, PaymentStatusBadge } from '@/components/ui/Badge';
import { PageHeader } from '@/components/ui/PageHeader';
import { FilterBar } from '@/components/ui/FilterBar';
import { DataTable, Column } from '@/components/ui/DataTable';
import { FormModal } from '@/components/ui/FormModal';
import { useToast } from '@/components/ui/Toast';
import { useUIStore } from '@/stores/ui-store';
import type { Order, OrderStatus } from '@/types';

const STATUS_TAB_KEYS = ['all', 'today', 'pending', 'confirmed', 'delivering', 'delivered', 'cancelled'] as const;
type StatusTab = typeof STATUS_TAB_KEYS[number];

const STATUS_LABEL: Record<string, string> = {
  all: 'Tất cả',
  today: 'Hôm nay',
  pending: 'Chờ xác nhận',
  confirmed: 'Đã xác nhận',
  delivering: 'Đang giao',
  delivered: 'Đã giao',
  cancelled: 'Đã hủy',
};

const STATUS_VARIANT: Record<string, string> = {
  all: 'default',
  today: 'primary',
  pending: 'warning',
  confirmed: 'info',
  delivering: 'primary',
  delivered: 'success',
  cancelled: 'muted',
};

const STATUS_COLORS: Record<string, string> = {
  all: '',
  today: '',
  pending: 'text-warning',
  confirmed: 'text-info',
  delivering: 'text-primary',
  delivered: 'text-success',
  cancelled: 'text-muted-foreground',
};

const STATUS_COUNT: Record<string, number> = {};

export default function OrdersPage() {
  const { success } = useToast();
  const { selectOrder, selectedOrderId } = useUIStore();
  const [activeTab, setActiveTab] = React.useState<StatusTab>('all');
  const [selectedKeys, setSelectedKeys] = React.useState<Set<string>>(new Set());
  const [expandedKey, setExpandedKey] = React.useState<string | null>(null);
  const [showCancelConfirm, setShowCancelConfirm] = React.useState(false);
  const [detailOrder, setDetailOrder] = React.useState<Order | null>(null);
  const [showDetail, setShowDetail] = React.useState(false);

  const todayStr = new Date().toISOString().split('T')[0];

  const filtered = React.useMemo(() => {
    return orders.filter((o) => {
      if (activeTab === 'all') return true;
      if (activeTab === 'today') return o.orderDate === todayStr;
      return o.status === activeTab;
    });
  }, [activeTab]);

  const tabCounts = React.useMemo(() => ({
    all: orders.length,
    today: orders.filter((o) => o.orderDate === todayStr).length,
    pending: orders.filter((o) => o.status === 'pending').length,
    confirmed: orders.filter((o) => o.status === 'confirmed').length,
    delivering: orders.filter((o) => o.status === 'delivering').length,
    delivered: orders.filter((o) => o.status === 'delivered').length,
    cancelled: orders.filter((o) => o.status === 'cancelled').length,
  }), [todayStr]);

  const tabs = STATUS_TAB_KEYS.map((key) => ({
    key,
    label: STATUS_LABEL[key],
    count: tabCounts[key],
  }));

  const openDetail = (order: Order) => {
    setDetailOrder(order);
    setShowDetail(true);
  };

  const handleCancelSelected = () => {
    const count = selectedKeys.size;
    setShowCancelConfirm(false);
    setSelectedKeys(new Set());
    success('Đã hủy', `${count} đơn hàng đã được hủy thành công`);
  };

  const columns: Column<Order>[] = [
    {
      key: 'code',
      label: 'Mã đơn',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-mono text-xs font-semibold text-foreground">{row.code}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{formatTime(row.createdAt)}</p>
        </div>
      ),
    },
    {
      key: 'customerName',
      label: 'Khách hàng',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-medium text-sm truncate max-w-[180px]">{row.customerName}</p>
          <p className="text-xs text-muted-foreground">{row.customerPhone}</p>
        </div>
      ),
    },
    {
      key: 'staffName',
      label: 'Nhân viên',
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <User className="h-3 w-3 text-muted-foreground shrink-0" />
          <span className="text-sm truncate max-w-[120px]">{row.staffName}</span>
        </div>
      ),
    },
    {
      key: 'deliveryDate',
      label: 'Ngày giao',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <Clock className="h-3 w-3 text-muted-foreground shrink-0" />
          <span className="text-sm">{formatDate(row.deliveryDate)}</span>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (row) => <OrderStatusBadge status={row.status} />,
    },
    {
      key: 'paymentStatus',
      label: 'Thanh toán',
      render: (row) => <PaymentStatusBadge status={row.paymentStatus} />,
    },
    {
      key: 'total',
      label: 'Tổng tiền',
      sortable: true,
      align: 'right',
      render: (row) => (
        <span className="font-semibold text-sm">{formatCurrencyFull(row.total)}</span>
      ),
    },
    {
      key: 'deliveryStaff',
      label: 'Giao hàng',
      render: (row) => (
        row.deliveryStaffName ? (
          <div className="flex items-center gap-1.5">
            <Truck className="h-3 w-3 text-muted-foreground shrink-0" />
            <span className="text-xs truncate max-w-[100px]">{row.deliveryStaffName}</span>
          </div>
        ) : (
          <span className="text-xs text-muted-foreground">—</span>
        )
      ),
    },
    {
      key: 'actions',
      label: '',
      width: '80px',
      align: 'right',
      render: (row) => (
        <Button
          size="sm"
          variant="ghost"
          onClick={(e) => { e.stopPropagation(); openDetail(row); }}
        >
          Chi tiết
        </Button>
      ),
    },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <PageHeader
        title="Đơn hàng"
        subtitle={`${filtered.length} đơn hàng`}
      />

      {/* Status tabs */}
      <div className="border-b border-border">
        <div className="flex items-center gap-1 -mb-px overflow-x-auto">
          {tabs.map((tab) => (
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
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Batch actions */}
      {selectedKeys.size > 0 && (
        <div className="flex items-center gap-3 p-3 bg-primary/5 border border-primary/20 rounded-[var(--radius-lg)]">
          <span className="text-sm font-medium text-primary">{selectedKeys.size} đơn đã chọn</span>
          <Button
            size="sm"
            variant="danger"
            onClick={() => setShowCancelConfirm(true)}
          >
            Hủy đơn đã chọn
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setSelectedKeys(new Set())}
          >
            Bỏ chọn
          </Button>
        </div>
      )}

      {/* Table */}
      <DataTable
        columns={columns}
        data={filtered}
        selectable
        selectedKeys={selectedKeys}
        onSelectionChange={setSelectedKeys}
        expandable
        expandedKey={expandedKey}
        onRowClick={(row) => {
          if (expandedKey === row.id) {
            setExpandedKey(null);
          } else {
            setExpandedKey(row.id);
          }
        }}
        rowKey={(row) => row.id}
        emptyMessage="Không có đơn hàng nào"
        renderExpandedRow={(row) => (
          <div className="px-4 py-4 space-y-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Chi tiết đơn hàng</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-2 text-xs font-medium text-muted-foreground">Sản phẩm</th>
                    <th className="text-right py-2 px-2 text-xs font-medium text-muted-foreground">SL</th>
                    <th className="text-right py-2 px-2 text-xs font-medium text-muted-foreground">Đơn giá</th>
                    <th className="text-right py-2 px-2 text-xs font-medium text-muted-foreground">Thành tiền</th>
                  </tr>
                </thead>
                <tbody>
                  {row.items.map((item) => (
                    <tr key={item.id} className="border-b border-border/50 last:border-0">
                      <td className="py-2 px-2">
                        <p className="font-medium">{item.productName}</p>
                        <p className="text-xs text-muted-foreground">{item.unit}</p>
                      </td>
                      <td className="py-2 px-2 text-right text-muted-foreground">{item.quantity}</td>
                      <td className="py-2 px-2 text-right text-muted-foreground">{formatCurrencyFull(item.unitPrice)}</td>
                      <td className="py-2 px-2 text-right font-medium">{formatCurrencyFull(item.total)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-border">
                    <td colSpan={3} className="py-2 px-2 text-right text-muted-foreground">Tổng tiền hàng:</td>
                    <td className="py-2 px-2 text-right">{formatCurrencyFull(row.subtotal)}</td>
                  </tr>
                  {row.discount && row.discount > 0 && (
                    <tr>
                      <td colSpan={3} className="py-1 px-2 text-right text-success text-xs">Chiết khấu:</td>
                      <td className="py-1 px-2 text-right text-success">-{formatCurrencyFull(row.discount)}</td>
                    </tr>
                  )}
                  <tr className="font-semibold">
                    <td colSpan={3} className="py-2 px-2 text-right">Tổng thanh toán:</td>
                    <td className="py-2 px-2 text-right text-primary">{formatCurrencyFull(row.total)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            {row.notes && (
              <div className="p-3 bg-amber-50 rounded-[var(--radius)] border border-amber-100">
                <p className="text-xs font-medium text-amber-700">Ghi chú:</p>
                <p className="text-xs text-amber-600 mt-0.5">{row.notes}</p>
              </div>
            )}
          </div>
        )}
      />

      {/* Order detail modal */}
      <FormModal
        open={showDetail}
        onOpenChange={setShowDetail}
        title={detailOrder ? detailOrder.code : ''}
        description={detailOrder ? `${formatDate(detailOrder.orderDate)} · ${formatTime(detailOrder.createdAt)}` : ''}
        size="lg"
        showFooter={false}
      >
        {detailOrder && <OrderDetailContent order={detailOrder} />}
      </FormModal>

      {/* Cancel confirm dialog */}
      <FormModal
        open={showCancelConfirm}
        onOpenChange={setShowCancelConfirm}
        title="Hủy đơn hàng"
        description={`Bạn có chắc muốn hủy ${selectedKeys.size} đơn hàng đã chọn? Hành động này không thể hoàn tác.`}
        submitLabel="Hủy đơn"
        submitVariant="danger"
        onSubmit={handleCancelSelected}
      >
        <p className="text-sm text-muted-foreground">Hành động này không thể hoàn tác.</p>
      </FormModal>
    </div>
  );
}

function OrderDetailContent({ order }: { order: Order }) {
  const customer = customers.find((c) => c.id === order.customerId);

  return (
    <div className="space-y-5">
      {/* Customer */}
      <div>
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Khách hàng</p>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <p className="font-medium text-sm">{order.customerName}</p>
              {customer && (
                <Badge variant={customer.customerGroup === 'vip' ? 'warning' : customer.customerGroup === 'new' ? 'info' : 'default'} size="sm">
                  {customer.customerGroup === 'vip' ? 'VIP' : customer.customerGroup === 'new' ? 'Mới' : 'Thường'}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
              <Phone className="h-3 w-3 shrink-0" />
              {order.customerPhone}
            </div>
            <div className="flex items-center gap-1 mt-0.5 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3 shrink-0" />
              <span className="truncate">{order.customerAddress}</span>
            </div>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>
      </div>

      {/* Items */}
      <div>
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Danh sách hàng</p>
        <div className="border border-border rounded-[var(--radius)] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-border">
                <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Sản phẩm</th>
                <th className="text-right py-2 px-3 text-xs font-medium text-muted-foreground">SL</th>
                <th className="text-right py-2 px-3 text-xs font-medium text-muted-foreground">Đơn giá</th>
                <th className="text-right py-2 px-3 text-xs font-medium text-muted-foreground">Thành tiền</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                return (
                  <tr key={item.id} className="border-b border-border/50 last:border-0">
                    <td className="py-2.5 px-3">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{item.productName}</span>
                        {item.prepared && (
                          <span className="h-4 w-4 rounded-full bg-success/10 flex items-center justify-center">
                            <svg className="h-2.5 w-2.5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{product?.unit || item.unit}</p>
                    </td>
                    <td className="py-2.5 px-3 text-right text-muted-foreground">{item.quantity}</td>
                    <td className="py-2.5 px-3 text-right text-muted-foreground">{formatCurrencyFull(item.unitPrice)}</td>
                    <td className="py-2.5 px-3 text-right font-medium">{formatCurrencyFull(item.total)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="px-4 py-3 bg-slate-50 space-y-1.5">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tổng tiền hàng</span>
              <span>{formatCurrencyFull(order.subtotal)}</span>
            </div>
            {order.discount && order.discount > 0 && (
              <div className="flex justify-between text-sm text-success">
                <span>Chiết khấu</span>
                <span>-{formatCurrencyFull(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-semibold pt-1.5 border-t border-border">
              <span>Tổng thanh toán</span>
              <span className="text-primary">{formatCurrencyFull(order.total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Delivery & payment */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Giao hàng</p>
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Ngày giao</span>
              <span>{formatDate(order.deliveryDate)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Buổi</span>
              <span>
                {order.deliverySlot === 'morning' ? 'Sáng' : order.deliverySlot === 'afternoon' ? 'Chiều' : 'Tối'}
              </span>
            </div>
            {order.deliveryStaffName && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">NV giao</span>
                <span>{order.deliveryStaffName}</span>
              </div>
            )}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Thanh toán</p>
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Hình thức</span>
              <span>
                {order.paymentMethod === 'cash' ? 'Tiền mặt' : order.paymentMethod === 'transfer' ? 'Chuyển khoản' : 'Công nợ'}
              </span>
            </div>
            <div className="flex justify-between items-center gap-2">
              <span className="text-muted-foreground">Trạng thái</span>
              <PaymentStatusBadge status={order.paymentStatus} />
            </div>
          </div>
        </div>
      </div>

      {order.notes && (
        <div className="p-3 bg-amber-50 rounded-[var(--radius)] border border-amber-100">
          <p className="text-xs font-medium text-amber-700">Ghi chú giao hàng</p>
          <p className="text-xs text-amber-600 mt-1">{order.notes}</p>
        </div>
      )}
    </div>
  );
}
