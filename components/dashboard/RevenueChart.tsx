'use client';

import * as React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { revenueData } from '@/data/mock-data';
import { formatCurrencyFull, cn } from '@/lib/utils';
import { BarChart3 } from 'lucide-react';

type Range = '7d' | '30d' | 'month';

const RANGES: { key: Range; label: string }[] = [
  { key: '7d', label: '7 ngày' },
  { key: '30d', label: '30 ngày' },
  { key: 'month', label: 'Tháng này' },
];

function useMockRangeData(range: Range) {
  const base = revenueData;
  if (range === '7d') return base;
  if (range === '30d' || range === 'month') {
    const today = new Date();
    const days = range === '30d' ? 30 : new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    const result = [];
    for (let i = days - 1; i >= 0; i--) {
      const dt = new Date(today);
      dt.setDate(dt.getDate() - i);
      const dateStr = dt.toISOString().split('T')[0];
      const label = `${dt.getDate()}/${dt.getMonth() + 1}`;
      const found = base.find((d) => d.date === dateStr);
      if (found) {
        result.push(found);
      } else {
        result.push({
          date: dateStr,
          label,
          revenue: Math.floor(Math.random() * 10_000_000) + 8_000_000,
          orderCount: Math.floor(Math.random() * 8) + 5,
        });
      }
    }
    return result;
  }
  return base;
}

export function RevenueChart() {
  const [range, setRange] = React.useState<Range>('7d');
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);
  const data = useMockRangeData(range);

  const totalRevenue = data.reduce((s, d) => s + d.revenue, 0);
  const avgRevenue = Math.round(totalRevenue / data.length);
  const maxRevenue = Math.max(...data.map((d) => d.revenue));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white px-3 py-2 rounded-lg shadow-lg text-sm">
          <p className="font-medium">{label}</p>
          <p className="text-slate-300">{formatCurrencyFull(payload[0].value)}</p>
          <p className="text-slate-400 text-xs">{payload[0].payload.orderCount} đơn</p>
        </div>
      );
    }
    return null;
  };

  const today = new Date().getDay();
  const dayColors = ['#e2e8f0', '#e2e8f0', '#2563eb', '#e2e8f0', '#e2e8f0', '#e2e8f0', '#e2e8f0'];
  dayColors[today === 0 ? 0 : today === 6 ? 6 : today - 1] = '#2563eb';

  const onMouseEnter = (_: any, index: number) => setHoveredIndex(index);
  const onMouseLeave = () => setHoveredIndex(null);

  return (
    <div className="bg-surface border border-border rounded-[var(--radius-lg)] p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          <h3 className="font-semibold text-sm">Doanh thu</h3>
        </div>
        {/* Range selector */}
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-0.5">
          {RANGES.map((r) => (
            <button
              key={r.key}
              onClick={() => setRange(r.key)}
              className={cn(
                'px-3 py-1.5 text-xs font-medium rounded-md transition-colors',
                range === r.key
                  ? 'bg-white text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary chips */}
      <div className="flex items-center gap-4 mb-4">
        <div>
          <p className="text-xs text-muted-foreground">Tổng</p>
          <p className="text-base font-bold text-foreground">{formatCurrencyFull(totalRevenue)}</p>
        </div>
        <div className="h-6 w-px bg-border" />
        <div>
          <p className="text-xs text-muted-foreground">Trung bình/ngày</p>
          <p className="text-base font-semibold text-muted-foreground">{formatCurrencyFull(avgRevenue)}</p>
        </div>
        <div className="h-6 w-px bg-border" />
        <div>
          <p className="text-xs text-muted-foreground">Cao nhất</p>
          <p className="text-base font-semibold text-success">{formatCurrencyFull(maxRevenue)}</p>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#64748b', fontSize: 11 }}
            interval={range === '7d' ? 0 : Math.floor(data.length / 7)}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#64748b', fontSize: 11 }}
            tickFormatter={(value) => formatCurrencyFull(value)}
            width={68}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(37, 99, 235, 0.05)' }} />
          <Bar
            dataKey="revenue"
            radius={[4, 4, 0, 0]}
            maxBarSize={range === '7d' ? 40 : 20}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
          >
            {data.map((entry, index) => {
              let fill = '#2563eb';
              if (range === '7d') {
                fill = hoveredIndex === index ? '#1d4ed8' : dayColors[index % 7];
              } else {
                const max = maxRevenue;
                const ratio = entry.revenue / max;
                if (hoveredIndex === index) {
                  fill = '#1d4ed8';
                } else if (ratio > 0.8) {
                  fill = '#2563eb';
                } else if (ratio > 0.5) {
                  fill = '#3b82f6';
                } else {
                  fill = '#93c5fd';
                }
              }
              return <Cell key={`cell-${index}`} fill={fill} />;
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
