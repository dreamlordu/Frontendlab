import { Link } from 'react-router-dom'

export function TopicCard({ doc }) {
  const levelClass = doc.level === 'Başlangıç' || doc.level === 'Beginner'
    ? 'badge-success'
    : doc.level === 'Orta' || doc.level === 'Intermediate'
      ? 'badge-warning'
      : 'badge-secondary'
  return (
    <Link to={`/docs/${doc.categorySlug}/${doc.slug}`} className="card rounded-lg border border-base-300 bg-base-100 shadow-sm transition hover:border-primary hover:shadow-soft">
      <div className="card-body">
        <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
          <h3 className="card-title min-w-0 break-words text-lg">{doc.title}</h3>
          <span className={`badge min-h-6 shrink-0 border-0 px-3 text-xs font-bold ${levelClass}`}>{doc.level}</span>
        </div>
        <p className="text-sm leading-6 text-base-content/70">{doc.summary}</p>
      </div>
    </Link>
  )
}
