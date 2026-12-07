import type { ReactNode } from 'react'
import { Breadcrumbs, type Crumb } from '../navigation/Breadcrumbs'
import { Photo } from './Photo'

interface Props {
  eyebrow: string
  title: string
  subtitle: string
  crumbs: Crumb[]
  image?: string
  imageAlt?: string
  children?: ReactNode
}

export function PageHeader({ eyebrow, title, subtitle, crumbs, image, imageAlt = '', children }: Props) {
  return (
    <header className="topo border-b border-line bg-lime-50">
      <div className="container-page grid gap-8 py-8 md:grid-cols-[1.4fr_1fr] md:items-center md:py-12">
        <div>
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow mt-5">{eyebrow}</p>
          <h1 className="mt-2 text-4xl sm:text-5xl">{title}</h1>
          <p className="mt-3 max-w-xl text-lg text-muted">{subtitle}</p>
          {children && <div className="mt-6">{children}</div>}
        </div>
        {image && (
          <div className="hidden md:block">
            <Photo src={image} alt={imageAlt} className="aspect-[4/3] w-full rounded-lg object-cover shadow-sm" eager />
          </div>
        )}
      </div>
    </header>
  )
}
