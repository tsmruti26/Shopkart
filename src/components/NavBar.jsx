import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useCart } from './useCart'
import './Navbar.css'

function NavBar() {
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const { itemCount } = useCart()
  const selectedCategory = searchParams.get('category')
  const onProducts = location.pathname === '/products'

  function handleSearch(event) {
    event.preventDefault()
    const query = search.trim()
    navigate(query ? `/products?search=${encodeURIComponent(query)}` : '/products')
    setMenuOpen(false)
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="shop-header">
      <div className="shop-header-inner">
        <div className="shop-header-main">
          <Link className="shopkart-wordmark" to="/" aria-label="Shopkart home">
            shopkart<span>.</span>
          </Link>
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="shop-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <form className="shop-search" role="search" onSubmit={handleSearch}>
            <label className="visually-hidden" htmlFor="shop-search-input">Search products</label>
            <input
              id="shop-search-input"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products"
            />
            <button type="submit" aria-label="Search">
              <span aria-hidden="true">⌕</span>
            </button>
          </form>
          <div className="shop-header-account">
            <Link to="/login">Sign in</Link>
            <Link to="/cart" className="shop-cart-link">
              Bag <span className="shop-cart-count" aria-label={`${itemCount} items in bag`}>{itemCount}</span>
            </Link>
          </div>
        </div>
        <nav
          className={`shop-navigation${menuOpen ? ' shop-navigation-open' : ''}`}
          id="shop-navigation"
          aria-label="Main navigation"
        >
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <Link className={onProducts && !selectedCategory ? 'active' : ''} to="/products" onClick={closeMenu}>All products</Link>
          <NavLink to="/compare" onClick={closeMenu}>Compare prices</NavLink>
          <Link className={selectedCategory === 'Electronics' ? 'active' : ''} to="/products?category=Electronics" onClick={closeMenu}>Electronics</Link>
          <Link className={selectedCategory === 'Fashion' ? 'active' : ''} to="/products?category=Fashion" onClick={closeMenu}>Fashion</Link>
          <Link className={selectedCategory === 'Home & Kitchen' ? 'active' : ''} to="/products?category=Home%20%26%20Kitchen" onClick={closeMenu}>Home &amp; Kitchen</Link>
          <Link className="mobile-account-link" to="/login" onClick={closeMenu}>Sign in</Link>
          <Link className="mobile-account-link" to="/cart" onClick={closeMenu}>
            Shopping bag ({itemCount})
          </Link>
          <Link className="mobile-account-link" to="/register" onClick={closeMenu}>Create account</Link>
        </nav>
      </div>
    </header>
  )
}

export default NavBar
