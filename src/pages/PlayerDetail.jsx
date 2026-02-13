import { useParams, useNavigate } from 'react-router-dom'
import playersData from '../data/players.json'
import '../styles/player-detail.css'

function PlayerDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const player = playersData.find(p => p.id === parseInt(id))

  if (!player) {
    return (
      <div className="detail-container">
        <div className="error">
          <p>Jugador no encontrado</p>
          <button onClick={() => navigate('/')} className="btn-back">
            Volver a la galería
          </button>
        </div>
      </div>
    )
  }

  const currentIndex = playersData.findIndex(p => p.id === parseInt(id))
  const previousPlayer = currentIndex > 0 ? playersData[currentIndex - 1] : null
  const nextPlayer = currentIndex < playersData.length - 1 ? playersData[currentIndex + 1] : null

  return (
    <div className="detail-container">
      <div className="detail-wrapper">
        <button onClick={() => navigate('/')} className="btn-back">
          ← Volver
        </button>

        <div className="detail-card">
          <div className="detail-image-section">
            <div className="detail-image-wrapper">
              <img src={player.imagen} alt={player.nombre} className="detail-image" />
              <div className="detail-badge">{player.pais}</div>
            </div>
          </div>

          <div className="detail-info-section">
            <div className="player-header">
              <h1>{player.nombre}</h1>
              <div className="detail-dorsal">{player.dorsal}</div>
            </div>

            <div className="info-grid">
              <div className="info-item">
                <label>Posición</label>
                <p>{player.posicion}</p>
              </div>
              <div className="info-item">
                <label>Equipo</label>
                <p>{player.equipo}</p>
              </div>
              <div className="info-item">
                <label>País</label>
                <p>{player.pais}</p>
              </div>
              <div className="info-item">
                <label>Altura</label>
                <p>{player.altura}</p>
              </div>
              <div className="info-item">
                <label>Peso</label>
                <p>{player.peso}</p>
              </div>
              <div className="info-item">
                <label>Dorsal</label>
                <p>{player.dorsal}</p>
              </div>
            </div>

            <div className="description-section">
              <h3>Perfil</h3>
              <p>{player.descripcion}</p>
            </div>
          </div>
        </div>

        <div className="navigation-buttons">
          {previousPlayer && (
            <button
              onClick={() => navigate(`/player/${previousPlayer.id}`)}
              className="btn-nav btn-prev"
            >
              ← {previousPlayer.nombre}
            </button>
          )}
          {nextPlayer && (
            <button
              onClick={() => navigate(`/player/${nextPlayer.id}`)}
              className="btn-nav btn-next"
            >
              {nextPlayer.nombre} →
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default PlayerDetail
