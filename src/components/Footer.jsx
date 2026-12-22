import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="shop-footer">
      <div className="shop-footer-inner">
        <div className="footer-brand">
          <Link className="shopkart-wordmark" to="/">shopkart<span>.</span></Link>
          <p>Tech, fashion and home picks for daily life.</p>
        </div>
        <nav aria-label="Footer navigation">
          <Link to="/products">Shop products</Link>
          <Link to="/compare">Compare prices</Link>
          <Link to="/login">Sign in</Link>
          <Link to="/register">Create account</Link>
          <Link to="/cart">Shopping bag</Link>
        </nav>
        <p className="footer-note">Product and pricing details are sample catalogue content.</p>
      </div>
    </footer>
  )
}

export default Footer
