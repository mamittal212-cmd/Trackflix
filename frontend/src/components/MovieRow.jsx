import { useRef } from 'react'
import MovieCard from './MovieCard'
import './MovieRow.css'

function MovieRow({ title, movies, showGrid }) {
  const rowRef = useRef(null)

  const scroll = (dir) => {
    if (rowRef.current) {
      rowRef.current.scrollBy({ left: dir * 400, behavior: 'smooth' })
    }
  }

  if (!movies || movies.length === 0) return null

  return (
    <div className="movie-row">
      <h2 className="row-title">{title}</h2>
      {showGrid ? (
        <div className="movies-grid">
          {movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      ) : (
        <div className="row-wrapper">
          <button className="scroll-btn left" onClick={() => scroll(-1)}>‹</button>
          <div className="row-track" ref={rowRef}>
            {movies.map(movie => (
              <div className="row-item" key={movie.id}>
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
          <button className="scroll-btn right" onClick={() => scroll(1)}>›</button>
        </div>
      )}
    </div>
  )
}

export default MovieRow