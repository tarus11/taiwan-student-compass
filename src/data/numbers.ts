import type { MandarinLine } from '../types/content'

/** 0–10 and the large units, for the Numbers tab. */
export const NUMBER_WORDS: (MandarinLine & { value: string })[] = [
  { value: '0', chinese: '零', pinyin: 'líng', english: 'zero' },
  { value: '1', chinese: '一', pinyin: 'yī', english: 'one' },
  { value: '2', chinese: '二', pinyin: 'èr', english: 'two' },
  { value: '3', chinese: '三', pinyin: 'sān', english: 'three' },
  { value: '4', chinese: '四', pinyin: 'sì', english: 'four' },
  { value: '5', chinese: '五', pinyin: 'wǔ', english: 'five' },
  { value: '6', chinese: '六', pinyin: 'liù', english: 'six' },
  { value: '7', chinese: '七', pinyin: 'qī', english: 'seven' },
  { value: '8', chinese: '八', pinyin: 'bā', english: 'eight' },
  { value: '9', chinese: '九', pinyin: 'jiǔ', english: 'nine' },
  { value: '10', chinese: '十', pinyin: 'shí', english: 'ten' },
  { value: '100', chinese: '百', pinyin: 'bǎi', english: 'hundred' },
  { value: '1,000', chinese: '千', pinyin: 'qiān', english: 'thousand' },
  { value: '10,000', chinese: '萬', pinyin: 'wàn', english: 'ten thousand' },
]

/** How numbers work, with one example each. */
export const NUMBER_TIPS: { id: string; title: string; text: string; example: MandarinLine }[] = [
  { id: 'build', title: 'Build numbers like a sum', text: 'Say the digit, then its unit: 35 is “three ten five”.', example: { chinese: '三十五', pinyin: 'sānshí wǔ', english: '35' } },
  {
    id: 'wan',
    title: '萬 means 10,000',
    text: 'Chinese groups large numbers by four digits, not three, so 15,000 is “one 萬, five thousand” and 100,000 is “ten 萬”.',
    example: { chinese: '一萬五千', pinyin: 'yīwàn wǔqiān', english: '15,000' },
  },
  { id: 'zero', title: 'Say 零 for a gap', text: 'A gap of zeros inside a number is read as one 零.', example: { chinese: '一百零五', pinyin: 'yībǎi líng wǔ', english: '105' } },
  {
    id: 'liang',
    title: '兩 or 二 for “two”',
    text: 'Use 兩 when counting things (two of something) and usually before 千 and 萬. Use 二 when counting or in numbers like 十二 and 二樓 (second floor).',
    example: { chinese: '兩個', pinyin: 'liǎng ge', english: 'two (of them)' },
  },
  {
    id: 'money',
    title: 'Prices: 元 written, 塊 spoken',
    text: 'Price tags show 元 or NT$, but people usually say 塊 when they talk about money.',
    example: { chinese: '五十塊', pinyin: 'wǔshí kuài', english: 'NT$50' },
  },
  {
    id: 'short',
    title: 'Short forms',
    text: 'In speech the last unit is often dropped, so “one hundred five” means 150, not 105.',
    example: { chinese: '一百五', pinyin: 'yībǎi wǔ', english: '150' },
  },
]

/** Price patterns heard and seen at market stalls. The amounts are made-up practice examples, not real prices. */
export const MARKET_PRICES: { id: string; line: MandarinLine; trap: string }[] = [
  { id: 'per-jin', line: { chinese: '一斤五十', pinyin: 'yī jīn wǔshí', english: 'NT$50 per jin (600 g)' }, trap: 'The word for dollars (塊) is often dropped, and the price is not per kilogram.' },
  { id: 'three-for', line: { chinese: '三個一百', pinyin: 'sān ge yībǎi', english: 'three for NT$100' }, trap: 'The price is for all three together, not NT$100 each.' },
  { id: 'short-price', line: { chinese: '一百五', pinyin: 'yībǎi wǔ', english: 'NT$150' }, trap: 'Not 105: that is 一百零五 (yībǎi líng wǔ).' },
  { id: 'discount', line: { chinese: '八折', pinyin: 'bā zhé', english: '20% off' }, trap: 'The number is the part you pay: 八折 means you pay 80%, not that you save 80%.' },
  { id: 'one-free', line: { chinese: '買一送一', pinyin: 'mǎi yī sòng yī', english: 'buy one, get one free' }, trap: '送 can mean “to deliver”, but on offers it means “to give free”.' },
]

/** Traditional Taiwanese market weights: 16 兩 make one 斤 (台斤, 600 g). */
export const MARKET_WEIGHTS: MandarinLine[] = [
  { chinese: '一斤', pinyin: 'yī jīn', english: '600 g' },
  { chinese: '半斤', pinyin: 'bàn jīn', english: '300 g' },
  { chinese: '一兩', pinyin: 'yī liǎng', english: '37.5 g' },
]

/** Days of the week. 星期 is standard; 禮拜 is just as common in everyday Taiwanese speech. */
export const WEEKDAYS: { english: string; chinese: string; pinyin: string; alt: string; altPinyin: string }[] = [
  { english: 'Monday', chinese: '星期一', pinyin: 'xīngqí yī', alt: '禮拜一', altPinyin: 'lǐbài yī' },
  { english: 'Tuesday', chinese: '星期二', pinyin: 'xīngqí èr', alt: '禮拜二', altPinyin: 'lǐbài èr' },
  { english: 'Wednesday', chinese: '星期三', pinyin: 'xīngqí sān', alt: '禮拜三', altPinyin: 'lǐbài sān' },
  { english: 'Thursday', chinese: '星期四', pinyin: 'xīngqí sì', alt: '禮拜四', altPinyin: 'lǐbài sì' },
  { english: 'Friday', chinese: '星期五', pinyin: 'xīngqí wǔ', alt: '禮拜五', altPinyin: 'lǐbài wǔ' },
  { english: 'Saturday', chinese: '星期六', pinyin: 'xīngqí liù', alt: '禮拜六', altPinyin: 'lǐbài liù' },
  { english: 'Sunday', chinese: '星期天', pinyin: 'xīngqí tiān', alt: '星期日', altPinyin: 'xīngqí rì' },
]

/** How dates are said and written. */
export const DATE_TIPS: { id: string; title: string; text: string }[] = [
  { id: 'order', title: 'Biggest unit first', text: 'Dates go year, month, day: 2026年3月15日. Months are simply the number plus 月, so March is “three month”.' },
  { id: 'hao-ri', title: '號 spoken, 日 written', text: 'Say 號 for the day (十五號), but forms, signs and tickets write 日 (15日).' },
  { id: 'minguo', title: 'Minguo years on documents', text: 'Many Taiwanese official documents use the Minguo (Republic of China) year: subtract 1911 from the Western year. 民國115年 is 2026.' },
]

/** Everyday words around dates, and telling the time. */
export const DATE_TIME_LINES: MandarinLine[] = [
  { chinese: '今天', pinyin: 'jīntiān', english: 'today' },
  { chinese: '明天', pinyin: 'míngtiān', english: 'tomorrow' },
  { chinese: '昨天', pinyin: 'zuótiān', english: 'yesterday' },
  { chinese: '這個月', pinyin: 'zhège yuè', english: 'this month' },
  { chinese: '下個月', pinyin: 'xià ge yuè', english: 'next month' },
  { chinese: '三點', pinyin: 'sān diǎn', english: '3 o’clock' },
  { chinese: '三點半', pinyin: 'sān diǎn bàn', english: 'half past three' },
  { chinese: '兩點', pinyin: 'liǎng diǎn', english: '2 o’clock (兩, not 二)' },
]
