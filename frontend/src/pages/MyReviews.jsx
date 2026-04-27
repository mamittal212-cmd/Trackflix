import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getReviewsByMovie } from '../services/api'
import axios from 'axios'
import './MyActivity.css'

const RATING_OPTIONS = [
  { label: 'skip', emoji: '🚫', color: '#e74c3c', text: 'Skip' },
  { label: 'timepass', emoji: '😐', color: '#e67e22', text: 'Timepass' },
  { label: 'go_for_it', emoji: '👍', color: '#3498db', text: 'Go For It' },
  { label: 'perfection', emoji: '🏆', color: '#2ecc71', text: 'Perfection' },
]

function MyReviews() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('trackflix_user') || 'null')
  const [reviews, setReviews] = useState([])
  const [movies, setMovies] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return navigate('/login')
    axios.get(`http://localhost:8080/api/reviews/user/${user.username}`)
      .then(async res => {
        setReviews(res.data)
        const movieData = {}
        await Promise.all(res.data.map(r =>
          axios.get(`http://localhost:8080/api/movies/${r.movieId}`)
            .then(m => { movieData[r.movieId] = m.data })
            .catch(() => {})
        ))
        setMovies(movieData)
        setLoading(false)
      })
  }, [])

  if (loading) return <p className="loading">Loading...</p>

  return (
    <div className="activity-page">
      <div className="activity-hero">
        <button className="back-btn" onClick={() => navigate('/profile')}>← Back to Profile</button>
        <h1>⭐ My <span>Reviews</span></h1>
        <p>{reviews.length} review{reviews.length !== 1 ? 's' : ''} written</p>
      </div>

      {reviews.length === 0 ? (
        <div className="empty-activity">
          <span>😕</span>
          <p>You haven't written any reviews yet!</p>
          <button onClick={() => navigate('/')}>Browse Movies</button>
        </div>
      ) : (
        <div className="activity-grid">
          {reviews.map(review => {
            const movie = movies[review.movieId]
            const option = RATING_OPTIONS.find(o => o.label === review.ratingLabel)
            return (
              <div
                key={review.id}
                className="activity-card"
                onClick={() => navigate(`/movie/${review.movieId}`)}
              >
                <div className="activity-poster">
                  {movie?.posterUrl ? (
                    <img src={movie.posterUrl} alt={movie.title} loading="lazy" />
                  ) : (
                    <div className="activity-placeholder">🎬</div>
                  )}
                  <div className="activity-overlay">
                    <span>View Movie →</span>
                  </div>
                </div>
                <div className="activity-info">
                  <h3>{movie?.title || 'Unknown Movie'}</h3>
                  <span
                    className="activity-badge"
                    style={{ backgroundColor: option?.color }}
                  >
                    {option?.emoji} {option?.text}
                  </span>
                  {review.reviewText && (
                    <p className="activity-text">"{review.reviewText}"</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default MyReviews