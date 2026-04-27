import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUserProfile, updateUserProfile, getUserStats } from '../services/api'
import { useTheme } from '../hooks/useTheme'
import './Profile.css'

const AVATARS = ['🧑', '👩', '🧔', '👨‍💻', '👩‍💻', '🦸', '🦹', '🧙', '👾', '🤖', '🎭', '🎬']

function Profile() {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const user = JSON.parse(localStorage.getItem('trackflix_user') || 'null')
  const [profile, setProfile] = useState(null)
  const [bio, setBio] = useState('')
  const [selectedAvatar, setSelectedAvatar] = useState('🧑')
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!user) return navigate('/login')
    getUserProfile(user.id)
      .then(res => {
        setProfile(res.data)
        setBio(res.data.bio || '')
        setSelectedAvatar(res.data.profilePic || '🧑')
      })
  }, [])

  useEffect(() => {
    if (!profile || !user) return
    getUserStats(user.id, profile.username)
      .then(res => setProfile(prev => ({ ...prev, ...res.data })))
  }, [profile?.username])

  const handleSave = () => {
    updateUserProfile(user.id, { bio, profilePic: selectedAvatar })
      .then(() => {
        setSaved(true)
        setEditing(false)
        setTimeout(() => setSaved(false), 3000)
      })
  }

  const handleLogout = () => {
    localStorage.removeItem('trackflix_user')
    navigate('/')
    window.location.reload()
  }

  if (!profile) return <p className="loading">Loading...</p>

  return (
    <div className="profile-page">
      <div className="profile-card">

        {/* Top Actions */}
       <div className="profile-top-actions">
  <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
  <div className="profile-top-right">
    <button className="theme-toggle-profile" onClick={toggleTheme}>
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
    <button className="logout-profile-btn" onClick={handleLogout}>
      🚪 Logout
    </button>
  </div>
</div>

        {/* Avatar */}
        <div className="profile-avatar">{selectedAvatar}</div>
        <h1 className="profile-username">{profile.username}</h1>
        <p className="profile-email">{profile.email}</p>

        {/* Bio */}
        {editing ? (
          <textarea
            className="bio-input"
            placeholder="Write something about yourself..."
            value={bio}
            onChange={e => setBio(e.target.value)}
            rows={3}
          />
        ) : (
          <p className="profile-bio">{bio || 'No bio yet...'}</p>
        )}

        {/* Avatar Picker */}
        {editing && (
          <div className="avatar-picker">
            <p>Choose your avatar:</p>
            <div className="avatar-grid">
              {AVATARS.map(a => (
                <button
                  key={a}
                  className={`avatar-btn ${selectedAvatar === a ? 'selected' : ''}`}
                  onClick={() => setSelectedAvatar(a)}
                >{a}</button>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="profile-actions">
          {editing ? (
            <>
              <button className="save-btn" onClick={handleSave}>Save Profile</button>
              <button className="cancel-btn" onClick={() => setEditing(false)}>Cancel</button>
            </>
          ) : (
            <>
            <button className="edit-btn" onClick={() => setEditing(true)}>✏️ Edit Profile</button>
            <button className="track-btn" onClick={() => navigate('/track')}>📅 Track</button>
            </>
          )}
        </div>
        

        {saved && <p className="saved-msg">✅ Profile saved!</p>}

        {/* Stats */}
        <div className="profile-stats">
          <div className="stat-item" onClick={() => navigate('/my-reviews')}>
  <span className="stat-number">{profile.reviewCount || '0'}</span>
  <span className="stat-label">⭐ Reviews</span>
</div>
<div className="stat-item" onClick={() => navigate('/my-discussions')}>
  <span className="stat-number">{profile.discussionCount || '0'}</span>
  <span className="stat-label">💬 Discussions</span>
</div>
         
        </div>
      </div>
    </div>
  )
}

export default Profile