import { useMemo } from 'react'
import { useSelector } from 'react-redux'

import { selectAllDocs } from '../features/docs/docsSlice'

export function useSearchDocs(searchTerm) {
  const docs = useSelector(selectAllDocs)

  return useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase('tr-TR')
    if (!query) return []

    return docs.filter((doc) => {
      const haystack = `${doc.title} ${doc.summary} ${doc.category} ${doc.purpose}`.toLocaleLowerCase('tr-TR')
      return haystack.includes(query)
    })
  }, [docs, searchTerm])
}
