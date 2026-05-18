import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-espresso text-cream hover:bg-espresso-light dark:bg-bronze dark:text-espresso dark:hover:bg-bronze-light',
  secondary: 'border border-espresso/20 text-espresso hover:bg-espresso hover:text-cream dark:border-cream/20 dark:text-cream dark:hover:bg-cream dark:hover:text-espresso',
  ghost: 'text-espresso hover:bg-espresso/5 dark:text-cream dark:hover:bg-cream/10',
  gold: 'bg-gradient-to-r from-bronze to-bronze-light text-white hover:shadow-glow',
}

const sizes = {
  sm: 'px-4 py-2 text-xs tracking-widest',
  md: 'px-6 py-3 text-sm tracking-wider',
  lg: 'px-8 py-4 text-sm tracking-widest',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  as: Component = motion.button,
  ...props
}) {
  return (
    <Component
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 font-body font-medium uppercase transition-all duration-300 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
