import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiGithub, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi'
import { useState } from 'react'
import { useUIStore } from '../../store/useUIStore'

const shopLinks = [
  { to: '/shop', label: 'All Products' },
  { to: '/shop?category=fashion', label: 'Fashion' },
  { to: '/shop?category=sneakers', label: 'Sneakers' },
  { to: '/shop?category=tech', label: 'Tech' },
]

const companyLinks = [
  { to: '/about', label: 'Our Story' },
  { to: '/contact', label: 'Contact' },
  { to: '/#showcase', label: 'Project Showcase' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const addToast = useUIStore((s) => s.addToast)

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    addToast({ type: 'success', title: 'Welcome to YASIRO', message: 'You are subscribed to our newsletter.' })
    setEmail('')
  }

  return (
    <footer className="bg-espresso text-cream mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/" className="font-display text-3xl tracking-[0.15em] block mb-4">
              YASIRO
            </Link>
            <p className="text-sm opacity-60 leading-relaxed max-w-xs">
              Curated luxury for the modern connoisseur. Where editorial design meets exceptional craft.
            </p>
            <div className="flex gap-4 mt-6">
              {[
                { Icon: FiInstagram, href: 'https://instagram.com' },
                { Icon: FiTwitter, href: 'https://twitter.com' },
                { Icon: FiYoutube, href: 'https://youtube.com' },
                { Icon: FiGithub, href: 'https://github.com' },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center border border-cream/20 hover:border-bronze hover:text-bronze transition-colors"
                  aria-label="Social link"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] mb-6 text-bronze-light">Shop</h4>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm opacity-60 hover:opacity-100 hover:text-bronze-light transition-all">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] mb-6 text-bronze-light">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm opacity-60 hover:opacity-100 hover:text-bronze-light transition-all">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] mb-6 text-bronze-light">Newsletter</h4>
            <p className="text-sm opacity-60 mb-4">Exclusive drops & editorial stories.</p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                required
                className="flex-1 bg-cream/10 border border-cream/20 px-4 py-3 text-sm focus:outline-none focus:border-bronze placeholder:opacity-40"
              />
              <button
                type="submit"
                className="px-5 py-3 bg-bronze text-espresso text-xs uppercase tracking-widest font-medium hover:bg-bronze-light transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs opacity-40">
          <p>© {new Date().getFullYear()} YASIRO. All rights reserved.</p>
          <p>Frontend-only demo · Built with React & Vite</p>
        </div>
      </div>
    </footer>
  )
}
