import { useEffect, useState } from 'react'
import { getAllMovies } from '../services/api'
import './Stats.css'

function Stats() {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    getAllMovies().then(res => setMovies(res.data))
  }, [])

  const genreCounts = movies.reduce((acc, m) => {
    acc[m.genre] = (acc[m.genre] || 0) + 1
    return acc
  }, {})

  const topGenres = Object.entries(genreCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)

  const maxCount = topGenres[0]?.[1] || 1

  const avgRating = (movies.reduce((s, m) => s + m.rating, 0) / movies.length).toFixed(1)
  const topRated = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 5)
  const movieCount = movies.filter(m => m.type === 'movie').length
  const seriesCount = movies.filter(m => m.type === 'series').length

  const GENRE_COLORS = ['#e50914','#ff6b35','#f5c518','#2ecc71','#3498db','#9b59b6','#e74c3c','#1abc9c']

  return (
    <div className="stats-page">
      <div className="stats-hero">
        <h1>📊 TrackFlix <span>Stats</span></h1>
        <p>Insights about your movie database</p>
      </div>

      {/* Overview Cards */}
      <div className="stats-overview">
        <div className="stat-card">
          <span className="stat-icon">🎬</span>
          <span className="stat-big">{movieCount}</span>
          <span className="stat-desc">Movies</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">📺</span>
          <span className="stat-big">{seriesCount}</span>
          <span className="stat-desc">Series</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">⭐</span>
          <span className="stat-big">{avgRating}</span>
          <span className="stat-desc">Avg Rating</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🎭</span>
          <span className="stat-big">{Object.keys(genreCounts).length}</span>
          <span className="stat-desc">Genres</span>
        </div>
      </div>

      <div className="stats-grid">
        {/* Genre Chart */}
        <div className="stats-section">
          <h2>🎭 Genre Breakdown</h2>
          <div className="genre-chart">
            {topGenres.map(([genre, count], i) => (
              <div className="genre-bar-item" key={genre}>
                <span className="genre-label">{genre}</span>
                <div className="genre-bar-track">
                  <div
                    className="genre-bar-fill"
                    style={{
                      width: `${(count / maxCount) * 100}%`,
                      background: GENRE_COLORS[i % GENRE_COLORS.length]
                    }}
                  />
                </div>
                <span className="genre-count">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Rated */}
        <div className="stats-section">
          <h2>🏆 Top Rated</h2>
          <div className="top-rated-list">
            {topRated.map((movie, i) => (
              <div className="top-rated-item" key={movie.id}>
                <span className="rank">#{i + 1}</span>
                {movie.posterUrl && <img src={movie.posterUrl} alt={movie.title} />}
                <div className="top-info">
                  <span className="top-title">{movie.title}</span>
                  <span className="top-rating">⭐ {movie.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Type Donut */}
      <div className="stats-section type-section">
        <h2>🎬 Movies vs 📺 Series</h2>
        <div className="type-bars">
          <div className="type-bar-item">
            <span>🎬 Movies</span>
            <div className="type-track">
              <div
                className="type-fill movie-fill"
                style={{ width: `${(movieCount / movies.length) * 100}%` }}
              />
            </div>
            <span>{Math.round((movieCount / movies.length) * 100)}%</span>
          </div>
          <div className="type-bar-item">
            <span>📺 Series</span>
            <div className="type-track">
              <div
                className="type-fill series-fill"
                style={{ width: `${(seriesCount / movies.length) * 100}%` }}
              />
            </div>
            <span>{Math.round((seriesCount / movies.length) * 100)}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Stats