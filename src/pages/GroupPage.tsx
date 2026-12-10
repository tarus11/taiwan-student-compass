import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ModuleIcon } from '../components/common/ModuleIcon'
import { PageHeader } from '../components/common/PageHeader'
import { GROUPS, MODULES } from '../data/modules'

const IMAGES = { arrive: 'images/campus.webp', live: 'images/mrt.webp', explore: 'images/taitung.webp' } as const

export default function GroupPage({ group }: { group: 'arrive' | 'live' | 'explore' }) {
  const info = GROUPS[group]
  const modules = MODULES.filter((m) => m.group === group)
  return (
    <>
      <PageHeader eyebrow="Student guide" title={info.title} subtitle={info.intro} crumbs={[{ label: 'Home', path: '/' }, { label: info.title }]} image={IMAGES[group]} />
      <div className="container-page py-12">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <li key={m.id}>
              <Link to={m.path} className="group flex h-full flex-col rounded-lg border border-line bg-paper p-6 no-underline hover:border-jade">
                <span className="flex h-12 w-12 items-center justify-center rounded-md bg-tint text-jade">
                  <ModuleIcon name={m.icon} className="h-6 w-6" />
                </span>
                <span className="mt-4 font-display text-2xl text-jade">{m.title}</span>
                <span className="mt-1 text-sm font-medium text-charcoal">{m.subtitle}</span>
                <span className="mt-3 flex-1 text-sm text-muted">{m.blurb}</span>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-terracotta-ink">
                  Open {m.title} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
