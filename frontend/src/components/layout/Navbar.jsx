import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiHeart, FiMenu, FiMoon, FiSearch, FiShoppingBag, FiSun, FiX } from 'react-icons/fi'
import { selectCartItemCount, useCartStore } from '../../store/useCartStore'
import { useThemeStore } from '../../store/useThemeStore'
import { useUIStore } from '../../store/useUIStore'
import { selectWishlistCount, useWishlistStore } from '../../store/useWishlistStore'
import { products } from '../../data/products'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const itemCount = useCartStore(selectCartItemCount)
  const wishCount = useWishlistStore(selectWishlistCount)
  const { dark, toggle: toggleTheme } = useThemeStore()
  const { mobileMenuOpen, setMobileMenuOpen, searchOpen, setSearchOpen } = useUIStore()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(`/shop?search=${encodeURIComponent(searchQuery)}`)
    setSearchOpen(false)
    setSearchQuery('')
  }

  const searchResults = searchQuery.trim()
    ? products.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
    : []

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-panel luxury-shadow py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link to="/" className="font-display text-2xl md:text-3xl tracking-[0.15em] shrink-0" data-cursor>
          YASIRO
        </Link>

        <ul className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `text-xs uppercase tracking-[0.2em] transition-colors hover:text-bronze ${
                    isActive ? 'text-bronze' : 'opacity-70'
                  }`
                }
                data-cursor
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-2 hover:text-bronze transition-colors"
            aria-label="Search"
            data-cursor
          >
            <FiSearch size={20} />
          </button>
          <button
            onClick={toggleTheme}
            className="p-2 hover:text-bronze transition-colors hidden sm:block"
            aria-label="Toggle theme"
            data-cursor
          >
            {dark ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
          <Link to="/wishlist" className="p-2 hover:text-bronze transition-colors relative" data-cursor>
            <FiHeart size={20} />
            {wishCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 text-[9px] flex items-center justify-center bg-bronze text-white rounded-full">
                {wishCount}
              </span>
            )}
          </Link>
          <Link to="/cart" className="p-2 hover:text-bronze transition-colors relative" data-cursor>
            <FiShoppingBag size={20} />
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 text-[9px] flex items-center justify-center bg-bronze text-white rounded-full">
                {itemCount}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 lg:hidden"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </nav>

      {searchOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 glass-panel border-t border-espresso/5 p-6"
        >
          <form onSubmit={handleSearch} className="max-w-xl mx-auto relative">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-transparent border-b border-espresso/20 dark:border-cream/20 py-3 pr-10 text-sm focus:outline-none focus:border-bronze"
              autoFocus
            />
            <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 p-2">
              <FiSearch />
            </button>
          </form>
          {searchResults.length > 0 && (
            <ul className="max-w-xl mx-auto mt-4 space-y-2">
              {searchResults.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/product/${p.id}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-3 py-2 hover:text-bronze transition-colors text-sm"
                  >
                    <img src={p.images[0]} alt="" className="w-10 h-12 object-cover" />
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      )}
    </header>
  )
}
