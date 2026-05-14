import { create } from 'zustand';
import { tokenManager } from '../utils/tokenManager';

const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true, // true on boot while we attempt refresh

  setUser: (user, accessToken) => {
    tokenManager.set(accessToken);
    set({ user, isAuthenticated: true, isLoading: false });
  },

  updateUser: (partial) =>
    set((state) => ({ user: { ...state.user, ...partial } })),

  logout: () => {
    tokenManager.clear();
    set({ user: null, isAuthenticated: false, isLoading: false });
  },

  setLoading: (isLoading) => set({ isLoading }),

  // Expose getter for convenience
  getUser: () => get().user,
}));

export default useAuthStore;
