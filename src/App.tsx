import { HashRouter } from 'react-router-dom'
import { AppRoutes } from './routes'
import { AnnouncerProvider } from './hooks/Announcer'
import { ProgressProvider } from './hooks/ProgressContext'

/**
 * HashRouter keeps every route under index.html (e.g. /#/live/food), which is
 * what makes direct links and page refreshes work on GitHub Pages without a
 * server-side rewrite or 404.html workaround.
 */
export default function App() {
  return (
    <HashRouter>
      <ProgressProvider>
        <AnnouncerProvider>
          <AppRoutes />
        </AnnouncerProvider>
      </ProgressProvider>
    </HashRouter>
  )
}
