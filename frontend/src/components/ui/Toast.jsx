import { AnimatePresence, motion } from 'framer-motion'
import { FiCheck, FiHeart, FiShoppingBag, FiX } from 'react-icons/fi'
import { useUIStore } from '../../store/useUIStore'

const icons = {
  success: FiCheck,
  cart: FiShoppingBag,
  wishlist: FiHeart,
}

export default function ToastContainer() {
  const { toasts, removeToast } = useUIStore()

  return (
    <motion.div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = icons[toast.type] || FiCheck
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 80, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 80, scale: 0.9 }}
              className="pointer-events-auto glass-panel luxury-shadow flex items-center gap-3 px-5 py-4 min-w-[280px]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bronze/20 text-bronze">
                <Icon size={16} />
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium">{toast.title}</p>
                {toast.message && <p className="text-xs opacity-60 mt-0.5">{toast.message}</p>}
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="opacity-40 hover:opacity-100 transition-opacity"
                aria-label="Dismiss"
              >
                <FiX size={16} />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </motion.div>
  )
}
