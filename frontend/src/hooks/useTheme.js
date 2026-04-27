import { useState, useEffect } from 'react'

export function useTheme() {
  const [theme, setTheme] = useState(localStorage.getItem('trackflix_theme') || 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('trackflix_theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  return { theme, toggleTheme }
}