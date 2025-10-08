// src/pages/Search/SearchResultsPage.js
import {useState, useEffect} from 'react'
import {useLocation} from 'react-router-dom' // 1. Import useLocation instead of useSearchParams
import fetchMovies from '../../api/movieApi'
import MovieCard from '../../components/MovieCard/MovieCard'
import Pagination from '../../components/Pagination/Pagination'

const SearchResultsPage = () => {
  const {search} = useLocation() // 2. Get the search string from the location
  const query = new URLSearchParams(search).get('query') // 3. Parse the query from the string

  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)

  useEffect(() => {
    if (query) {
      const getMovies = async () => {
        setIsLoading(true)
        const data = await fetchMovies(`/search/movie?query=${query}`, page)
        if (data) {
          setMovies(data.results)
          setTotalPages(data.total_pages)
        }
        setIsLoading(false)
      }

      getMovies()
    }
  }, [query, page])

  if (isLoading) {
    return <div>Searching...</div>
  }

  return (
    <div>
      <h1>{`Search Results for "${query}"`}</h1>
      {movies.length > 0 ? (
        <>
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
        </>
      ) : (
        <p>No movies found for your search.</p>
      )}
    </div>
  )
}

export default SearchResultsPage
