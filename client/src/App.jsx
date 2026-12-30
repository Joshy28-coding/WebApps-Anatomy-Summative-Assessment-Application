import { useEffect, useState } from 'react'
import './App.css'
import Home from './pages/Home.jsx'
import Explore from './pages/Explore.jsx'
import Library from './pages/Library.jsx'
import Notes from './pages/Notes.jsx'
import About from './pages/About.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'


function App() {
  const [currentLocation, setCurrentLocation] = useState(
    () => `${window.location.pathname}${window.location.search}${window.location.hash}`
  )
  useEffect(() => {
    function updateLocation() {
      setCurrentLocation(`${window.location.pathname}${window.location.search}${window.location.hash}`)
    }

    window.addEventListener('popstate', updateLocation)
    return () => window.removeEventListener('popstate', updateLocation)
  }, [])

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (hash) {
      document.getElementById(decodeURIComponent(hash))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [currentLocation])

  function navigate(destination) {
    const target = new URL(destination, window.location.origin)
    const nextLocation = `${target.pathname}${target.search}${target.hash}`

    // Keep page changes inside the app while preserving query-based selections.
    window.history.pushState({}, '', nextLocation)
    setCurrentLocation(nextLocation)
  }

  const currentPath = currentLocation.split(/[?#]/)[0]
  let page

  switch (currentPath) {
    case '/explore':
      page = <Explore />
      break
    case '/library':
      page = <Library />
      break
        case '/notes':
      page = <Notes onNavigate={navigate} />
      break
        case '/about':
          page = <About />
          break
    default:
      page = <Home onNavigate={navigate} />
  }

  return (
    <div className="app">
      <Navbar currentLocation={currentLocation} onNavigate={navigate} />
      {page}
      <Footer onNavigate={navigate} />
    </div>
  )
}

export default App
