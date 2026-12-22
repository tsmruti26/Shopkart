import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { categories, products } from '../data/products'
import './Products.css'

function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [sort, setSort] = useState('featured')
  const query = searchParams.get('search') ?? ''
  const activeCategory = searchParams.get('category') ?? 'All products'

  function updateSearch(value) {
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams)
      if (value) nextParams.set('search', value)
      else nextParams.delete('search')
      return nextParams
    }, { replace: true })
  }

  function updateCategory(category) {
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams)
      if (category === 'All products') nextParams.delete('category')
      else nextParams.set('category', category)
      return nextParams
    })
  }

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const matches = products.filter((product) => {
      const matchesCategory = activeCategory === 'All products' || product.category === activeCategory
      const matchesQuery = !normalizedQuery
        || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(normalizedQuery)
      return matchesCategory && matchesQuery
    })

    if (sort === 'price-low') return [...matches].sort((a, b) => a.price - b.price)
    if (sort === 'price-high') return [...matches].sort((a, b) => b.price - a.price)
    return matches
  }, [activeCategory, query, sort])

  return (
    <div className="catalog-page">
      <header className="catalog-heading">
        <div>
          <h1>Products</h1>
          <p className="catalog-description">Browse everyday picks across tech, fashion and home.</p>
        </div>
        <p className="catalog-count" aria-live="polite">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
        </p>
      </header>

      <div className="catalog-controls">
        <div className="catalog-categories" aria-label="Filter by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={activeCategory === category ? 'catalog-category active' : 'catalog-category'}
              aria-pressed={activeCategory === category}
              onClick={() => updateCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <label className="catalog-sort">
          <span>Sort by</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
          </select>
        </label>
      </div>

      <div className="catalog-search">
        <label htmlFor="catalog-search">Search products</label>
        <input
          id="catalog-search"
          type="search"
          placeholder="Try headphones, fashion, home…"
          value={query}
          onChange={(event) => updateSearch(event.target.value)}
        />
      </div>

      {filteredProducts.length > 0 ? (
        <div className="product-grid catalog-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="catalog-empty" role="status">
          <h2>No matching products</h2>
          <p>Try a different search or choose another category.</p>
          <button
            type="button"
            className="catalog-reset"
            onClick={() => {
              setSearchParams({}, { replace: true })
            }}
          >
            Show all products
          </button>
        </div>
      )}
    </div>
  )
}

export default Products
