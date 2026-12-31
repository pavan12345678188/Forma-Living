import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type WishlistState = {
  ids: string[];
  toggle: (id: string) => boolean;
  remove: (id: string) => void;
  has: (id: string) => boolean;
};

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: ['rowan-chair', 'terra-coffee'],
      toggle: (id) => {
        const exists = get().ids.includes(id);
        set((s) => ({
          ids: exists ? s.ids.filter((x) => x !== id) : [...s.ids, id],
        }));
        return !exists;
      },
      remove: (id) => set((s) => ({ ids: s.ids.filter((x) => x !== id) })),
      has: (id) => get().ids.includes(id),
    }),
    { name: 'forma-wishlist-v3' }
  )
);
