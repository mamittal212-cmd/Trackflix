import { useNavigate } from 'react-router-dom'
import './GenreBar.css'

const GENRES = [
  { name: 'Action', emoji: '💥' },
  { name: 'Comedy', emoji: '😂' },
  { name: 'Horror', emoji: '👻' },
  { name: 'Drama', emoji: '🎭' },
  { name: 'Sci-Fi', emoji: '🚀' },
  { name: 'Thriller', emoji: '😱' },
  { name: 'Romance', emoji: '💕' },
  { name: 'Animation', emoji: '🎨' },
  { name: 'Crime', emoji: '🔫' },
  { name: 'Fantasy', emoji: '🧙' },
  { name: 'Adventure', emoji: '🗺️' },
  { name: 'Mystery', emoji: '🕵️' },
]

function GenreBar() {
  const navigate = useNavigate()
  return (
    <div className="genre-bar">
      {GENRES.map(g => (
        <button key={g.name} className="genre-chip" onClick={() => navigate(`/genre/${g.name}`)}>
          {g.emoji} {g.name}
        </button>
      ))}
    </div>
  )
}

export default GenreBar