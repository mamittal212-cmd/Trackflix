import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import './HeroBanner.css'

const WORDS = ['Movies', 'Series', 'Trailers', 'Reviews', 'Discussions']

function HeroBanner({ movies }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [wordIndex, setWordIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)
  const [charIndex, setCharIndex] = useState(0)
  const [transitioning, setTransitioning] = useState(false)

  const featured = movies.filter(m => m.posterUrl && m.rating > 7).slice(0, 8)
  const current = featured[currentIndex] || movies[0]

  // Auto slideshow
  useEffect(() => {
    if (featured.length === 0) return
    const interval = setInterval(() => {
      setTransitioning(true)
      setTimeout(() => {
        setCurrentIndex(i => (i + 1) % featured.length)
        setTransitioning(false)
      }, 400)
    }, 5000)
    return () => clearInterval(interval)
  }, [featured.length])

  // Typewriter
  useEffect(() => {
    const word = WORDS[wordIndex]
    if (typing) {
      if (charIndex < word.length) {
        const t = setTimeout(() => {
          setDisplayed(p => p + word[charIndex])
          setCharIndex(c => c + 1)
        }, 100)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setTyping(false), 1800)
        return () => clearTimeout(t)
      }
    } else {
      if (charIndex > 0) {
        const t = setTimeout(() => {
          setDisplayed(p => p.slice(0, -1))
          setCharIndex(c => c - 1)
        }, 55)
        return () => clearTimeout(t)
      } else {
        setWordIndex(i => (i + 1) % WORDS.length)
        setTyping(true)
      }
    }
  }, [charIndex, typing, wordIndex])

  if (!current) return null

  // Pick surrounding posters for floating effect
  const floatingPosters = featured.slice(0, 6)

  return (
    <div className="hero">
      {/* Background */}
      <div
        className={`hero-bg ${transitioning ? 'fade' : ''}`}
        style={{ backgroundImage: `url(${current.posterUrl?.replace('w500', 'original')})` }}
      />
      <div className="hero-overlay" />

      {/* Floating Posters */}
      <div className="floating-posters">
        {floatingPosters.map((movie, i) => (
          <Link
            to={`/movie/${movie.id}`}
            key={movie.id}
            className={`float-poster fp-${i + 1} ${currentIndex === i ? 'fp-active' : ''}`}
          >
            <img src={movie.posterUrl} alt={movie.title} loading="lazy" />
          </Link>
        ))}
      </div>

      {/* Center Content */}
      <div className="hero-center">
        <div className="hero-badge">
          <span className="badge-dot" />
          Now Featuring
        </div>

        <h1 className="hero-heading">
          Discover
          <span className="hero-type-wrapper">
            <span className="hero-typed">{displayed}</span>
            <span className="hero-cursor">|</span>
          </span>
        </h1>

        <p className="hero-sub">
          Track, review and discuss everything you watch
        </p>

        <div className="hero-movie-pill">
          <img
            src={current.posterUrl}
            alt={current.title}
            className="pill-poster"
          />
          <div className="pill-info">
            <span className="pill-title">{current.title}</span>
            <span className="pill-meta">⭐ {current.rating?.toFixed(1)} · {current.genre}</span>
          </div>
          <Link to={`/movie/${current.id}`} className="pill-btn">View →</Link>
        </div>

        <div className="hero-actions">
          <Link to={`/movie/${current.id}`} className="hero-primary-btn">
            ▶ Watch Trailer
          </Link>
          <Link to="/register" className="hero-secondary-btn">
            Join Free
          </Link>
        </div>

        {/* Dot indicators */}
        <div className="hero-dots">
          {featured.map((_, i) => (
            <button
              key={i}
              className={`hero-dot ${i === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(i)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default HeroBanner