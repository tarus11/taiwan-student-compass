/**
 * Simple equirectangular projection for the schematic Taiwan map.
 * The map is illustrative, not survey-accurate.
 */
export const MAP_BOUNDS = { west: 119.2, east: 122.2, north: 25.4, south: 21.8 }
export const MAP_SIZE = { width: 300, height: 393 }

export interface MapPoint {
  x: number
  y: number
  inset?: 'matsu' | 'kinmen'
}

/** Offshore islands outside the main frame are drawn in labelled insets. */
const INSETS = {
  matsu: { x: 46, y: 50 },
  kinmen: { x: 46, y: 140 },
}

export function project(lat: number, lon: number): MapPoint {
  if (lat > MAP_BOUNDS.north) return { ...INSETS.matsu, inset: 'matsu' }
  if (lon < MAP_BOUNDS.west) return { ...INSETS.kinmen, inset: 'kinmen' }
  return {
    x: ((lon - MAP_BOUNDS.west) / (MAP_BOUNDS.east - MAP_BOUNDS.west)) * MAP_SIZE.width,
    y: ((MAP_BOUNDS.north - lat) / (MAP_BOUNDS.north - MAP_BOUNDS.south)) * MAP_SIZE.height,
  }
}

/** Approximate coastline of Taiwan's main island (lon, lat), simplified by hand for illustration. */
export const TAIWAN_OUTLINE: [number, number][] = [
  [121.53, 25.3], [121.62, 25.21], [121.74, 25.16], [121.86, 25.11], [122.0, 25.01], [121.92, 24.95], [121.83, 24.85], [121.8, 24.7],
  [121.86, 24.59], [121.81, 24.43], [121.68, 24.2], [121.62, 24.0], [121.55, 23.75], [121.5, 23.45], [121.38, 23.1], [121.25, 22.9],
  [121.15, 22.76], [121.0, 22.6], [120.9, 22.35], [120.87, 22.1], [120.85, 21.92], [120.74, 21.93], [120.7, 22.05], [120.62, 22.3],
  [120.5, 22.45], [120.32, 22.55], [120.27, 22.65], [120.18, 22.85], [120.1, 23.03], [120.12, 23.3], [120.15, 23.5], [120.18, 23.75],
  [120.32, 24.0], [120.47, 24.22], [120.62, 24.45], [120.8, 24.7], [120.92, 24.85], [121.02, 25.03], [121.2, 25.1], [121.35, 25.15],
  [121.42, 25.19],
]

export const PENGHU_OUTLINE: [number, number][] = [
  [119.55, 23.68], [119.62, 23.66], [119.68, 23.6], [119.66, 23.53], [119.6, 23.52], [119.54, 23.56], [119.52, 23.62],
]

export function toPath(points: [number, number][]): string {
  return points.map(([lon, lat], i) => {
    const p = project(lat, lon)
    return `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`
  }).join(' ') + ' Z'
}
