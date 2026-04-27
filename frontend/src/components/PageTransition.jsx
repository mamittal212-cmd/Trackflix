import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import './PageTransition.css'

function PageTransition({ children }) {
  const location = useLocation()
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.classList.remove('pt-animate')
    void el.offsetWidth // force reflow
    el.classList.add('pt-animate')
  }, [location.pathname])

  return (
    <div ref={ref} className="pt pt-animate">
      {children}
    </div>
  )
}

export default PageTransition