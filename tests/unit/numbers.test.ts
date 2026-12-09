import { describe, expect, it } from 'vitest'
import { chineseDate, dayOfMonth, daysIn, weekdayIndex, minguoYear, monthName, NUMBER_LEVELS, parseNumberInput, randomNumber, toChineseNumber } from '../../src/utils/numbers'

const zh = (n: number) => toChineseNumber(n)?.chinese

describe('toChineseNumber', () => {
  it.each([
    [0, '零'],
    [7, '七'],
    [10, '十'],
    [15, '十五'],
    [20, '二十'],
    [35, '三十五'],
    [105, '一百零五'],
    [110, '一百一十'],
    [200, '兩百'],
    [350, '三百五十'],
    [1005, '一千零五'],
    [1050, '一千零五十'],
    [2000, '兩千'],
    [2200, '兩千二百'],
    [10000, '一萬'],
    [10005, '一萬零五'],
    [12000, '一萬兩千'],
    [15000, '一萬五千'],
    [20000, '兩萬'],
    [20500, '兩萬零五百'],
    [99999, '九萬九千九百九十九'],
  ])('%i → %s', (n, expected) => {
    expect(zh(n)).toBe(expected)
  })

  it('gives Pinyin with tone marks', () => {
    expect(toChineseNumber(350)?.pinyin).toBe('sānbǎi wǔshí')
    expect(toChineseNumber(15000)?.pinyin).toBe('yīwàn wǔqiān')
    expect(toChineseNumber(105)?.pinyin).toBe('yībǎi líng wǔ')
  })

  it('rejects numbers outside the supported range', () => {
    expect(toChineseNumber(-1)).toBeNull()
    expect(toChineseNumber(100000)).toBeNull()
    expect(toChineseNumber(1.5)).toBeNull()
  })
})

describe('number practice helpers', () => {
  it('parses typed answers with separators', () => {
    expect(parseNumberInput('15,000')).toBe(15000)
    expect(parseNumberInput(' 350 ')).toBe(350)
    expect(parseNumberInput('abc')).toBeNull()
    expect(parseNumberInput('')).toBeNull()
  })

  it('keeps random numbers inside each level', () => {
    for (const l of NUMBER_LEVELS) {
      expect(randomNumber(l.id, () => 0)).toBe(l.min)
      expect(randomNumber(l.id, () => 0.999999)).toBe(l.max)
    }
  })
})

describe('dates', () => {
  it('names every month with 月', () => {
    expect(Array.from({ length: 12 }, (_, i) => monthName(i + 1).chinese)).toEqual(['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'])
    expect(monthName(11).pinyin).toBe('shíyī yuè')
  })

  it('says days of the month with 號', () => {
    expect(dayOfMonth(1).chinese).toBe('一號')
    expect(dayOfMonth(15).chinese).toBe('十五號')
    expect(dayOfMonth(20).chinese).toBe('二十號')
    expect(dayOfMonth(31)).toEqual({ chinese: '三十一號', pinyin: 'sānshíyī hào' })
  })

  it('builds spoken and written dates and rejects impossible ones', () => {
    expect(chineseDate(11, 28)).toEqual({ chinese: '十一月二十八號', pinyin: 'shíyī yuè èrshíbā hào', written: '11月28日' })
    expect(chineseDate(2, 29)?.written).toBe('2月29日')
    expect(chineseDate(2, 30)).toBeNull()
    expect(chineseDate(4, 31)).toBeNull()
    expect(chineseDate(13, 1)).toBeNull()
  })

  it('converts to the Minguo year', () => {
    expect(minguoYear(2026)).toBe(115)
  })
})

describe('calendar helpers', () => {
  it('knows month lengths and weekdays', () => {
    expect(daysIn(2028, 2)).toBe(29)
    expect(daysIn(2026, 2)).toBe(28)
    expect(weekdayIndex(2026, 11, 28)).toBe(5) // Saturday
    expect(weekdayIndex(2026, 12, 7)).toBe(0) // Monday
  })
})
