import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it, vi } from 'vitest'
import App from '../../src/App'
import { ARRIVAL_TASKS } from '../../src/data/arrival'
import { CULTURE_SCENARIOS } from '../../src/data/culture'
import { STORAGE_KEY } from '../../src/utils/progress'

function renderAt(path: string) {
  window.location.hash = `#${path}`
  return render(<App />)
}
const stored = () => JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}')

describe('routing', () => {
  it.each([
    ['/', /Make Taiwan feel like home/],
    ['/arrive', /^Arrive$/],
    ['/arrive/checklist', /Arrival Checklist/],
    ['/arrive/mandarin', /Mandarin Survival Kit/],
    ['/live', /^Living$/],
    ['/live/transport', /Getting Around Taiwan/],
    ['/live/food', /Taiwanese Food/],
    ['/live/essentials', /Everyday Essentials/],
    ['/explore', /^Explore$/],
    ['/explore/culture', /Understanding Taiwan/],
    ['/explore/discover', /Discover Taiwan/],
    ['/digital-lifelines', /Digital Lifelines/],
    ['/my-compass', /My Compass/],
    ['/about', /About this project/],
  ])('renders %s directly', async (path, heading) => {
    renderAt(path)
    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
  })

  it('shows a helpful page for unknown routes', async () => {
    renderAt('/does-not-exist')
    expect(await screen.findByRole('heading', { level: 1, name: /wandered off/ })).toBeInTheDocument()
  })

  it('has eight guide entry points on the home page', async () => {
    renderAt('/')
    const list = screen.getByRole('heading', { name: /Eight guides/ }).closest('section')!
    expect(within(list).getAllByRole('link', { name: /Open guide/ })).toHaveLength(8)
  })
})

describe('responsive navigation', () => {
  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup()
    renderAt('/')
    const toggle = screen.getByRole('button', { name: 'Open menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.click(toggle)
    const mobileNav = document.getElementById('mobile-nav')!
    expect(within(mobileNav).getByRole('link', { name: 'Taiwanese Food' })).toBeInTheDocument()
    await user.click(within(mobileNav).getByRole('link', { name: 'Taiwanese Food' }))
    expect(await screen.findByRole('heading', { level: 1, name: /Taiwanese Food/ })).toBeInTheDocument()
    expect(document.getElementById('mobile-nav')).toBeNull()
  })
})

describe('Arrival Checklist', () => {
  it('checks tasks, updates progress, persists and resets only after confirmation', async () => {
    const user = userEvent.setup()
    const { unmount } = renderAt('/arrive/checklist')
    const first = ARRIVAL_TASKS[0]
    const box = await screen.findByRole('checkbox', { name: new RegExp(first.title) })
    await user.click(box)
    expect(box).toBeChecked()
    expect(screen.getAllByText(`1 of ${ARRIVAL_TASKS.length} tasks`).length).toBeGreaterThan(0)
    await waitFor(() => expect(stored().arrival).toEqual([first.id]))

    // Returning user: progress survives a reload.
    unmount()
    renderAt('/arrive/checklist')
    expect(await screen.findByRole('checkbox', { name: new RegExp(first.title) })).toBeChecked()

    await user.click(screen.getByRole('button', { name: /Reset/ }))
    const dialog = screen.getByRole('dialog', { name: /Reset your checklist/ })
    await user.click(within(dialog).getByRole('button', { name: 'Cancel' }))
    expect(screen.getByRole('checkbox', { name: new RegExp(first.title) })).toBeChecked()

    await user.click(screen.getByRole('button', { name: /Reset/ }))
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Reset checklist' }))
    expect(screen.getByRole('checkbox', { name: new RegExp(first.title) })).not.toBeChecked()
  })

  it('filters by stage', async () => {
    const user = userEvent.setup()
    renderAt('/arrive/checklist')
    await screen.findByRole('heading', { level: 2, name: 'Before departure' })
    await user.click(screen.getByRole('button', { name: 'First month' }))
    expect(screen.queryByRole('heading', { level: 2, name: 'Before departure' })).toBeNull()
    expect(screen.getByRole('heading', { level: 2, name: 'First month' })).toBeInTheDocument()
  })
})

describe('Mandarin Survival Kit', () => {
  it('saves a favourite phrase and shows the speech fallback', async () => {
    const user = userEvent.setup()
    renderAt('/arrive/mandarin')
    expect(await screen.findByText(/Audio is not available in this browser/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Save “Thank you” to favourites' }))
    await waitFor(() => expect(stored().phraseFavourites).toEqual(['thank-you']))
    expect(screen.getByRole('button', { name: 'Save “Thank you” to favourites' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('navigates flashcards forwards and backwards', async () => {
    const user = userEvent.setup()
    renderAt('/arrive/mandarin?mode=cards')
    expect(await screen.findByText(/Card 1 of/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Next card' }))
    expect(screen.getByText(/Card 2 of/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Previous card' }))
    await user.click(screen.getByRole('button', { name: 'Previous card' }))
    expect(screen.getByText(/Card \d+ of/).textContent).toMatch(/Card (\d+) of \1/)
  })

  it('plays flashcards in Mandarin at normal and slow speed', async () => {
    const speak = vi.fn()
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { speak, cancel: vi.fn(), getVoices: () => [{ lang: 'zh-TW', name: 'Test voice' }] } })
    Object.defineProperty(window, 'SpeechSynthesisUtterance', {
      configurable: true,
      value: class {
        lang = ''
        voice: unknown = null
        rate = 1
        constructor(public text: string) {}
      },
    })
    try {
      const user = userEvent.setup()
      renderAt('/arrive/mandarin?mode=cards')
      await user.click(await screen.findByRole('button', { name: 'Reveal' }))
      await user.click(screen.getByRole('button', { name: /^Listen in Mandarin:/ }))
      expect(speak).toHaveBeenCalledTimes(1)
      expect(speak.mock.calls[0][0].rate).toBe(0.85)
      await user.click(screen.getByRole('button', { name: /^Listen slowly in Mandarin:/ }))
      expect(speak.mock.calls[1][0].rate).toBe(0.6)
      expect(speak.mock.calls[1][0].text).toBe(speak.mock.calls[0][0].text)
    } finally {
      delete (window as unknown as Record<string, unknown>).speechSynthesis
      delete (window as unknown as Record<string, unknown>).SpeechSynthesisUtterance
    }
  })

  it('opens the enlarged show-to-staff mode', async () => {
    const user = userEvent.setup()
    renderAt('/arrive/mandarin')
    await user.click(await screen.findByRole('button', { name: 'Enlarge “Where is the MRT station?” to show someone' }))
    expect(within(screen.getByRole('dialog')).getByText('捷運站在哪裡？')).toBeInTheDocument()
  })
})

describe('Taiwan Culture Challenge', () => {
  it('gives feedback, scores accurately, saves the best score and restarts', async () => {
    const user = userEvent.setup()
    renderAt('/explore/culture')
    for (const [i, s] of CULTURE_SCENARIOS.entries()) {
      await screen.findByRole('heading', { name: s.situation })
      // Answer the first half correctly, the rest with a non-recommended option.
      const pick = i < 6 ? s.options.find((o) => o.id === s.recommended)! : s.options.find((o) => o.id !== s.recommended)!
      await user.click(screen.getByRole('button', { name: new RegExp(pick.text.slice(0, 25).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }))
      expect(screen.getByText(/Cultural context:/)).toBeInTheDocument()
      await user.click(screen.getByRole('button', { name: /Next scenario|See my results/ }))
    }
    expect(await screen.findByRole('heading', { name: `You scored 6 out of ${CULTURE_SCENARIOS.length}` })).toBeInTheDocument()
    await waitFor(() => expect(stored().quizBest).toMatchObject({ score: 6, total: CULTURE_SCENARIOS.length }))
    await user.click(screen.getByRole('button', { name: /Play again/ }))
    expect(screen.getByRole('heading', { name: CULTURE_SCENARIOS[0].situation })).toBeInTheDocument()
  })
})

describe('Discover Taiwan', () => {
  it('adds to bucket list and marks visited, persisting without duplicates', async () => {
    const user = userEvent.setup()
    renderAt('/explore/discover')
    await user.click(await screen.findByRole('button', { name: 'List' }))
    const card = screen.getByRole('heading', { name: 'Tainan' }).closest('li')!
    await user.click(within(card).getByRole('button', { name: /Bucket list/ }))
    await user.click(within(card).getByRole('button', { name: /Mark visited/ }))
    await waitFor(() => {
      expect(stored().bucketList).toEqual(['tainan'])
      expect(stored().visited).toEqual(['tainan'])
    })
    expect(screen.getByText('1 of 29')).toBeInTheDocument()
  })

  it('selects a destination from the map', async () => {
    const user = userEvent.setup()
    renderAt('/explore/discover')
    await user.click(await screen.findByRole('button', { name: 'Penghu' }))
    expect(screen.getByRole('heading', { level: 2, name: 'Penghu' })).toBeInTheDocument()
  })
})

describe('Understanding Taiwan', () => {
  it('shows culture photos and filters festivals to public days off', async () => {
    const user = userEvent.setup()
    renderAt('/explore/culture')
    expect(await screen.findByRole('img', { name: /Priority Seat/ })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /LINE app logo/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Festivals and holidays through the year' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Lantern Festival' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Public days off only/ }))
    expect(screen.queryByRole('heading', { level: 3, name: 'Lantern Festival' })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Dragon Boat Festival' })).toBeInTheDocument()
  })
})

describe('Taiwanese Food guides', () => {
  it('shows ordering basics and night markets, and filters to street food', async () => {
    const user = userEvent.setup()
    renderAt('/live/food')
    expect(await screen.findByRole('heading', { level: 2, name: 'A few words that work everywhere' })).toBeInTheDocument()
    expect(screen.getByText('我要這個')).toBeInTheDocument()
    expect(screen.getByText('半糖')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 4, name: 'Raohe Street Night Market' })).toBeInTheDocument()
    expect(screen.queryByText('How to order')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Show street food in the food guide/ }))
    expect(screen.getByRole('button', { name: 'Street & night-market food' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('heading', { level: 3, name: 'Oyster omelette' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 3, name: 'Bubble tea' })).not.toBeInTheDocument()
  })
})

describe('Taiwanese Food dietary card', () => {
  it('generates a card from selections and persists them', async () => {
    const user = userEvent.setup()
    renderAt('/live/food')
    await user.click(await screen.findByRole('button', { name: 'Peanut allergy' }))
    expect(screen.getByText(/我對花生過敏/)).toBeInTheDocument()
    await waitFor(() => expect(stored().dietary).toEqual(['allergy-peanut']))
  })
})

describe('Everyday Essentials service finder', () => {
  it('shows guidance for a chosen service', async () => {
    const user = userEvent.setup()
    renderAt('/live/essentials')
    await user.click(await screen.findByRole('button', { name: 'Print or photocopy something' }))
    expect(screen.getByRole('heading', { name: 'Print or copy documents' })).toBeInTheDocument()
    expect(screen.getByText('這裡可以列印嗎？')).toBeInTheDocument()
  })
})

describe('Getting Around Taiwan', () => {
  it('recommends transport for a trip type and compares options', async () => {
    const user = userEvent.setup()
    renderAt('/live/transport')
    await user.click(await screen.findByRole('button', { name: 'Trip to the east coast' }))
    expect(screen.getByText(/Best match: Taiwan Railway/)).toBeInTheDocument()
    await user.click(within(screen.getByRole('group', { name: 'Options to compare' })).getByRole('button', { name: /Taxis/ }))
    expect(screen.getByRole('columnheader', { name: 'Taxis' })).toBeInTheDocument()
  })
})

describe('Digital Lifelines and My Compass', () => {
  it('bookmarks a resource and shows it in My Compass', async () => {
    const user = userEvent.setup()
    const { unmount } = renderAt('/digital-lifelines')
    await user.click(await screen.findByRole('button', { name: 'Bookmark LINE' }))
    await waitFor(() => expect(stored().resourceBookmarks).toEqual(['line']))
    unmount()
    renderAt('/my-compass')
    const card = await screen.findByRole('region', { name: 'Bookmarked resources' })
    expect(within(card).getByRole('link', { name: 'LINE' })).toHaveAttribute('href', '#/digital-lifelines?focus=line')
  })

  it('saves a full progress report as PDF through the print dialog', async () => {
    const user = userEvent.setup()
    const { unmount } = renderAt('/digital-lifelines')
    await user.click(await screen.findByRole('button', { name: 'Bookmark LINE' }))
    unmount()
    const print = vi.fn()
    vi.stubGlobal('print', print)
    try {
      renderAt('/my-compass')
      await user.click(await screen.findByRole('button', { name: /Save as PDF/ }))
      expect(print).toHaveBeenCalledTimes(1)
      expect(document.title).toMatch(/^taiwan-student-compass-progress-\d{4}-\d{2}-\d{2}$/)
      const report = screen.getByTestId('progress-report')
      expect(report).toHaveTextContent('Taiwan Student Compass: my progress')
      expect(report).toHaveTextContent('Bookmarked resources (1)')
      expect(within(report).getByText('LINE')).toBeInTheDocument()
      expect(report).toHaveTextContent(/Arrival checklist: 0 of \d+ done/)
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('lists emergency numbers as Emergencies panels with call buttons and official links, not in the footer', async () => {
    renderAt('/digital-lifelines')
    const police = (await screen.findByRole('heading', { name: 'Police: call 110' })).closest('li')!
    expect(within(police).getByText('Emergencies')).toBeInTheDocument()
    expect(within(police).getByRole('link', { name: 'Call 110' })).toHaveAttribute('href', 'tel:110')
    expect(within(police).getByRole('link', { name: /Visit website/ })).toHaveAttribute('href', 'https://www.npa.gov.tw/en/')
    const fire = screen.getByRole('heading', { name: 'Fire and ambulance: call 119' }).closest('li')!
    expect(within(fire).getByRole('link', { name: 'Call 119' })).toHaveAttribute('href', 'tel:119')
    expect(within(screen.getByRole('contentinfo')).queryByText(/110/)).toBeNull()
  })

  it('shows meaningful empty states for first-time users', async () => {
    renderAt('/my-compass')
    expect(await screen.findByText(/Nothing is saved yet/)).toBeInTheDocument()
    expect(screen.getByText(/No saved phrases yet/)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Start your arrival checklist' })).toBeInTheDocument()
  })

  it('rejects an invalid import file without changing progress', async () => {
    const user = userEvent.setup()
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, visited: ['tainan'] }))
    renderAt('/my-compass')
    const input = (await screen.findByText(/Import progress/)).querySelector('input')!
    await user.upload(input, new File(['{"version": 7}'], 'bad.json', { type: 'application/json' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(/Import failed/)
    expect(stored().visited).toEqual(['tainan'])
  })

  it('imports a valid file after confirmation', async () => {
    const user = userEvent.setup()
    renderAt('/my-compass')
    const input = (await screen.findByText(/Import progress/)).querySelector('input')!
    const file = JSON.stringify({ app: 'taiwan-student-compass', progress: { version: 1, visited: ['penghu', 'kinmen'] } })
    await user.upload(input, new File([file], 'good.json', { type: 'application/json' }))
    const dialog = await screen.findByRole('dialog', { name: /Replace your progress/ })
    await user.click(within(dialog).getByRole('button', { name: 'Import and replace' }))
    await waitFor(() => expect(stored().visited).toEqual(['penghu', 'kinmen']))
  })

  it('resets all progress only after confirmation', async () => {
    const user = userEvent.setup()
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, arrival: [ARRIVAL_TASKS[0].id] }))
    renderAt('/my-compass')
    await user.click(await screen.findByRole('button', { name: /Reset all progress/ }))
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Delete everything' }))
    await waitFor(() => expect(window.localStorage.getItem(STORAGE_KEY) === null || stored().arrival.length === 0).toBe(true))
    expect(await screen.findByText(/Nothing is saved yet/)).toBeInTheDocument()
  })
})

describe('global search', () => {
  it('finds content and navigates to it', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await user.click(screen.getByRole('button', { name: 'Search' }))
    await user.type(await screen.findByRole('searchbox', { name: 'Search all content' }), 'stinky')
    await user.click(await screen.findByRole('button', { name: /Stinky tofu/ }))
    expect(await screen.findByRole('heading', { level: 1, name: /Taiwanese Food/ })).toBeInTheDocument()
  })

  it('includes dictionary characters and opens the dictionary at the result', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(readFileSync(resolve('public/dictionary/characters.json'), 'utf8'), { status: 200 })),
    )
    try {
      const user = userEvent.setup()
      renderAt('/')
      await user.click(screen.getByRole('button', { name: 'Search' }))
      await user.type(await screen.findByRole('searchbox', { name: 'Search all content' }), 'dragon')
      const section = await screen.findByRole('region', { name: 'Dictionary characters' })
      await user.click(within(section).getByRole('button', { name: /龍.*lóng/ }))
      expect(await screen.findByRole('searchbox', { name: 'Search the dictionary' })).toHaveValue('龍')
      expect(await screen.findByRole('list', { name: 'Characters found' })).toHaveTextContent('龍')
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('shows a clear no-results message', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await user.click(screen.getByRole('button', { name: 'Search' }))
    await user.type(await screen.findByRole('searchbox', { name: 'Search all content' }), 'zzzzqqq')
    expect(await screen.findByText(/No results for/)).toBeInTheDocument()
  })
})

describe('theme toggle', () => {
  it('starts in light mode, switches to dark, remembers the choice and does not touch progress', async () => {
    const user = userEvent.setup()
    const { unmount } = renderAt('/')
    const button = await screen.findByRole('button', { name: 'Dark mode' })
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(document.documentElement).not.toHaveClass('dark')

    await user.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement).toHaveClass('dark')
    expect(window.localStorage.getItem('tsc-theme')).toBe('dark')
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull()
    unmount()

    // A new visit (index.html has already applied the class) shows the toggle as on.
    renderAt('/')
    const again = await screen.findByRole('button', { name: 'Dark mode' })
    expect(again).toHaveAttribute('aria-pressed', 'true')
    await user.click(again)
    expect(document.documentElement).not.toHaveClass('dark')
    expect(window.localStorage.getItem('tsc-theme')).toBe('light')
  })
})

describe('store and dish photos', () => {
  it('shows a described photo with the Chinese name on dish cards', async () => {
    renderAt('/live/food')
    const card = (await screen.findByRole('heading', { name: 'Beef noodle soup' })).closest('li')!
    expect(within(card).getByRole('img', { name: /beef noodle soup/i })).toHaveAttribute('src', expect.stringContaining('images/food/beef-noodles.webp'))
    expect(within(card).getAllByText('牛肉麵').length).toBeGreaterThan(0)
  })

  it('shows a storefront photo on store cards', async () => {
    renderAt('/live/essentials')
    const card = (await screen.findByRole('heading', { name: /PX Mart/ })).closest('li')!
    expect(within(card).getByRole('img', { name: /PX Mart supermarket/ })).toHaveAttribute('src', expect.stringContaining('images/stores/px-mart.webp'))
  })
})

describe('transport guide photos', () => {
  it('shows the photo of the selected transport guide', async () => {
    const user = userEvent.setup()
    renderAt('/live/transport')
    const modes = await screen.findByRole('group', { name: 'Transport modes' })
    await user.click(within(modes).getByRole('button', { name: /Taxis/ }))
    expect(screen.getByRole('img', { name: /yellow taxi/i })).toHaveAttribute('src', expect.stringContaining('images/transport/taxi.webp'))
  })

  it('each transport guide shows its ways to pay', async () => {
    const user = userEvent.setup()
    renderAt('/live/transport')
    const modes = await screen.findByRole('group', { name: 'Transport modes' })
    await user.click(within(modes).getByRole('button', { name: /City buses/ }))
    const pay = screen.getByRole('heading', { level: 4, name: 'Ways to pay' }).parentElement!
    expect(within(pay).getByText(/bank card will not work on Taipei buses/)).toBeInTheDocument()
    expect(within(pay).getAllByText('No').length).toBeGreaterThan(0)
    await user.click(within(modes).getByRole('button', { name: /YouBike/ }))
    expect(screen.getByText(/visitors without membership need a credit card/)).toBeInTheDocument()
  })

  it('transport explainer follows the selected option', async () => {
    const user = userEvent.setup()
    renderAt('/live/transport')
    const modes = await screen.findByRole('group', { name: 'Transport modes' })
    expect(screen.getByRole('heading', { level: 2, name: 'How does an EasyCard work?' })).toBeInTheDocument()
    await user.click(within(modes).getByRole('button', { name: /YouBike/ }))
    expect(screen.getByRole('heading', { level: 2, name: 'How does YouBike work?' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /^How to use: YouBike/ })).toBeInTheDocument()
    expect(screen.getByRole('table', { name: /YouBike, city buses and taxis/ })).toBeInTheDocument()
  })
})

describe('Mandarin characters and numbers', () => {
  it('shows the character index with context labels and the stroke-order dialog', async () => {
    const user = userEvent.setup()
    renderAt('/arrive/mandarin')
    await user.click(await screen.findByRole('button', { name: /Characters/ }))
    const list = screen.getByRole('list', { name: 'Character index' })
    expect(within(list).getAllByRole('listitem').length).toBeGreaterThanOrEqual(60)
    await user.type(screen.getByRole('searchbox', { name: 'Search characters' }), 'exit')
    const card = document.getElementById('item-char-exit')!
    expect(within(card).getByText('Exits')).toBeInTheDocument()
    await user.click(within(card).getByRole('button', { name: /Strokes: how to write 出/ }))
    expect(await screen.findByRole('dialog', { name: /Stroke order: 出/ })).toBeInTheDocument()
  })

  it('filters the index to market characters, including shared money ones', async () => {
    const user = userEvent.setup()
    renderAt('/arrive/mandarin?mode=chars')
    await user.click(await screen.findByRole('button', { name: 'Market: buying & units' }))
    expect(document.getElementById('item-char-jin')).toBeInTheDocument()
    expect(document.getElementById('item-char-money')).toBeInTheDocument()
    expect(document.getElementById('item-char-exit')).not.toBeInTheDocument()
  })

  it('shows market price patterns labelled as made-up examples', async () => {
    renderAt('/arrive/mandarin?mode=numbers')
    const list = await screen.findByRole('list', { name: 'Market price patterns' })
    expect(within(list).getByText('三個一百')).toBeInTheDocument()
    expect(screen.getByText(/made-up practice examples, not real prices/)).toBeInTheDocument()
  })

  it('converts numbers and checks practice answers', async () => {
    const user = userEvent.setup()
    renderAt('/arrive/mandarin?mode=numbers')
    const input = await screen.findByLabelText(/Type a number from 0 to 99,999/)
    await user.clear(input)
    await user.type(input, '15000')
    const converter = input.closest('.panel') as HTMLElement
    expect(within(converter).getByText('一萬五千')).toBeInTheDocument()
    expect(within(converter).getByText('yīwàn wǔqiān')).toBeInTheDocument()

    const shown = screen.getByTestId('practice-number').textContent!
    await user.type(screen.getByLabelText('The number in digits'), '0')
    await user.click(screen.getByRole('button', { name: 'Check' }))
    expect(screen.getByText(/Not quite: it was/)).toBeInTheDocument()
    expect(screen.getAllByText(shown).length).toBeGreaterThan(0)
    expect(screen.getByText('Score this session: 0 of 1')).toBeInTheDocument()

    expect(within(screen.getByRole('list', { name: 'Months' })).getAllByRole('listitem')).toHaveLength(12)
    expect(within(screen.getByRole('list', { name: 'Days of the week' })).getAllByRole('listitem')).toHaveLength(7)
    await user.selectOptions(screen.getByLabelText('Year'), String(new Date().getFullYear()))
    await user.selectOptions(screen.getByLabelText('Month', { exact: true }), '2')
    const feb = new Date(new Date().getFullYear(), 2, 0).getDate()
    expect(screen.getAllByRole('button', { name: /^\d+: .+號, / })).toHaveLength(feb)
    await user.click(screen.getByRole('button', { name: /^9: 九號, / }))
    expect(screen.getByText(/2月9日（星期/)).toBeInTheDocument()
  })
})

describe('Mandarin rules tab', () => {
  it('explains tones, tone changes, Pinyin and characters', async () => {
    const user = userEvent.setup()
    renderAt('/arrive/mandarin')
    await user.click(await screen.findByRole('button', { name: /Rules/ }))
    expect(within(screen.getByRole('list', { name: 'Tones' })).getAllByRole('listitem')).toHaveLength(5)
    for (const name of ['Tones that change in speech', 'Reading Pinyin', 'How Chinese characters work', 'Stroke order basics']) {
      expect(screen.getByRole('heading', { level: 2, name: new RegExp(name) })).toBeInTheDocument()
    }
    expect(screen.getByText('ní hǎo')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Strokes: how to write 國/ }))
    expect(await screen.findByRole('dialog', { name: /Stroke order: 國/ })).toBeInTheDocument()
  })
})

describe('character search', () => {
  it('opens the Characters tab at the searched character', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await user.click(screen.getByRole('button', { name: 'Search' }))
    await user.type(await screen.findByRole('searchbox', { name: 'Search all content' }), '繳')
    await user.click(await screen.findByRole('button', { name: /繳 jiǎo · pay \(a bill\)/ }))
    expect(await screen.findByRole('list', { name: 'Character index' })).toBeInTheDocument()
    await waitFor(() => expect(document.getElementById('item-char-pay-bill')).toHaveFocus())
  })
})

describe('Character dictionary', () => {
  it('searches all characters, then words, by English, Pinyin or characters', async () => {
    const fetchMock = vi.fn(async (url: string) => {
      const name = String(url).split('/').pop()!
      return new Response(readFileSync(resolve('public/dictionary', name), 'utf8'), { status: 200, headers: { 'Content-Type': 'application/json' } })
    })
    vi.stubGlobal('fetch', fetchMock)
    try {
      renderAt('/arrive/mandarin?mode=chars')
      fireEvent.click(await screen.findByRole('button', { name: /All characters \(dictionary\)/ }))
      const field = await screen.findByLabelText('Search the dictionary')
      expect(screen.getByText(/9,\d{3}/)).toBeInTheDocument()
      fireEvent.change(field, { target: { value: 'thank' } })
      const chars = await screen.findByRole('list', { name: 'Characters found' })
      expect(within(chars).getAllByRole('listitem')[0]).toHaveTextContent('謝')
      expect(within(chars).getAllByRole('listitem')[0]).toHaveTextContent('Common · Thanking')
      fireEvent.change(field, { target: { value: '学' } })
      await waitFor(() => expect(within(screen.getByRole('list', { name: 'Characters found' })).getAllByRole('listitem')[0]).toHaveTextContent('學'))
      fireEvent.click(screen.getByRole('button', { name: /Also search words/ }))
      fireEvent.change(field, { target: { value: 'library' } })
      const words = await screen.findByRole('list', { name: 'Words found' }, { timeout: 5000 })
      expect(within(words).getAllByRole('listitem')[0]).toHaveTextContent('圖書館')
      // Words load only when asked for (the character file may already be cached from an earlier search).
      expect(fetchMock.mock.calls.filter(([url]) => String(url).endsWith('words.json'))).toHaveLength(1)
    } finally {
      vi.unstubAllGlobals()
    }
  }, 15000)
})

describe('Character recognition', () => {
  const choices = () => within(screen.getByRole('list', { name: 'Answer choices' })).getAllByRole('button')

  it('plays Character → Meaning with the category on the card, then lists missed characters', async () => {
    renderAt('/arrive/mandarin?mode=recognise')
    expect(await screen.findByText('Greetings & polite words · Character recognition')).toBeInTheDocument()
    expect(screen.getByText('Character 1 of 18')).toBeInTheDocument()
    expect(screen.getByText('Choose the meaning')).toBeInTheDocument()
    for (let i = 0; i < 18; i++) {
      const key = screen.getByTestId('recognition-question').getAttribute('data-key')!
      expect(choices()).toHaveLength(4)
      // Answer the first one wrongly, the rest correctly.
      fireEvent.click(choices().find((b) => (b.getAttribute('data-key') === key) === (i > 0))!)
      expect(screen.getByText(i > 0 ? 'Correct!' : 'Not quite.')).toBeInTheDocument()
      fireEvent.click(screen.getByRole('button', { name: /^(Next|See results)/ }))
    }
    expect(screen.getByRole('heading', { name: 'Round complete' })).toBeInTheDocument()
    expect(screen.getByText(/of 18/).parentElement).toHaveTextContent('17 of 18')
    expect(screen.getByRole('heading', { name: 'Characters to practise' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Go to the listening game/ }))
    expect(await screen.findByText('Choose the word you heard')).toBeInTheDocument()
  })

  it('plays Meaning → Character with number keys and shows the category of mixed characters', async () => {
    renderAt('/arrive/mandarin?mode=recognise')
    fireEvent.click(await screen.findByRole('button', { name: 'All characters' }))
    fireEvent.click(screen.getByRole('button', { name: 'Meaning → Character' }))
    expect(screen.getByText('Character 1 of 20')).toBeInTheDocument()
    expect(screen.getByText('Choose the character')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /^Write/ })).not.toBeInTheDocument()
    const key = screen.getByTestId('recognition-question').getAttribute('data-key')!
    const position = choices().findIndex((b) => b.getAttribute('data-key') === key)
    fireEvent.keyDown(window, { key: String(position + 1) })
    expect(screen.getByText('Correct!')).toBeInTheDocument()
    expect(screen.getByText('Score 1')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^Write/ })).toBeInTheDocument()
    expect(screen.getByTestId('recognition-category').textContent).toMatch(/ · Character recognition$/)
  })
})

describe('Listening game', () => {
  const answer = (right: boolean) => {
    const key = screen.getByTestId('listening-target').getAttribute('data-key')!
    const choices = within(screen.getByRole('list', { name: 'Answer choices' })).getAllByRole('button')
    const button = choices.find((b) => (b.getAttribute('data-key') === key) === right)!
    fireEvent.click(button)
    act(() => {
      vi.advanceTimersByTime(right ? 800 : 2000)
    })
  }

  it('plays Beat your best, saves the best score and lists missed words', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    try {
      renderAt('/arrive/mandarin?mode=game')
      fireEvent.click(await screen.findByRole('button', { name: /Start/ }))
      expect(within(screen.getByRole('list', { name: 'Answer choices' })).getAllByRole('button')).toHaveLength(12) // greetings has more than 12 words, so the grid is full
      answer(true)
      answer(true)
      answer(false)
      expect(screen.getByText('Score 2')).toBeInTheDocument()
      act(() => {
        vi.advanceTimersByTime(61_000)
      })
      expect(await screen.findByRole('heading', { name: 'Time’s up!' })).toBeInTheDocument()
      expect(screen.getByText('New best score!')).toBeInTheDocument()
      expect(screen.getByRole('heading', { name: 'Words to practise' })).toBeInTheDocument()
      expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).listeningBest).toEqual([expect.objectContaining({ deck: 'greetings', score: 2 })])
    } finally {
      vi.useRealTimers()
    }
  })

  it('plays Pass the phone for two players and declares the winner', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    try {
      renderAt('/arrive/mandarin?mode=game')
      fireEvent.click(await screen.findByRole('button', { name: /Pass the phone/ }))
      fireEvent.click(screen.getByRole('button', { name: 'Numbers, months & weekdays' }))
      fireEvent.change(screen.getByLabelText('Player 1 name'), { target: { value: 'Ana' } })
      fireEvent.change(screen.getByLabelText('Player 2 name'), { target: { value: 'Ben' } })
      fireEvent.click(screen.getByRole('button', { name: /^Start$/ }))
      fireEvent.click(screen.getByRole('button', { name: /Start Ana’s turn/ }))
      for (let i = 0; i < 10; i++) answer(i < 8)
      expect(screen.getByRole('heading', { name: 'Pass the phone' })).toBeInTheDocument()
      expect(screen.getByText('Ana scored 8.')).toBeInTheDocument()
      fireEvent.click(screen.getByRole('button', { name: /Start Ben’s turn/ }))
      for (let i = 0; i < 10; i++) answer(i < 5)
      expect(screen.getByRole('heading', { name: 'Ana wins!' })).toBeInTheDocument()
      expect(screen.getByText('8 / 10')).toBeInTheDocument()
      expect(screen.getByText('5 / 10')).toBeInTheDocument()
    } finally {
      vi.useRealTimers()
    }
  })
})
