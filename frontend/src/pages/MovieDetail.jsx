import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  getMovieById, addToWatchlist, removeFromWatchlist,
  checkWatchlist, getTrailer, checkWatched, markWatched, unmarkWatched
} from '../services/api'
import { showToast } from '../components/Toast'
import ReviewSection from '../components/ReviewSection'
import DiscussionSection from '../components/DiscussionSection'
import RecommendationSection from '../components/RecommendationSection'
import TrailerModal from '../components/TrailerModal'
import './MovieDetail.css'

function MovieDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [inWatchlist, setInWatchlist] = useState(false)
  const [isWatched, setIsWatched] = useState(false)
  const [trailerKey, setTrailerKey] = useState('')
  const [showTrailer, setShowTrailer] = useState(false)
  const [backdropIndex, setBackdropIndex] = useState(0)
  const [backdrops, setBackdrops] = useState([])
  const user = JSON.parse(localStorage.getItem('trackflix_user') || 'null')

  useEffect(() => {
    window.scrollTo(0, 0)
    getMovieById(id).then(res => {
      setMovie(res.data)
      if (res.data.posterUrl) {
        setBackdrops([
          res.data.posterUrl.replace('w500', 'original'),
          res.data.posterUrl.replace('w500', 'w780'),
          res.data.posterUrl.replace('w500', 'original'),
        ])
      }
      if (res.data.tmdbId) {
        getTrailer(res.data.tmdbId, res.data.type)
          .then(t => setTrailerKey(t.data))
      }
    })
    if (user) {
      checkWatchlist(user.id, id).then(res => setInWatchlist(res.data))
      checkWatched(user.id, id).then(res => setIsWatched(res.data))
    }
  }, [id])

  useEffect(() => {
    if (backdrops.length === 0) return
    const interval = setInterval(() => {
      setBackdropIndex(i => (i + 1) % backdrops.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [backdrops])

  const handleWatchlist = () => {
    if (!user) {
      showToast('Please login first!', 'error')
      return navigate('/login')
    }
    if (inWatchlist) {
      removeFromWatchlist(user.id, parseInt(id))
        .then(() => {
          setInWatchlist(false)
          showToast('Removed from watchlist', 'info')
        })
    } else {
      addToWatchlist(user.id, parseInt(id))
        .then(() => {
          setInWatchlist(true)
          showToast('Added to watchlist! 🎭', 'success')
        })
    }
  }

  const handleWatched = () => {
    if (!user) {
      showToast('Please login first!', 'error')
      return navigate('/login')
    }
    if (isWatched) {
      unmarkWatched(user.id, parseInt(id))
        .then(() => {
          setIsWatched(false)
          showToast('Marked as unwatched', 'info')
        })
    } else {
      markWatched(user.id, parseInt(id))
        .then(() => {
          setIsWatched(true)
          showToast('Marked as watched! ✅', 'success')
        })
    }
  }

  if (!movie) return <p className="loading">Loading...</p>

  return (
    <div className="movie-detail-page">
      {/* Backdrop Slideshow */}
      {backdrops.length > 0 && (
        <div className="movie-backdrop-slideshow">
          {backdrops.map((src, i) => (
            <div
              key={i}
              className={`backdrop-slide ${i === backdropIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${src})` }}
            />
          ))}
          <div className="backdrop-vignette" />
        </div>
      )}

      <div className="movie-detail-wrapper">
        <div className="movie-layout">

          {/* LEFT — Main Content */}
          <div className="movie-main">
            <div className="movie-top glass-card">
              <div className="detail-poster">
                {movie.posterUrl ? (
                  <img src={movie.posterUrl} alt={movie.title} />
                ) : (
                  <div className="detail-placeholder">🎬</div>
                )}
                {isWatched && <div className="watched-badge">✅ Watched</div>}
              </div>
              <div className="detail-info">
                <div className="detail-tags">
                  <span className="tag">{movie.genre}</span>
                  <span className="tag">{movie.type}</span>
                  {movie.releaseYear > 0 && (
                    <span className="tag">{movie.releaseYear}</span>
                  )}
                </div>
                <h1>{movie.title}</h1>
                <p className="detail-rating">⭐ {movie.rating?.toFixed(1)} / 10</p>
                <p className="detail-description">{movie.description}</p>
                <div className="detail-actions">
                  {trailerKey && (
                    <button
                      className="trailer-btn"
                      onClick={() => setShowTrailer(true)}
                    >
                      ▶ Trailer
                    </button>
                  )}
                  <button className="watchlist-btn" onClick={handleWatchlist}>
                    {inWatchlist ? '🎭 In Watchlist' : '+ Watchlist'}
                  </button>
                  <button
                    className={`watched-btn ${isWatched ? 'watched' : ''}`}
                    onClick={handleWatched}
                  >
                    {isWatched ? '✅ Watched' : '👁️ Mark Watched'}
                  </button>
                </div>
              </div>
            </div>

            {/* Reviews & Discussions */}
            <div className="movie-interactions">
              <ReviewSection movieId={parseInt(id)} />
              <DiscussionSection movieId={parseInt(id)} />
            </div>
          </div>

          {/* RIGHT — Sidebar */}
          <div className="movie-sidebar">
            <RecommendationSection movieId={parseInt(id)} />
          </div>

        </div>
      </div>

      {showTrailer && (
        <TrailerModal
          trailerKey={trailerKey}
          onClose={() => setShowTrailer(false)}
        />
      )}
    </div>
  )
}

export default MovieDetail