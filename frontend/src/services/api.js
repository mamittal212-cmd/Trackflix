import axios from 'axios'

const API_BASE = 'http://localhost:8080/api'

export const getAllMovies = () => axios.get(`${API_BASE}/movies`)
export const getMovieById = (id) => axios.get(`${API_BASE}/movies/${id}`)

export const getReviewsByMovie = (movieId) => axios.get(`${API_BASE}/reviews/movie/${movieId}`)
export const addReview = (review) => axios.post(`${API_BASE}/reviews`, review)

export const getDiscussionsByMovie = (movieId) => axios.get(`${API_BASE}/discussions/movie/${movieId}`)
export const createDiscussion = (discussion) => axios.post(`${API_BASE}/discussions`, discussion)
export const getPostsByDiscussion = (discussionId) => axios.get(`${API_BASE}/discussions/${discussionId}/posts`)
export const addPost = (discussionId, post) => axios.post(`${API_BASE}/discussions/${discussionId}/posts`, post)

export const getRecommendations = (id) => axios.get(`${API_BASE}/movies/${id}/recommendations`)
export const getAllUpcoming = () => axios.get(`${API_BASE}/upcoming`)

export const registerUser = (data) => axios.post(`${API_BASE}/auth/register`, data)
export const loginUser = (data) => axios.post(`${API_BASE}/auth/login`, data)

export const getWatchlist = (userId) => axios.get(`${API_BASE}/watchlist/${userId}`)
export const addToWatchlist = (userId, movieId) => axios.post(`${API_BASE}/watchlist/add`, { userId, movieId })
export const removeFromWatchlist = (userId, movieId) => axios.delete(`${API_BASE}/watchlist/remove`, { data: { userId, movieId } })
export const checkWatchlist = (userId, movieId) => axios.get(`${API_BASE}/watchlist/check/${userId}/${movieId}`)
export const getTrailer = (tmdbId, type) => axios.get(`${API_BASE}/tmdb/trailer/${tmdbId}?type=${type}`)
export const getMoviesByCategory = (category) => axios.get(`${API_BASE}/movies/category/${category}`)
export const getMoviesByGenre = (genre) => axios.get(`${API_BASE}/movies/genre/${genre}`)

export const getUserProfile = (userId) => axios.get(`${API_BASE}/auth/profile/${userId}`)
export const updateUserProfile = (userId, data) => axios.put(`${API_BASE}/auth/profile/${userId}`, data)
export const getUserReviews = (userId) => axios.get(`${API_BASE}/reviews/user/${userId}`)
export const getLeaderboard = () => axios.get(`${API_BASE}/reviews/leaderboard`)
export const getUserStats = (userId, username) => axios.get(`${API_BASE}/auth/profile/${userId}/stats?username=${username}`)
export const checkWatched = (userId, movieId) => axios.get(`${API_BASE}/watched/check/${userId}/${movieId}`)
export const markWatched = (userId, movieId) => axios.post(`${API_BASE}/watched/mark`, { userId, movieId })
export const unmarkWatched = (userId, movieId) => axios.delete(`${API_BASE}/watched/unmark`, { data: { userId, movieId } })
export const getWatchedList = (userId) => axios.get(`${API_BASE}/watched/${userId}`)
export const getUserReviewForMovie = (movieId, username) => axios.get(`${API_BASE}/reviews/movie/${movieId}/user/${username}`)
export const deleteReview = (id) => axios.delete(`${API_BASE}/reviews/${id}`)