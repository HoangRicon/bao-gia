'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon?: LucideIcon;
  iconColor?: string;
  trend?: { value: number; label?: string };
  className?: string;
}

export function StatCard({ label, value, subValue, icon: Icon, iconColor = 'text-primary', trend, className }: StatCardProps) {
  return (
    <div className={cn('bg-surface border border-border rounded-[var(--radius-lg)] p-4', className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold text-foreground mt-1 tracking-tight">{value}</p>
          {subValue && <p className="text-xs text-muted-foreground mt-0.5">{subValue}</p>}
          {trend && (
            <div className={cn('flex items-center gap-1 text-xs font-medium mt-1', trend.value >= 0 ? 'text-success' : 'text-danger')}>
              <svg className={cn('h-3 w-3', trend.value < 0 && 'rotate-180')} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path d="M5 15l7-7 7 7" />
              </svg>
              <span>{Math.abs(trend.value)}%{trend.label && ` ${trend.label}`}</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className={cn('h-10 w-10 rounded-[var(--radius)] flex items-center justify-center bg-primary/10 shrink-0', iconColor)}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  );
}
