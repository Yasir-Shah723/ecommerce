import { create } from 'zustand'

export const useUIStore = create((set) => ({
  mobileMenuOpen: false,
  quickViewProduct: null,
  searchOpen: false,
  loading: true,
  toasts: [],

  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  setQuickViewProduct: (product) => set({ quickViewProduct: product }),
  setSearchOpen: (open) => set({ searchOpen: open }),
  setLoading: (loading) => set({ loading }),

  addToast: (toast) => {
    const id = Date.now()
    set((s) => ({ toasts: [...s.toasts, { ...toast, id }] }))
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }))
    }, 3500)
  },

  removeToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}))
