import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Gallery from './pages/Gallery'
import PlayerDetail from './pages/PlayerDetail'
import Header from './components/Header'

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Gallery />} />
        <Route path="/player/:id" element={<PlayerDetail />} />
      </Routes>
    </Router>
  )
}

export default App
