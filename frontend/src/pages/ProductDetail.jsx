import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiHeart, FiMinus, FiPlus, FiShoppingBag, FiStar } from 'react-icons/fi'
import { usePageTitle } from '../hooks/usePageTitle'
import { getProductById, getRelatedProducts } from '../data/products'
import { useCartStore } from '../store/useCartStore'
import { useWishlistStore } from '../store/useWishlistStore'
import { useUIStore } from '../store/useUIStore'
import { formatPrice } from '../utils/format'
import ProductCard from '../components/product/ProductCard'
import Button from '../components/ui/Button'
import NotFound from './NotFound'

export default function ProductDetail() {
  const { id } = useParams()
  const product = getProductById(id)
  const [activeImage, setActiveImage] = useState(0)
  const [size, setSize] = useState(product?.sizes?.[0])
  const [color, setColor] = useState(product?.colors?.[0])
  const [qty, setQty] = useState(1)
  const [zoom, setZoom] = useState(false)

  const addItem = useCartStore((s) => s.addItem)
  const { toggle, isInWishlist } = useWishlistStore()
  const addToast = useUIStore((s) => s.addToast)

  usePageTitle(product?.name)

  if (!product) return <NotFound />

  const related = getRelatedProducts(product)
  const wished = isInWishlist(product.id)

  const handleAdd = () => {
    addItem(product, { size, color, quantity: qty })
    addToast({ type: 'cart', title: 'Added to cart', message: `${qty}× ${product.name}` })
  }

  const handleWishlist = () => {
    const added = toggle(product)
    addToast({
      type: 'wishlist',
      title: added ? 'Saved to wishlist' : 'Removed',
      message: product.name,
    })
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <nav className="text-xs uppercase tracking-widest opacity-50 mb-8">
          <Link to="/" className="hover:text-bronze">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" className="hover:text-bronze">Shop</Link>
          <span className="mx-2">/</span>
          <span>{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Gallery */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <motion.div
              className={`relative aspect-[3/4] overflow-hidden bg-cream-dark dark:bg-espresso-light mb-4 cursor-zoom-in ${zoom ? 'cursor-zoom-out' : ''}`}
              onClick={() => setZoom(!zoom)}
            >
              <motion.img
                src={product.images[activeImage]}
                alt={product.name}
                animate={{ scale: zoom ? 1.5 : 1 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover origin-center"
                style={zoom ? { transformOrigin: 'center' } : {}}
              />
            </motion.div>
            <div className="flex gap-3 overflow-x-auto hide-scrollbar">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`shrink-0 w-20 h-24 overflow-hidden border-2 transition-colors ${
                    activeImage === i ? 'border-bronze' : 'border-transparent opacity-60'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
            <p className="text-xs uppercase tracking-[0.3em] text-bronze mb-2">{product.category}</p>
            <h1 className="font-display text-4xl md:text-5xl mb-4">{product.name}</h1>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 text-bronze">
                <FiStar fill="currentColor" size={14} />
                <span className="text-sm font-medium">{product.rating}</span>
              </div>
              <span className="text-sm opacity-50">({product.reviews} reviews)</span>
            </div>
            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-3xl font-medium">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-lg opacity-40 line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>
            <p className="text-sm opacity-70 leading-relaxed mb-8">{product.description}</p>

            {product.colors?.length > 1 && (
              <div className="mb-6">
                <p className="text-xs uppercase tracking-widest mb-3 opacity-60">Color</p>
                <div className="flex gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      style={{ backgroundColor: c }}
                      className={`w-8 h-8 rounded-full border-2 transition-transform ${
                        color === c ? 'border-bronze scale-110' : 'border-transparent'
                      }`}
                      aria-label={`Color ${c}`}
                    />
                  ))}
                </div>
              </div>
            )}

            {product.sizes?.length > 0 && product.sizes[0] !== 'One Size' && (
              <div className="mb-6">
                <p className="text-xs uppercase tracking-widest mb-3 opacity-60">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`min-w-[48px] px-4 py-2 text-sm border transition-colors ${
                        size === s
                          ? 'border-bronze bg-bronze/10 text-bronze'
                          : 'border-espresso/15 dark:border-cream/15 hover:border-bronze'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-8">
              <p className="text-xs uppercase tracking-widest mb-3 opacity-60">Quantity</p>
              <div className="inline-flex items-center border border-espresso/15 dark:border-cream/15">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 hover:text-bronze" aria-label="Decrease">
                  <FiMinus size={16} />
                </button>
                <span className="w-12 text-center font-medium">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="p-3 hover:text-bronze" aria-label="Increase">
                  <FiPlus size={16} />
                </button>
              </div>
            </div>

            <div className="flex gap-3 mb-12">
              <Button onClick={handleAdd} className="flex-1" size="lg">
                <FiShoppingBag /> Add to Cart
              </Button>
              <button
                onClick={handleWishlist}
                className={`p-4 border border-espresso/15 dark:border-cream/15 hover:border-bronze transition-colors ${wished ? 'text-rose' : ''}`}
                aria-label="Wishlist"
              >
                <FiHeart size={20} fill={wished ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Specs */}
            <div className="border-t border-espresso/10 dark:border-cream/10 pt-8">
              <h3 className="text-xs uppercase tracking-widest mb-4 opacity-60">Specifications</h3>
              <dl className="grid grid-cols-2 gap-4 text-sm">
                {Object.entries(product.specs).map(([k, v]) => (
                  <div key={k}>
                    <dt className="opacity-50 capitalize">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Reviews UI */}
            <div className="mt-12 border-t border-espresso/10 dark:border-cream/10 pt-8">
              <h3 className="font-display text-2xl mb-6">Customer Reviews</h3>
              <div className="space-y-6">
                {[
                  { name: 'Sarah M.', text: 'Exceptional quality. Exceeded every expectation.', rating: 5 },
                  { name: 'James K.', text: 'Fast shipping and beautiful packaging. Will order again.', rating: 5 },
                ].map((r, i) => (
                  <div key={i} className="glass-panel p-6">
                    <div className="flex gap-1 text-bronze mb-2">
                      {[...Array(r.rating)].map((_, j) => (
                        <FiStar key={j} fill="currentColor" size={12} />
                      ))}
                    </div>
                    <p className="text-sm opacity-80 mb-2">&ldquo;{r.text}&rdquo;</p>
                    <p className="text-xs opacity-50">— {r.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-24 pt-16 border-t border-espresso/10 dark:border-cream/10">
            <h2 className="font-display text-3xl md:text-4xl mb-12">You May Also Like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
