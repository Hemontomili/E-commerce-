import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

type WishlistState = {
  ids: string[];
  toggle: (id: string) => void;
  load: () => Promise<void>;
  loaded: boolean;
};

const KEY = 'wishlist:v1';

export const useWishlistStore = create<WishlistState>((set, get) => ({
  ids: [],
  loaded: false,
  toggle: (id) => {
    const has = get().ids.includes(id);
    const ids = has ? get().ids.filter((x) => x !== id) : [...get().ids, id];
    set({ ids });
    AsyncStorage.setItem(KEY, JSON.stringify(ids)).catch(() => {});
  },
  load: async () => {
    try {
      const raw = await AsyncStorage.getItem(KEY);
      if (raw) set({ ids: JSON.parse(raw), loaded: true });
      else set({ loaded: true });
    } catch {
      set({ loaded: true });
    }
  },
}));

