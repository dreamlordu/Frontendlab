import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'

import { TopicCard } from '../components/cards/TopicCard'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { selectCategories } from '../features/docs/docsSlice'

export function DocsHome() {
  const categories = useSelector(selectCategories)
  const { t, i18n } = useTranslation()

  useEffect(() => {
    document.title = `${t('docs')} | FrontendLab`
  }, [i18n.language, t])

  return (
    <main className="px-4 py-8 lg:px-10">
      <Breadcrumb />
      <section className="rounded-xl bg-base-200 p-7">
        <h1 className="text-4xl font-black">{t('docsHome')}</h1>
        <p className="mt-3 max-w-3xl leading-8 text-base-content/70">
          {t('docsIntro')}
        </p>
      </section>
      <div className="mt-8 space-y-10">
        {categories.map((category) => (
          <section key={category.categorySlug}>
            <div className="mb-4">
              <h2 className="text-2xl font-black">{category.category}</h2>
              <p className="text-base-content/70">{category.description}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {category.items.map((doc) => (
                <TopicCard key={doc.slug} doc={{ ...doc, categorySlug: category.categorySlug }} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
