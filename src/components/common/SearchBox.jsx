import { FiSearch } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { setSearchTerm } from '../../features/ui/uiSlice'
import { useSearchDocs } from '../../hooks/useSearchDocs'

export function SearchBox() {
  const dispatch = useDispatch()
  const searchTerm = useSelector((state) => state.ui.searchTerm)
  const results = useSearchDocs(searchTerm)
  const { t } = useTranslation()
  const closeResults = () => dispatch(setSearchTerm(''))

  return (
    <div className="dropdown w-full max-w-md">
      <label className="input input-bordered flex h-10 items-center gap-2 rounded-full bg-base-100">
        <FiSearch size={16} />
        <input
          aria-label={t('searchLabel')}
          value={searchTerm}
          onChange={(event) => dispatch(setSearchTerm(event.target.value))}
          onKeyDown={(event) => event.key === 'Escape' && closeResults()}
          className="grow text-sm"
          placeholder={t('search')}
        />
      </label>
      {searchTerm && (
        <div className="dropdown-content z-50 mt-2 max-h-96 w-full overflow-y-auto rounded-lg border border-base-300 bg-base-100 p-2 shadow-soft">
          {results.length === 0 ? (
            <p className="p-3 text-sm text-base-content/60">{t('noResults')}</p>
          ) : (
            results.slice(0, 8).map((doc) => (
              <Link
                key={`${doc.categorySlug}-${doc.slug}`}
                to={`/docs/${doc.categorySlug}/${doc.slug}`}
                onClick={closeResults}
                className="block rounded-md p-3 hover:bg-base-200"
              >
                <span className="font-bold">{doc.title}</span>
                <p className="text-xs text-base-content/60">{doc.category} · {doc.summary}</p>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  )
}
