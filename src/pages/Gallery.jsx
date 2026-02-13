import { useState } from 'react'
import PlayerCard from '../components/PlayerCard'
import playersData from '../data/players.json'
import '../styles/gallery.css'

function Gallery() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredPlayers = playersData.filter(player =>
    player.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    player.pais.toLowerCase().includes(searchTerm.toLowerCase()) ||
    player.posicion.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <main className="gallery-container">
      <div className="gallery-header">
        <h2>Mi Colección</h2>
        <p>Total de cromos: {playersData.length}</p>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Buscar por nombre, país o posición..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="gallery-grid">
        {filteredPlayers.map(player => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>

      {filteredPlayers.length === 0 && (
        <div className="no-results">
          <p>No se encontraron jugadores con esos criterios.</p>
        </div>
      )}
    </main>
  )
}

export default Gallery
