import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { formatPrice, products } from '../data/products'
import './Compare.css'

const retailers = [
  {
    name: 'Amazon India',
    category: 'Marketplace',
    getSearchUrl: (query) => `https://www.amazon.in/s?k=${encodeURIComponent(query)}`,
  },
  {
    name: 'Flipkart',
    category: 'Marketplace',
    getSearchUrl: (query) => `https://www.flipkart.com/search?q=${encodeURIComponent(query)}`,
  },
  {
    name: 'Myntra',
    category: 'Fashion',
    getSearchUrl: (query) => `https://www.myntra.com/search?q=${encodeURIComponent(query)}`,
  },
  {
    name: 'Croma',
    category: 'Electronics',
    getSearchUrl: (query) => `https://www.croma.com/searchB?q=${encodeURIComponent(query)}`,
  },
  {
    name: 'Reliance Digital',
    category: 'Electronics',
    getSearchUrl: (query) => `https://www.reliancedigital.in/search?q=${encodeURIComponent(query)}`,
  },
  {
    name: 'Nykaa',
    category: 'Beauty',
    getSearchUrl: (query) => `https://www.nykaa.com/search/result/?q=${encodeURIComponent(query)}`,
  },
  {
    name: 'Tira',
    category: 'Beauty',
    getSearchUrl: (query) => `https://www.tirabeauty.com/search?q=${encodeURIComponent(query)}`,
  },
]

function Compare() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('search')?.trim() ?? ''
  const [error, setError] = useState('')
  const searchTerms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const matchingProducts = products.filter((product) => {
    const productText = `${product.name} ${product.category} ${product.description}`.toLowerCase()
    return searchTerms.every((term) => productText.includes(term))
  })

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const searchTerm = String(formData.get('search') ?? '').trim()

    if (!searchTerm) {
      setError('Enter a product name to search retailer sites.')
      return
    }

    setError('')
    setSearchParams({ search: searchTerm })
  }

  return (
    <div className="compare-page">
      <header className="compare-heading">
        <h1>Compare prices</h1>
        <p>Search for a product and check its current listing across popular stores.</p>
      </header>

      <form className="compare-form" role="search" onSubmit={handleSubmit} key={query}>
        <label htmlFor="compare-search">Product name</label>
        <div className="compare-search-row">
          <input
            id="compare-search"
            type="search"
            name="search"
            defaultValue={query}
            onChange={() => setError('')}
            placeholder="For example, wireless headphones"
            required
          />
          <button type="submit">Search stores</button>
        </div>
        {error && <p className="compare-error" role="alert">{error}</p>}
      </form>

      {query ? (
        <section className="compare-results" aria-labelledby="compare-results-title">
          <div className="compare-results-heading">
            <h2 id="compare-results-title">Search stores for “{query}”</h2>
            <p>Retailer pages show their own current prices, stock and delivery details.</p>
          </div>
          {matchingProducts.length > 0 && (
            <section className="compare-shopkart" aria-labelledby="compare-shopkart-title">
              <h3 id="compare-shopkart-title">Shopkart listings</h3>
              {matchingProducts.map((product) => (
                <article className="compare-shopkart-item" key={product.id}>
                  <img src={product.image} alt="" />
                  <div className="compare-shopkart-details">
                    <h4>{product.name}</h4>
                    <p>{product.category} · {product.description}</p>
                  </div>
                  <strong>{formatPrice(product.price)}</strong>
                  <Link to={`/products?search=${encodeURIComponent(product.name)}`}>
                    View on Shopkart
                  </Link>
                </article>
              ))}
            </section>
          )}
          <ul className="compare-store-list">
            {retailers.map((retailer) => (
              <li key={retailer.name}>
                <div>
                  <h3>{retailer.name}</h3>
                  <p>{retailer.category}</p>
                </div>
                <a
                  href={retailer.getSearchUrl(query)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Search store <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="compare-disclaimer">
            Shopkart opens retailer searches in new tabs and does not collect or verify their listings.
          </p>
        </section>
      ) : (
        <p className="compare-prompt">Enter a product name to see retailer search links.</p>
      )}

      <Link className="compare-back-link" to="/products">Back to Shopkart products</Link>
    </div>
  )
}

export default Compare
