import { createPortal } from 'react-dom'
import './TrailerModal.css'

function TrailerModal({ trailerKey, onClose }) {
  if (!trailerKey) return null

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <iframe
          src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
          title="Trailer"
          allowFullScreen
          allow="autoplay; encrypted-media"
        />
      </div>
    </div>,
    document.body
  )
}

export default TrailerModal