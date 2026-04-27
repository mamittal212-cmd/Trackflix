import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../services/api'
import './Auth.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = () => {
    if (!email || !password) return setError('All fields are required!')
    loginUser({ email, password })
      .then(res => {
        localStorage.setItem('trackflix_user', JSON.stringify(res.data))
        navigate('/')
      })
      .catch(err => setError(err.response?.data?.error || 'Invalid email or password'))
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>🎬 Welcome Back</h2>
        <p className="auth-subtitle">Login to your account</p>

        {error && <p className="auth-error">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  )
}

export default Login