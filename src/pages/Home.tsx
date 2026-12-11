import { ArrowRight, BookOpenCheck, Compass, Layers, MessageSquareQuote, Route as RouteIcon, ShieldCheck, Sparkles, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ModuleIcon } from '../components/common/ModuleIcon'
import { Photo } from '../components/common/Photo'
import { DESTINATIONS } from '../data/destinations'
import { MODULES } from '../data/modules'
import { creditFor } from '../data/imageCredits'
import { asset } from '../utils/assets'

const JOURNEY = [
  { step: '01', title: 'Arrive', text: 'A checklist for every stage from packing to your first month, plus the Mandarin you need on day one.', to: '/arrive' },
  { step: '02', title: 'Living', text: 'Transport, food and the convenience-store services that make daily life in Taiwan easy.', to: '/live' },
  { step: '03', title: 'Explore', text: 'Understand local customs and discover the island beyond campus.', to: '/explore' },
  { step: '04', title: 'Thrive', text: 'Track your progress, save what matters and pick up where you left off in My Compass.', to: '/my-compass', link: 'My Compass' },
]

const TOOLS = [
  { icon: MessageSquareQuote, title: 'Show-to-staff phrases', text: 'Enlarge any Mandarin phrase to full screen and show it to a shopkeeper or taxi driver.', to: '/arrive/mandarin' },
  { icon: ShieldCheck, title: 'Dietary card generator', text: 'Pick your dietary needs and allergies and get a card in Traditional Chinese.', to: '/live/food' },
  { icon: RouteIcon, title: 'Transport finder', text: 'Tell us what kind of trip you are taking and get the right options, compared side by side.', to: '/live/transport' },
  { icon: Sparkles, title: 'Taiwan Culture Challenge', text: 'Twelve real-life scenarios with instant feedback on everyday customs.', to: '/explore/culture?challenge=1' },
]

const PRINCIPLES = [
  { icon: Layers, title: 'Microlearning', text: 'Short, focused units you can finish on an MRT ride.' },
  { icon: UserRound, title: 'Self-directed', text: 'Choose your own path and see your progress grow.' },
  { icon: BookOpenCheck, title: 'Information literacy', text: 'Official sources are linked and dated, and general advice is clearly separated from official rules.' },
  { icon: Compass, title: 'Experiential', text: 'Every guide connects to something you will actually do this week.' },
]

const HIGHLIGHT_IDS = ['jiufen', 'sun-moon-lake', 'tainan', 'hualien']

export default function Home() {
  const highlights = HIGHLIGHT_IDS.map((id) => DESTINATIONS.find((d) => d.id === id)!)
  const heroCredit = creditFor('images/hero.webp')
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-forest" aria-labelledby="hero-title">
        <img
          src={asset('images/hero.webp')}
          srcSet={`${asset('images/hero-960.webp')} 960w, ${asset('images/hero.webp')} 1920w`}
          sizes="100vw"
          alt=""
          width={1920}
          height={1280}
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest via-forest/80 to-forest/20" aria-hidden="true" />
        <div className="container-page py-20 sm:py-28 lg:py-36">
          <p className="eyebrow !text-lime">Arrive. Adapt. Explore. Thrive.</p>
          <h1 id="hero-title" className="mt-4 max-w-2xl text-5xl !text-ivory sm:text-6xl lg:text-7xl">
            Make Taiwan feel like home.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-lime sm:text-xl">
            Everything you need to arrive confidently, navigate everyday life and discover Taiwan as an international student.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/arrive/checklist" className="btn-accent px-6 text-base">
              Start Your Journey <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {/* A button, not href="#modules": with hash routing an in-page anchor would be read as a route. */}
            <button
              type="button"
              className="btn border border-lime/50 px-6 text-base text-ivory hover:bg-white/10"
              onClick={() => {
                const el = document.getElementById('modules')
                el?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
                el?.focus({ preventScroll: true })
              }}
            >
              Explore the Student Guide
            </button>
          </div>
        </div>
        {heroCredit && (
          <p className="absolute bottom-2 right-3 rounded bg-forest/80 px-1.5 py-0.5 text-[0.65rem] text-lime">
            Taipei skyline · Photo: {heroCredit.author}, {heroCredit.license}
          </p>
        )}
      </section>

      {/* Journey */}
      <section className="container-page py-16 sm:py-20" aria-labelledby="journey-title">
        <div className="max-w-2xl">
          <p className="eyebrow">Your student journey</p>
          <h2 id="journey-title" className="mt-2 text-3xl sm:text-4xl">
            One companion for every stage of your first year.
          </h2>
          <p className="mt-4 text-muted">
            Taiwan Student Compass is organised around what you need, when you need it — from the week before your flight to your first weekend trip.
          </p>
        </div>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY.map((j) => (
            <li key={j.step} className="bg-paper p-6">
              <span className="font-display text-3xl text-terracotta">{j.step}</span>
              <h3 className="mt-2 text-xl">{j.title}</h3>
              <p className="mt-2 text-sm text-muted">{j.text}</p>
              <Link to={j.to} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold no-underline hover:underline">
                Go to {'link' in j ? j.link : j.title} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Modules */}
      <section id="modules" tabIndex={-1} className="scroll-mt-20 outline-none border-y border-line bg-paper py-16 sm:py-20" aria-labelledby="modules-title">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">The student guide</p>
              <h2 id="modules-title" className="mt-2 text-3xl sm:text-4xl">
                Eight guides, one confident start.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted">Start anywhere. Each guide works on its own, and your progress is kept on this device.</p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MODULES.map((m, i) => (
              <li key={m.id}>
                <Link to={m.path} className="group flex h-full flex-col rounded-lg border border-line bg-page p-5 no-underline transition-colors hover:border-jade">
                  <span className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-md bg-tint text-jade">
                      <ModuleIcon name={m.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-display text-sm text-muted">0{i + 1}</span>
                  </span>
                  <span className="mt-4 font-display text-xl text-jade">{m.title}</span>
                  <span className="mt-2 flex-1 text-sm text-muted">{m.blurb}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-terracotta-ink">
                    Open guide <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured tools */}
      <section className="container-page py-16 sm:py-20" aria-labelledby="tools-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-start">
          <div>
            <p className="eyebrow">Interactive tools</p>
            <h2 id="tools-title" className="mt-2 text-3xl sm:text-4xl">
              Built for real moments, not just reading.
            </h2>
            <p className="mt-4 text-muted">At a noodle stall, a ticket machine or a temple gate — these tools are designed to be used on your phone, in the moment.</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {TOOLS.map((t) => (
              <li key={t.title} className="panel p-5">
                <t.icon className="h-6 w-6 text-terracotta-ink" aria-hidden="true" />
                <h3 className="mt-3 font-sans text-base font-semibold text-jade">{t.title}</h3>
                <p className="mt-1 text-sm text-muted">{t.text}</p>
                <Link to={t.to} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold no-underline hover:underline">
                  Try it <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Discover highlights */}
      <section className="bg-forest py-16 text-lime sm:py-20" aria-labelledby="discover-title">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow !text-lime">Discover Taiwan</p>
              <h2 id="discover-title" className="mt-2 text-3xl !text-ivory sm:text-4xl">
                Beyond the classroom.
              </h2>
              <p className="mt-3 text-lime/90">Historic towns, mountain lakes and the Pacific coast — all within reach of campus by train.</p>
            </div>
            <Link to="/explore/discover" className="btn border border-lime/40 text-ivory hover:bg-white/10">
              See all {DESTINATIONS.length} destinations <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((d) => (
              <li key={d.id}>
                <Link to={`/explore/discover?focus=${d.id}`} className="group block no-underline">
                  <Photo src={d.image!} alt={`${d.name}`} className="aspect-[4/5] w-full rounded-lg object-cover transition-opacity group-hover:opacity-90" width={600} height={750} />
                  <span className="mt-3 block font-display text-lg text-ivory">{d.name}</span>
                  <span className="block text-sm text-lime/80">
                    <span lang="zh-Hant">{d.chinese}</span> · {d.area}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* My Compass */}
      <section className="container-page py-16 sm:py-20" aria-labelledby="mycompass-title">
        <div className="grid items-center gap-10 rounded-xl border border-line bg-lime-50 p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">My Compass</p>
            <h2 id="mycompass-title" className="mt-2 text-3xl sm:text-4xl">
              Your progress, on your device.
            </h2>
            <p className="mt-4 text-muted">
              Checklist progress, favourite phrases, saved destinations, bookmarked resources and your best Culture Challenge score — all in one place. No account, no sign-up and no
              personal information collected.
            </p>
            <Link to="/my-compass" className="btn-primary mt-6">
              Open My Compass <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {['Arrival progress', 'Saved phrases', 'Bucket list', 'Places visited', 'Bookmarked resources', 'Best quiz score'].map((x) => (
              <li key={x} className="rounded-md border border-line bg-paper px-4 py-3 font-medium text-jade">
                {x}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Philosophy */}
      <section className="border-t border-line bg-paper py-16 sm:py-20" aria-labelledby="purpose-title">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="eyebrow">Project purpose</p>
            <h2 id="purpose-title" className="mt-2 text-3xl sm:text-4xl">
              Designed by a student, for students.
            </h2>
            <p className="mt-4 text-muted">
              Taiwan Student Compass is designed to help with the real challenge of starting life in a new country. It is an independent academic project, not an official university or
              government service.
            </p>
            <Link to="/about" className="mt-4 inline-flex items-center gap-1 font-semibold no-underline hover:underline">
              About the project <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="flex gap-4">
                <p.icon className="mt-1 h-6 w-6 shrink-0 text-sage-ink" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-base font-semibold text-jade">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
