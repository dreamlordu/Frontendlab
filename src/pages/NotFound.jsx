import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export function NotFound() {
  const { t } = useTranslation()
  return (
    <main className="grid min-h-screen place-items-center bg-base-200 px-4">
      <section className="max-w-xl rounded-xl bg-base-100 p-8 text-center shadow-soft">
        <div className="text-7xl font-black text-primary">404</div>
        <h1 className="mt-4 text-3xl font-black">{t('pageMissing')}</h1>
        <p className="mt-3 text-base-content/70">{t('pageMissingText')}</p>
        <Link to="/" className="btn btn-primary mt-6 rounded-md">{t('backHome')}</Link>
      </section>
    </main>
  )
}
