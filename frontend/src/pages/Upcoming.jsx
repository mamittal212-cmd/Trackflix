import { useEffect, useState } from 'react'
import { getAllUpcoming } from '../services/api'
import './Upcoming.css'

function Upcoming() {
  const [upcomingList, setUpcomingList] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAllUpcoming()
      .then(res => {
        setUpcomingList(res.data)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  const getDaysLeft = (dateStr) => {
    const today = new Date()
    const release = new Date(dateStr)
    const diff = Math.ceil((release - today) / (1000 * 60 * 60 * 24))
    return diff > 0 ? `${diff} days left` : 'Released!'
  }

  return (
    <div className="upcoming-page">
      <div className="upcoming-hero">
        <h1>📅 Upcoming <span>Releases</span></h1>
        <p>Stay tuned for the most anticipated movies and series</p>
      </div>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <div className="upcoming-grid">
          {upcomingList.map(item => (
            <div className="upcoming-card" key={item.id}>
              <div className="upcoming-poster">
                {item.posterUrl ? (
                  <img src={item.posterUrl} alt={item.title} />
                ) : (
                  <div className="upcoming-placeholder">🎬</div>
                )}
                <div className="upcoming-badge">{item.type}</div>
              </div>
              <div className="upcoming-info">
                <h3>{item.title}</h3>
                <p className="upcoming-genre">{item.genre}</p>
                <p className="upcoming-description">{item.description}</p>
                <div className="upcoming-release">
                  <span className="release-date">🗓 {formatDate(item.expectedRelease)}</span>
                  <span className="days-left">{getDaysLeft(item.expectedRelease)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Upcoming