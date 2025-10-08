import {useState, useEffect} from 'react'
import fetchMovies from '../../api/movieApi'
import MovieCard from '../../components/MovieCard/MovieCard'
import Pagination from '../../components/Pagination/Pagination' // 1. Import Pagination

const HomePage = () => {
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1) // 2. Add state for current page
  const [totalPages, setTotalPages] = useState(0) // 3. Add state for total pages

  useEffect(() => {
    const getMovies = async () => {
      setIsLoading(true) // Set loading to true when fetching a new page
      // 4. Pass the current page to the fetch function
      const data = await fetchMovies('/movie/popular', page)
      if (data) {
        setMovies(data.results)
        // 5. Save the total pages from the API response
        setTotalPages(data.total_pages)
      }
      setIsLoading(false)
    }

    getMovies()
  }, [page]) // 6. IMPORTANT: Add [page] here so the component re-fetches when the page changes

  if (isLoading) {
    return <div>Loading movies...</div>
  }

  return (
    <div>
      <h1>Popular Movies</h1>
      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      {/* 7. Add the Pagination component at the bottom */}
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  )
}

export default HomePage
