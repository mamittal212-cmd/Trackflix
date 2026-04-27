import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { getAllMovies, getMoviesByCategory } from '../services/api'
import MovieCard from '../components/MovieCard'
import HeroBanner from '../components/HeroBanner'
import MovieRow from '../components/MovieRow'
import GenreBar from '../components/GenreBar'
import { SkeletonGrid } from '../components/Skeleton'
import './Home.css'

function Home() {
  const [allMovies, setAllMovies] = useState([])
  const [filtered, setFiltered] = useState([])
  const [trending, setTrending] = useState([])
  const [topRated, setTopRated] = useState([])
  const [search, setSearch] = useState('')
  const [activeType, setActiveType] = useState('all')
  const [loading, setLoading] = useState(true)
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const searchRef = useRef(null)

  useEffect(() => {
    getAllMovies().then(res => {
      setAllMovies(res.data)
      setFiltered(res.data)
      setLoading(false)
    })
    getMoviesByCategory('trending').then(res => setTrending(res.data))
    getMoviesByCategory('toprated').then(res => setTopRated(res.data))
  }, [])

  // Close suggestions on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  // Filter movies
  useEffect(() => {
    let results = allMovies
    if (activeType !== 'all') results = results.filter(m => m.type === activeType)
    if (search.trim()) results = results.filter(m =>
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.genre.toLowerCase().includes(search.toLowerCase())
    )
    setFiltered(results)
  }, [search, activeType, allMovies])

  const handleSearch = (val) => {
    setSearch(val)
    if (val.trim().length > 1) {
      const sugg = allMovies
        .filter(m => m.title.toLowerCase().includes(val.toLowerCase()))
        .slice(0, 6)
      setSuggestions(sugg)
      setShowSuggestions(true)
    } else {
      setShowSuggestions(false)
    }
  }

  const isSearching = search.trim() !== '' || activeType !== 'all'

  return (
    <div className="home">
      {allMovies.length > 0 && !isSearching && <HeroBanner movies={allMovies} />}

      <div className="home-content">
        <GenreBar />

        {/* Search Bar */}
        <div className="search-bar-wrapper">
          <div className="search-box" ref={searchRef}>
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search movies, series, genres..."
              value={search}
              onChange={e => handleSearch(e.target.value)}
              onFocus={() => search.length > 1 && setShowSuggestions(true)}
              autoComplete="off"
            />
            {search && (
              <button
                className="search-clear"
                onClick={() => { setSearch(''); setShowSuggestions(false) }}
              >✕</button>
            )}

            {/* Suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="suggestions-dropdown">
                {suggestions.map(movie => (
                  <Link
                    to={`/movie/${movie.id}`}
                    key={movie.id}
                    className="suggestion-item"
                    onClick={() => { setSearch(''); setShowSuggestions(false) }}
                  >
                    <div className="sugg-poster">
                      {movie.posterUrl ? (
                        <img src={movie.posterUrl} alt={movie.title} />
                      ) : <span>🎬</span>}
                    </div>
                    <div className="sugg-info">
                      <span className="sugg-title">{movie.title}</span>
                      <span className="sugg-meta">
                        {movie.genre} · {movie.type} · ⭐{movie.rating?.toFixed(1)}
                      </span>
                    </div>
                    <span className="sugg-arrow">→</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="filter-tabs">
            {['all', 'movie', 'series'].map(type => (
              <button
                key={type}
                className={activeType === type ? 'tab active' : 'tab'}
                onClick={() => setActiveType(type)}
              >
                {type === 'all' ? '🌐 All' : type === 'movie' ? '🎬 Movies' : '📺 Series'}
              </button>
            ))}
          </div>
        </div>

        {isSearching ? (
          /* Search Results */
          <div className="home-section">
            <h2 className="section-title">
              Search Results
              <span className="result-count">{filtered.length} found</span>
            </h2>
            {loading ? <SkeletonGrid /> : filtered.length === 0 ? (
              <div className="empty-state">
                <span>😕</span>
                <p>No results for "{search}"</p>
              </div>
            ) : (
              <div className="movies-grid">
                {filtered.map(movie => <MovieCard key={movie.id} movie={movie} />)}
              </div>
            )}
          </div>
        ) : loading ? (
          <SkeletonGrid count={10} />
        ) : (
          <>
            {trending.length > 0 && (
              <MovieRow title="🔥 Trending This Week" movies={trending} />
            )}
            {topRated.length > 0 && (
              <MovieRow title="⭐ Top Rated" movies={topRated} />
            )}
            <MovieRow title="🎬 All Movies & Series" movies={allMovies} showGrid />
          </>
        )}
      </div>
    </div>
  )
}

export default Home