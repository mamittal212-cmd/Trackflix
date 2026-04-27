import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getMoviesByGenre } from '../services/api'
import MovieCard from '../components/MovieCard'
import './GenrePage.css'

const GENRE_EMOJIS = {
  Action: '💥', Adventure: '🗺️', Animation: '🎨', Comedy: '😂',
  Crime: '🔫', Drama: '🎭', Fantasy: '🧙', Horror: '👻',
  Mystery: '🕵️', Romance: '💕', 'Sci-Fi': '🚀', Thriller: '😱',
  War: '⚔️', Western: '🤠', Family: '👨‍👩‍👧', Music: '🎵',
  'Sci-Fi & Fantasy': '🌌', 'Action & Adventure': '🔥'
}

function GenrePage() {
  const { genre } = useParams()
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeType, setActiveType] = useState('all')

  useEffect(() => {
    setLoading(true)
    getMoviesByGenre(genre)
      .then(res => {
        setMovies(res.data)
        setLoading(false)
      })
  }, [genre])

  const filtered = activeType === 'all' ? movies : movies.filter(m => m.type === activeType)
  const emoji = GENRE_EMOJIS[genre] || '🎬'

  return (
    <div className="genre-page">
      <div className="genre-hero">
        <div className="genre-emoji">{emoji}</div>
        <h1>{genre} <span>Movies & Series</span></h1>
        <p>{movies.length} titles in this genre</p>
        <div className="genre-filter">
          <button className={activeType === 'all' ? 'tab active' : 'tab'} onClick={() => setActiveType('all')}>All</button>
          <button className={activeType === 'movie' ? 'tab active' : 'tab'} onClick={() => setActiveType('movie')}>🎬 Movies</button>
          <button className={activeType === 'series' ? 'tab active' : 'tab'} onClick={() => setActiveType('series')}>📺 Series</button>
        </div>
      </div>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : filtered.length === 0 ? (
        <p className="no-results">No {activeType === 'all' ? '' : activeType} titles found in {genre}</p>
      ) : (
        <div className="genre-grid">
          {filtered.map(movie => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      )}
    </div>
  )
}

export default GenrePage