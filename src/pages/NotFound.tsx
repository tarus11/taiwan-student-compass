import { Compass } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <Compass className="h-12 w-12 text-sage-ink" aria-hidden="true" />
      <h1 className="mt-4 text-4xl">This page has wandered off</h1>
      <p className="mt-3 max-w-md text-muted">We could not find that page. It may have moved — try the home page or use search.</p>
      <Link to="/" className="btn-primary mt-8">
        Back to home
      </Link>
    </div>
  )
}
