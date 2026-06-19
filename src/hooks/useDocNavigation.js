import { useSelector } from 'react-redux'

import { selectAllDocs } from '../features/docs/docsSlice'

export function useDocNavigation(categorySlug, slug) {
  const docs = useSelector(selectAllDocs)
  const currentIndex = docs.findIndex((doc) => doc.categorySlug === categorySlug && doc.slug === slug)

  return {
    previousDoc: currentIndex > 0 ? docs[currentIndex - 1] : null,
    nextDoc: currentIndex >= 0 && currentIndex < docs.length - 1 ? docs[currentIndex + 1] : null,
  }
}
