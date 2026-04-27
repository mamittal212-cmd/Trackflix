import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './TrackCalendar.css'

const RATING_OPTIONS = {
  skip: { emoji: '🚫', color: '#e74c3c', text: 'Skip' },
  timepass: { emoji: '😐', color: '#e67e22', text: 'Timepass' },
  go_for_it: { emoji: '👍', color: '#3498db', text: 'Go For It' },
  perfection: { emoji: '🏆', color: '#2ecc71', text: 'Perfection' },
}

const MONTHS = ['January','February','March','April','May','June',
                'July','August','September','October','November','December']
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

function TrackCalendar() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('trackflix_user') || 'null')
  const [reviews, setReviews] = useState([])
  const [movies, setMovies] = useState({})
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDay, setSelectedDay] = useState(null)
  const [loading, setLoading] = useState(true)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  useEffect(() => {
    if (!user) return navigate('/login')
    axios.get(`http://localhost:8080/api/reviews/user/${user.username}`)
      .then(async res => {
        setReviews(res.data)
        const movieData = {}
        await Promise.all(res.data.map(r =>
          axios.get(`http://localhost:8080/api/movies/${r.movieId}`)
            .then(m => { movieData[r.movieId] = m.data })
            .catch(() => {})
        ))
        setMovies(movieData)
        setLoading(false)
      })
  }, [])

  // Group reviews by date string "YYYY-MM-DD"
  const reviewsByDate = reviews.reduce((acc, r) => {
    if (!r.createdAt) return acc
    const date = r.createdAt.split('T')[0]
    if (!acc[date]) acc[date] = []
    acc[date].push(r)
    return acc
  }, {})

  // Calendar grid
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const today = new Date()

  const cells = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  const formatDateKey = (d) => {
    const mm = String(month + 1).padStart(2, '0')
    const dd = String(d).padStart(2, '0')
    return `${year}-${mm}-${dd}`
  }

  const isToday = (d) =>
    d === today.getDate() && month === today.getMonth() && year === today.getFullYear()

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1))
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1))

  const selectedReviews = selectedDay ? (reviewsByDate[formatDateKey(selectedDay)] || []) : []

  // Stats
  const totalThisMonth = Object.keys(reviewsByDate).filter(d => d.startsWith(`${year}-${String(month+1).padStart(2,'0')}`)).reduce((s, d) => s + reviewsByDate[d].length, 0)

  return (
    <div className="calendar-page">
      <div className="calendar-header">
        <button className="cal-back-btn" onClick={() => navigate('/profile')}>← Back</button>
        <div className="cal-header-right">
          <span className="cal-stat">🎬 {totalThisMonth} reviews this month</span>
          <span className="cal-stat">⭐ {reviews.length} total</span>
        </div>
      </div>

      <div className="calendar-layout">
        {/* Calendar */}
        <div className="calendar-main">
          {/* Month Navigation */}
          <div className="cal-nav">
            <button className="cal-nav-btn" onClick={prevMonth}>‹</button>
            <h2 className="cal-month-title">
              {MONTHS[month]} <span>{year}</span>
            </h2>
            <button className="cal-nav-btn" onClick={nextMonth}>›</button>
          </div>

          {/* Day headers */}
          <div className="cal-days-header">
            {DAYS.map(d => <span key={d} className="cal-day-name">{d}</span>)}
          </div>

          {/* Grid */}
          <div className="cal-grid">
            {cells.map((day, i) => {
              if (!day) return <div key={`empty-${i}`} className="cal-cell empty" />
              const dateKey = formatDateKey(day)
              const dayReviews = reviewsByDate[dateKey] || []
              const hasReviews = dayReviews.length > 0
              const isSelected = selectedDay === day

              return (
                <div
                  key={day}
                  className={`cal-cell ${hasReviews ? 'has-reviews' : ''} ${isToday(day) ? 'today' : ''} ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedDay(isSelected ? null : day)}
                >
                  <span className="cal-day-num">{day}</span>
                  {hasReviews && (
                    <div className="cal-dots">
                      {dayReviews.slice(0, 3).map((r, idx) => (
                        <span
                          key={idx}
                          className="cal-dot"
                          style={{ background: RATING_OPTIONS[r.ratingLabel]?.color }}
                        />
                      ))}
                      {dayReviews.length > 3 && <span className="cal-more">+{dayReviews.length - 3}</span>}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div className="cal-legend">
            {Object.entries(RATING_OPTIONS).map(([key, val]) => (
              <span key={key} className="legend-item">
                <span className="legend-dot" style={{ background: val.color }} />
                {val.emoji} {val.text}
              </span>
            ))}
          </div>
        </div>

        {/* Side Panel */}
        <div className="calendar-side">
          {selectedDay ? (
            <>
              <h3 className="side-title">
                {MONTHS[month]} {selectedDay}, {year}
              </h3>
              {selectedReviews.length === 0 ? (
                <div className="side-empty">
                  <span>🎬</span>
                  <p>No reviews on this day</p>
                </div>
              ) : (
                <div className="side-reviews">
                  {selectedReviews.map(review => {
                    const movie = movies[review.movieId]
                    const option = RATING_OPTIONS[review.ratingLabel]
                    return (
                      <div
                        key={review.id}
                        className="side-review-card"
                        onClick={() => navigate(`/movie/${review.movieId}`)}
                      >
                        <div className="side-poster">
                          {movie?.posterUrl ? (
                            <img src={movie.posterUrl} alt={movie.title} />
                          ) : (
                            <span>🎬</span>
                          )}
                        </div>
                        <div className="side-info">
                          <p className="side-movie-title">{movie?.title || 'Movie'}</p>
                          <span
                            className="side-badge"
                            style={{ background: option?.color }}
                          >
                            {option?.emoji} {option?.text}
                          </span>
                          {review.reviewText && (
                            <p className="side-review-text">"{review.reviewText}"</p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </>
          ) : (
            <div className="side-empty">
              <span>📅</span>
              <p>Click a date to see<br/>your reviews</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TrackCalendar