import { Link } from 'react-router-dom'
import { useCart } from '../components/useCart'
import { formatPrice, products } from '../data/products'
import './Cart.css'

function Cart() {
  const { items, setQuantity, removeItem } = useCart()
  const cartProducts = items
    .map((item) => ({
      ...item,
      product: products.find((product) => product.id === item.productId),
    }))
    .filter((item) => item.product)
  const subtotal = cartProducts.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  )

  return (
    <div className="cart-page">
      <header className="cart-heading">
        <div>
          <h1>Shopping bag</h1>
        </div>
        <Link to="/products">Continue shopping <span aria-hidden="true">→</span></Link>
      </header>

      {cartProducts.length === 0 ? (
        <div className="cart-empty">
          <h2>Your bag is taking a breather.</h2>
          <p>Browse the collection and add something you like.</p>
          <Link className="cart-primary-link" to="/products">Browse products</Link>
        </div>
      ) : (
        <div className="cart-content">
          <section className="cart-items" aria-label="Items in your shopping bag">
            {cartProducts.map(({ product, quantity }) => (
              <article className="cart-item" key={product.id}>
                <div className={`cart-item-art product-card-art-${product.visual}`}>
                  <img src={product.image} alt="" />
                </div>
                <div className="cart-item-details">
                  <p>{product.category}</p>
                  <h2>{product.name}</h2>
                  <span>{product.description}</span>
                  <button type="button" onClick={() => removeItem(product.id)}>
                    Remove
                  </button>
                </div>
                <label className="cart-quantity">
                  <span>Quantity</span>
                  <select
                    value={quantity}
                    onChange={(event) => setQuantity(product.id, Number(event.target.value))}
                    aria-label={`Quantity of ${product.name}`}
                  >
                    {Array.from({ length: Math.max(5, quantity) }, (_, index) => index + 1).map((value) => (
                      <option key={value} value={value}>{value}</option>
                    ))}
                  </select>
                </label>
                <strong className="cart-item-price">{formatPrice(product.price * quantity)}</strong>
              </article>
            ))}
          </section>
          <aside className="cart-summary">
            <h2>Order summary</h2>
            <p><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></p>
            <p className="cart-summary-note">Shipping and checkout are not connected in this demo.</p>
            <button type="button" disabled>Checkout unavailable</button>
          </aside>
        </div>
      )}
    </div>
  )
}

export default Cart
