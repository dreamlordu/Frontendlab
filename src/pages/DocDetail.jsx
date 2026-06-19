import { useEffect } from 'react'
import { FiCheckCircle, FiStar } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { Breadcrumb } from '../components/common/Breadcrumb'
import { CodeBlock } from '../components/common/CodeBlock'
import { InfoBox } from '../components/common/InfoBox'
import { RightToc } from '../components/layout/RightToc'
import { selectDocBySlug, selectFavorites, toggleFavorite } from '../features/docs/docsSlice'
import { useDocNavigation } from '../hooks/useDocNavigation'

export function DocDetail() {
  const { category, slug } = useParams()
  const dispatch = useDispatch()
  const doc = useSelector(selectDocBySlug(category, slug))
  const favorites = useSelector(selectFavorites)
  const { previousDoc, nextDoc } = useDocNavigation(category, slug)
  const { t, i18n } = useTranslation()

  useEffect(() => {
    document.title = doc ? `${doc.title} | FrontendLab` : `${t('notFound')} | FrontendLab`
  }, [doc, i18n.language, t])

  if (!doc) {
    return (
      <main className="px-4 py-10 lg:px-10">
        <div className="alert alert-error rounded-lg">{t('notFound')}</div>
      </main>
    )
  }

  const favoriteKey = `${doc.categorySlug}/${doc.slug}`
  const isFavorite = favorites.includes(favoriteKey)

  return (
    <div className="grid min-w-0 w-full max-w-full overflow-hidden xl:grid-cols-[minmax(0,1fr)_300px]">
      <main className="doc-prose min-w-0 overflow-hidden px-4 py-6 sm:py-8 lg:px-10">
        <Breadcrumb category={doc.category} title={doc.title} />
        <section className="border-b border-base-300 pb-7">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="badge badge-primary badge-outline">{doc.category}</span>
            <span className={`badge min-h-6 border-0 px-3 text-xs font-bold ${doc.level === 'Başlangıç' || doc.level === 'Beginner' ? 'badge-success' : doc.level === 'Orta' || doc.level === 'Intermediate' ? 'badge-warning' : 'badge-secondary'}`}>{doc.level}</span>
            <button onClick={() => dispatch(toggleFavorite(favoriteKey))} className={`btn btn-sm rounded-md ${isFavorite ? 'btn-warning' : 'btn-outline'}`}>
              <FiStar size={16} /> {isFavorite ? t('favorited') : t('favorite')}
            </button>
          </div>
          <h1 className="break-words text-3xl font-black sm:text-5xl">{doc.title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-base-content/70">{doc.summary}</p>
        </section>

        <section className="grid gap-5 py-7 lg:grid-cols-2">
          <InfoBox title={t('purpose')} tone="info">{doc.purpose}</InfoBox>
          <InfoBox title={t('task')} tone="success">{doc.task}</InfoBox>
        </section>

        {doc.prerequisites?.length > 0 && (
          <section className="mb-8 rounded-lg border border-primary/25 bg-primary/5 p-5 sm:p-6">
            <h2 className="text-xl font-black">{t('prerequisites')}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {doc.prerequisites.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-md bg-base-100 p-3">
                  <FiCheckCircle className="mt-1 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="space-y-8">
          {doc.sections.map((section) => (
            <article key={section.heading} id={section.heading.toLowerCase().replaceAll(' ', '-')} className="rounded-lg border border-base-300 bg-base-100 p-6 shadow-sm">
              <h2 className="text-2xl font-black">{section.heading}</h2>
              <p className="mt-3 leading-8 text-base-content/75">{section.content}</p>
            </article>
          ))}
        </section>

        {doc.steps?.length > 0 && (
          <section className="mt-8 rounded-lg border border-base-300 bg-base-100 p-5 shadow-sm sm:p-6">
            <h2 className="text-2xl font-black">{t('stepByStep')}</h2>
            <ol className="mt-5 space-y-4">
              {doc.steps.map((step, index) => (
                <li key={step} className="flex items-start gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary font-black text-primary-content">{index + 1}</span>
                  <p className="pt-1 leading-7 text-base-content/80">{step}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="mt-8 space-y-5">
          <CodeBlock title="Syntax" code={doc.syntax} />
          <CodeBlock title={`${doc.title} ${t('example')}`} code={doc.code} />
        </section>

        {doc.deepDive && (
          <section className="mt-8 rounded-lg border-l-4 border-secondary bg-secondary/10 p-5 sm:p-6">
            <h2 className="text-2xl font-black">{t('deepDive')}</h2>
            <p className="mt-3 leading-8 text-base-content/80">{doc.deepDive}</p>
          </section>
        )}

        <section className="mt-8 grid gap-5 lg:grid-cols-2">
          <InfoBox title={t('tips')} tone="tip">
            <ul className="list-disc space-y-2 pl-5">
              {doc.tips.map((tip) => <li key={tip}>{tip}</li>)}
            </ul>
          </InfoBox>
          <InfoBox title={t('mistakes')} tone="warning">
            <ul className="list-disc space-y-2 pl-5">
              {doc.mistakes.map((mistake) => <li key={mistake}>{mistake}</li>)}
            </ul>
          </InfoBox>
        </section>

        {doc.checklist?.length > 0 && (
          <section className="mt-8 rounded-lg border border-base-300 bg-base-200 p-5 sm:p-6">
            <h2 className="text-2xl font-black">{t('checklist')}</h2>
            <ul className="mt-4 space-y-3">
              {doc.checklist.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <FiCheckCircle className="mt-1 shrink-0 text-success" />
                  <span className="leading-7">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <nav className="mt-10 flex flex-col gap-3 border-t border-base-300 pt-6 sm:flex-row sm:justify-between">
          {previousDoc ? (
            <Link className="btn btn-outline rounded-md" to={`/docs/${previousDoc.categorySlug}/${previousDoc.slug}`}>{t('previous')}: {previousDoc.title}</Link>
          ) : <span />}
          {nextDoc && <Link className="btn btn-primary rounded-md" to={`/docs/${nextDoc.categorySlug}/${nextDoc.slug}`}>{t('next')}: {nextDoc.title}</Link>}
        </nav>
      </main>
      <RightToc sections={doc.sections} />
    </div>
  )
}
