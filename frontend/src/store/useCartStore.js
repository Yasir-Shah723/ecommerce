import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const calcSubtotal = (items) => items.reduce((sum, i) => sum + i.price * i.quantity, 0)

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      promoCode: '',
      promoApplied: false,

      addItem: (product, options = {}) => {
        const { size = product.sizes?.[0], color = product.colors?.[0], quantity = 1 } = options
        const key = `${product.id}-${size}-${color}`
        const existing = get().items.find((i) => i.key === key)

        if (existing) {
          set({
            items: get().items.map((i) =>
              i.key === key ? { ...i, quantity: i.quantity + quantity } : i,
            ),
          })
        } else {
          set({
            items: [
              ...get().items,
              { key, product, size, color, quantity, price: product.price },
            ],
          })
        }
      },

      removeItem: (key) => set({ items: get().items.filter((i) => i.key !== key) }),

      updateQuantity: (key, quantity) => {
        if (quantity < 1) {
          get().removeItem(key)
          return
        }
        set({
          items: get().items.map((i) => (i.key === key ? { ...i, quantity } : i)),
        })
      },

      clearCart: () => set({ items: [], promoApplied: false, promoCode: '' }),

      applyPromo: (code) => {
        const valid = code.toUpperCase() === 'YASIRO20'
        set({ promoCode: code, promoApplied: valid })
        return valid
      },
    }),
    { name: 'yasiro-cart' },
  ),
)

export const selectCartSubtotal = (state) => calcSubtotal(state.items)
export const selectCartDiscount = (state) => (state.promoApplied ? calcSubtotal(state.items) * 0.2 : 0)
export const selectCartShipping = (state) => {
  const sub = calcSubtotal(state.items)
  return sub >= 200 || sub === 0 ? 0 : 15
}
export const selectCartTotal = (state) => {
  const sub = calcSubtotal(state.items)
  const discount = state.promoApplied ? sub * 0.2 : 0
  const shipping = sub >= 200 || sub === 0 ? 0 : 15
  return sub - discount + shipping
}
export const selectCartItemCount = (state) => state.items.reduce((sum, i) => sum + i.quantity, 0)
