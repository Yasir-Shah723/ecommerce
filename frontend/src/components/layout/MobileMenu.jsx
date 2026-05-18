import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink } from 'react-router-dom'
import { FiMoon, FiSun } from 'react-icons/fi'
import { useThemeStore } from '../../store/useThemeStore'
import { useUIStore } from '../../store/useUIStore'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/cart', label: 'Cart' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function MobileMenu() {
  const open = useUIStore((s) => s.mobileMenuOpen)
  const setMobileMenuOpen = useUIStore((s) => s.setMobileMenuOpen)
  const { dark, toggle } = useThemeStore()

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-[80] bg-espresso/50 backdrop-blur-sm lg:hidden"
          />
          <motion.nav
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 z-[85] w-full max-w-sm bg-cream dark:bg-charcoal p-8 flex flex-col lg:hidden"
          >
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="font-display text-3xl tracking-[0.15em] mb-12"
            >
              YASIRO
            </Link>
            <ul className="flex flex-col gap-6 flex-1">
              {links.map((link, i) => (
                <motion.li
                  key={link.to}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `font-display text-3xl ${isActive ? 'text-bronze' : 'opacity-70'}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <button onClick={toggle} className="flex items-center gap-3 text-sm uppercase tracking-widest opacity-70">
              {dark ? <FiSun /> : <FiMoon />}
              {dark ? 'Light Mode' : 'Dark Mode'}
            </button>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  )
}
