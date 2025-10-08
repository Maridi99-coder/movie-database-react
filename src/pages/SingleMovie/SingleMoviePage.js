import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import fetchMovies from '../../api/movieApi'
import './SingleMoviePage.css'

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'
const BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/w1280'

const SingleMoviePage = () => {
  const {movieId} = useParams()

  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const getMovieDetails = async () => {
      setIsLoading(true)
      const movieData = await fetchMovies(`/movie/${movieId}`)
      const castData = await fetchMovies(`/movie/${movieId}/credits`)

      if (movieData && castData) {
        setMovie(movieData)
        setCast(castData.cast)
      }
      setIsLoading(false)
    }

    getMovieDetails()
  }, [movieId])

  if (isLoading) {
    return <div>Loading details...</div>
  }

  if (!movie) {
    return <div>Movie not found.</div>
  }

  // Helper to get the year safely
  const getYear = dateString => {
    if (!dateString) return 'N/A'
    return new Date(dateString).getFullYear()
  }

  return (
    <div className="movie-details-container">
      <div
        className="movie-details-header"
        style={{
          backgroundImage: `url(${BACKDROP_BASE_URL}${movie.backdrop_path})`,
        }}
      >
        <div className="header-overlay">
          <img
            src={`${IMAGE_BASE_URL}${movie.poster_path}`}
            alt={movie.title}
            className="details-poster"
          />
          <div className="details-info">
            <h1>
              {movie.title} ({getYear(movie.release_date)})
            </h1>
            <p>Rating: {movie.vote_average?.toFixed(1) || 'N/A'} / 10</p>
            <p>Runtime: {movie.runtime || 'N/A'} minutes</p>
            {/* SAFER CODE: Check if genres exist and is an array before mapping */}
            <p>
              Genres:{' '}
              {movie.genres && movie.genres.length > 0
                ? movie.genres.map(g => g.name).join(', ')
                : 'No genres listed'}
            </p>
            <h2>Overview</h2>
            <p>{movie.overview}</p>
          </div>
        </div>
      </div>

      <div className="cast-section">
        <h2>Cast</h2>
        <div className="cast-grid">
          {/* SAFER CODE: Check if cast exists before slicing */}
          {cast &&
            cast.slice(0, 12).map(member => (
              <div key={member.cast_id} className="cast-card">
                <img
                  // SAFER CODE: Provide a fallback image if profile_path is missing
                  src={
                    member.profile_path
                      ? `${IMAGE_BASE_URL}${member.profile_path}`
                      : 'https://via.placeholder.com/150x225?text=No+Image'
                  }
                  alt={member.name}
                  className="cast-photo"
                />
                <p className="cast-name">{member.name}</p>
                <p className="character-name">{member.character}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default SingleMoviePage
