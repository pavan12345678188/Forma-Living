import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { promoCodes } from '../data/editorial';

export type CartItem = {
  key: string;
  id: string;
  name: string;
  finishName: string;
  finishColor: string;
  frameName: string;
  width: number;
  sku: string;
  price: number;
  qty: number;
};

type CartState = {
  items: CartItem[];
  promoCode: string | null;
  giftNote: string;
  whiteGlove: boolean;
  addItem: (item: Omit<CartItem, 'key'>) => void;
  removeItem: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  applyPromo: (code: string, subtotal: number) => { ok: boolean; message: string };
  clearPromo: () => void;
  setGiftNote: (note: string) => void;
  setWhiteGlove: (val: boolean) => void;
};

export function makeCartKey(id: string, width: number, finishName: string, frameName: string) {
  return `${id}__${width}__${finishName}__${frameName}`.toLowerCase().replace(/\s+/g, '-');
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      promoCode: null,
      giftNote: '',
      whiteGlove: true,
      addItem: (item) => {
        const key = makeCartKey(item.id, item.width, item.finishName, item.frameName);
        set((s) => {
          const existing = s.items.find((x) => x.key === key);
          if (existing) {
            return {
              items: s.items.map((x) =>
                x.key === key ? { ...x, qty: Math.min(20, x.qty + item.qty) } : x
              ),
            };
          }
          return { items: [...s.items, { ...item, key }] };
        });
      },
      removeItem: (key) => set((s) => ({ items: s.items.filter((x) => x.key !== key) })),
      setQty: (key, qty) =>
        set((s) => ({
          items:
            qty < 1
              ? s.items.filter((x) => x.key !== key)
              : s.items.map((x) => (x.key === key ? { ...x, qty: Math.min(20, qty) } : x)),
        })),
      clear: () => set({ items: [], promoCode: null, giftNote: '' }),
      applyPromo: (rawCode, subtotal) => {
        const code = rawCode.trim().toUpperCase();
        const rule = promoCodes[code];
        if (!rule) return { ok: false, message: 'Code not recognized. Try FORMA10 or WELCOME5000.' };
        if (rule.minSubtotal && subtotal < rule.minSubtotal) {
          return { ok: false, message: `Requires a minimum subtotal of ₹${rule.minSubtotal.toLocaleString('en-IN')}.` };
        }
        set({ promoCode: code });
        return { ok: true, message: `Applied: ${rule.label}` };
      },
      clearPromo: () => set({ promoCode: null }),
      setGiftNote: (giftNote) => set({ giftNote }),
      setWhiteGlove: (whiteGlove) => set({ whiteGlove }),
    }),
    { name: 'forma-cart-v3' }
  )
);

export function computeDiscount(subtotal: number, promoCode: string | null): number {
  if (!promoCode) return 0;
  const rule = promoCodes[promoCode];
  if (!rule) return 0;
  if (rule.minSubtotal && subtotal < rule.minSubtotal) return 0;
  return rule.type === 'percent' ? Math.round((subtotal * rule.value) / 100) : Math.min(subtotal, rule.value);
}
