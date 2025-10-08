// src/App.js
import {Switch, Route} from 'react-router-dom' // Changed from Routes
import Navbar from './components/Navbar/Navbar'
import HomePage from './pages/Home/HomePage'
import TopRatedPage from './pages/TopRated/TopRatedPage'
import UpcomingPage from './pages/Upcoming/UpcomingPage'
import SingleMoviePage from './pages/SingleMovie/SingleMoviePage'
import SearchResultsPage from './pages/Search/SearchResultsPage'
import './App.css'

function App() {
  return (
    // The <Router> is in your index.js, so we don't need it here
    <>
      <Navbar />
      <main className="container">
        {/* Switch makes sure only one route renders at a time */}
        <Switch>
          <Route exact path="/" component={HomePage} />
          <Route exact path="/top-rated" component={TopRatedPage} />
          <Route exact path="/upcoming" component={UpcomingPage} />
          <Route exact path="/search" component={SearchResultsPage} />
          <Route exact path="/movie/:movieId" component={SingleMoviePage} />
        </Switch>
      </main>
    </>
  )
}

export default App
