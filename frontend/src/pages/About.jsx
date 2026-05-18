import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import Button from '../components/ui/Button'
import { fadeUp, staggerContainer } from '../animations/variants'

const timeline = [
  { year: '2019', title: 'Founded in Milan', desc: 'YASIRO began as a curated concept store celebrating artisan craftsmanship.' },
  { year: '2021', title: 'Digital Expansion', desc: 'Launched our editorial eCommerce experience with a focus on immersive storytelling.' },
  { year: '2023', title: 'Global Reach', desc: 'Expanded to 40+ countries with sustainable packaging and carbon-neutral shipping.' },
  { year: '2026', title: 'The Future', desc: 'Continuing to redefine luxury commerce through design, technology, and intention.' },
]

const values = [
  { title: 'Craftsmanship', desc: 'Every product is selected for exceptional materials, construction, and lasting value.' },
  { title: 'Sustainability', desc: 'Responsible sourcing and eco-conscious packaging without compromising luxury.' },
  { title: 'Transparency', desc: 'Honest pricing, authentic products, and clear communication at every touchpoint.' },
  { title: 'Community', desc: 'Building a global community of individuals who value considered living.' },
]

export default function About() {
  usePageTitle('About')

  return (
    <div className="min-h-screen">
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-espresso/60" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-cream py-24"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-bronze-light mb-4">Our Story</p>
          <h1 className="font-display text-5xl md:text-7xl max-w-3xl leading-tight">
            Redefining luxury for the <span className="italic">modern era</span>
          </h1>
        </motion.div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-2xl md:text-3xl italic leading-relaxed opacity-80"
          >
            &ldquo;We believe that what you wear and surround yourself with should reflect who you aspire to become.&rdquo;
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8 text-sm opacity-60 leading-relaxed"
          >
            YASIRO curates a collection where editorial design meets exceptional product. From Milan to the world,
            we partner with artisans and innovators who share our commitment to quality, sustainability, and timeless style.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-cream-dark/50 dark:bg-espresso-light/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl text-center mb-16">Our Values</h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((v, i) => (
              <motion.div key={i} variants={fadeUp} custom={i} className="glass-panel p-8 text-center">
                <span className="font-display text-5xl text-bronze/30">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-xl mt-4 mb-3">{v.title}</h3>
                <p className="text-sm opacity-60 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <motion.div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display text-4xl text-center mb-16">Our Journey</h2>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-bronze/30 -translate-x-1/2" />
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex items-center gap-8 mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="hidden md:block flex-1" />
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-bronze -translate-x-1/2 z-10" />
                <div className={`flex-1 ml-12 md:ml-0 ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                  <p className="text-bronze font-display text-2xl mb-1">{item.year}</p>
                  <h3 className="font-display text-xl mb-2">{item.title}</h3>
                  <p className="text-sm opacity-60">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="py-24 text-center">
        <Link to="/shop">
          <Button size="lg" variant="gold">Explore Collection</Button>
        </Link>
      </section>
    </div>
  )
}
