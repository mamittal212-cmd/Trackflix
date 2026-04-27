import { useEffect, useState } from 'react'
import { getLeaderboard } from '../services/api'
import './Leaderboard.css'

const MEDALS = ['🥇', '🥈', '🥉']
const TITLES = ['Critic Master', 'Film Guru', 'Movie Buff', 'Reviewer', 'Newcomer']

function Leaderboard() {
  const [leaders, setLeaders] = useState([])

  useEffect(() => {
    getLeaderboard().then(res => setLeaders(res.data))
  }, [])

  return (
    <div className="leaderboard-page">
      <div className="leaderboard-hero">
        <h1>🏆 Top <span>Reviewers</span></h1>
        <p>The most active critics on TrackFlix</p>
      </div>

      {leaders.length === 0 ? (
        <p className="no-data">No reviews yet — be the first to review a movie!</p>
      ) : (
        <div className="leaderboard-list">
          {leaders.map((leader, i) => (
            <div className={`leader-card ${i < 3 ? 'top-three' : ''}`} key={i}>
              <div className="leader-rank">
                {i < 3 ? MEDALS[i] : `#${i + 1}`}
              </div>
              <div className="leader-avatar">
                {leader.name?.charAt(0).toUpperCase()}
              </div>
              <div className="leader-info">
                <span className="leader-name">{leader.name}</span>
                <span className="leader-title">{TITLES[Math.min(i, TITLES.length - 1)]}</span>
              </div>
              <div className="leader-count">
                <span className="count-num">{leader.count}</span>
                <span className="count-label">reviews</span>
              </div>
              {i < 3 && (
                <div className="leader-bar">
                  <div
                    className="leader-bar-fill"
                    style={{ width: `${(leader.count / leaders[0].count) * 100}%` }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Leaderboard