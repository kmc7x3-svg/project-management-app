import { useEffect } from 'react'
import { useThemeStore } from '../store/themeStore'

const ThemeSync = () => {
  const mode = useThemeStore((s) => s.mode)

  useEffect(() => {
    const root = document.documentElement
    if (mode === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
  }, [mode])

  return null
}

export default ThemeSync

