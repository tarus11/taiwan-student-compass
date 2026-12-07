// Serves ./dist under /taiwan-student-compass/ to mimic a GitHub Pages
// project site, so tests can prove the build works from a sub-path.
// Usage: node scripts/serve-subpath.mjs [port]
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve } from 'node:path'

const PORT = Number(process.argv[2] ?? 4173)
const BASE = '/taiwan-student-compass/'
const ROOT = resolve('dist')
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.json': 'application/json', '.png': 'image/png' }

createServer((req, res) => {
  const url = decodeURIComponent((req.url ?? '/').split('?')[0])
  if (!url.startsWith(BASE)) {
    res.writeHead(404).end('Not found (site is served under ' + BASE + ')')
    return
  }
  let file = normalize(join(ROOT, url.slice(BASE.length)))
  if (!file.startsWith(ROOT)) {
    res.writeHead(403).end()
    return
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
  if (!existsSync(file)) {
    res.writeHead(404).end('Not found')
    return
  }
  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' })
  createReadStream(file).pipe(res)
}).listen(PORT, () => console.log(`Serving dist at http://localhost:${PORT}${BASE}`))
