import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Auth.css'
import './Login.css'

function Login() {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('Sign-in is not connected yet. Your details have not been sent.')
  }

  return (
    <div className="auth-page login-page">
      <section className="auth-panel" aria-labelledby="login-title">
        <Link className="auth-back-link" to="/">← Back to Shopkart</Link>
        <div className="auth-copy">
          <h1 id="login-title">Welcome back.</h1>
          <p>Sign in to pick up where you left off.</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@domain.com"
            required
          />
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
          />
          <button className="auth-submit" type="submit">Sign in</button>
          <p className="auth-status" role="status" aria-live="polite">{message}</p>
        </form>
        <p className="auth-switch">
          New to Shopkart? <Link to="/register">Create an account</Link>
        </p>
      </section>
      <aside className="auth-aside">
        <p>Shopkart</p>
        <h2>Audio gear, everyday fashion and home details.</h2>
        <Link to="/products">Explore products <span aria-hidden="true">→</span></Link>
      </aside>
    </div>
  )
}

export default Login
