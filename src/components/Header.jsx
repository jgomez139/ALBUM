import { Link } from 'react-router-dom'
import '../styles/header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>🏆 Álbum Panini</h1>
          <p>Colección de Jugadores Destacados</p>
        </Link>
      </div>
    </header>
  )
}

export default Header
