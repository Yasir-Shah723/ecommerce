import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination } from 'swiper/modules'
import { FiArrowRight, FiStar } from 'react-icons/fi'
import { usePageTitle } from '../hooks/usePageTitle'
import { categories } from '../data/categories'
import { products, testimonials, faqs } from '../data/products'
import ProductCard from '../components/product/ProductCard'
import Button from '../components/ui/Button'
import Accordion from '../components/ui/Accordion'
import { fadeUp, staggerContainer } from '../animations/variants'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'

const heroSlides = [
  {
    title: 'Autumn',
    highlight: 'Collection',
    subtitle: 'Refined essentials for the discerning wardrobe',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&q=80',
    cta: '/shop?category=fashion',
  },
  {
    title: 'Limited',
    highlight: 'Sneaker Drop',
    subtitle: 'Iconic silhouettes reimagined for modern streets',
    image: 'https://images.unsplash.com/photo-1606107557195-0a27c4b4c1e8?w=1920&q=80',
    cta: '/shop?category=sneakers',
  },
  {
    title: 'Tech',
    highlight: 'Lifestyle',
    subtitle: 'Curated gadgets that elevate everyday living',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1920&q=80',
    cta: '/shop?category=tech',
  },
]

const stats = [
  { value: '33+', label: 'Curated Products' },
  { value: '6', label: 'Categories' },
  { value: '4.9', label: 'Avg. Rating' },
  { value: '40+', label: 'Countries' },
]

export default function Home() {
  usePageTitle(null)
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const featured = products.filter((p) => p.featured).slice(0, 8)
  const recommended = products.filter((p) => p.rating >= 4.8).slice(0, 4)

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[100svh] -mt-[72px] overflow-hidden">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="h-[100svh]"
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="relative h-full">
                <motion.img
                  style={{ y: heroY, opacity: heroOpacity }}
                  src={slide.image}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-espresso/50 to-transparent" />
                <div className="relative z-10 h-full flex items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="max-w-xl text-cream"
                  >
                    <p className="text-xs uppercase tracking-[0.4em] text-bronze-light mb-4">New Season</p>
                    <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.95] mb-6">
                      {slide.title}
                      <br />
                      <span className="italic text-gradient-gold">{slide.highlight}</span>
                    </h1>
                    <p className="text-cream/70 text-sm sm:text-base mb-8 max-w-md">{slide.subtitle}</p>
                    <Link to={slide.cta}>
                      <Button variant="gold" size="lg" data-cursor>
                        Explore Collection <FiArrowRight />
                      </Button>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-cream/50 text-xs uppercase tracking-widest"
        >
          Scroll
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-espresso/10 dark:border-cream/10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((s, i) => (
            <motion.div key={i} variants={fadeUp} custom={i} className="text-center">
              <p className="font-display text-4xl md:text-5xl text-gradient-gold mb-1">{s.value}</p>
              <p className="text-xs uppercase tracking-[0.2em] opacity-60">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Categories */}
      <section className="py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-bronze mb-3">Collections</p>
          <h2 className="font-display text-4xl md:text-6xl">Shop by Category</h2>
        </motion.div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.id}`}
              className={`group relative overflow-hidden ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              <div className={`relative overflow-hidden ${i === 0 ? 'aspect-[4/5] md:aspect-auto md:h-full min-h-[400px]' : 'aspect-[3/4]'}`}>
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-cream">
                  <p className="text-[10px] uppercase tracking-[0.3em] opacity-70 mb-1">{cat.count} items</p>
                  <h3 className="font-display text-2xl md:text-3xl group-hover:text-bronze-light transition-colors">{cat.name}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="py-24 bg-cream-dark/50 dark:bg-espresso-light/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-bronze mb-3">Curated</p>
              <h2 className="font-display text-4xl md:text-6xl">Featured Pieces</h2>
            </div>
            <Link to="/shop" className="text-sm uppercase tracking-widest flex items-center gap-2 hover:text-bronze transition-colors">
              View All <FiArrowRight />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-bronze mb-4">Our Philosophy</p>
            <h2 className="font-display text-4xl md:text-5xl leading-tight mb-6">
              Where editorial craft meets <span className="italic text-bronze">modern commerce</span>
            </h2>
            <p className="text-sm opacity-70 leading-relaxed mb-6">
              YASIRO was born from a belief that shopping should feel as considered as the products themselves.
              Every interaction, animation, and layout is designed to honor the artistry behind each piece.
            </p>
            <Link to="/about">
              <Button variant="secondary">Discover Our Story</Button>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=80"
              alt="YASIRO boutique"
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 glass-panel p-6 max-w-[200px] hidden md:block">
              <p className="font-display text-3xl text-gradient-gold">2019</p>
              <p className="text-xs uppercase tracking-widest opacity-60 mt-1">Founded in Milan</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* AI Recommendations UI */}
      <section className="py-24 border-y border-espresso/10 dark:border-cream/10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <motion.div className="glass-panel p-8 md:p-12 luxury-shadow mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-bronze animate-pulse" />
              <p className="text-xs uppercase tracking-[0.3em] text-bronze">AI Curated For You</p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl mb-2">Personalized Picks</h2>
            <p className="text-sm opacity-60 max-w-lg">Based on trending styles and your browsing patterns — discover pieces you will love.</p>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {recommended.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-bronze mb-3">Testimonials</p>
          <h2 className="font-display text-4xl md:text-6xl">Loved by Connoisseurs</h2>
        </div>
        <Swiper
          slidesPerView={1}
          spaceBetween={24}
          breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          className="max-w-7xl mx-auto px-4 !pb-12"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="glass-panel p-8 h-full text-left">
                <div className="flex gap-1 text-bronze mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <FiStar key={i} fill="currentColor" size={14} />
                  ))}
                </div>
                <p className="font-display text-xl italic leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <p className="font-medium text-sm">{t.name}</p>
                    <p className="text-xs opacity-50">{t.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-cream-dark/50 dark:bg-espresso-light/30">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-bronze mb-3">FAQ</p>
            <h2 className="font-display text-4xl">Common Questions</h2>
          </div>
          <Accordion items={faqs} />
        </div>
      </section>

      {/* Project Showcase */}
      <section id="showcase" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-bronze mb-3">Project Showcase</p>
            <h2 className="font-display text-4xl md:text-6xl mb-4">Frontend Engineering</h2>
            <p className="text-sm opacity-60 max-w-2xl mx-auto">
              A production-quality demonstration of modern React architecture, premium UI/UX, and performance-conscious development.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Design Philosophy', desc: 'Editorial luxury aesthetic with warm ivory, espresso, and bronze palette — distinct from neon portfolios and productivity dashboards.' },
              { title: 'Architecture', desc: 'Modular component system with Zustand stores, custom hooks, reusable UI primitives, and clean separation of concerns.' },
              { title: 'Technologies', desc: 'React 19, Vite, Tailwind CSS v4, Framer Motion, GSAP ScrollTrigger, Swiper.js, React Router v7.' },
              { title: 'UI/UX Process', desc: 'Mobile-first responsive design, glassmorphism accents, micro-interactions, skeleton loaders, and accessible semantic HTML.' },
              { title: 'Responsive Strategy', desc: 'Fluid grids from 320px to ultra-wide, touch-optimized interactions, and adaptive navigation patterns.' },
              { title: 'Performance', desc: 'Lazy-loaded images, code-split routes, optimized animations, and localStorage persistence without backend.' },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-panel p-8 hover:luxury-shadow transition-shadow duration-500 group"
              >
                <span className="text-4xl font-display text-bronze/30 group-hover:text-bronze transition-colors">0{i + 1}</span>
                <h3 className="font-display text-2xl mt-4 mb-3">{card.title}</h3>
                <p className="text-sm opacity-60 leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-espresso/70" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-3xl mx-auto text-center px-4 text-cream"
        >
          <h2 className="font-display text-4xl md:text-6xl mb-6">Elevate Your Everyday</h2>
          <p className="text-cream/70 mb-8">Join thousands who have discovered the art of considered living.</p>
          <Link to="/shop">
            <Button variant="gold" size="lg">Shop Collection</Button>
          </Link>
        </motion.div>
      </section>
    </>
  )
}
