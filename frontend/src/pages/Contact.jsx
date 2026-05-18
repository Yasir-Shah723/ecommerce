import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi'
import { usePageTitle } from '../hooks/usePageTitle'
import { useUIStore } from '../store/useUIStore'
import Button from '../components/ui/Button'

const contactCards = [
  { Icon: FiMail, title: 'Email', value: 'hello@yasiro.com', href: 'mailto:hello@yasiro.com' },
  { Icon: FiPhone, title: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
  { Icon: FiMapPin, title: 'Flagship', value: 'Via Montenapoleone, Milan', href: '#' },
]

export default function Contact() {
  usePageTitle('Contact')
  const addToast = useUIStore((s) => s.addToast)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1200))
    setSubmitting(false)
    addToast({ type: 'success', title: 'Message sent', message: 'We will respond within 24 hours.' })
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <motion.div className="min-h-screen py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-bronze mb-3">Get in Touch</p>
          <h1 className="font-display text-5xl md:text-6xl mb-4">Contact Us</h1>
          <p className="text-sm opacity-60 max-w-lg mx-auto">
            Questions about orders, partnerships, or press? We would love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {contactCards.map((card, i) => (
            <motion.a
              key={i}
              href={card.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-8 text-center hover:luxury-shadow transition-shadow group"
            >
              <card.Icon className="mx-auto mb-4 text-bronze group-hover:scale-110 transition-transform" size={28} />
              <p className="text-xs uppercase tracking-widest opacity-50 mb-2">{card.title}</p>
              <p className="font-medium">{card.value}</p>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto glass-panel p-8 md:p-12 luxury-shadow"
        >
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="text-xs uppercase tracking-widest opacity-60 block mb-2">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={`w-full border bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-bronze transition-colors ${
                    errors.name ? 'border-red-400' : 'border-espresso/15 dark:border-cream/15'
                  }`}
                />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="text-xs uppercase tracking-widest opacity-60 block mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={`w-full border bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-bronze transition-colors ${
                    errors.email ? 'border-red-400' : 'border-espresso/15 dark:border-cream/15'
                  }`}
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="text-xs uppercase tracking-widest opacity-60 block mb-2">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full border border-espresso/15 dark:border-cream/15 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-bronze"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-xs uppercase tracking-widest opacity-60 block mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`w-full border bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-bronze resize-none ${
                  errors.message ? 'border-red-400' : 'border-espresso/15 dark:border-cream/15'
                }`}
              />
              {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? 'Sending...' : (
                <>
                  Send Message <FiSend />
                </>
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </motion.div>
  )
}
