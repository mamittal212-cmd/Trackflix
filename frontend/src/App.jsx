import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import MovieDetail from './pages/MovieDetail'
import Upcoming from './pages/Upcoming'
import Login from './pages/Login'
import Register from './pages/Register'
import WatchlistPage from './pages/WatchlistPage'
import GenrePage from './pages/GenrePage'
import Profile from './pages/Profile'
import Stats from './pages/Stats'
import Leaderboard from './pages/Leaderboard'
import Landing from './pages/Landing'
import MyReviews from './pages/MyReviews'
import MyDiscussions from './pages/MyDiscussions'
import TrackCalendar from './pages/TrackCalendar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Toast from './components/Toast'
import PageTransition from './components/PageTransition'

function AppContent() {
  const location = useLocation()
  const user = JSON.parse(localStorage.getItem('trackflix_user') || 'null')
  const hideNavbar = location.pathname === '/profile'

  return (
    <>
      {!hideNavbar && <Navbar />}
      <PageTransition>
  <Routes>
    <Route path="/" element={user ? <Home /> : <Landing />} />
    <Route path="/home" element={<Home />} />
    <Route path="/movie/:id" element={<MovieDetail />} />
    <Route path="/upcoming" element={<Upcoming />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/watchlist" element={<WatchlistPage />} />
    <Route path="/genre/:genre" element={<GenrePage />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/stats" element={<Stats />} />
    <Route path="/leaderboard" element={<Leaderboard />} />
    <Route path="/my-reviews" element={<MyReviews />} />
    <Route path="/my-discussions" element={<MyDiscussions />} />
    <Route path="/track" element={<TrackCalendar />} />
  </Routes>
</PageTransition>
      {!hideNavbar && <Footer />}
      <Toast />
    </>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App