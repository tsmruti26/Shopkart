import './App.css'
import Cart from './pages/Cart'
import Home from './pages/Home'
import Login from './pages/Login'
import Products from './pages/Products'
import Register from './pages/Register'
import Compare from './pages/Compare'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import { CartProvider } from './components/CartProvider'
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="not-found">
      <h1>We couldn't find that page.</h1>
      <Link to="/">Return to Shopkart</Link>
    </section>
  )
}

function App() {
  return (
    <CartProvider>
      <div className="shop-app">
        <NavBar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </CartProvider>
  )
}

export default App
