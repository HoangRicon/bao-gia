'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  iconColor?: string;
  trend?: { value: number; label: string };
  onClick?: () => void;
  active?: boolean;
}

export function MetricCard({ title, value, subtitle, icon: Icon, iconColor = 'text-primary', trend, onClick, active }: MetricCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left bg-surface border border-border rounded-[var(--radius-lg)] p-4 transition-all duration-150',
        'hover:shadow-md hover:border-primary/30 active:scale-[0.99]',
        onClick && 'cursor-pointer',
        active && 'ring-2 ring-primary/30 border-primary/50 bg-primary/5'
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground tracking-tight">{value}</p>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
          {trend && (
            <div className={cn('flex items-center gap-1 text-xs font-medium', trend.value >= 0 ? 'text-success' : 'text-danger')}>
              <svg
                className={cn('h-3 w-3', trend.value < 0 && 'rotate-180')}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path d="M5 15l7-7 7 7" />
              </svg>
              <span>{Math.abs(trend.value)}% {trend.label}</span>
            </div>
          )}
        </div>
        <div className={cn('h-10 w-10 rounded-[var(--radius)] flex items-center justify-center bg-primary/10', iconColor)}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </button>
  );
}
