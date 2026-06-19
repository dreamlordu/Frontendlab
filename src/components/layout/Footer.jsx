import { useTranslation } from 'react-i18next'

export function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="border-t border-base-300 bg-base-200 px-6 py-8 text-center text-sm text-base-content/70">
      FrontendLab · {t('footer')}
    </footer>
  )
}
