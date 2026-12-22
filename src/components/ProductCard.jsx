import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatPrice } from '../data/products'
import { useCart } from './useCart'
import './ProductCard.css'

export function ProductArtwork({ visual, name }) {
  const drawings = {
    headphones: (
      <>
        <path d="M70 106V88a58 58 0 0 1 116 0v18" />
        <rect x="60" y="101" width="27" height="55" rx="12" />
        <rect x="169" y="101" width="27" height="55" rx="12" />
        <path className="artwork-detail" d="M70 115v28M186 115v28" />
      </>
    ),
    watch: (
      <>
        <path d="M112 48v-22h32v22M112 172v22h32v-22" />
        <rect x="88" y="48" width="80" height="124" rx="25" />
        <path className="artwork-detail" d="M112 81h32M112 139h32" />
        <circle className="artwork-detail" cx="128" cy="111" r="15" />
      </>
    ),
    sneakers: (
      <>
        <path d="M49 138c16 0 27-9 37-30l11-22c4-8 12-10 18-3l19 22c10 11 22 17 42 21l27 6c11 3 18 11 18 21v8H48v-10c0-8 0-13 1-13Z" />
        <path className="artwork-detail" d="m99 101 29 18m-39-5 27 17m-36-2 28 15M57 159h156" />
      </>
    ),
    jeans: (
      <>
        <path d="M88 42h80l9 54-10 107h-39l-6-75-7 75H76L66 96l9-54h13Z" />
        <path className="artwork-detail" d="M88 43v42h80V43m-40 42v42m-47-67h27m39 0h27" />
      </>
    ),
    earbuds: (
      <>
        <path d="M80 80a35 35 0 0 1 70 0v23h-26V81a9 9 0 0 0-18 0v44c0 11-8 19-18 19s-18-8-18-19V80Zm96 0a35 35 0 0 1 70 0v45c0 11-8 19-18 19s-18-8-18-19V81a9 9 0 0 0-18 0v22h-16V80Z" />
        <path className="artwork-detail" d="M99 164v10m98-10v10" />
      </>
    ),
    phone: (
      <>
        <rect x="82" y="28" width="92" height="172" rx="19" />
        <path className="artwork-detail" d="M111 42h34m-16 142h2" />
        <circle cx="105" cy="58" r="8" />
        <circle cx="127" cy="58" r="8" />
        <circle cx="149" cy="58" r="8" />
      </>
    ),
    shirt: (
      <>
        <path d="m91 42 37 19 37-19 38 26-23 32-16-9v106H93V91l-16 9-23-32 37-26Z" />
        <path className="artwork-detail" d="m111 53 17 24 17-24m-17 24v24" />
      </>
    ),
    lamp: (
      <>
        <path d="M82 61h92l24 53H58l24-53Zm46 53v51m-36 14h72m-56-14h40" />
        <path className="artwork-detail" d="M95 74h66" />
      </>
    ),
  }

  return (
    <svg
      className={`product-artwork artwork-${visual}`}
      viewBox="0 0 256 224"
      role="img"
      aria-label={`${name} illustration`}
    >
      <g>{drawings[visual] ?? drawings.headphones}</g>
    </svg>
  )
}

function ProductCard({ product, compact = false }) {
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  function handleAdd() {
    addItem(product.id, quantity)
    setAdded(true)
  }

  return (
    <article className={`product-card${compact ? ' product-card-compact' : ''}`}>
      <div className={`product-card-art product-card-art-${product.visual}`}>
        <img className="product-photo" src={product.image} alt={product.name} />
      </div>
      <div className="product-card-info">
        <p className="product-card-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="product-card-description">{product.description}</p>
        <div className="product-card-bottom">
          <strong>{formatPrice(product.price)}</strong>
          <div className="product-card-actions">
            <div className="product-quantity" role="group" aria-label={`Quantity of ${product.name}`}>
              <button
                type="button"
                aria-label={`Decrease quantity of ${product.name}`}
                disabled={quantity === 1}
                onClick={() => {
                  setQuantity((currentQuantity) => currentQuantity - 1)
                  setAdded(false)
                }}
              >
                −
              </button>
              <output aria-live="polite">{quantity}</output>
              <button
                type="button"
                aria-label={`Increase quantity of ${product.name}`}
                onClick={() => {
                  setQuantity((currentQuantity) => currentQuantity + 1)
                  setAdded(false)
                }}
              >
                +
              </button>
            </div>
            <button
              className="product-add-button"
              type="button"
              onClick={handleAdd}
              aria-label={`${added ? 'Add another' : 'Add'} ${quantity} ${product.name} ${quantity === 1 ? 'item' : 'items'} to bag`}
            >
              <span className="product-add-label">{added ? 'Added' : 'Add to bag'}</span>
              <span className="product-add-short-label">{added ? 'Added' : 'Add'}</span>
            </button>
          </div>
          <Link className="product-compare-link" to={`/compare?search=${encodeURIComponent(product.name)}`}>
            Compare at other stores
          </Link>
        </div>
      </div>
    </article>
  )
}

ProductCard.Artwork = ProductArtwork

export default ProductCard
