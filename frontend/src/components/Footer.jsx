import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <span className="footer-logo">🎬 TrackFlix</span>
          <p>Discover, track and discuss your favorite movies and series.</p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4>Browse</h4>
            <Link to="/">Home</Link>
            <Link to="/upcoming">Upcoming</Link>
            <Link to="/stats">Stats</Link>
            <Link to="/leaderboard">Leaderboard</Link>
          </div>
          <div className="footer-col">
            <h4>Genres</h4>
            <Link to="/genre/Action">Action</Link>
            <Link to="/genre/Comedy">Comedy</Link>
            <Link to="/genre/Horror">Horror</Link>
            <Link to="/genre/Sci-Fi">Sci-Fi</Link>
          </div>
          <div className="footer-col">
            <h4>Account</h4>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/watchlist">Watchlist</Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 TrackFlix. Built with React + Spring Boot + MySQL.</p>
        <p className="footer-powered">Powered by TMDB API 🎬</p>
      </div>
    </footer>
  )
}

export default Footer