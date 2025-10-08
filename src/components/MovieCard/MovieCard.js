// src/components/MovieCard/MovieCard.js
import {useHistory} from 'react-router-dom' // 1. Import useHistory
import './MovieCard.css'

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'

const MovieCard = ({movie}) => {
  const history = useHistory() // 2. Initialize history

  // 3. Create a function to handle navigation
  const handleViewDetails = () => {
    history.push(`/movie/${movie.id}`)
  }

  return (
    <div className="movie-card">
      <img
        src={`${IMAGE_BASE_URL}${movie.poster_path}`}
        alt={movie.title}
        className="movie-poster"
      />
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-rating">Rating: {movie.vote_average.toFixed(1)}</p>
        {/* 4. Change the Link to a Button with an onClick handler */}
        <button
          type="button"
          className="details-button"
          onClick={handleViewDetails}
        >
          View Details
        </button>
      </div>
    </div>
  )
}

export default MovieCard
