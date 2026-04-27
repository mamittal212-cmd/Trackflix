import { useEffect, useState } from 'react'
import './Toast.css'

let toastHandler = null

export function showToast(message, type = 'success') {
  if (toastHandler) toastHandler(message, type)
}

function Toast() {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    toastHandler = (message, type) => {
      const id = Date.now()
      setToasts(prev => [...prev, { id, message, type }])
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id))
      }, 3500)
    }
    return () => { toastHandler = null }
  }, [])

  const icons = {
    success: '✅',
    error: '❌',
    info: 'ℹ️',
    warning: '⚠️'
  }

  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          <span className="toast-icon">{icons[toast.type]}</span>
          <span className="toast-message">{toast.message}</span>
          <button
            className="toast-close"
            onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
          >✕</button>
        </div>
      ))}
    </div>
  )
}

export default Toast