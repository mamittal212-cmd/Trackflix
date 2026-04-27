import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getWatchlist, getMovieById } from '../services/api'
import MovieCard from '../components/MovieCard'
import './WatchlistPage.css'

function WatchlistPage() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('trackflix_user') || 'null')

  useEffect(() => {
    if (!user) return navigate('/login')
    getWatchlist(user.id)
      .then(res => {
        const promises = res.data.map(item => getMovieById(item.movieId))
        Promise.all(promises)
          .then(results => {
            setMovies(results.map(r => r.data))
            setLoading(false)
          })
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  return (
    <div className="watchlist-page">
      <div className="watchlist-hero">
        <h1>🎭 My <span>Watchlist</span></h1>
        <p>Movies and series you want to watch</p>
      </div>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : movies.length === 0 ? (
        <div className="empty-watchlist">
          <p>😕 Your watchlist is empty!</p>
          <button onClick={() => navigate('/')}>Browse Movies</button>
        </div>
      ) : (
        <div className="movies-grid">
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  )
}

export default WatchlistPage