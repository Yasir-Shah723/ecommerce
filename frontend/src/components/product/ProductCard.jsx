import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiEye, FiHeart, FiShoppingBag } from 'react-icons/fi'
import { useCartStore } from '../../store/useCartStore'
import { useWishlistStore } from '../../store/useWishlistStore'
import { useUIStore } from '../../store/useUIStore'
import { formatPrice } from '../../utils/format'
import Badge from '../ui/Badge'

export default function ProductCard({ product, index = 0 }) {
  const addItem = useCartStore((s) => s.addItem)
  const { toggle, isInWishlist } = useWishlistStore()
  const { setQuickViewProduct, addToast } = useUIStore()
  const wished = isInWishlist(product.id)

  const handleAddToCart = (e) => {
    e.preventDefault()
    addItem(product)
    addToast({ type: 'cart', title: 'Added to cart', message: product.name })
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    const added = toggle(product)
    addToast({
      type: 'wishlist',
      title: added ? 'Saved to wishlist' : 'Removed from wishlist',
      message: product.name,
    })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="group relative"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-cream-dark dark:bg-espresso-light mb-4">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {product.badge && (
            <div className="absolute top-4 left-4">
              <Badge>{product.badge}</Badge>
            </div>
          )}
          <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/20 transition-colors duration-500" />
          <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 bg-cream/95 dark:bg-espresso/95 py-3 text-xs uppercase tracking-widest font-medium hover:bg-bronze hover:text-white transition-colors"
              aria-label="Add to cart"
            >
              <FiShoppingBag size={14} />
              Add
            </button>
            <button
              onClick={(e) => {
                e.preventDefault()
                setQuickViewProduct(product)
              }}
              className="p-3 bg-cream/95 dark:bg-espresso/95 hover:bg-bronze hover:text-white transition-colors"
              aria-label="Quick view"
            >
              <FiEye size={16} />
            </button>
            <button
              onClick={handleWishlist}
              className={`p-3 bg-cream/95 dark:bg-espresso/95 hover:bg-bronze hover:text-white transition-colors ${wished ? 'text-rose' : ''}`}
              aria-label="Add to wishlist"
            >
              <FiHeart size={16} fill={wished ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-[0.25em] text-bronze opacity-80">{product.category}</p>
          <h3 className="font-display text-lg md:text-xl group-hover:text-bronze transition-colors">{product.name}</h3>
          <div className="flex items-center gap-3 pt-1">
            <span className="font-medium">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-sm opacity-40 line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
