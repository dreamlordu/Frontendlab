import { Outlet } from 'react-router-dom'

import { ScrollProgress } from '../common/ScrollProgress'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'

export function DocsLayout() {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-base-100">
      <ScrollProgress />
      <Navbar />
      <div className="mx-auto grid min-w-0 w-full max-w-[1600px] overflow-hidden lg:grid-cols-[300px_minmax(0,1fr)]">
        <Sidebar />
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}
