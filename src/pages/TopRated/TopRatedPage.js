import {useState, useEffect} from 'react'
import fetchMovies from '../../api/movieApi'
import MovieCard from '../../components/MovieCard/MovieCard'
import Pagination from '../../components/Pagination/Pagination'

const TopRatedPage = () => {
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)

  useEffect(() => {
    const getMovies = async () => {
      setIsLoading(true)
      // We pass the page number and use the correct endpoint
      const data = await fetchMovies('/movie/top_rated', page)
      if (data) {
        setMovies(data.results)
        setTotalPages(data.total_pages)
      }
      setIsLoading(false)
    }

    getMovies()
  }, [page]) // Re-run when the page changes

  if (isLoading) {
    return <div>Loading movies...</div>
  }

  return (
    <div>
      <h1>Top Rated Movies</h1>
      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  )
}

export default TopRatedPage
