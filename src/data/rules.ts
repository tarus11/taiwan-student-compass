import type { MandarinLine } from '../types/content'

/**
 * Rules tab of the Mandarin Survival Kit: tones, tone changes in speech,
 * reading Pinyin and how Chinese characters work. Standard textbook rules;
 * sound comparisons with English are approximate.
 */

export interface ToneInfo {
  id: string
  name: string
  mark: string
  how: string
  /** Pitch contour for the small diagram, in a 40 × 40 box (y = 0 is high). */
  contour: string
  example: MandarinLine
}

export const TONES: ToneInfo[] = [
  { id: 'tone-1', name: 'First tone', mark: 'ā', how: 'High and level, held steady.', contour: '0,8 40,8', example: { chinese: '媽', pinyin: 'mā', english: 'mother' } },
  { id: 'tone-2', name: 'Second tone', mark: 'á', how: 'Rises from middle to high, like asking “what?”', contour: '0,24 40,6', example: { chinese: '麻', pinyin: 'má', english: 'numb; hemp' } },
  {
    id: 'tone-3',
    name: 'Third tone',
    mark: 'ǎ',
    how: 'Low, dipping down then up. In normal speech it often stays low.',
    contour: '0,18 18,34 40,14',
    example: { chinese: '馬', pinyin: 'mǎ', english: 'horse' },
  },
  { id: 'tone-4', name: 'Fourth tone', mark: 'à', how: 'Falls sharply from high to low, like a firm “No!”', contour: '0,6 40,34', example: { chinese: '罵', pinyin: 'mà', english: 'to scold' } },
  { id: 'tone-0', name: 'Neutral tone', mark: 'a', how: 'Light and short, with no tone mark.', contour: '', example: { chinese: '嗎', pinyin: 'ma', english: 'question word' } },
]

export interface RuleItem {
  id: string
  title: string
  text: string
  examples?: (MandarinLine & { said?: string })[]
}

/** Tone changes in speech (tone sandhi). Dictionaries and this site write the original tones. */
export const TONE_CHANGES: RuleItem[] = [
  {
    id: 'third-third',
    title: 'Two third tones in a row',
    text: 'The first one is said as a second tone.',
    examples: [{ chinese: '你好', pinyin: 'nǐ hǎo', said: 'ní hǎo', english: 'hello' }],
  },
  {
    id: 'bu',
    title: '不 before a fourth tone',
    text: '不 (bù) becomes bú before a fourth tone. Before other tones it stays bù.',
    examples: [
      { chinese: '不要', pinyin: 'bù yào', said: 'bú yào', english: 'don’t want' },
      { chinese: '不好', pinyin: 'bù hǎo', said: 'bù hǎo', english: 'not good' },
    ],
  },
  {
    id: 'yi',
    title: '一 changes with the next tone',
    text: '一 (yī) becomes yí before a fourth tone and yì before the other tones. It stays yī when counting, at the end of a word and in numbers such as 十一.',
    examples: [
      { chinese: '一個', pinyin: 'yī ge', said: 'yí ge', english: 'one (of something)' },
      { chinese: '一天', pinyin: 'yī tiān', said: 'yì tiān', english: 'one day' },
      { chinese: '第一', pinyin: 'dì yī', said: 'dì yī', english: 'first' },
    ],
  },
  {
    id: 'neutral',
    title: 'Repeated words go light',
    text: 'The second syllable of many repeated words is said in the neutral tone.',
    examples: [
      { chinese: '謝謝', pinyin: 'xièxie', english: 'thank you' },
      { chinese: '媽媽', pinyin: 'māma', english: 'mum' },
    ],
  },
]

/** Reading Pinyin: spelling rules and letters that sound different from English. */
export const PINYIN_RULES: RuleItem[] = [
  {
    id: 'mark-placement',
    title: 'Where the tone mark goes',
    text: 'On a or e if the syllable has one; on o in “ou”; otherwise on the last vowel.',
    examples: [
      { chinese: '好', pinyin: 'hǎo', english: 'good' },
      { chinese: '走', pinyin: 'zǒu', english: 'walk' },
      { chinese: '貴', pinyin: 'guì', english: 'expensive' },
    ],
  },
  {
    id: 'u-umlaut',
    title: 'ü is written u after j, q, x and y',
    text: 'After j, q, x and y the u is always the ü sound (say “ee” with rounded lips). After n and l the dots are kept to tell 女 nǚ from 努 nǔ.',
    examples: [
      { chinese: '去', pinyin: 'qù', english: 'go' },
      { chinese: '女', pinyin: 'nǚ', english: 'female' },
    ],
  },
  {
    id: 'q-x',
    title: 'q and x',
    text: 'q sounds roughly like “ch” in “cheese” and x roughly like “sh” in “she”, with the tongue further forward.',
    examples: [
      { chinese: '去', pinyin: 'qù', english: 'go' },
      { chinese: '謝', pinyin: 'xiè', english: 'thank' },
    ],
  },
  {
    id: 'zh-ch-sh-r',
    title: 'zh, ch, sh and r',
    text: 'Said with the tongue curled back: zh roughly like “j” in “jump”, ch like “ch” in “church”, sh like “sh” in “shop”. r is between the English r and the “s” in “pleasure”.',
    examples: [
      { chinese: '中', pinyin: 'zhōng', english: 'middle' },
      { chinese: '吃', pinyin: 'chī', english: 'eat' },
      { chinese: '人', pinyin: 'rén', english: 'person' },
    ],
  },
  {
    id: 'z-c',
    title: 'z and c',
    text: 'z sounds roughly like “ds” in “kids” and c like “ts” in “cats”.',
    examples: [
      { chinese: '在', pinyin: 'zài', english: 'at; in' },
      { chinese: '菜', pinyin: 'cài', english: 'dish; vegetables' },
    ],
  },
]

/** How characters work. */
export const CHARACTER_RULES: RuleItem[] = [
  {
    id: 'syllable',
    title: 'One character, one syllable',
    text: 'Each character is one syllable with its own meaning. Most everyday words are two characters long.',
    examples: [{ chinese: '捷運', pinyin: 'jiéyùn', english: 'MRT (two characters, two syllables)' }],
  },
  {
    id: 'traditional',
    title: 'Taiwan uses Traditional characters',
    text: 'Taiwan writes Traditional characters. Mainland China uses Simplified ones, so menus and apps from elsewhere may look different: 學 is 学 in Simplified, 車 is 车.',
    examples: [{ chinese: '學生', pinyin: 'xuéshēng', english: 'student (Traditional)' }],
  },
  {
    id: 'radicals',
    title: 'Parts give clues to meaning',
    text: 'Many characters contain a part (radical) that hints at the meaning: 氵 water, 口 mouth, 扌 hand, 艹 plants, 飠 food, 金 metal and money.',
    examples: [
      { chinese: '湯', pinyin: 'tāng', english: 'soup (氵 water)' },
      { chinese: '喝', pinyin: 'hē', english: 'drink (口 mouth)' },
      { chinese: '推', pinyin: 'tuī', english: 'push (扌 hand)' },
      { chinese: '錢', pinyin: 'qián', english: 'money (金 metal)' },
    ],
  },
  {
    id: 'homophones',
    title: 'Same sound, different characters',
    text: 'Many characters share a sound and even a tone, so context tells them apart. This is why written Chinese often helps when speech is unclear.',
    examples: [
      { chinese: '是', pinyin: 'shì', english: 'to be' },
      { chinese: '事', pinyin: 'shì', english: 'matter; thing' },
      { chinese: '試', pinyin: 'shì', english: 'to try' },
    ],
  },
  {
    id: 'zhuyin',
    title: 'Zhuyin, Taiwan’s sound alphabet',
    text: 'Taiwanese schools teach pronunciation with Zhuyin (also called Bopomofo, ㄅㄆㄇㄈ) instead of Pinyin. You will see it on phone keyboards and in children’s books.',
    examples: [{ chinese: '注音', pinyin: 'zhùyīn', english: 'Zhuyin' }],
  },
  {
    id: 'direction',
    title: 'Reading direction',
    text: 'Most text runs left to right. Vertical text on signs and in some books reads top to bottom, with columns from right to left.',
  },
  {
    id: 'punctuation',
    title: 'Punctuation looks different',
    text: '。 is a full stop, ， a comma, 、 separates items in a list, and Taiwan uses 「 」 as quotation marks.',
  },
]

/** Basic stroke-order rules. */
export const STROKE_RULES: RuleItem[] = [
  { id: 'top-bottom', title: 'Top before bottom', text: 'Write the upper parts first.', examples: [{ chinese: '三', pinyin: 'sān', english: 'three' }] },
  { id: 'left-right', title: 'Left before right', text: 'Write the left side before the right.', examples: [{ chinese: '你', pinyin: 'nǐ', english: 'you' }] },
  { id: 'horizontal-vertical', title: 'Horizontal before vertical', text: 'When strokes cross, the horizontal usually comes first.', examples: [{ chinese: '十', pinyin: 'shí', english: 'ten' }] },
  {
    id: 'outside-inside',
    title: 'Outside, inside, then close',
    text: 'Write the frame, then the inside, and seal the box with the bottom stroke last.',
    examples: [{ chinese: '國', pinyin: 'guó', english: 'country' }],
  },
  { id: 'middle-sides', title: 'Middle before the sides', text: 'When a character is symmetrical, write the middle first.', examples: [{ chinese: '小', pinyin: 'xiǎo', english: 'small' }] },
]
