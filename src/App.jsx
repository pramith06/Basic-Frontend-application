import './css/App.css'
// import MovieCard from "./components/MovieCard"
import Home from "./pages/Home"
import Favorites from "./pages/Favorites"
import {Routes,Route} from "react-router-dom"
import Navbar from "./components/Navbar"
function App() {
  return (
    <main className="main-content">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}/> {/* It means we have multiple Routes in that after slash if we have home like /home then go to home page similarly for all*/}
        <Route path="/favorites" element={<Favorites />}/>
      </Routes>
    </main>
  )
}

export default App
