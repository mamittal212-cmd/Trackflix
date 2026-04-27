import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getRecommendations } from '../services/api'
import './RecommendationSection.css'

function RecommendationSection({ movieId }) {
  const [recommendations, setRecommendations] = useState([])

  useEffect(() => {
    getRecommendations(movieId)
      .then(res => setRecommendations(res.data))
      .catch(err => console.error(err))
  }, [movieId])

  if (recommendations.length === 0) return null

  return (
    <div className="recommendation-section">
      <h3 className="rec-title">You May Also Like</h3>
      <div className="rec-list">
        {recommendations.slice(0, 8).map(movie => (
          <Link to={`/movie/${movie.id}`} key={movie.id} className="rec-item">
            <div className="rec-poster">
              {movie.posterUrl ? (
                <img src={movie.posterUrl} alt={movie.title} loading="lazy" />
              ) : (
                <div className="rec-placeholder">🎬</div>
              )}
            </div>
            <div className="rec-info">
              <p className="rec-movie-title">{movie.title}</p>
              <p className="rec-meta">{movie.genre}</p>
              <p className="rec-rating">⭐ {movie.rating?.toFixed(1)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default RecommendationSection