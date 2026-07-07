'use client';

import * as React from 'react';
import { Search, X, ChevronDown, Filter, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './Button';
import { Input } from './Input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './Select';

interface FilterField {
  key: string;
  label: string;
  type: 'text' | 'select' | 'date' | 'daterange';
  placeholder?: string;
  options?: { value: string; label: string }[];
}

interface FilterBarProps {
  fields: FilterField[];
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
  onReset: () => void;
  searchPlaceholder?: string;
  searchable?: boolean;
  searchKey?: string;
}

export function FilterBar({
  fields,
  values,
  onChange,
  onReset,
  searchPlaceholder = 'Tìm kiếm...',
  searchable = true,
  searchKey = 'q',
}: FilterBarProps) {
  const [collapsed, setCollapsed] = React.useState(false);
  const hasActiveFilters = Object.values(values).some((v) => v && v !== 'all' && v !== '');
  const activeCount = Object.values(values).filter((v) => v && v !== 'all' && v !== '').length;

  return (
    <div className="bg-surface border border-border rounded-[var(--radius-lg)] overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 py-3">
        {searchable && (
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={values[searchKey] || ''}
              onChange={(e) => onChange(searchKey, e.target.value)}
              placeholder={searchPlaceholder}
              className="h-9 w-full pl-9 pr-4 rounded-[var(--radius)] border border-border bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            {values[searchKey] && (
              <button
                onClick={() => onChange(searchKey, '')}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-5 w-5 flex items-center justify-center rounded-full hover:bg-slate-200 transition-colors"
              >
                <X className="h-3 w-3 text-muted-foreground" />
              </button>
            )}
          </div>
        )}

        <div className="flex items-center gap-2 ml-auto">
          {activeCount > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded-full">
                {activeCount} bộ lọc
              </span>
              <button
                onClick={onReset}
                className="text-xs text-muted-foreground hover:text-danger flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                Xóa lọc
              </button>
            </div>
          )}

          {fields.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCollapsed(!collapsed)}
              className={cn('gap-1.5', hasActiveFilters && 'text-primary')}
            >
              <Filter className="h-4 w-4" />
              Lọc
              {hasActiveFilters && (
                <span className="h-4 w-4 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center">
                  {activeCount}
                </span>
              )}
              <ChevronDown className={cn('h-3 w-3 transition-transform', collapsed && '-rotate-90')} />
            </Button>
          )}
        </div>
      </div>

      {/* Filter fields */}
      {!collapsed && fields.length > 0 && (
        <div className="px-4 pb-3 border-t border-border pt-3">
          <div className="flex flex-wrap gap-3">
            {fields.map((field) => (
              <div key={field.key} className="min-w-[160px]">
                <Select value={values[field.key] || ''} onValueChange={(v) => onChange(field.key, v)}>
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue placeholder={field.placeholder || field.label} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{field.placeholder || `Tất cả ${field.label}`}</SelectItem>
                    {field.options?.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
