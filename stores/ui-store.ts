import { create } from 'zustand';

interface UIState {
  sidebarCollapsed: boolean;
  selectedOrderId: string | null;
  showQuickAdd: boolean;
  showCollectModal: boolean;
  selectedCustomerId: string | null;
  mobileNavOpen: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  selectOrder: (id: string | null) => void;
  setShowQuickAdd: (show: boolean) => void;
  setShowCollectModal: (show: boolean, customerId?: string) => void;
  setMobileNavOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  selectedOrderId: null,
  showQuickAdd: false,
  showCollectModal: false,
  selectedCustomerId: null,
  mobileNavOpen: false,
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  selectOrder: (id) => set({ selectedOrderId: id }),
  setShowQuickAdd: (show) => set({ showQuickAdd: show }),
  setShowCollectModal: (show, customerId) => set({ showCollectModal: show, selectedCustomerId: customerId || null }),
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
}));
