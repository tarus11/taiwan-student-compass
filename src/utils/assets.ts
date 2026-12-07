/**
 * Resolve a file in /public relative to the deployed base. With base './'
 * and hash routing the document is always served from the site root, so a
 * relative path works on localhost and under /taiwan-student-compass/.
 */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
