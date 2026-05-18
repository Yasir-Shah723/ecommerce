import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiFilter, FiGrid, FiList, FiX } from 'react-icons/fi'
import { usePageTitle } from '../hooks/usePageTitle'
import { products } from '../data/products'
import { categories, sortOptions } from '../data/categories'
import { filterProducts } from '../utils/filterProducts'
import ProductCard from '../components/product/ProductCard'
export default function Shop() {
  usePageTitle('Shop')
  const [searchParams, setSearchParams] = useSearchParams()
  const [view, setView] = useState('grid')
  const [filterOpen, setFilterOpen] = useState(false)

  const search = searchParams.get('search') || ''
  const category = searchParams.get('category') || 'all'
  const sort = searchParams.get('sort') || 'featured'

  const [localSearch, setLocalSearch] = useState(search)
  const [priceRange, setPriceRange] = useState([0, 1500])

  const filtered = useMemo(
    () => filterProducts(products, { search, category, sort, priceRange }),
    [search, category, sort, priceRange],
  )

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams)
    if (value && value !== 'all') next.set(key, value)
    else next.delete(key)
    setSearchParams(next)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    updateParam('search', localSearch)
  }

  return (
    <motion.div className="min-h-screen">
      <section className="pt-8 pb-16 md:pt-16 md:pb-24 border-b border-espresso/10 dark:border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs uppercase tracking-[0.3em] text-bronze mb-3">Collection</p>
            <h1 className="font-display text-5xl md:text-7xl mb-4">Shop All</h1>
            <p className="text-sm opacity-60 max-w-lg">
              {filtered.length} pieces curated across fashion, sneakers, tech, and lifestyle essentials.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar filters */}
          <aside
            className={`lg:w-64 shrink-0 ${filterOpen ? 'fixed inset-0 z-50 bg-cream dark:bg-charcoal p-6 overflow-y-auto lg:relative lg:inset-auto lg:p-0 lg:bg-transparent' : 'hidden lg:block'}`}
          >
            {filterOpen && (
              <button onClick={() => setFilterOpen(false)} className="lg:hidden absolute top-6 right-6">
                <FiX size={24} />
              </button>
            )}
            <div className="space-y-8">
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] mb-4 opacity-60">Search</h3>
                <form onSubmit={handleSearchSubmit}>
                  <input
                    type="search"
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                    placeholder="Search..."
                    className="w-full border border-espresso/15 dark:border-cream/15 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-bronze"
                  />
                </form>
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] mb-4 opacity-60">Category</h3>
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => updateParam('category', 'all')}
                      className={`text-sm w-full text-left py-1 transition-colors ${category === 'all' ? 'text-bronze font-medium' : 'opacity-60 hover:opacity-100'}`}
                    >
                      All Products
                    </button>
                  </li>
                  {categories.map((c) => (
                    <li key={c.id}>
                      <button
                        onClick={() => updateParam('category', c.id)}
                        className={`text-sm w-full text-left py-1 transition-colors ${category === c.id ? 'text-bronze font-medium' : 'opacity-60 hover:opacity-100'}`}
                      >
                        {c.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] mb-4 opacity-60">
                  Max Price: ${priceRange[1]}
                </h3>
                <input
                  type="range"
                  min="50"
                  max="1500"
                  step="50"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                  className="w-full accent-bronze"
                />
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-espresso/10 dark:border-cream/10">
              <button
                onClick={() => setFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 text-sm uppercase tracking-widest"
              >
                <FiFilter /> Filters
              </button>
              <select
                value={sort}
                onChange={(e) => updateParam('sort', e.target.value)}
                className="bg-transparent border border-espresso/15 dark:border-cream/15 px-4 py-2 text-sm focus:outline-none focus:border-bronze"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <div className="flex gap-2">
                <button
                  onClick={() => setView('grid')}
                  className={`p-2 ${view === 'grid' ? 'text-bronze' : 'opacity-40'}`}
                  aria-label="Grid view"
                >
                  <FiGrid />
                </button>
                <button
                  onClick={() => setView('list')}
                  className={`p-2 ${view === 'list' ? 'text-bronze' : 'opacity-40'}`}
                  aria-label="List view"
                >
                  <FiList />
                </button>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-24">
                <p className="font-display text-3xl mb-4">No products found</p>
                <p className="text-sm opacity-60">Try adjusting your filters or search term.</p>
              </div>
            ) : (
              <div
                className={
                  view === 'grid'
                    ? 'grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8'
                    : 'flex flex-col gap-6'
                }
              >
                {filtered.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
