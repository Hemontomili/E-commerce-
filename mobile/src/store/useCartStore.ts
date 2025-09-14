import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

export type CartItem = {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  image?: string;
  variant?: Record<string, any>;
};

type CartState = {
  items: CartItem[];
  loaded: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
  load: () => Promise<void>;
};

const STORAGE_KEY = 'cart:v1';

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  loaded: false,
  addItem: (item) => {
    const existing = get().items.find((i) => i.productId === item.productId);
    let items: CartItem[];
    if (existing) {
      items = get().items.map((i) =>
        i.productId === item.productId ? { ...i, quantity: i.quantity + item.quantity } : i,
      );
    } else {
      items = [...get().items, item];
    }
    set({ items });
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items)).catch(() => {});
  },
  removeItem: (productId) => {
    const items = get().items.filter((i) => i.productId !== productId);
    set({ items });
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items)).catch(() => {});
  },
  setQuantity: (productId, quantity) => {
    const items = get().items.map((i) => (i.productId === productId ? { ...i, quantity } : i));
    set({ items });
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items)).catch(() => {});
  },
  clear: () => {
    set({ items: [] });
    AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
  },
  load: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) set({ items: JSON.parse(raw), loaded: true });
      else set({ loaded: true });
    } catch (e) {
      set({ loaded: true });
    }
  },
}));

