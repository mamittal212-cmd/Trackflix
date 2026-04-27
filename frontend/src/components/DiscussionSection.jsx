import { useEffect, useState } from 'react'
import {
  getDiscussionsByMovie,
  createDiscussion,
  getPostsByDiscussion,
  addPost
} from '../services/api'
import { showToast } from './Toast'
import './DiscussionSection.css'

function DiscussionSection({ movieId }) {
  const [discussions, setDiscussions] = useState([])
  const [newTitle, setNewTitle] = useState('')
  const [activeDiscussion, setActiveDiscussion] = useState(null)
  const [posts, setPosts] = useState([])
  const [replyText, setReplyText] = useState('')
  const user = JSON.parse(localStorage.getItem('trackflix_user') || 'null')

  useEffect(() => {
    fetchDiscussions()
  }, [movieId])

  const fetchDiscussions = () => {
    getDiscussionsByMovie(movieId)
      .then(res => setDiscussions(res.data))
      .catch(err => console.error(err))
  }

  const handleCreateDiscussion = () => {
    if (!user) return showToast('Please login to start a discussion!', 'error')
    if (!newTitle.trim()) return showToast('Please enter a discussion topic!', 'warning')
    createDiscussion({ movieId, userId: user.id, title: newTitle })
      .then(() => {
        setNewTitle('')
        fetchDiscussions()
        showToast('Discussion started! 💬', 'success')
      })
      .catch(() => showToast('Something went wrong!', 'error'))
  }

  const openDiscussion = (discussion) => {
    setActiveDiscussion(discussion)
    getPostsByDiscussion(discussion.id)
      .then(res => setPosts(res.data))
  }

  const handleAddReply = () => {
    if (!user) return showToast('Please login to reply!', 'error')
    if (!replyText.trim()) return showToast('Please write something!', 'warning')
    addPost(activeDiscussion.id, {
      userId: user.id,
      content: `${user.username}: ${replyText}`
    })
      .then(() => {
        setReplyText('')
        getPostsByDiscussion(activeDiscussion.id)
          .then(res => setPosts(res.data))
        showToast('Reply posted!', 'success')
      })
      .catch(() => showToast('Failed to post reply!', 'error'))
  }

  return (
    <div className="discussion-section">
      <h2>💬 Discussions</h2>

      {/* Start a Discussion */}
      {user ? (
        <div className="discussion-form">
          <div className="reviewer-info">
            <span className="reviewer-avatar">{user.username?.[0]?.toUpperCase()}</span>
            <span className="reviewer-name">
              Discussing as <strong>{user.username}</strong>
            </span>
          </div>
          <input
            type="text"
            placeholder="Start a discussion... (e.g. Best scene in this movie?)"
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleCreateDiscussion()}
          />
          <button onClick={handleCreateDiscussion}>Start Discussion</button>
        </div>
      ) : (
        <div className="login-prompt">
          <p>🔒 Please <a href="/login">login</a> to start a discussion</p>
        </div>
      )}

      {/* Discussion List */}
      {discussions.length === 0 ? (
        <p className="no-discussions">No discussions yet. Start one above!</p>
      ) : (
        <div className="discussion-list">
          {discussions.map(d => (
            <div
              key={d.id}
              className={`discussion-item ${activeDiscussion?.id === d.id ? 'active' : ''}`}
              onClick={() => openDiscussion(d)}
            >
              <span>💬 {d.title}</span>
              <span className="discussion-arrow">→</span>
            </div>
          ))}
        </div>
      )}

      {/* Active Discussion Thread */}
      {activeDiscussion && (
        <div className="discussion-thread">
          <h3>💬 {activeDiscussion.title}</h3>

          <div className="posts-list">
            {posts.length === 0 ? (
              <p className="no-posts">No replies yet. Be the first!</p>
            ) : (
              posts.map(post => (
                <div key={post.id} className="post-card">
                  <span className="post-avatar">
                    {post.content?.split(':')[0]?.[0]?.toUpperCase()}
                  </span>
                  <p>{post.content}</p>
                </div>
              ))
            )}
          </div>

          {/* Reply Form */}
          {user ? (
            <div className="reply-form">
              <div className="reviewer-info">
                <span className="reviewer-avatar">{user.username?.[0]?.toUpperCase()}</span>
                <span className="reviewer-name">
                  Replying as <strong>{user.username}</strong>
                </span>
              </div>
              <input
                type="text"
                placeholder="Write a reply..."
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddReply()}
              />
              <button onClick={handleAddReply}>Reply</button>
            </div>
          ) : (
            <div className="login-prompt">
              <p>🔒 Please <a href="/login">login</a> to reply</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default DiscussionSection