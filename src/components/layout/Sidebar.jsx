import { useSelector, useDispatch } from 'react-redux'
import { NavLink, useParams } from 'react-router-dom'
import { FiHeart, FiX } from 'react-icons/fi'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { closeSidebar, setActiveCategory } from '../../features/ui/uiSlice'
import { selectCategories } from '../../features/docs/docsSlice'

export function Sidebar() {
  const dispatch = useDispatch()
  const categories = useSelector(selectCategories)
  const isOpen = useSelector((state) => state.ui.isSidebarOpen)
  const activeCategory = useSelector((state) => state.ui.activeCategory)
  const { category } = useParams()
  const { t } = useTranslation()

  useEffect(() => {
    if (category) dispatch(setActiveCategory(category))
  }, [category, dispatch])

  const content = (
    <aside className="h-full overscroll-contain overflow-y-auto bg-base-200 p-3 sm:p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-black">{t('docs')}</h2>
        <button onClick={() => dispatch(closeSidebar())} aria-label={t('closeMenu')} className="btn btn-ghost btn-square btn-sm lg:hidden">
          <FiX size={18} />
        </button>
      </div>
      <NavLink to="/docs/favorites" onClick={() => dispatch(closeSidebar())} className={({ isActive }) => `btn mb-4 w-full justify-start rounded-lg ${isActive ? 'btn-primary' : 'btn-outline'}`}>
        <FiHeart size={17} /> {t('favorites')}
      </NavLink>
      <div className="space-y-2">
        {categories.map((categoryItem) => (
          <div key={categoryItem.categorySlug} className="collapse collapse-arrow rounded-lg bg-base-100">
            <input
              type="checkbox"
              checked={activeCategory === categoryItem.categorySlug}
              onChange={() => dispatch(setActiveCategory(activeCategory === categoryItem.categorySlug ? null : categoryItem.categorySlug))}
            />
            <div className="collapse-title text-sm font-bold">{categoryItem.category}</div>
            <div className="collapse-content">
              <nav className="menu p-0">
                {categoryItem.items.map((item) => (
                  <li key={item.slug}>
                    <NavLink
                      to={`/docs/${categoryItem.categorySlug}/${item.slug}`}
                      onClick={() => dispatch(closeSidebar())}
                      className={({ isActive }) => `min-w-0 gap-2 ${isActive ? 'active font-bold' : ''}`}
                    >
                      <span className="min-w-0 flex-1 break-words">{item.title}</span>
                      <span className={`badge min-h-6 shrink-0 border-0 px-2.5 text-xs font-bold ${item.level === 'Başlangıç' || item.level === 'Beginner' ? 'badge-success' : item.level === 'Orta' || item.level === 'Intermediate' ? 'badge-warning' : 'badge-secondary'}`}>{item.level}</span>
                    </NavLink>
                  </li>
                ))}
              </nav>
            </div>
          </div>
        ))}
      </div>
    </aside>
  )

  return (
    <>
      <div className="sticky top-[65px] hidden h-[calc(100vh-65px)] border-r border-base-300 lg:block">{content}</div>
      {isOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button className="absolute inset-0 bg-neutral/50" onClick={() => dispatch(closeSidebar())} aria-label="Menüyü kapat" />
          <div className="relative h-full w-[88vw] max-w-sm overflow-hidden shadow-code">{content}</div>
        </div>
      )}
    </>
  )
}
