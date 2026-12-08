import { ImageOff } from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import { creditFor } from '../../data/imageCredits'
import { asset } from '../../utils/assets'

interface Props {
  src: string
  alt: string
  className?: string
  eager?: boolean
  credit?: boolean
  width?: number
  height?: number
  style?: CSSProperties
}

/**
 * Local photograph with reserved dimensions, lazy loading and a graceful
 * illustrated fallback if the file is missing. Optionally shows a credit line.
 */
export function Photo({ src, alt, className = '', eager = false, credit = false, width = 1200, height = 800, style }: Props) {
  const [failed, setFailed] = useState(false)
  const info = creditFor(src)
  if (failed) {
    return (
      <div role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`topo flex items-center justify-center bg-tint text-sage-ink ${className}`}>
        <ImageOff className="h-8 w-8" aria-hidden="true" />
      </div>
    )
  }
  const img = (
    <img
      src={asset(src)}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  )
  if (!credit || !info) return img
  return (
    <figure className="relative">
      {img}
      <figcaption className="mt-1 text-[0.7rem] leading-snug text-muted">
        Photo: {info.author}, {info.license}
      </figcaption>
    </figure>
  )
}
