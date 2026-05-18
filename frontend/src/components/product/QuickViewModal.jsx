import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiX } from 'react-icons/fi'
import { useCartStore } from '../../store/useCartStore'
import { useUIStore } from '../../store/useUIStore'
import { formatPrice } from '../../utils/format'
import Button from '../ui/Button'

export default function QuickViewModal() {
  const product = useUIStore((s) => s.quickViewProduct)
  const setQuickViewProduct = useUIStore((s) => s.setQuickViewProduct)
  const addItem = useCartStore((s) => s.addItem)
  const addToast = useUIStore((s) => s.addToast)

  const close = () => setQuickViewProduct(null)

  const handleAdd = () => {
    addItem(product)
    addToast({ type: 'cart', title: 'Added to cart', message: product.name })
    close()
  }

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[90] bg-espresso/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 z-[95] w-[95vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 glass-panel luxury-shadow overflow-hidden"
          >
            <button
              onClick={close}
              className="absolute top-4 right-4 z-10 p-2 hover:opacity-60 transition-opacity"
              aria-label="Close"
            >
              <FiX size={24} />
            </button>
            <div className="grid md:grid-cols-2">
              <div className="aspect-square md:aspect-auto bg-cream-dark">
                <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <p className="text-[10px] uppercase tracking-[0.3em] text-bronze mb-2">{product.category}</p>
                <h2 className="font-display text-3xl mb-4">{product.name}</h2>
                <p className="text-sm opacity-70 leading-relaxed mb-6 line-clamp-3">{product.description}</p>
                <p className="text-2xl font-medium mb-6">{formatPrice(product.price)}</p>
                <div className="flex gap-3">
                  <Button onClick={handleAdd} className="flex-1">Add to Cart</Button>
                  <Link to={`/product/${product.id}`} onClick={close}>
                    <Button variant="secondary">View Details</Button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
