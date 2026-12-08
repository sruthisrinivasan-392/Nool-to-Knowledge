
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth'
import { auth } from '../firebase'
import './Signup.css'

function Signup() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSignup = async (e) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      alert('Passwords do not match.')
      return
    }

    if (password.length < 8) {
      alert('Password must contain at least 8 characters.')
      return
    }

    try {
      setLoading(true)

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      )

      await updateProfile(userCredential.user, {
        displayName: name
      })

      alert('Your account has been created successfully!')

      navigate('/login')
    } catch (error) {
      console.error('Signup error:', error)

      if (error.code === 'auth/email-already-in-use') {
        alert('This email is already registered. Please sign in.')
      } else if (error.code === 'auth/invalid-email') {
        alert('Please enter a valid email address.')
      } else if (error.code === 'auth/weak-password') {
        alert('Please choose a stronger password.')
      } else if (error.code === 'auth/network-request-failed') {
        alert('Network error. Please check your internet connection.')
      } else {
        alert(error.message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="signup-page">
      <header className="signup-topbar">
        <button
          type="button"
          className="signup-brand"
          onClick={() => navigate('/')}
        >
          <span className="signup-logo">N</span>
          <span>Nool to Knowledge</span>
        </button>

        <p>
          Already have an account?
          <Link to="/login"> Sign in</Link>
        </p>
      </header>

      <div className="signup-container">
        <section className="signup-form-section">
          <span className="signup-badge">✦ START YOUR JOURNEY</span>

          <h1>Create your account</h1>
          <p className="signup-subtitle">
            Join Nool to Knowledge and take the next step towards your dream career.
          </p>

          <form className="signup-form" onSubmit={handleSignup}>
            <div className="signup-field">
              <label htmlFor="signup-name">Full Name</label>
              <input
                id="signup-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="signup-field">
              <label htmlFor="signup-email">Email Address</label>
              <input
                id="signup-email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="signup-field">
              <label htmlFor="signup-password">Password</label>
              <div className="signup-password-wrap">
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="signup-field">
              <label htmlFor="signup-confirm">Confirm Password</label>
              <input
                id="signup-confirm"
                type="password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                minLength={8}
                required
              />
            </div>

            <label className="signup-terms">
              <input type="checkbox" required />
              <span>
                I agree to the Terms of Service and Privacy Policy.
              </span>
            </label>

            <button
              type="submit"
              className="signup-submit"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
              {!loading && <span>→</span>}
            </button>
          </form>

          <div className="signup-divider">
            <span />
            <p>or</p>
            <span />
          </div>

          <button
            type="button"
            className="signup-google"
            onClick={() => alert('Google signup will be connected later.')}
          >
            <span>G</span> Continue with Google
          </button>

          <p className="signup-login-link">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </section>

        <section className="signup-visual">
          <div className="signup-visual-circle" />
          <div className="signup-visual-content">
            <span className="visual-star">✦</span>
            <div className="visual-book">N</div>
            <h2>Every expert was once a beginner.</h2>
            <p>
              Learn new skills, practice with confidence,
              and prepare yourself for exciting opportunities.
            </p>
            <div className="visual-steps">
              <span>LEARN</span>
              <i />
              <span>PRACTICE</span>
              <i />
              <span>SUCCEED</span>
            </div>
          </div>
        </section>
      </div>

      <footer className="signup-footer">
        © 2026 Nool to Knowledge. All rights reserved.
      </footer>
    </main>
  )
}

export default Signup
