import { create } from 'zustand';

export type Toast = {
  id: string;
  message: string;
  tone?: 'dark' | 'success' | 'warn';
};

type UIState = {
  cartOpen: boolean;
  searchOpen: boolean;
  quickViewId: string | null;
  compareIds: string[];
  compareOpen: boolean;
  swatchOpen: boolean;
  tradeOpen: boolean;
  conciergeOpen: boolean;
  announcementDismissed: boolean;
  toasts: Toast[];
  setCartOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  setQuickViewId: (id: string | null) => void;
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  setCompareOpen: (v: boolean) => void;
  setSwatchOpen: (v: boolean) => void;
  setTradeOpen: (v: boolean) => void;
  setConciergeOpen: (v: boolean) => void;
  dismissAnnouncement: () => void;
  pushToast: (message: string, tone?: Toast['tone']) => void;
  dismissToast: (id: string) => void;
};

export const useUI = create<UIState>((set, get) => ({
  cartOpen: false,
  searchOpen: false,
  quickViewId: null,
  compareIds: [],
  compareOpen: false,
  swatchOpen: false,
  tradeOpen: false,
  conciergeOpen: false,
  announcementDismissed: false,
  toasts: [],
  setCartOpen: (cartOpen) => set({ cartOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setQuickViewId: (quickViewId) => set({ quickViewId }),
  toggleCompare: (id) => {
    const cur = get().compareIds;
    if (cur.includes(id)) {
      set({ compareIds: cur.filter((x) => x !== id) });
    } else if (cur.length >= 3) {
      get().pushToast('Compare up to 3 pieces at a time.', 'warn');
    } else {
      set({ compareIds: [...cur, id] });
      get().pushToast('Added to comparison tray.');
    }
  },
  clearCompare: () => set({ compareIds: [], compareOpen: false }),
  setCompareOpen: (compareOpen) => set({ compareOpen }),
  setSwatchOpen: (swatchOpen) => set({ swatchOpen }),
  setTradeOpen: (tradeOpen) => set({ tradeOpen }),
  setConciergeOpen: (conciergeOpen) => set({ conciergeOpen }),
  dismissAnnouncement: () => set({ announcementDismissed: true }),
  pushToast: (message, tone = 'dark') => {
    const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    set((s) => ({ toasts: [...s.toasts.slice(-2), { id, message, tone }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
    }, 3200);
  },
  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));
