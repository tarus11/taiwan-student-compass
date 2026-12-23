import { Calculator, CalendarDays, CheckCircle2, Ear, RefreshCw, Store, XCircle } from 'lucide-react'
import { useId, useState } from 'react'
import { DATE_TIME_LINES, DATE_TIPS, MARKET_PRICES, MARKET_WEIGHTS, NUMBER_TIPS, NUMBER_WORDS, WEEKDAYS } from '../../data/numbers'
import { useAnnounce } from '../../hooks/Announcer'
import {
  chineseDate,
  daysIn,
  dayOfMonth,
  minguoYear,
  MONTH_NAMES,
  monthName,
  NUMBER_LEVELS,
  NUMBER_MAX,
  parseNumberInput,
  randomNumber,
  toChineseNumber,
  type NumberLevel,
  weekdayIndex,
} from '../../utils/numbers'
import { speakMandarin } from '../../utils/speech'
import { LineText, ListenButton } from './MandarinText'

const fmt = (n: number) => n.toLocaleString('en-GB')
const thisYear = new Date().getFullYear()

const WEEK_HEADERS = ['一', '二', '三', '四', '五', '六', '日']

function DatePicker({ speechOk }: { speechOk: boolean }) {
  const yearId = useId()
  const monthId = useId()
  const [year, setYear] = useState(thisYear)
  const [month, setMonth] = useState(new Date().getMonth() + 1)
  const [day, setDay] = useState(new Date().getDate())
  const max = daysIn(year, month)
  const safeDay = Math.min(day, max)
  const date = chineseDate(month, safeDay)!
  const weekday = WEEKDAYS[weekdayIndex(year, month, safeDay)]
  const spoken = `${date.chinese}，${weekday.chinese}`
  const english = `${weekday.english} ${safeDay} ${MONTH_NAMES[month - 1]} ${year}`
  const offset = weekdayIndex(year, month, 1)
  const say = (d: number) => {
    if (!speechOk) return
    speakMandarin(`${chineseDate(month, d)!.chinese}，${WEEKDAYS[weekdayIndex(year, month, d)].chinese}`)
  }

  return (
    <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
      <div className="panel p-5">
        <div className="flex flex-wrap gap-4">
          <div>
            <label htmlFor={yearId} className="block font-medium text-charcoal">
              Year
            </label>
            <select id={yearId} className="field mt-2" value={year} onChange={(e) => setYear(Number(e.target.value))}>
              {[thisYear - 1, thisYear, thisYear + 1].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={monthId} className="block font-medium text-charcoal">
              Month
            </label>
            <select id={monthId} className="field mt-2" value={month} onChange={(e) => setMonth(Number(e.target.value))}>
              {MONTH_NAMES.map((name, i) => (
                <option key={name} value={i + 1}>
                  {name} · {monthName(i + 1).chinese}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-5 rounded-lg bg-lime-50 p-4" aria-live="polite">
          <p className="text-sm font-semibold text-charcoal">{english}</p>
          <div className="mt-1 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p lang="zh-Hant" className="zh text-3xl font-semibold text-jade">
                {date.chinese}
                <span className="whitespace-nowrap">，{weekday.chinese}</span>
              </p>
              <p className="mt-1 font-medium text-terracotta-ink">
                {date.pinyin}, {weekday.pinyin}
              </p>
              <p className="mt-2 text-charcoal">
                Written:{' '}
                <span lang="zh-Hant" className="zh font-semibold text-jade">
                  {year}年{date.written}（{weekday.chinese}）
                </span>
              </p>
            </div>
            <ListenButton text={spoken} label={`Listen: ${english}`} speechOk={speechOk} />
          </div>
        </div>
      </div>
      <fieldset className="panel p-5">
        <legend className="font-medium text-charcoal">
          {MONTH_NAMES[month - 1]} {year}
        </legend>
        <div className="mt-2 grid grid-cols-7 gap-1.5 text-center">
          {WEEK_HEADERS.map((h, i) => (
            <span key={h} lang="zh-Hant" className="zh text-sm font-semibold text-sage-ink" title={WEEKDAYS[i].english} aria-hidden="true">
              {h}
            </span>
          ))}
          {Array.from({ length: offset }, (_, i) => (
            <span key={`blank-${i}`} aria-hidden="true" />
          ))}
          {Array.from({ length: max }, (_, i) => i + 1).map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={d === safeDay}
              aria-label={`${d}: ${dayOfMonth(d).chinese}, ${WEEKDAYS[weekdayIndex(year, month, d)].english}`}
              className={`min-h-11 rounded-md border text-sm font-semibold transition-colors ${d === safeDay ? 'border-forest bg-forest text-ivory' : 'border-line bg-paper text-charcoal hover:bg-lime-50'}`}
              onClick={() => {
                setDay(d)
                say(d)
              }}
            >
              {d}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted">The row headers are the weekdays: 一 is Monday (星期一) and 日 is Sunday (星期日).</p>
      </fieldset>
    </div>
  )
}

function Converter({ speechOk }: { speechOk: boolean }) {
  const id = useId()
  const [text, setText] = useState('350')
  const value = parseNumberInput(text)
  const result = value === null ? null : toChineseNumber(value)

  return (
    <div className="panel p-5">
      <h3 className="flex items-center gap-2 text-xl">
        <Calculator className="h-5 w-5 text-sage-ink" aria-hidden="true" /> Number converter
      </h3>
      <label htmlFor={id} className="mt-3 block font-medium text-charcoal">
        Type a number from 0 to {fmt(NUMBER_MAX)}
      </label>
      <input id={id} className="field mt-2 max-w-xs" inputMode="numeric" autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="mt-4 min-h-24" aria-live="polite">
        {text.trim() === '' ? null : result ? (
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p lang="zh-Hant" className="zh text-4xl font-semibold break-all text-jade">
                {result.chinese}
              </p>
              <p className="mt-1 text-lg font-medium text-terracotta-ink">{result.pinyin}</p>
            </div>
            <ListenButton text={result.chinese} label={`Listen: ${fmt(value!)}`} speechOk={speechOk} />
          </div>
        ) : (
          <p className="text-terracotta-ink">Enter a whole number from 0 to {fmt(NUMBER_MAX)}, using digits only.</p>
        )}
      </div>
    </div>
  )
}

function Practice({ speechOk }: { speechOk: boolean }) {
  const id = useId()
  const announce = useAnnounce()
  const [level, setLevel] = useState<NumberLevel>('tens')
  const [target, setTarget] = useState(() => randomNumber('tens'))
  const [listening, setListening] = useState(false)
  const [answer, setAnswer] = useState('')
  const [result, setResult] = useState<'right' | 'wrong' | null>(null)
  const [score, setScore] = useState({ right: 0, tried: 0 })
  const chinese = toChineseNumber(target)!

  const next = (l: NumberLevel = level) => {
    const n = randomNumber(l)
    setTarget(n)
    setAnswer('')
    setResult(null)
    if (listening && speechOk) speakMandarin(toChineseNumber(n)!.chinese)
  }
  const check = () => {
    const given = parseNumberInput(answer)
    if (given === null) {
      announce('Type the number in digits first.')
      return
    }
    const ok = given === target
    setResult(ok ? 'right' : 'wrong')
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), tried: s.tried + 1 }))
    announce(ok ? 'Correct!' : `Not quite. It was ${fmt(target)}.`)
  }

  return (
    <div className="panel p-5">
      <h3 className="flex items-center gap-2 text-xl">
        <Ear className="h-5 w-5 text-sage-ink" aria-hidden="true" /> Practise reading{speechOk ? ' and listening' : ''}
      </h3>
      <div role="group" aria-label="Number range" className="mt-3 flex flex-wrap gap-2">
        {NUMBER_LEVELS.map((l) => (
          <button
            key={l.id}
            type="button"
            className="chip"
            aria-pressed={level === l.id}
            onClick={() => {
              setLevel(l.id)
              next(l.id)
            }}
          >
            {l.label}
          </button>
        ))}
      </div>
      {speechOk && (
        <button type="button" className="chip mt-3" aria-pressed={listening} onClick={() => setListening((l) => !l)}>
          <Ear className="h-4 w-4" aria-hidden="true" /> Listening practice: hide the characters
        </button>
      )}

      <div className="mt-3 flex min-h-20 items-center justify-between gap-3 rounded-lg bg-lime-50 p-4">
        {listening && speechOk && result === null ? (
          <p className="text-charcoal">Press play, then type the number you hear.</p>
        ) : (
          <p lang="zh-Hant" className="zh text-4xl font-semibold break-all text-jade" data-testid="practice-number">
            {chinese.chinese}
          </p>
        )}
        <ListenButton text={chinese.chinese} label="Play the number" speechOk={speechOk} />
      </div>

      <form
        className="mt-4 flex flex-wrap items-end gap-3"
        onSubmit={(e) => {
          e.preventDefault()
          if (result === null) check()
          else next()
        }}
      >
        <div>
          <label htmlFor={id} className="block font-medium text-charcoal">
            The number in digits
          </label>
          <input id={id} className="field mt-2 w-40" inputMode="numeric" autoComplete="off" value={answer} onChange={(e) => setAnswer(e.target.value)} readOnly={result !== null} />
        </div>
        {result === null ? (
          <button type="submit" className="btn-primary">
            Check
          </button>
        ) : (
          <button type="submit" className="btn-primary">
            <RefreshCw className="h-4 w-4" aria-hidden="true" /> Next number
          </button>
        )}
      </form>

      {result && (
        <p className={`mt-3 flex items-start gap-2 font-medium ${result === 'right' ? 'text-sage-ink' : 'text-terracotta-ink'}`}>
          {result === 'right' ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" /> : <XCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />}
          <span>
            {result === 'right' ? 'Correct! ' : `Not quite: it was ${fmt(target)}. `}
            <span lang="zh-Hant">{chinese.chinese}</span> is {chinese.pinyin}.
          </span>
        </p>
      )}
      <p className="mt-3 text-sm text-muted">
        Score this session: {score.right} of {score.tried}
      </p>
    </div>
  )
}

/** Numbers tab: digits, a converter, practice, how numbers work, and dates and times. */
export function NumbersGuide({ speechOk }: { speechOk: boolean }) {
  return (
    <div className="space-y-12">
      <section aria-labelledby="digits-title">
        <h2 id="digits-title" className="text-2xl">
          0 to 10, and the big units
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {NUMBER_WORDS.map((n) => (
            <li key={n.value} className="panel flex flex-col items-center p-4 text-center">
              <p className="text-sm font-semibold text-charcoal">{n.value}</p>
              <p lang="zh-Hant" className="zh mt-1 text-4xl font-semibold text-jade">
                {n.chinese}
              </p>
              <p className="mt-1 font-medium text-terracotta-ink">{n.pinyin}</p>
              <ListenButton text={n.chinese} label={`Listen: ${n.english}`} speechOk={speechOk} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tools-title">
        <h2 id="tools-title" className="text-2xl">
          Convert and practise
        </h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <Converter speechOk={speechOk} />
          <Practice speechOk={speechOk} />
        </div>
      </section>

      <section aria-labelledby="rules-title">
        <h2 id="rules-title" className="text-2xl">
          How numbers work
        </h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {NUMBER_TIPS.map((t) => (
            <li key={t.id} className="panel flex flex-col p-5">
              <h3 className="text-lg">{t.title}</h3>
              <p className="mt-2 mb-4 leading-relaxed text-charcoal">{t.text}</p>
              <div className="mt-auto flex items-start justify-between gap-3 border-t border-line pt-3">
                <LineText line={t.example} />
                <ListenButton text={t.example.chinese} label={`Listen: ${t.example.english}`} speechOk={speechOk} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="market-title">
        <h2 id="market-title" className="flex items-center gap-2 text-2xl">
          <Store className="h-6 w-6 text-sage-ink" aria-hidden="true" /> Market prices
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-charcoal">
          How prices are said and written at traditional markets. <strong>The amounts are made-up practice examples, not real prices.</strong>
        </p>
        <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3" aria-label="Market price patterns">
          {MARKET_PRICES.map((p) => (
            <li key={p.id} className="panel flex flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <LineText line={p.line} size="text-3xl" />
                <ListenButton text={p.line.chinese} label={`Listen: ${p.line.chinese}, ${p.line.english}`} speechOk={speechOk} />
              </div>
              <p className="mt-3 border-t border-line pt-3 leading-relaxed text-charcoal">
                <strong>Watch out:</strong> {p.trap}
              </p>
            </li>
          ))}
          <li className="panel p-5">
            <h3 className="text-lg">Market weights</h3>
            <ul className="mt-2 space-y-1" aria-label="Market weights">
              {MARKET_WEIGHTS.map((w) => (
                <li key={w.chinese} className="flex items-center justify-between gap-3">
                  <p className="text-charcoal">
                    <span lang="zh-Hant" className="zh text-xl font-semibold text-jade">
                      {w.chinese}
                    </span>{' '}
                    <span className="font-medium text-terracotta-ink">{w.pinyin}</span> = {w.english}
                  </p>
                  <ListenButton text={w.chinese} label={`Listen: ${w.chinese}, ${w.english}`} speechOk={speechOk} />
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-muted">
              This is the Taiwanese <span lang="zh-Hant">台斤</span>. In mainland China a <span lang="zh-Hant">斤</span> is 500 g.
            </p>
          </li>
        </ul>
      </section>

      <section aria-labelledby="dates-title">
        <h2 id="dates-title" className="flex items-center gap-2 text-2xl">
          <CalendarDays className="h-6 w-6 text-sage-ink" aria-hidden="true" /> Dates: months, days and weekdays
        </h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {DATE_TIPS.map((t) => (
            <li key={t.id} className="panel p-5">
              <h3 className="text-lg">{t.title}</h3>
              <p className="mt-2 leading-relaxed text-charcoal">{t.text}</p>
              {t.id === 'minguo' && (
                <div className="mt-2 flex items-center justify-between gap-3">
                  <p className="font-medium text-jade">
                    This year: {thisYear} = <span lang="zh-Hant">民國{minguoYear(thisYear)}年</span>
                  </p>
                  <ListenButton text={`民國${minguoYear(thisYear)}年`} label={`Listen: Minguo year ${minguoYear(thisYear)}`} speechOk={speechOk} />
                </div>
              )}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 text-xl">The twelve months</h3>
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" aria-label="Months">
          {MONTH_NAMES.map((name, i) => {
            const m = monthName(i + 1)
            return (
              <li key={name} className="panel flex items-center justify-between gap-2 p-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-charcoal">{name}</p>
                  <p lang="zh-Hant" className="zh text-2xl font-semibold text-jade">
                    {m.chinese}
                  </p>
                  <p className="text-sm font-medium text-terracotta-ink">{m.pinyin}</p>
                </div>
                <ListenButton text={m.chinese} label={`Listen: ${name}`} speechOk={speechOk} />
              </li>
            )
          })}
        </ul>

        <h3 className="mt-8 text-xl">Days of the week</h3>
        <p className="mt-1 text-charcoal">星期 plus a number, starting from Monday. 禮拜 is just as common in everyday speech.</p>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Days of the week">
          {WEEKDAYS.map((w) => (
            <li key={w.english} className="panel p-3">
              <p className="text-sm font-semibold text-charcoal">{w.english}</p>
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p lang="zh-Hant" className="zh text-2xl font-semibold text-jade">
                    {w.chinese}
                  </p>
                  <p className="text-sm font-medium text-terracotta-ink">{w.pinyin}</p>
                </div>
                <ListenButton text={w.chinese} label={`Listen: ${w.english}, ${w.chinese}`} speechOk={speechOk} />
              </div>
              <div className="mt-1 flex items-center justify-between gap-2 border-t border-line pt-1">
                <p className="text-sm text-muted">
                  or{' '}
                  <span lang="zh-Hant" className="zh font-semibold text-jade">
                    {w.alt}
                  </span>{' '}
                  {w.altPinyin}
                </p>
                <ListenButton text={w.alt} label={`Listen: ${w.english}, ${w.alt}`} speechOk={speechOk} />
              </div>
            </li>
          ))}
        </ul>

        <h3 className="mt-8 text-xl">Days of the month</h3>
        <p className="mt-1 text-charcoal">The number plus 號: the 1st is 一號, the 15th is 十五號. Pick a date to see and hear it with its day of the week.</p>
        <DatePicker speechOk={speechOk} />
      </section>

      <section aria-labelledby="time-title">
        <h2 id="time-title" className="text-2xl">
          Today, tomorrow and the time
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DATE_TIME_LINES.map((l) => (
            <li key={l.chinese} className="panel flex items-start justify-between gap-3 p-4">
              <LineText line={l} />
              <ListenButton text={l.chinese} label={`Listen: ${l.english}`} speechOk={speechOk} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
