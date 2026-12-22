import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import './Home.css'

function Home() {
  const featuredProducts = products.slice(0, 4)

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero-copy">
          <h1>Good finds for everyday.</h1>
          <p className="home-intro">
            From audio gear to home lighting, browse practical picks across three categories.
          </p>
          <Link className="shop-button" to="/products">
            Browse products <span aria-hidden="true">→</span>
          </Link>
          <p className="home-note">Find something useful. Make it yours.</p>
        </div>
        <div className="home-hero-art">
          <div className="hero-art-copy">
            <span>Everyday pick</span>
            <strong>Sound that goes with you.</strong>
          </div>
          <div className="hero-art-product">
            <ProductCard.Artwork visual="headphones" name="Wireless headphones" />
          </div>
          <div className="hero-art-caption">boAt Rockerz 450</div>
        </div>
      </section>

      <section className="home-categories" aria-labelledby="categories-title">
        <div className="home-section-heading">
          <div>
            <h2 id="categories-title">Shop by category</h2>
          </div>
          <Link to="/products">See all products <span aria-hidden="true">→</span></Link>
        </div>
        <div className="category-links">
          <Link to="/products?category=Electronics">
            <span><strong>Electronics</strong><small>Audio, wearables and more</small></span>
            <span className="category-arrow" aria-hidden="true">↗</span>
          </Link>
          <Link to="/products?category=Fashion">
            <span><strong>Fashion</strong><small>Everyday pieces to wear</small></span>
            <span className="category-arrow" aria-hidden="true">↗</span>
          </Link>
          <Link to="/products?category=Home%20%26%20Kitchen">
            <span><strong>Home &amp; Kitchen</strong><small>Small things for your space</small></span>
            <span className="category-arrow" aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="home-featured" aria-labelledby="featured-title">
        <div className="home-section-heading">
          <div>
            <h2 id="featured-title">Trending now</h2>
          </div>
          <Link to="/products">View all products <span aria-hidden="true">→</span></Link>
        </div>
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
