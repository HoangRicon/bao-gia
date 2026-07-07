'use client';

import * as React from 'react';
import { Plus } from 'lucide-react';
import { useUIStore } from '@/stores/ui-store';

export function FAB() {
  const { setShowQuickAdd } = useUIStore();

  return (
    <button
      onClick={() => setShowQuickAdd(true)}
      className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-30 h-14 w-14 lg:h-12 lg:w-auto lg:px-5 rounded-full lg:rounded-xl bg-primary text-white shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 active:scale-95 transition-all duration-150 flex items-center justify-center gap-2 font-medium text-sm group"
    >
      <Plus className="h-5 w-5" />
      <span className="hidden lg:inline">Đơn mới</span>
    </button>
  );
}
