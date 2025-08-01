// src/store/useAuthStore.ts
import { create } from 'zustand';
import { User } from '@/types/user';
import { fetchUser } from '@/lib/auth/fetchUser';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  fetchCurrentUser: () => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  error: null,

  fetchCurrentUser: async () => {
    set({ loading: true, error: null });
    try {
      const user = await fetchUser();
      set({ user, loading: false });
    } catch (err: any) {
      set({ user: null, loading: false, error: err.message });
    }
  },

  logout: () => {
    set({ user: null });
    // (اختیاری) مثلاً پاک کردن کوکی از طریق API
    fetch('/api/auth/logout', { method: 'POST' });
  }
}));
