import { FiGlobe } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { setDocsLanguage } from '../../features/docs/docsSlice'

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const dispatch = useDispatch()
  const nextLanguage = i18n.language === 'tr' ? 'en' : 'tr'

  return (
    <button
      type="button"
      className="btn btn-ghost btn-sm rounded-md"
      onClick={() => {
        i18n.changeLanguage(nextLanguage)
        dispatch(setDocsLanguage(nextLanguage))
      }}
      aria-label={t('language')}
      title={t('language')}
    >
      <FiGlobe size={16} />
      <span className="hidden uppercase sm:inline">{nextLanguage}</span>
    </button>
  )
}
