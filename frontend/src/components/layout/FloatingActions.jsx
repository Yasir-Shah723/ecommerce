import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowUp, FiShoppingBag } from 'react-icons/fi'
import { selectCartItemCount, useCartStore } from '../../store/useCartStore'

export default function FloatingActions() {
  const itemCount = useCartStore(selectCartItemCount)

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-3">
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        onClick={scrollTop}
        className="w-12 h-12 glass-panel luxury-shadow flex items-center justify-center hover:text-bronze transition-colors"
        aria-label="Scroll to top"
        data-cursor
      >
        <FiArrowUp size={18} />
      </motion.button>
      <Link to="/cart" data-cursor>
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
          className="w-12 h-12 bg-bronze text-espresso flex items-center justify-center luxury-shadow relative"
        >
          <FiShoppingBag size={18} />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 text-[10px] flex items-center justify-center bg-espresso text-cream rounded-full">
              {itemCount}
            </span>
          )}
        </motion.div>
      </Link>
    </div>
  )
}
