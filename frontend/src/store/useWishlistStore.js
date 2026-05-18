import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],

      toggle: (product) => {
        const exists = get().items.some((p) => p.id === product.id)
        if (exists) {
          set({ items: get().items.filter((p) => p.id !== product.id) })
          return false
        }
        set({ items: [...get().items, product] })
        return true
      },

      remove: (id) => set({ items: get().items.filter((p) => p.id !== id) }),

      isInWishlist: (id) => get().items.some((p) => p.id === id),
    }),
    { name: 'yasiro-wishlist' },
  ),
)

export const selectWishlistCount = (state) => state.items.length
