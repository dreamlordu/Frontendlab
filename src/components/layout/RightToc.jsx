import { useTranslation } from 'react-i18next'

export function RightToc({ sections = [] }) {
  const { t } = useTranslation()
  return (
    <aside className="sticky top-[85px] hidden h-[calc(100vh-85px)] overflow-y-auto border-l border-base-300 bg-base-100 p-5 xl:block">
      <h2 className="mb-3 text-sm font-black uppercase text-base-content/60">{t('onThisPage')}</h2>
      <nav className="space-y-2">
        {sections.map((section) => (
          <a key={section.heading} href={`#${section.heading.toLowerCase().replaceAll(' ', '-')}`} className="block rounded-md px-3 py-2 text-sm hover:bg-base-200">
            {section.heading}
          </a>
        ))}
      </nav>
    </aside>
  )
}
