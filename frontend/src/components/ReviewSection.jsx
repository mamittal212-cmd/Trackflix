import { useEffect, useState } from 'react'
import { getReviewsByMovie, addReview, getUserReviewForMovie, deleteReview } from '../services/api'
import { showToast } from './Toast'
import './ReviewSection.css'

const RATING_OPTIONS = [
  { label: 'skip', emoji: '🚫', color: '#e74c3c', text: 'Skip' },
  { label: 'timepass', emoji: '😐', color: '#e67e22', text: 'Timepass' },
  { label: 'go_for_it', emoji: '👍', color: '#3498db', text: 'Go For It' },
  { label: 'perfection', emoji: '🏆', color: '#2ecc71', text: 'Perfection' },
]

function ReviewSection({ movieId }) {
  const [reviews, setReviews] = useState([])
  const [selectedRating, setSelectedRating] = useState('')
  const [reviewText, setReviewText] = useState('')
  const [userReview, setUserReview] = useState(null)
  const [editing, setEditing] = useState(false)
  const user = JSON.parse(localStorage.getItem('trackflix_user') || 'null')

  useEffect(() => {
    fetchReviews()
    if (user) fetchUserReview()
  }, [movieId])

  const fetchReviews = () => {
    getReviewsByMovie(movieId).then(res => setReviews(res.data))
  }

  const fetchUserReview = () => {
    getUserReviewForMovie(movieId, user.username)
      .then(res => {
        if (res.data) {
          setUserReview(res.data)
          setSelectedRating(res.data.ratingLabel)
          setReviewText(res.data.reviewText || '')
        }
      })
      .catch(() => {})
  }

  const getPercentage = (label) => {
    if (reviews.length === 0) return 0
    const count = reviews.filter(r => r.ratingLabel === label).length
    return Math.round((count / reviews.length) * 100)
  }

  const handleSubmit = () => {
    if (!user) return showToast('Please login to write a review!', 'error')
    if (!selectedRating) return showToast('Please select a rating!', 'warning')
    addReview({
      movieId,
      reviewerName: user.username,
      ratingLabel: selectedRating,
      reviewText
    })
      .then(() => {
        showToast(editing ? 'Review updated! ✏️' : 'Review submitted! 🎬', 'success')
        setEditing(false)
        fetchReviews()
        fetchUserReview()
      })
      .catch(() => showToast('Something went wrong!', 'error'))
  }

  const handleDelete = () => {
    if (!userReview) return
    if (!window.confirm('Delete your review?')) return
    deleteReview(userReview.id)
      .then(() => {
        showToast('Review deleted', 'info')
        setUserReview(null)
        setSelectedRating('')
        setReviewText('')
        fetchReviews()
      })
      .catch(() => showToast('Failed to delete review', 'error'))
  }

  const userRatingOption = RATING_OPTIONS.find(o => o.label === userReview?.ratingLabel)

  return (
    <div className="review-section">

      {/* Rating Meter */}
      <h2>What people think</h2>
      <div className="rating-meter">
        {RATING_OPTIONS.map(option => (
          <div className="meter-item" key={option.label}>
            <div className="meter-header">
              <span>{option.emoji} {option.text}</span>
              <span>{getPercentage(option.label)}%</span>
            </div>
            <div className="meter-bar">
              <div
                className="meter-fill"
                style={{
                  width: `${getPercentage(option.label)}%`,
                  backgroundColor: option.color
                }}
              />
            </div>
          </div>
        ))}
        <p className="review-count">
          Based on {reviews.length} review{reviews.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* User's existing review */}
      {userReview && !editing ? (
        <div className="your-review-section">
          <h2>Your Review</h2>
          <div className="your-review-card">
            <div className="your-review-top">
              <div className="review-user">
                <span className="review-avatar">{user.username?.[0]?.toUpperCase()}</span>
                <span className="review-name">{user.username}</span>
              </div>
              <span
                className="review-badge"
                style={{ backgroundColor: userRatingOption?.color }}
              >
                {userRatingOption?.emoji} {userRatingOption?.text}
              </span>
            </div>
            {userReview.reviewText && (
              <p className="review-text">{userReview.reviewText}</p>
            )}
            <div className="review-actions">
              <button className="edit-review-btn" onClick={() => setEditing(true)}>✏️ Edit</button>
              <button className="delete-review-btn" onClick={handleDelete}>🗑️ Delete</button>
            </div>
          </div>
        </div>
      ) : !user ? (
        <div className="login-prompt">
          <p>🔒 Please <a href="/login">login</a> to write a review</p>
        </div>
      ) : (
        <>
          <h2>{editing ? 'Edit Your Review' : 'Write a Review'}</h2>
          <div className="review-form">
            <div className="reviewer-info">
              <span className="reviewer-avatar">{user.username?.[0]?.toUpperCase()}</span>
              <span className="reviewer-name">
                Reviewing as <strong>{user.username}</strong>
              </span>
            </div>

            <div className="rating-options">
              {RATING_OPTIONS.map(option => (
                <button
                  key={option.label}
                  className={`rating-btn ${selectedRating === option.label ? 'selected' : ''}`}
                  style={{
                    borderColor: selectedRating === option.label ? option.color : ''
                  }}
                  onClick={() => setSelectedRating(option.label)}
                >
                  {option.emoji} {option.text}
                </button>
              ))}
            </div>

            <textarea
              placeholder="Write your thoughts... (optional)"
              value={reviewText}
              onChange={e => setReviewText(e.target.value)}
              rows={4}
            />

            <div className="form-actions">
              <button className="submit-btn" onClick={handleSubmit}>
                {editing ? 'Update Review' : 'Submit Review'}
              </button>
              {editing && (
                <button
                  className="cancel-edit-btn"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </>
      )}

      {/* All Reviews */}
      <h2>All Reviews</h2>
      {reviews.length === 0 ? (
        <p className="no-reviews">No reviews yet. Be the first!</p>
      ) : (
        <div className="reviews-list">
          {reviews.map(review => {
            const option = RATING_OPTIONS.find(o => o.label === review.ratingLabel)
            return (
              <div className="review-card" key={review.id}>
                <div className="review-top">
                  <div className="review-user">
                    <span className="review-avatar">
                      {review.reviewerName?.[0]?.toUpperCase()}
                    </span>
                    <span className="review-name">{review.reviewerName}</span>
                  </div>
                  <span
                    className="review-badge"
                    style={{ backgroundColor: option?.color }}
                  >
                    {option?.emoji} {option?.text}
                  </span>
                </div>
                {review.reviewText && (
                  <p className="review-text">{review.reviewText}</p>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default ReviewSection