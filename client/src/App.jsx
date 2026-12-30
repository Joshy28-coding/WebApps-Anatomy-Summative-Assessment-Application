import './App.css'
import Library from '/src/pages/Explore.jsx'
import Explorer from '/src/pages/Explore.jsx'
import Notes from '/src/pages/Notes.jsx'
import Login from '/src/pages/Login.jsx'
import Navbar from './components/Navbar.jsx'

function App() {
  return (
    <div className="app">
      <Notes />
      <Login />
    </div>
  )
}

export default App
