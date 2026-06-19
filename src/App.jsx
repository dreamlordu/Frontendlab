import { PageTransition } from './components/common/PageTransition'
import { AppRoutes } from './routes/AppRoutes'

export default function App() {
  return (
    <PageTransition>
      <AppRoutes />
    </PageTransition>
  )
}
