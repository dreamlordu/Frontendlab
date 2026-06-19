import { FiMenu } from 'react-icons/fi'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'

import { toggleMobileMenu, toggleSidebar } from '../../features/ui/uiSlice'

export function MobileMenuButton() {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const location = useLocation()

  const handleClick = () => {
    dispatch(location.pathname.startsWith('/docs') ? toggleSidebar() : toggleMobileMenu())
  }

  return (
    <button onClick={handleClick} className="btn btn-ghost btn-square btn-sm rounded-md lg:hidden" aria-label={t('openMenu')}>
      <FiMenu size={20} />
    </button>
  )
}
