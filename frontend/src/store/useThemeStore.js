import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useThemeStore = create(
  persist(
    (set, get) => ({
      dark: false,

      toggle: () => {
        const next = !get().dark
        document.body.classList.toggle('dark', next)
        set({ dark: next })
      },

      init: () => {
        const dark = get().dark
        document.body.classList.toggle('dark', dark)
      },
    }),
    { name: 'yasiro-theme' },
  ),
)
