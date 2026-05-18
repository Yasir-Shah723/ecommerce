import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { usePageTitle } from '../hooks/usePageTitle'
import Button from '../components/ui/Button'

export default function NotFound() {
  usePageTitle('404')

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center relative overflow-hidden">
      <motion.p
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="font-display text-[12rem] md:text-[16rem] leading-none text-bronze/10 select-none absolute"
      >
        404
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative z-10"
      >
        <h1 className="font-display text-4xl md:text-5xl mb-4">Page Not Found</h1>
        <p className="text-sm opacity-60 mb-8 max-w-md">
          The page you are looking for has wandered off our curated collection.
        </p>
        <Link to="/">
          <Button size="lg">Return Home</Button>
        </Link>
      </motion.div>
    </div>
  )
}
