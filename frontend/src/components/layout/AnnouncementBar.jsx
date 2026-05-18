import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function AnnouncementBar() {
  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-espresso text-cream text-center py-2.5 px-4 text-xs tracking-[0.2em] uppercase"
    >
      <span>Complimentary shipping on orders over $200 — </span>
      <Link to="/shop" className="underline underline-offset-4 hover:text-bronze-light transition-colors">
        Shop Now
      </Link>
      <span className="hidden sm:inline"> · Use code YASIRO20 for 20% off</span>
    </motion.div>
  )
}
