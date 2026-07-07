'use client';

import * as React from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { DataTable, Column } from '@/components/ui/DataTable';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';
import {
  orders, invoices, products, customers, revenueData, inventory, receivables, purchaseOrders, suppliers,
} from '@/data/mock-data';
import { formatCurrencyFull } from '@/lib/utils';
import { cn } from '@/lib/utils';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend,
} from 'recharts';

const CHART_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const toISO = (d: Date) => d.toISOString().split('T')[0];

function getDateRange(range: string): { from: string; to: string } {
  const today = new Date();
  const to = toISO(today);
  let from: string;
  switch (range) {
    case '7d':
      from = toISO(new Date(today.getTime() - 7 * 86400000));
      break;
    case '30d':
      from = toISO(new Date(today.getTime() - 30 * 86400000));
      break;
    case 'month':
      from = toISO(new Date(today.getFullYear(), today.getMonth(), 1));
      break;
    case 'quarter':
      from = toISO(new Date(today.getFullYear(), Math.floor(today.getMonth() / 3) * 3, 1));
      break;
    default:
      from = toISO(new Date(today.getTime() - 7 * 86400000));
  }
  return { from, to };
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 text-white px-3 py-2 rounded-lg text-sm shadow-lg">
        <p className="font-medium mb-1">{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} className="text-slate-200">
            {p.name}: <span className="font-semibold text-white">{p.name.includes('tiền') || p.name.includes('Doanh thu') || p.name.includes('chi') ? formatCurrencyFull(p.value) : p.value.toLocaleString()}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function ReportsPage() {
  const [activeTab, setActiveTab] = React.useState('revenue');
  const [revenueRange, setRevenueRange] = React.useState('7d');
  const [salesSubTab, setSalesSubTab] = React.useState('customer');

  const { from: revFrom, to: revTo } = React.useMemo(() => getDateRange(revenueRange), [revenueRange]);

  const revenueFiltered = React.useMemo(() => {
    return revenueData.filter((d) => d.date >= revFrom && d.date <= revTo);
  }, [revFrom, revTo]);

  const totalRevenue = revenueFiltered.reduce((s, d) => s + d.revenue, 0);
  const totalOrders = revenueFiltered.reduce((s, d) => s + d.orderCount, 0);
  const avgOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;

  const revenueChartData = revenueFiltered.map((d) => ({
    name: d.label,
    'Doanh thu': d.revenue,
    'Số đơn': d.orderCount,
  }));

  // Sales by customer
  const salesByCustomer = React.useMemo(() => {
    const map = new Map<string, { name: string; orders: number; revenue: number }>();
    orders.filter((o) => o.status === 'delivered' && o.orderDate >= revFrom && o.orderDate <= revTo)
      .forEach((o) => {
        const e = map.get(o.customerId) || { name: o.customerName, orders: 0, revenue: 0 };
        e.orders++;
        e.revenue += o.total;
        map.set(o.customerId, e);
      });
    return Array.from(map.values()).sort((a, b) => b.revenue - a.revenue).slice(0, 5);
  }, [revFrom, revTo]);

  const salesByProduct = React.useMemo(() => {
    const map = new Map<string, { name: string; qty: number; revenue: number }>();
    orders.filter((o) => o.status === 'delivered' && o.orderDate >= revFrom && o.orderDate <= revTo)
      .forEach((o) => {
        o.items.forEach((item) => {
          const e = map.get(item.productName) || { name: item.productName, qty: 0, revenue: 0 };
          e.qty += item.quantity;
          e.revenue += item.total;
          map.set(item.productName, e);
        });
      });
    return Array.from(map.values()).sort((a, b) => b.revenue - a.revenue).slice(0, 5);
  }, [revFrom, revTo]);

  const salesByStaff = React.useMemo(() => {
    const map = new Map<string, { name: string; orders: number; revenue: number }>();
    orders.filter((o) => o.status === 'delivered' && o.orderDate >= revFrom && o.orderDate <= revTo)
      .forEach((o) => {
        const e = map.get(o.staffName) || { name: o.staffName, orders: 0, revenue: 0 };
        e.orders++;
        e.revenue += o.total;
        map.set(o.staffName, e);
      });
    return Array.from(map.values()).sort((a, b) => b.revenue - a.revenue).slice(0, 5);
  }, [revFrom, revTo]);

  // Purchase report
  const purchaseBySupplier = React.useMemo(() => {
    return purchaseOrders
      .filter((po) => po.purchaseDate >= revFrom && po.purchaseDate <= revTo)
      .reduce((acc, po) => {
        const e = acc.get(po.supplierName) || { name: po.supplierName, count: 0, total: 0 };
        e.count++;
        e.total += po.total;
        acc.set(po.supplierName, e);
        return acc;
      }, new Map<string, { name: string; count: number; total: number }>());
  }, [revFrom, revTo]);

  const purchaseArray = Array.from(purchaseBySupplier.values());
  const totalPurchaseCost = purchaseArray.reduce((s, p) => s + p.total, 0);
  const totalPurchaseOrders = purchaseArray.reduce((s, p) => s + p.count, 0);

  // Inventory alerts
  const lowStockItems = inventory.filter((i) => i.alertStatus === 'low_stock' || i.alertStatus === 'out_of_stock');
  const totalInventoryValue = inventory.reduce((s, i) => s + (i.closingStock * (i.avgCost || 0)), 0);

  // Receivables
  const totalReceivable = receivables.reduce((s, r) => s + r.totalOutstanding, 0);
  const overdueReceivable = receivables.filter((r) => r.status === 'overdue').reduce((s, r) => s + r.totalOutstanding, 0);
  const warningReceivable = receivables.filter((r) => r.status === 'warning').reduce((s, r) => s + r.totalOutstanding, 0);

  const receivableByCustomer = receivables
    .filter((r) => r.totalOutstanding > 0)
    .sort((a, b) => b.totalOutstanding - a.totalOutstanding)
    .slice(0, 8);

  const receivableAgingData = receivableByCustomer.map((r) => ({
    name: r.customerName.split(' ').slice(0, 2).join(' '),
    'Còn nợ': r.totalOutstanding,
  }));

  const receivableChartData = receivableByCustomer.slice(0, 5).map((r) => ({
    name: r.customerName.split(' ').slice(0, 2).join(' '),
    value: r.totalOutstanding,
  }));

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <PageHeader title="Báo cáo" />

      <Tabs defaultValue="revenue" value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="revenue">Doanh thu</TabsTrigger>
          <TabsTrigger value="sales">Bán hàng</TabsTrigger>
          <TabsTrigger value="purchase">Nhập hàng</TabsTrigger>
          <TabsTrigger value="inventory">Kho hàng</TabsTrigger>
          <TabsTrigger value="receivables">Công nợ</TabsTrigger>
        </TabsList>

        {/* ── DOANH THU ── */}
        <TabsContent value="revenue" className="space-y-5">
          {/* Quick date range */}
          <div className="flex items-center gap-2 flex-wrap">
            {[
              { key: '7d', label: '7 ngày' },
              { key: '30d', label: '30 ngày' },
              { key: 'month', label: 'Tháng này' },
              { key: 'quarter', label: 'Quý này' },
            ].map((btn) => (
              <button
                key={btn.key}
                onClick={() => setRevenueRange(btn.key)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors',
                  revenueRange === btn.key
                    ? 'bg-primary text-white border-primary'
                    : 'bg-surface text-muted-foreground border-border hover:border-primary/50'
                )}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Summary cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <StatCard label="Tổng doanh thu" value={formatCurrencyFull(totalRevenue)} iconColor="text-blue-500" />
            <StatCard label="Số đơn hàng" value={totalOrders.toLocaleString()} iconColor="text-emerald-500" />
            <StatCard label="Giá trị TB/đơn" value={formatCurrencyFull(avgOrderValue)} iconColor="text-amber-500" />
          </div>

          {/* Revenue chart */}
          <div className="bg-surface border border-border rounded-[var(--radius-lg)] p-4">
            <h3 className="text-sm font-semibold mb-4">Doanh thu theo ngày</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={revenueChartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
                <YAxis tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="Doanh thu" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Doanh thu" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Detail table */}
          <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden">
            <div className="px-4 py-3 border-b border-border">
              <h3 className="text-sm font-semibold">Chi tiết theo ngày</h3>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-border">
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Ngày</th>
                  <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Doanh thu</th>
                  <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Số đơn</th>
                </tr>
              </thead>
              <tbody>
                {revenueFiltered.map((d, i) => (
                  <tr key={d.date} className={cn('border-b border-border last:border-0', i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50')}>
                    <td className="px-4 py-2.5 font-medium">{d.date}</td>
                    <td className="px-4 py-2.5 text-right text-blue-600 font-semibold">{formatCurrencyFull(d.revenue)}</td>
                    <td className="px-4 py-2.5 text-right">{d.orderCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* ── BÁN HÀNG ── */}
        <TabsContent value="sales" className="space-y-4">
          <div className="flex gap-2 flex-wrap">
            {[
              { key: 'customer', label: 'Theo khách hàng' },
              { key: 'product', label: 'Theo sản phẩm' },
              { key: 'staff', label: 'Theo nhân viên' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setSalesSubTab(tab.key)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors',
                  salesSubTab === tab.key
                    ? 'bg-primary text-white border-primary'
                    : 'bg-surface text-muted-foreground border-border hover:border-primary/50'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {salesSubTab === 'customer' && (
            <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <h3 className="text-sm font-semibold">Top 5 khách hàng</h3>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-border">
                    <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Khách hàng</th>
                    <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Số đơn</th>
                    <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Doanh thu</th>
                  </tr>
                </thead>
                <tbody>
                  {salesByCustomer.map((c, i) => (
                    <tr key={i} className={cn('border-b border-border last:border-0', i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50')}>
                      <td className="px-4 py-2.5 font-medium">{c.name}</td>
                      <td className="px-4 py-2.5 text-right">{c.orders}</td>
                      <td className="px-4 py-2.5 text-right text-blue-600 font-semibold">{formatCurrencyFull(c.revenue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {salesSubTab === 'product' && (
            <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <h3 className="text-sm font-semibold">Top 5 sản phẩm</h3>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-border">
                    <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Sản phẩm</th>
                    <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Số lượng</th>
                    <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Doanh thu</th>
                  </tr>
                </thead>
                <tbody>
                  {salesByProduct.map((p, i) => (
                    <tr key={i} className={cn('border-b border-border last:border-0', i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50')}>
                      <td className="px-4 py-2.5 font-medium">{p.name}</td>
                      <td className="px-4 py-2.5 text-right">{p.qty.toLocaleString()}</td>
                      <td className="px-4 py-2.5 text-right text-blue-600 font-semibold">{formatCurrencyFull(p.revenue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {salesSubTab === 'staff' && (
            <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <h3 className="text-sm font-semibold">Top 5 nhân viên</h3>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-border">
                    <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Nhân viên</th>
                    <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Số đơn</th>
                    <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Doanh thu</th>
                  </tr>
                </thead>
                <tbody>
                  {salesByStaff.map((s, i) => (
                    <tr key={i} className={cn('border-b border-border last:border-0', i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50')}>
                      <td className="px-4 py-2.5 font-medium">{s.name}</td>
                      <td className="px-4 py-2.5 text-right">{s.orders}</td>
                      <td className="px-4 py-2.5 text-right text-blue-600 font-semibold">{formatCurrencyFull(s.revenue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </TabsContent>

        {/* ── NHẬP HÀNG ── */}
        <TabsContent value="purchase" className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <StatCard label="Tổng chi phí" value={formatCurrencyFull(totalPurchaseCost)} iconColor="text-red-500" />
            <StatCard label="Số phiếu nhập" value={totalPurchaseOrders.toLocaleString()} iconColor="text-amber-500" />
            <StatCard label="TB chi/phiếu" value={totalPurchaseOrders > 0 ? formatCurrencyFull(Math.round(totalPurchaseCost / totalPurchaseOrders)) : '0 đ'} iconColor="text-blue-500" />
          </div>

          {purchaseArray.length > 0 && (
            <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <h3 className="text-sm font-semibold">Chi phí theo nhà cung cấp</h3>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-border">
                    <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Nhà cung cấp</th>
                    <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Số phiếu</th>
                    <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Tổng chi</th>
                  </tr>
                </thead>
                <tbody>
                  {purchaseArray.map((p, i) => (
                    <tr key={i} className={cn('border-b border-border last:border-0', i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50')}>
                      <td className="px-4 py-2.5 font-medium">{p.name}</td>
                      <td className="px-4 py-2.5 text-right">{p.count}</td>
                      <td className="px-4 py-2.5 text-right text-red-600 font-semibold">{formatCurrencyFull(p.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </TabsContent>

        {/* ── KHO HÀNG ── */}
        <TabsContent value="inventory" className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <StatCard label="Tổng giá trị tồn kho" value={formatCurrencyFull(totalInventoryValue)} iconColor="text-emerald-500" />
            <StatCard label="Cảnh báo" value={lowStockItems.length} subValue="sản phẩm" iconColor="text-amber-500" />
          </div>

          {/* Alert table */}
          {lowStockItems.length > 0 && (
            <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <h3 className="text-sm font-semibold">Cảnh báo tồn kho</h3>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-border">
                    <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Sản phẩm</th>
                    <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Tồn kho</th>
                    <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Tối thiểu</th>
                    <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {lowStockItems.map((item, i) => (
                    <tr key={item.id} className={cn('border-b border-border last:border-0', i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50')}>
                      <td className="px-4 py-2.5 font-medium">{item.productName}</td>
                      <td className={cn('px-4 py-2.5 text-right font-semibold', item.closingStock === 0 ? 'text-red-600' : 'text-amber-600')}>
                        {item.closingStock}
                      </td>
                      <td className="px-4 py-2.5 text-right text-muted-foreground">{item.minStock}</td>
                      <td className="px-4 py-2.5">
                        <Badge variant={item.alertStatus === 'out_of_stock' ? 'danger' : 'warning'} size="sm" dot>
                          {item.alertStatus === 'out_of_stock' ? 'Hết hàng' : 'Sắp hết'}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Full stock table */}
          <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden">
            <div className="px-4 py-3 border-b border-border">
              <h3 className="text-sm font-semibold">Tồn kho hiện tại</h3>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-border">
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Sản phẩm</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Danh mục</th>
                  <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Tồn kho</th>
                  <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Giá trị</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((item, i) => (
                  <tr key={item.id} className={cn('border-b border-border last:border-0', i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50')}>
                    <td className="px-4 py-2.5 font-medium">{item.productName}</td>
                    <td className="px-4 py-2.5 text-muted-foreground text-xs">{item.category}</td>
                    <td className={cn('px-4 py-2.5 text-right font-semibold',
                      item.closingStock === 0 ? 'text-red-600' :
                      item.closingStock < item.minStock ? 'text-amber-600' : 'text-success'
                    )}>
                      {item.closingStock} {item.unit}
                    </td>
                    <td className="px-4 py-2.5 text-right text-muted-foreground">
                      {formatCurrencyFull(item.closingStock * (item.avgCost || 0))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* ── CÔNG NỢ ── */}
        <TabsContent value="receivables" className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <StatCard label="Tổng phải thu" value={formatCurrencyFull(totalReceivable)} iconColor="text-blue-500" />
            <StatCard label="Quá hạn" value={formatCurrencyFull(overdueReceivable)} iconColor="text-red-500" />
            <StatCard label="Sắp đến hạn" value={formatCurrencyFull(warningReceivable)} iconColor="text-amber-500" />
          </div>

          {/* Bar chart */}
          {receivableChartData.length > 0 && (
            <div className="bg-surface border border-border rounded-[var(--radius-lg)] p-4">
              <h3 className="text-sm font-semibold mb-4">Công nợ theo khách hàng</h3>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={receivableChartData} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 10 }} stroke="var(--muted-foreground)" tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} stroke="var(--muted-foreground)" width={120} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} name="Còn nợ" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Aging table */}
          <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden">
            <div className="px-4 py-3 border-b border-border">
              <h3 className="text-sm font-semibold">Bảng công nợ chi tiết</h3>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-border">
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Khách hàng</th>
                  <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Tổng bán</th>
                  <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Đã thu</th>
                  <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Còn nợ</th>
                  <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Ngày quá hạn</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {receivableByCustomer.map((r, i) => (
                  <tr key={r.id} className={cn('border-b border-border last:border-0', i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50')}>
                    <td className="px-4 py-2.5 font-medium">{r.customerName}</td>
                    <td className="px-4 py-2.5 text-right text-muted-foreground">{formatCurrencyFull(r.totalBilled)}</td>
                    <td className="px-4 py-2.5 text-right text-success">{formatCurrencyFull(r.totalPaid)}</td>
                    <td className={cn('px-4 py-2.5 text-right font-semibold', r.totalOutstanding > 0 ? 'text-red-600' : 'text-success')}>
                      {formatCurrencyFull(r.totalOutstanding)}
                    </td>
                    <td className="px-4 py-2.5 text-right text-muted-foreground">{r.overdueDays > 0 ? `${r.overdueDays} ngày` : '—'}</td>
                    <td className="px-4 py-2.5">
                      <Badge
                        variant={r.status === 'overdue' ? 'danger' : r.status === 'warning' ? 'warning' : 'success'}
                        size="sm"
                        dot
                      >
                        {r.status === 'overdue' ? 'Quá hạn' : r.status === 'warning' ? 'Sắp đến hạn' : 'Bình thường'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
