import { FiBookOpen, FiHeart, FiHome, FiX, FiZap } from 'react-icons/fi'
import { Link, NavLink } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import { MobileMenuButton } from '../common/MobileMenuButton'
import { SearchBox } from '../common/SearchBox'
import { ThemeSwitcher } from '../common/ThemeSwitcher'
import { LanguageSwitcher } from '../common/LanguageSwitcher'
import { useTranslation } from 'react-i18next'
import { closeMobileMenu } from '../../features/ui/uiSlice'

const navClass = ({ isActive }) => `btn btn-ghost btn-sm rounded-md ${isActive ? 'bg-base-200 text-primary' : ''}`

export function Navbar() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const isMobileMenuOpen = useSelector((state) => state.ui.isMobileMenuOpen)
  const closeMenu = () => dispatch(closeMobileMenu())
  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100/95 backdrop-blur">
      <div className="navbar mx-auto min-h-16 max-w-[1600px] flex-nowrap gap-1 px-2 sm:gap-2 sm:px-3 lg:px-6">
        <div className="navbar-start min-w-0 gap-1 sm:gap-2">
          <MobileMenuButton />
          <Link to="/" className="flex items-center gap-2 text-lg font-black">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-content">
              <FiZap size={19} />
            </span>
            <span className="hidden sm:inline">FrontendLab</span>
          </Link>
          <nav className="ml-3 hidden gap-1 lg:flex">
            <NavLink className={navClass} to="/">{t('home')}</NavLink>
            <NavLink className={navClass} to="/docs"><FiBookOpen size={16} /> {t('docs')}</NavLink>
            <NavLink className={navClass} to="/docs/favorites"><FiHeart size={16} /> {t('favorites')}</NavLink>
          </nav>
        </div>
        <div className="navbar-center hidden flex-1 justify-center lg:flex">
          <SearchBox />
        </div>
        <div className="navbar-end min-w-0 gap-0 sm:gap-2">
          <div className="hidden w-48 md:block lg:hidden"><SearchBox /></div>
          <ThemeSwitcher />
          <LanguageSwitcher />
          <Link to="/docs/react-hooks/use-state" className="btn btn-primary btn-sm hidden rounded-md sm:inline-flex">{t('start')}</Link>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-16 z-[90] lg:hidden">
          <button type="button" className="absolute inset-0 bg-neutral/50" onClick={closeMenu} aria-label={t('closeMenu')} />
          <nav className="relative h-[calc(100vh-4rem)] w-[88vw] max-w-sm border-r border-base-300 bg-base-100 p-4 shadow-code">
            <div className="mb-5 flex items-center justify-between border-b border-base-300 pb-4">
              <span className="font-black">FrontendLab</span>
              <button type="button" className="btn btn-ghost btn-square btn-sm" onClick={closeMenu} aria-label={t('closeMenu')}><FiX size={20} /></button>
            </div>
            <div className="menu gap-2 p-0">
              <Link to="/" onClick={closeMenu} className="rounded-lg text-base font-bold"><FiHome size={18} /> {t('home')}</Link>
              <Link to="/docs" onClick={closeMenu} className="rounded-lg text-base font-bold"><FiBookOpen size={18} /> {t('docs')}</Link>
              <Link to="/docs/favorites" onClick={closeMenu} className="rounded-lg text-base font-bold"><FiHeart size={18} /> {t('favorites')}</Link>
              <Link to="/docs/react-hooks/use-state" onClick={closeMenu} className="btn btn-primary mt-3 rounded-lg">{t('start')}</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
