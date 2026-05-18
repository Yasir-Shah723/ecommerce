import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMinus, FiPlus, FiTrash2, FiShoppingBag } from 'react-icons/fi'
import { usePageTitle } from '../hooks/usePageTitle'
import {
  selectCartDiscount,
  selectCartShipping,
  selectCartSubtotal,
  selectCartTotal,
  useCartStore,
} from '../store/useCartStore'
import { useUIStore } from '../store/useUIStore'
import { formatPrice } from '../utils/format'
import Button from '../components/ui/Button'

export default function Cart() {
  usePageTitle('Cart')
  const items = useCartStore((s) => s.items)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem = useCartStore((s) => s.removeItem)
  const applyPromo = useCartStore((s) => s.applyPromo)
  const promoApplied = useCartStore((s) => s.promoApplied)
  const subtotal = useCartStore(selectCartSubtotal)
  const discount = useCartStore(selectCartDiscount)
  const shipping = useCartStore(selectCartShipping)
  const total = useCartStore(selectCartTotal)
  const addToast = useUIStore((s) => s.addToast)

  const [promoInput, setPromoInput] = useState('')
  const [promoError, setPromoError] = useState(false)

  const handlePromo = (e) => {
    e.preventDefault()
    const valid = applyPromo(promoInput)
    setPromoError(!valid)
    if (valid) addToast({ type: 'success', title: 'Promo applied', message: '20% off your order' })
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md"
        >
          <div className="w-24 h-24 mx-auto mb-8 flex items-center justify-center rounded-full bg-cream-dark dark:bg-espresso-light">
            <FiShoppingBag size={40} className="opacity-30" />
          </div>
          <h1 className="font-display text-4xl mb-4">Your cart is empty</h1>
          <p className="text-sm opacity-60 mb-8">Discover our curated collection of premium essentials.</p>
          <Link to="/shop">
            <Button size="lg">Continue Shopping</Button>
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl md:text-5xl mb-12">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.key}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex gap-4 md:gap-6 glass-panel p-4 md:p-6"
                >
                  <Link to={`/product/${item.product.id}`} className="shrink-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-24 h-32 md:w-32 md:h-40 object-cover"
                    />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <Link to={`/product/${item.product.id}`}>
                        <h3 className="font-display text-lg md:text-xl hover:text-bronze transition-colors truncate">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-xs opacity-50 mt-1">
                        {item.size} · <span className="inline-block w-3 h-3 rounded-full align-middle" style={{ backgroundColor: item.color }} />
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="inline-flex items-center border border-espresso/15 dark:border-cream/15">
                        <button
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="p-2 hover:text-bronze"
                          aria-label="Decrease"
                        >
                          <FiMinus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          className="p-2 hover:text-bronze"
                          aria-label="Increase"
                        >
                          <FiPlus size={14} />
                        </button>
                      </div>
                      <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.key)}
                    className="self-start p-2 opacity-40 hover:opacity-100 hover:text-red-500 transition-all"
                    aria-label="Remove"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="lg:sticky lg:top-32 h-fit">
            <div className="glass-panel p-8 luxury-shadow">
              <h2 className="font-display text-2xl mb-6">Order Summary</h2>

              <form onSubmit={handlePromo} className="mb-6">
                <label className="text-xs uppercase tracking-widest opacity-60 block mb-2">Promo Code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="YASIRO20"
                    className="flex-1 border border-espresso/15 dark:border-cream/15 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-bronze"
                  />
                  <button
                    type="submit"
                    className="px-4 py-3 bg-espresso text-cream dark:bg-bronze dark:text-espresso text-xs uppercase tracking-widest"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-xs text-red-500 mt-2">Invalid promo code</p>}
                {promoApplied && <p className="text-xs text-bronze mt-2">20% discount applied!</p>}
              </form>

              <dl className="space-y-3 text-sm border-t border-espresso/10 dark:border-cream/10 pt-6">
                <div className="flex justify-between">
                  <dt className="opacity-60">Subtotal</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-bronze">
                    <dt>Discount</dt>
                    <dd>-{formatPrice(discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="opacity-60">Shipping</dt>
                  <dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd>
                </div>
                <div className="flex justify-between text-lg font-medium pt-3 border-t border-espresso/10 dark:border-cream/10">
                  <dt>Total</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              </dl>

              <Button
                className="w-full mt-8"
                size="lg"
                onClick={() =>
                  addToast({
                    type: 'success',
                    title: 'Checkout',
                    message: 'Frontend demo — no payment processing.',
                  })
                }
              >
                Proceed to Checkout
              </Button>
              <Link to="/shop" className="block text-center text-xs uppercase tracking-widest opacity-50 hover:opacity-100 mt-4">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
