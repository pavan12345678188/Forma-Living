import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from './useCart';
import type { Review } from '../data/products';

export type OrderStatus = 'confirmed' | 'crafted' | 'quality_check' | 'shipped' | 'delivered';

export type StoredOrder = {
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  deliveryMethod: string;
  deliveryWindow: string;
  address: {
    fullName: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod: string;
  giftNote?: string;
};

export type SwatchRequest = {
  id: string;
  createdAt: string;
  fullName: string;
  email: string;
  address: string;
  swatches: { name: string; color: string }[];
};

export type ShowroomBooking = {
  id: string;
  createdAt: string;
  showroomCity: string;
  fullName: string;
  email: string;
  phone: string;
  date: string;
  slot: string;
  notes?: string;
};

export type SavedAddress = {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
};

type AccountState = {
  signedIn: boolean;
  user: {
    name: string;
    email: string;
    phone: string;
    isTrade: boolean;
  };
  addresses: SavedAddress[];
  orders: StoredOrder[];
  swatchRequests: SwatchRequest[];
  bookings: ShowroomBooking[];
  restockAlerts: string[];
  recentlyViewed: string[];
  customReviews: Record<string, Review[]>;
  helpfulVotes: string[];
  newsletterEmail: string | null;
  signIn: (name: string, email: string) => void;
  signOut: () => void;
  updateProfile: (patch: Partial<AccountState['user']>) => void;
  addAddress: (addr: Omit<SavedAddress, 'id'>) => void;
  removeAddress: (id: string) => void;
  addOrder: (order: StoredOrder) => void;
  addSwatchRequest: (req: Omit<SwatchRequest, 'id' | 'createdAt'>) => void;
  addBooking: (b: Omit<ShowroomBooking, 'id' | 'createdAt'>) => void;
  addRestockAlert: (productId: string) => void;
  recordView: (productId: string) => void;
  addReview: (productId: string, rev: Omit<Review, 'id' | 'date' | 'verified' | 'helpful'>) => void;
  toggleHelpful: (reviewId: string) => void;
  subscribeNewsletter: (email: string) => void;
};

export const useAccount = create<AccountState>()(
  persist(
    (set) => ({
      signedIn: false,
      user: {
        name: 'Aarav Sharma',
        email: 'aarav.sharma@example.com',
        phone: '+91 98450 22190',
        isTrade: false,
      },
      addresses: [
        {
          id: 'addr-1',
          label: 'Home · Indiranagar',
          fullName: 'Aarav Sharma',
          phone: '+91 98450 22190',
          street: '74, 6th Cross, Defence Colony, Indiranagar',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560038',
        },
      ],
      orders: [],
      swatchRequests: [],
      bookings: [],
      restockAlerts: [],
      recentlyViewed: ['rowan-chair', 'sunday-sofa'],
      customReviews: {},
      helpfulVotes: [],
      newsletterEmail: null,
      signIn: (name, email) =>
        set((s) => ({
          signedIn: true,
          user: { ...s.user, name: name || s.user.name, email: email || s.user.email },
        })),
      signOut: () => set({ signedIn: false }),
      updateProfile: (patch) => set((s) => ({ user: { ...s.user, ...patch } })),
      addAddress: (addr) =>
        set((s) => ({ addresses: [...s.addresses, { ...addr, id: `addr-${Date.now()}` }] })),
      removeAddress: (id) =>
        set((s) => ({ addresses: s.addresses.filter((a) => a.id !== id) })),
      addOrder: (order) => set((s) => ({ orders: [order, ...s.orders] })),
      addSwatchRequest: (req) =>
        set((s) => ({
          swatchRequests: [
            { ...req, id: `SW-${Math.floor(1000 + Math.random() * 9000)}`, createdAt: new Date().toISOString() },
            ...s.swatchRequests,
          ],
        })),
      addBooking: (b) =>
        set((s) => ({
          bookings: [
            { ...b, id: `APT-${Math.floor(1000 + Math.random() * 9000)}`, createdAt: new Date().toISOString() },
            ...s.bookings,
          ],
        })),
      addRestockAlert: (productId) =>
        set((s) => ({
          restockAlerts: s.restockAlerts.includes(productId)
            ? s.restockAlerts
            : [...s.restockAlerts, productId],
        })),
      recordView: (productId) =>
        set((s) => ({
          recentlyViewed: [productId, ...s.recentlyViewed.filter((x) => x !== productId)].slice(0, 6),
        })),
      addReview: (productId, rev) =>
        set((s) => {
          const list = s.customReviews[productId] || [];
          const newRev: Review = {
            ...rev,
            id: `rev-${Date.now()}`,
            date: new Date().toISOString().slice(0, 10),
            verified: true,
            helpful: 0,
          };
          return {
            customReviews: { ...s.customReviews, [productId]: [newRev, ...list] },
          };
        }),
      toggleHelpful: (reviewId) =>
        set((s) => ({
          helpfulVotes: s.helpfulVotes.includes(reviewId)
            ? s.helpfulVotes.filter((x) => x !== reviewId)
            : [...s.helpfulVotes, reviewId],
        })),
      subscribeNewsletter: (newsletterEmail) => set({ newsletterEmail }),
    }),
    { name: 'forma-account-v3' }
  )
);
