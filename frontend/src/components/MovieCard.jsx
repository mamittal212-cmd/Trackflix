import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { checkWatched } from '../services/api'
import './MovieCard.css'

function MovieCard({ movie }) {
  const [isWatched, setIsWatched] = useState(false)
  const user = JSON.parse(localStorage.getItem('trackflix_user') || 'null')

  useEffect(() => {
    if (user && movie.id) {
      checkWatched(user.id, movie.id)
        .then(res => setIsWatched(res.data))
        .catch(() => {})
    }
  }, [movie.id])

  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="movie-card">
        <div className="movie-poster">
          {movie.posterUrl ? (
            <img src={movie.posterUrl} alt={movie.title} loading="lazy" />
          ) : (
            <div className="movie-placeholder">🎬</div>
          )}
          <div className="movie-overlay">
            <span className="overlay-text">▶ View</span>
          </div>
          {isWatched && <div className="card-watched-badge">✅</div>}
        </div>
        <div className="movie-info">
          <h3>{movie.title}</h3>
          <p className="movie-genre">{movie.genre} • {movie.type}</p>
          <div className="movie-bottom">
            <p className="movie-rating">⭐ {movie.rating?.toFixed(1)}</p>
            {movie.releaseYear > 0 && (
              <span className="movie-year">{movie.releaseYear}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}

export default MovieCard