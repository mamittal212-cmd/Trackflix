import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './MyActivity.css'

function MyDiscussions() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('trackflix_user') || 'null')
  const [discussions, setDiscussions] = useState([])
  const [movies, setMovies] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return navigate('/login')
    axios.get(`http://localhost:8080/api/discussions/user/${user.id}`)
      .then(async res => {
        setDiscussions(res.data)
        const movieData = {}
        await Promise.all(res.data.map(d =>
          d.movieId ? axios.get(`http://localhost:8080/api/movies/${d.movieId}`)
            .then(m => { movieData[d.movieId] = m.data })
            .catch(() => {}) : Promise.resolve()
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
        <h1>💬 My <span>Discussions</span></h1>
        <p>{discussions.length} discussion{discussions.length !== 1 ? 's' : ''} started</p>
      </div>

      {discussions.length === 0 ? (
        <div className="empty-activity">
          <span>😕</span>
          <p>You haven't started any discussions yet!</p>
          <button onClick={() => navigate('/')}>Browse Movies</button>
        </div>
      ) : (
        <div className="activity-grid">
          {discussions.map(discussion => {
            const movie = movies[discussion.movieId]
            return (
              <div
                key={discussion.id}
                className="activity-card"
                onClick={() => navigate(`/movie/${discussion.movieId}`)}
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
                  <p className="discussion-title">💬 {discussion.title}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default MyDiscussions