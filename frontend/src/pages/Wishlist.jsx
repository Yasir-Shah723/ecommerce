import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiGrid, FiHeart, FiList } from 'react-icons/fi'
import { usePageTitle } from '../hooks/usePageTitle'
import { useWishlistStore } from '../store/useWishlistStore'
import { useCartStore } from '../store/useCartStore'
import { useUIStore } from '../store/useUIStore'
import { formatPrice } from '../utils/format'
import Button from '../components/ui/Button'

export default function Wishlist() {
  usePageTitle('Wishlist')
  const items = useWishlistStore((s) => s.items)
  const remove = useWishlistStore((s) => s.remove)
  const addItem = useCartStore((s) => s.addItem)
  const addToast = useUIStore((s) => s.addToast)
  const [view, setView] = useState('grid')

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <FiHeart size={48} className="opacity-20 mb-6" />
        <h1 className="font-display text-4xl mb-4">Your wishlist is empty</h1>
        <p className="text-sm opacity-60 mb-8">Save pieces you love for later.</p>
        <Link to="/shop">
          <Button>Explore Shop</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs uppercase tracking-[0.3em] text-bronze mb-2">Saved</p>
            <h1 className="font-display text-4xl md:text-5xl">Wishlist</h1>
            <p className="text-sm opacity-60 mt-2">{items.length} items</p>
          </motion.div>
          <div className="flex gap-2">
            <button onClick={() => setView('grid')} className={view === 'grid' ? 'text-bronze' : 'opacity-40'}>
              <FiGrid />
            </button>
            <button onClick={() => setView('list')} className={view === 'list' ? 'text-bronze' : 'opacity-40'}>
              <FiList />
            </button>
          </div>
        </div>

        <div className={view === 'grid' ? 'grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8' : 'space-y-4'}>
          {items.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={view === 'list' ? 'flex gap-6 glass-panel p-4' : 'group'}
            >
              <Link to={`/product/${product.id}`} className={view === 'list' ? 'shrink-0' : 'block'}>
                <div className={`overflow-hidden bg-cream-dark dark:bg-espresso-light ${view === 'list' ? 'w-32 h-40' : 'aspect-[3/4] mb-4'}`}>
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </Link>
              <div className={view === 'list' ? 'flex-1 flex flex-col justify-center' : ''}>
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-display text-lg hover:text-bronze transition-colors">{product.name}</h3>
                </Link>
                <p className="font-medium mt-1">{formatPrice(product.price)}</p>
                <div className={`flex gap-2 ${view === 'list' ? 'mt-4' : 'mt-3'}`}>
                  <Button
                    size="sm"
                    onClick={() => {
                      addItem(product)
                      addToast({ type: 'cart', title: 'Added to cart', message: product.name })
                    }}
                  >
                    Add to Cart
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => remove(product.id)}>
                    Remove
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
