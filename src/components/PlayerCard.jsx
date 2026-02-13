import { Link } from 'react-router-dom'
import '../styles/player-card.css'

function PlayerCard({ player }) {
  return (
    <Link to={`/player/${player.id}`} className="card-link">
      <div className="player-card">
        <div className="card-image-wrapper">
          <img src={player.imagen} alt={player.nombre} className="card-image" />
          <div className="card-badge">{player.pais}</div>
          <div className="card-dorsal">{player.dorsal}</div>
        </div>
        <div className="card-content">
          <h2 className="card-name">{player.nombre}</h2>
          <p className="card-position">{player.posicion}</p>
          <p className="card-team">{player.equipo}</p>
        </div>
      </div>
    </Link>
  )
}

export default PlayerCard
