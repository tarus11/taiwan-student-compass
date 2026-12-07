import { Link } from 'react-router-dom'
import { MODULES } from '../../data/modules'
import { Wordmark } from '../common/CompassLogo'

export function Footer() {
  return (
    <footer className="mt-20 bg-forest text-lime">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Wordmark light />
          <p className="mt-4 max-w-sm text-sm text-lime/90">
            An independent, student-made learning companion for international students in Taiwan. Not an official NTUST or Taiwanese government website — always confirm important
            requirements with official sources.
          </p>
        </div>
        <nav aria-label="Modules">
          <p className="text-xs font-semibold uppercase tracking-wider text-ivory">Modules</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {MODULES.map((m) => (
              <li key={m.id}>
                <Link to={m.path} className="text-lime no-underline hover:text-ivory hover:underline">
                  {m.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="About">
          <p className="text-xs font-semibold uppercase tracking-wider text-ivory">About</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li>
              <Link to="/my-compass" className="text-lime no-underline hover:text-ivory hover:underline">My Compass</Link>
            </li>
            <li>
              <Link to="/about" className="text-lime no-underline hover:text-ivory hover:underline">About this project</Link>
            </li>
            <li>
              <Link to="/about#privacy" className="text-lime no-underline hover:text-ivory hover:underline">Privacy</Link>
            </li>
            <li>
              <Link to="/about#credits" className="text-lime no-underline hover:text-ivory hover:underline">Image credits</Link>
            </li>
          </ul>
          <p className="mt-6 text-xs text-lime/80">Emergency in Taiwan: 110 police · 119 fire &amp; ambulance</p>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-4 text-xs text-lime/80">
          Taiwan Student Compass · Final project, MA Digital Learning and Education, National Taiwan University of Science and Technology. Photographs from Wikimedia Commons under their stated licences.
        </p>
      </div>
    </footer>
  )
}
