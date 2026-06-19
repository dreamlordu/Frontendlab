import { useEffect, useRef, useState } from 'react'
import { FiSliders } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'

import { setTheme } from '../../features/theme/themeSlice'

export function ThemeSwitcher() {
  const dispatch = useDispatch()
  const { activeTheme, themes } = useSelector((state) => state.theme)
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!dropdownRef.current?.contains(event.target)) setIsOpen(false)
    }
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  return (
    <div ref={dropdownRef} className={`dropdown dropdown-end ${isOpen ? 'dropdown-open' : ''}`}>
      <button type="button" onClick={() => setIsOpen((open) => !open)} aria-expanded={isOpen} className="btn btn-ghost btn-sm rounded-md">
        <FiSliders size={16} />
        <span className="hidden sm:inline">{activeTheme}</span>
      </button>
      <ul className="menu dropdown-content z-50 mt-3 w-48 rounded-lg border border-base-300 bg-base-100 p-2 shadow-soft">
        {themes.map((theme) => (
          <li key={theme}>
            <button onClick={() => { dispatch(setTheme(theme)); setIsOpen(false) }} className={theme === activeTheme ? 'active' : ''}>
              {theme}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
