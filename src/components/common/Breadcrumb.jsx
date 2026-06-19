import { FiChevronRight, FiHome } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export function Breadcrumb({ category, title }) {
  const { t } = useTranslation()
  return (
    <div className="breadcrumbs text-sm">
      <ul>
        <li><Link to="/"><FiHome size={14} /> {t('home')}</Link></li>
        {category && <li><Link to="/docs">{category}</Link></li>}
        {title && <li><FiChevronRight size={14} /> {title}</li>}
      </ul>
    </div>
  )
}
