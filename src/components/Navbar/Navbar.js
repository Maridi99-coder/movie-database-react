// src/components/Navbar/Navbar.js
import {useState} from 'react'
import {Link, useHistory} from 'react-router-dom' // Changed from useNavigate
import './Navbar.css'

const Navbar = () => {
  const [query, setQuery] = useState('')
  const history = useHistory() // Use useHistory hook

  const handleSearch = e => {
    e.preventDefault()
    if (query.trim()) {
      // In v5, we use history.push() to navigate
      history.push(`/search?query=${query}`)
      setQuery('')
    }
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-title">
        <h1>movieDB</h1>
      </Link>
      <div className="nav-links">
        <Link to="/">Popular</Link>
        <Link to="/top-rated">Top Rated</Link>
        <Link to="/upcoming">Upcoming</Link>
      </div>
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for a movie..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </nav>
  )
}

export default Navbar
