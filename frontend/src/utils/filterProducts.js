export const filterProducts = (products, { search = '', category = 'all', sort = 'featured', priceRange = [0, 2000] }) => {
  let result = [...products]

  if (search.trim()) {
    const q = search.toLowerCase()
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    )
  }

  if (category && category !== 'all') {
    result = result.filter((p) => p.category === category)
  }

  result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])

  switch (sort) {
    case 'newest':
      result.sort((a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0))
      break
    case 'price-asc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      result.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      result.sort((a, b) => b.rating - a.rating)
      break
    default:
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
  }

  return result
}
