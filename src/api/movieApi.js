const API_KEY = process.env.REACT_APP_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'

const fetchMovies = async (endpoint, page = 1) => {
  const url = `${BASE_URL}${endpoint}?api_key=${API_KEY}&language=en-US&page=${page}`
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error('Network response was not ok')
    }
    return response.json()
  } catch (error) {
    console.error('Failed to fetch movies:', error)
    return null
  }
}

export default fetchMovies
