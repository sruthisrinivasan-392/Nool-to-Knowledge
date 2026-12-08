
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'
import './Login.css'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()

    if (!email || !password) {
      alert('Please enter your email and password.')
      return
    }

    try {
      setLoading(true)

      await signInWithEmailAndPassword(auth, email, password)

      alert('Login successful! Welcome to Nool to Knowledge.')
      navigate('/')
    } catch (error) {
      console.error('Login error:', error)

      switch (error.code) {
        case 'auth/invalid-email':
          alert('Please enter a valid email address.')
          break

        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
          alert('Incorrect email or password. Please try again.')
          break

        case 'auth/too-many-requests':
          alert('Too many attempts. Please try again later.')
          break

        case 'auth/network-request-failed':
          alert('Network error. Please check your internet connection.')
          break

        default:
          alert('Login failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <header className="login-topbar">
        <button
          type="button"
          className="topbar-brand"
          onClick={() => navigate('/')}
        >
          <span className="topbar-logo">N</span>
          <span>Nool to Knowledge</span>
        </button>

        <button
          type="button"
          className="help-link"
          onClick={() => alert('Help and support will be available soon.')}
        >
          Need help? <span className="help-question">?</span>
        </button>
      </header>

      <div className="login-main">
        <section className="login-left">
          <div className="login-intro">
            <span className="intro-badge">
              <span>✦</span> AI-Powered Interview Preparation
            </span>

            <h1>
              Learn today.
              <br />
              <span>Lead tomorrow.</span>
            </h1>

            <p className="intro-description">
              Learn, Practice and Grow with Nool to Knowledge.
              <br />
              Get ready for your dream career!
            </p>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="login-input-group">
              <div className="login-input">
                <span className="field-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                </span>

                <input
                  type="email"
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="login-input-group">
              <div className="login-input">
                <span className="field-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <rect x="4" y="10" width="16" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>

                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  aria-label="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="forgot-password"
                onClick={() => alert('Password reset will be connected later.')}
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="sign-in-button"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign in'}
              {!loading && <span>→</span>}
            </button>
          </form>

          <div className="login-divider">
            <span />
            <p>or</p>
            <span />
          </div>

          <button
            type="button"
            className="google-button"
            onClick={() => alert('Google login will be connected later.')}
          >
            <span className="google-icon">G</span>
            Continue with Google
          </button>

          <p className="create-account">
            Don't have an account?
            <Link to="/signup">Create account <span>›</span></Link>
          </p>
        </section>

        <section className="login-right" aria-label="Learning illustration">
          <div className="sun-shape" />
          <div className="journey-circle" />

          <div className="paper-plane">
            <svg viewBox="0 0 120 80" aria-hidden="true">
              <path d="M5 37 112 3 72 75 54 47 5 37Z" />
              <path d="m54 47 58-44-40 72-18-28Z" />
            </svg>
          </div>

          <div className="journey-path">
            <span className="journey-flag" />
          </div>

          <div className="plant">
            <span className="plant-leaf leaf-a" />
            <span className="plant-leaf leaf-b" />
            <span className="plant-leaf leaf-c" />
            <span className="plant-leaf leaf-d" />
            <span className="plant-stem" />
          </div>

          <div className="book-stack">
            <div className="book book-bottom">
              <span className="book-pages" />
            </div>
            <div className="book book-middle">
              <span className="book-pages" />
            </div>
            <div className="book book-top">
              <span className="book-title">Dream Big</span>
              <span className="book-pages" />
            </div>
          </div>

          <div className="graduation-cap">
            <div className="cap-board" />
            <div className="cap-base" />
            <span className="cap-tassel" />
          </div>

          <div className="checklist-card">
            <div className="checklist-ring" />
            <div className="checklist-item">
              <span>✓</span> Learn
            </div>
            <div className="checklist-item">
              <span>✓</span> Practice
            </div>
            <div className="checklist-item">
              <span>✓</span> Improve
            </div>
            <div className="checklist-item">
              <span>✓</span> Get Placed
            </div>
          </div>

          <div className="pencil-cup">
            <span className="pencil pencil-one" />
            <span className="pencil pencil-two" />
            <span className="cup" />
          </div>

          <div className="small-cloud">
            <span />
            <span />
            <span />
          </div>

          <div className="right-caption">
            <span />
            PREPARE <b>•</b> PRACTICE <b>•</b> SUCCEED
            <span />
          </div>
        </section>
      </div>

      <footer className="login-footer">
        © 2026 Nool to Knowledge. All rights reserved.
      </footer>
    </main>
  )
}

export default Login
