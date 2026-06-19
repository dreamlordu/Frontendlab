import { FiHeart, FiTrash2 } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { Breadcrumb } from '../components/common/Breadcrumb'
import { selectAllDocs, selectFavorites, toggleFavorite } from '../features/docs/docsSlice'

export function Favorites() {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const favoriteKeys = useSelector(selectFavorites)
  const docs = useSelector(selectAllDocs)
  const favorites = docs.filter((doc) => favoriteKeys.includes(`${doc.categorySlug}/${doc.slug}`))

  return (
    <main className="min-w-0 px-4 py-6 sm:py-8 lg:px-10">
      <Breadcrumb title={t('favorites')} />
      <section className="rounded-xl bg-base-200 p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-error text-error-content"><FiHeart size={23} /></span>
          <div>
            <h1 className="text-3xl font-black sm:text-4xl">{t('favorites')}</h1>
            <p className="mt-1 text-base-content/65">{t('favoritesIntro', { count: favorites.length })}</p>
          </div>
        </div>
      </section>

      {favorites.length === 0 ? (
        <section className="mt-8 rounded-xl border border-dashed border-base-300 p-10 text-center">
          <FiHeart className="mx-auto text-base-content/30" size={44} />
          <h2 className="mt-4 text-xl font-black">{t('noFavorites')}</h2>
          <p className="mx-auto mt-2 max-w-lg text-base-content/65">{t('noFavoritesText')}</p>
          <Link to="/docs" className="btn btn-primary mt-6 rounded-lg">{t('exploreDocs')}</Link>
        </section>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {favorites.map((doc) => {
            const key = `${doc.categorySlug}/${doc.slug}`
            return (
              <article key={key} className="card min-w-0 rounded-xl border border-base-300 bg-base-100 shadow-sm">
                <div className="card-body p-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="badge badge-primary badge-outline">{doc.category}</span>
                    <button type="button" className="btn btn-ghost btn-square btn-sm text-error" onClick={() => dispatch(toggleFavorite(key))} aria-label={t('removeFavorite')} title={t('removeFavorite')}>
                      <FiTrash2 size={17} />
                    </button>
                  </div>
                  <h2 className="card-title mt-2 break-words">{doc.title}</h2>
                  <p className="line-clamp-3 text-sm leading-6 text-base-content/65">{doc.summary}</p>
                  <div className="card-actions mt-3 justify-end">
                    <Link to={`/docs/${doc.categorySlug}/${doc.slug}`} className="btn btn-primary btn-sm rounded-lg">{t('openTopic')}</Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </main>
  )
}
