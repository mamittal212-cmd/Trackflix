import { Link } from 'react-router-dom'
import './Landing.css'

const FEATURES = [
  { icon: '🎬', title: 'Track Movies', desc: 'Keep track of everything you watch' },
  { icon: '⭐', title: 'Write Reviews', desc: 'Share your thoughts with the community' },
  { icon: '💬', title: 'Discussions', desc: 'Discuss your favorite films with others' },
  { icon: '🎯', title: 'Recommendations', desc: 'Discover movies based on your taste' },
  { icon: '📅', title: 'Upcoming', desc: 'Stay updated on new releases' },
  { icon: '🏆', title: 'Leaderboard', desc: 'Compete with top reviewers' },
]

function Landing() {
  return (
    <div className="landing">
      {/* Hero */}
      <div className="landing-hero">
        <div className="landing-glow" />
        <div className="landing-badge">🎬 The Ultimate Movie Tracker</div>
        <h1 className="landing-title">
          Your movies.<br />
          <span>Your reviews.</span><br />
          Your community.
        </h1>
        <p className="landing-sub">
          Track everything you watch, write reviews, join discussions,
          and discover what to watch next — all in one place.
        </p>
        <div className="landing-actions">
          <Link to="/register" className="landing-primary">Get Started Free</Link>
          <Link to="/login" className="landing-secondary">Sign In</Link>
        </div>
      </div>

      {/* Features */}
      <div className="landing-features">
        <h2>Everything you need</h2>
        <div className="features-grid">
          {FEATURES.map(f => (
            <div className="feature-card" key={f.title}>
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="landing-cta">
        <h2>Ready to start tracking?</h2>
        <p>Join TrackFlix for free and never lose track of what to watch.</p>
        <Link to="/register" className="landing-primary">Create Free Account</Link>
      </div>
    </div>
  )
}

export default Landing