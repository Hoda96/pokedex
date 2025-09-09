import { Routes, Route, BrowserRouter as Router } from "react-router-dom"
import Home from "./pages/Home"
import { PokemonProvider } from "./context/PokemonContext"
import PokemonDetails from "./pages/PokemonDetails"

function App() {

  return (
    <PokemonProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pokeman/:name" element={<PokemonDetails />} />
        </Routes>
      </Router>
    </PokemonProvider>
  )
}

export default App
