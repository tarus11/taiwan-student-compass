import { lazy, Suspense, type ReactNode } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import Home from './pages/Home'

const Arrival = lazy(() => import('./pages/Arrival'))
const Mandarin = lazy(() => import('./pages/Mandarin'))
const Transport = lazy(() => import('./pages/Transport'))
const Food = lazy(() => import('./pages/Food'))
const Essentials = lazy(() => import('./pages/Essentials'))
const Culture = lazy(() => import('./pages/Culture'))
const Discover = lazy(() => import('./pages/Discover'))
const Resources = lazy(() => import('./pages/Resources'))
const MyCompass = lazy(() => import('./pages/MyCompass'))
const About = lazy(() => import('./pages/About'))
const GroupPage = lazy(() => import('./pages/GroupPage'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageLoading() {
  return (
    // Full viewport height so the footer does not jump when the page arrives (prevents layout shift).
    <div className="container-page min-h-[100svh] py-24 text-center text-muted" role="status">
      Loading…
    </div>
  )
}

const page = (el: ReactNode) => <Suspense fallback={<PageLoading />}>{el}</Suspense>

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="arrive" element={page(<GroupPage group="arrive" />)} />
        <Route path="arrive/checklist" element={page(<Arrival />)} />
        <Route path="arrive/mandarin" element={page(<Mandarin />)} />
        <Route path="live" element={page(<GroupPage group="live" />)} />
        <Route path="live/transport" element={page(<Transport />)} />
        <Route path="live/food" element={page(<Food />)} />
        <Route path="live/essentials" element={page(<Essentials />)} />
        <Route path="explore" element={page(<GroupPage group="explore" />)} />
        <Route path="explore/culture" element={page(<Culture />)} />
        <Route path="explore/discover" element={page(<Discover />)} />
        <Route path="digital-lifelines" element={page(<Resources />)} />
        <Route path="my-compass" element={page(<MyCompass />)} />
        <Route path="about" element={page(<About />)} />
        <Route path="*" element={page(<NotFound />)} />
      </Route>
    </Routes>
  )
}
