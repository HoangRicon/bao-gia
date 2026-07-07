'use client';

import * as React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { getOrderStatusCounts } from '@/data/mock-data';
import { cn } from '@/lib/utils';

const COLORS = {
  delivered: '#10b981',
  delivering: '#2563eb',
  confirmed: '#6366f1',
  pending: '#f59e0b',
  cancelled: '#94a3b8',
};

const LABELS = {
  delivered: 'Đã giao',
  delivering: 'Đang giao',
  confirmed: 'Đã xác nhận',
  pending: 'Chờ xác nhận',
  cancelled: 'Đã hủy',
};

export function OrderStatusChart() {
  const counts = getOrderStatusCounts();
  const data = Object.entries(counts)
    .filter(([, count]) => count > 0)
    .map(([name, value]) => ({ name, value, label: LABELS[name as keyof typeof LABELS] }));

  const total = data.reduce((sum, d) => sum + d.value, 0);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const d = payload[0].payload;
      return (
        <div className="bg-slate-900 text-white px-3 py-2 rounded-lg shadow-lg text-sm">
          <p className="font-medium">{d.label}</p>
          <p className="text-slate-300">{d.value} đơn ({Math.round((d.value / total) * 100)}%)</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-surface border border-border rounded-[var(--radius-lg)] p-4">
      <h3 className="font-semibold text-sm mb-4">Trạng thái đơn hàng hôm nay</h3>
      {total === 0 ? (
        <div className="flex flex-col items-center justify-center h-[200px]">
          <p className="text-sm text-muted-foreground">Chưa có đơn hàng nào</p>
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <div className="relative" style={{ width: 140, height: 140 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-foreground">{total}</span>
              <span className="text-xs text-muted-foreground">đơn</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 flex-1">
            {data.map((d) => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={cn('h-2.5 w-2.5 rounded-full', `bg-[${COLORS[d.name as keyof typeof COLORS]}]`)} style={{ backgroundColor: COLORS[d.name as keyof typeof COLORS] }} />
                  <span className="text-xs text-muted-foreground">{d.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-foreground">{d.value}</span>
                  <span className="text-xs text-muted-foreground w-8 text-right">{Math.round((d.value / total) * 100)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
