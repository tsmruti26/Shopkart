import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Auth.css'
import './Register.css'

function Register() {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('Account creation is not connected yet. Your details have not been sent.')
  }

  return (
    <div className="auth-page register-page">
      <section className="auth-panel" aria-labelledby="register-title">
        <Link className="auth-back-link" to="/">← Back to Shopkart</Link>
        <div className="auth-copy">
          <h1 id="register-title">Make yourself at home.</h1>
          <p>Create an account to keep your shopping in one place.</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="register-name">Full name</label>
          <input
            id="register-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
          />
          <label htmlFor="register-email">Email address</label>
          <input
            id="register-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@domain.com"
            required
          />
          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            placeholder="At least 8 characters"
            required
          />
          <button className="auth-submit" type="submit">Create account</button>
          <p className="auth-status" role="status" aria-live="polite">{message}</p>
        </form>
        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </section>
      <aside className="auth-aside">
        <p>Shopkart</p>
        <h2>A good find is just the beginning.</h2>
        <Link to="/products">Browse the collection <span aria-hidden="true">→</span></Link>
      </aside>
    </div>
  )
}

export default Register
