import { CalendarCheck, CalendarX, Briefcase, Lightbulb, Moon, Sun } from 'lucide-react'
import { useState } from 'react'
import { HOLIDAYS } from '../../data/culture'
import { SOURCES } from '../../data/sources'
import type { Holiday } from '../../types/content'
import { ExternalLink } from '../common/ExternalLink'
import { Photo } from '../common/Photo'
import { SourceList } from '../common/SourceList'

const DAY_OFF: Record<Holiday['dayOff'], { label: string; icon: typeof CalendarCheck; cls: string }> = {
  yes: { label: 'Public day off', icon: CalendarCheck, cls: 'bg-forest text-ivory' },
  no: { label: 'Not a day off', icon: CalendarX, cls: 'bg-sand text-charcoal' },
  varies: { label: 'Depends on employer', icon: Briefcase, cls: 'bg-blush text-terracotta-ink' },
}

const CALENDAR: Record<Holiday['calendar'], { label: string; icon: typeof Sun }> = {
  solar: { label: 'Fixed date', icon: Sun },
  lunar: { label: 'Lunar calendar: date changes yearly', icon: Moon },
}

/** Festivals and public holidays with day-off status, date rule, customs and official sources. */
export function HolidayList() {
  const [daysOffOnly, setDaysOffOnly] = useState(false)
  const shown = daysOffOnly ? HOLIDAYS.filter((h) => h.dayOff === 'yes') : HOLIDAYS

  return (
    <section id="holidays" aria-labelledby="holidays-title" className="scroll-mt-20">
      <p className="eyebrow">Festivals & public holidays</p>
      <h2 id="holidays-title" className="mt-1 text-3xl">
        Festivals and holidays through the year
      </h2>
      <p className="mt-2 max-w-3xl leading-relaxed text-charcoal">
        Traditional festivals follow the lunar calendar, so their dates change every year. The list shows when each one falls and whether it is a public day off. For exact dates, see the government’s
        official calendar for the year.
      </p>

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <div className="panel p-5">
          <h3 className="text-lg">Exact dates each year</h3>
          <p className="mt-2 leading-relaxed text-charcoal">
            The Directorate-General of Personnel Administration publishes each year’s official calendar of days off (in Chinese).{' '}
            <ExternalLink href={SOURCES.dgpaHolidays.url} className="font-medium">
              Open the DGPA calendar notice
            </ExternalLink>
          </p>
        </div>
        <div className="panel p-5">
          <h3 className="text-lg">Holidays on a weekend</h3>
          <p className="mt-2 leading-relaxed text-charcoal">
            When a public holiday falls on a weekend, government offices take a make-up day off: the working day before for a Saturday, the working day after for a Sunday.
          </p>
        </div>
        <div className="panel p-5">
          <h3 className="text-lg">Your university and work</h3>
          <p className="mt-2 leading-relaxed text-charcoal">
            Universities set their own academic calendars, and private employers arrange days off under labour law. Check your school calendar and ask your employer.
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button type="button" className="chip" aria-pressed={daysOffOnly} onClick={() => setDaysOffOnly((d) => !d)}>
          <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Public days off only
        </button>
        <p className="text-charcoal" aria-live="polite">
          Showing {shown.length} of {HOLIDAYS.length}
        </p>
      </div>

      <ol className="mt-4 grid gap-5 md:grid-cols-2">
        {shown.map((h) => {
          const off = DAY_OFF[h.dayOff]
          const cal = CALENDAR[h.calendar]
          return (
            <li key={h.id} id={`item-${h.id}`} tabIndex={-1} className="panel flex flex-col overflow-hidden">
              <Photo src={h.image} alt={h.imageAlt} className="aspect-[16/9] w-full object-cover" width={800} height={450} />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-xl">{h.name}</h3>
                    <p lang="zh-Hant" className="zh mt-0.5 font-semibold text-jade">
                      {h.chinese}
                    </p>
                  </div>
                  <span className={`tag ${off.cls}`}>
                    <off.icon className="h-3.5 w-3.5" aria-hidden="true" /> {off.label}
                  </span>
                </div>
                <p className="mt-3 flex gap-2 text-charcoal">
                  <cal.icon className="mt-1 h-4 w-4 shrink-0 text-terracotta-ink" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-terracotta-ink">{cal.label}. </span>
                    {h.when}
                  </span>
                </p>
                <p className="mt-3 leading-relaxed text-charcoal">{h.customs}</p>
                {h.tip && (
                  <p className="mt-3 flex gap-2 rounded-md bg-lime-50 p-3 leading-relaxed text-charcoal">
                    <Lightbulb className="mt-1 h-4 w-4 shrink-0 text-sage-ink" aria-hidden="true" />
                    <span>{h.tip}</span>
                  </p>
                )}
                <div className="mt-auto">
                  <SourceList sources={h.sources} title="Sources" />
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
