import { Navigate, Route, Routes } from 'react-router-dom'

import { DocsLayout } from '../components/layout/DocsLayout'
import { DocDetail } from '../pages/DocDetail'
import { DocsHome } from '../pages/DocsHome'
import { Home } from '../pages/Home'
import { Favorites } from '../pages/Favorites'
import { NotFound } from '../pages/NotFound'

// Router yapisi statik sayfalari ve JSON tabanli dinamik dokumanlari baglar.
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/docs" element={<DocsLayout />}>
        <Route index element={<DocsHome />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path=":category/:slug" element={<DocDetail />} />
      </Route>
      <Route path="/docs/react-hooks/custom-hook" element={<Navigate to="/docs/react-hooks/custom-hooks" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
