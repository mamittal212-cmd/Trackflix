import { Link, useNavigate, useLocation } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const user = JSON.parse(localStorage.getItem('trackflix_user') || 'null')

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <span className="logo-icon">🎬</span>
        <span className="logo-text">Track<span className="logo-flix">Flix</span></span>
      </Link>

      <div className="navbar-center">
        <Link to="/" className={`nav-link ${isActive('/') || isActive('/home') ? 'active' : ''}`}>Home</Link>
        <Link to="/upcoming" className={`nav-link ${isActive('/upcoming') ? 'active' : ''}`}>Upcoming</Link>
        <Link to="/stats" className={`nav-link ${isActive('/stats') ? 'active' : ''}`}>Stats</Link>
        <Link to="/leaderboard" className={`nav-link ${isActive('/leaderboard') ? 'active' : ''}`}>Leaderboard</Link>
      </div>

      <div className="navbar-right">
        {user ? (
          <>
            <Link to="/watchlist" className={`nav-link ${isActive('/watchlist') ? 'active' : ''}`}>Watchlist</Link>
            <Link to="/profile" className="user-chip">
              <span className="user-initial">{user.username?.[0]?.toUpperCase()}</span>
              <span>{user.username}</span>
            </Link>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="cta-btn">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar