// Prints WCAG contrast ratios for the colour pairs used for text and controls.
// Usage: node scripts/check-contrast.mjs
const hex = (h) => h.replace('#', '').match(/../g).map((x) => parseInt(x, 16) / 255)
const lum = (h) => {
  const [r, g, b] = hex(h).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}
const C = { jade: '#173B36', sage: '#478571', sageInk: '#35685A', lime: '#E2EAC8', lime50: '#F1F5E4', ivory: '#F7F5EF', paper: '#FFFDF8', terracotta: '#CB714B', terracottaInk: '#A4532F', charcoal: '#24312D', muted: '#55635E', white: '#FFFFFF', blush: '#FBEEE6' }
const pairs = [
  ['charcoal', 'ivory', 'Body text'],
  ['muted', 'ivory', 'Secondary text'],
  ['muted', 'paper', 'Secondary text on cards'],
  ['muted', 'lime50', 'Secondary text on header band'],
  ['jade', 'ivory', 'Headings'],
  ['jade', 'lime', 'Text on lime tags'],
  ['sageInk', 'ivory', 'Links / Pinyin'],
  ['sageInk', 'lime50', 'Pinyin on tinted panels'],
  ['terracottaInk', 'ivory', 'Eyebrow labels'],
  ['terracottaInk', 'blush', 'Warning tags'],
  ['ivory', 'jade', 'Primary button / footer'],
  ['lime', 'jade', 'Footer text'],
  ['white', 'terracottaInk', 'Accent button'],
  ['sage', 'ivory', 'Original sage as text (reference only)'],
  ['terracotta', 'ivory', 'Original terracotta as text (reference only)'],
  ['white', 'terracotta', 'White on original terracotta (reference only)'],
]
for (const [fg, bg, use] of pairs) {
  const r = ratio(C[fg], C[bg])
  console.log(`${r.toFixed(2).padStart(6)}:1  ${r >= 4.5 ? 'AA   ' : r >= 3 ? 'AA-lg' : 'FAIL '}  ${fg} on ${bg} — ${use}`)
}
