import type { MandarinLine, NightMarket, NightMarketTip } from '../types/content'
import { SOURCES } from './sources'

/**
 * Ordering basics for the Taiwanese Food page. These replace per-dish order
 * phrases: printed menus can be read with a phone's camera translation, but
 * breakfast shops, stalls and drink stands still need a few spoken words.
 */
export const ORDERING_PHRASES: MandarinLine[] = [
  { chinese: '我要這個', pinyin: 'Wǒ yào zhège', english: 'I’d like this one (point at it)' },
  { chinese: '這個多少錢？', pinyin: 'Zhège duōshǎo qián?', english: 'How much is this?' },
  { chinese: '內用', pinyin: 'nèiyòng', english: 'To eat here' },
  { chinese: '外帶', pinyin: 'wàidài', english: 'To take away' },
  { chinese: '不要辣', pinyin: 'Bú yào là', english: 'Not spicy, please' },
  { chinese: '不要香菜', pinyin: 'Bú yào xiāngcài', english: 'No coriander, please' },
  { chinese: '可以刷卡嗎？', pinyin: 'Kěyǐ shuākǎ ma?', english: 'Can I pay by card?' },
]

/** Sugar levels at drink stands, from most to least. Exact amounts vary by shop. */
export const SUGAR_LEVELS: MandarinLine[] = [
  { chinese: '全糖', pinyin: 'quán táng', english: 'Full sugar (the shop’s standard)' },
  { chinese: '少糖', pinyin: 'shǎo táng', english: 'Less sugar' },
  { chinese: '半糖', pinyin: 'bàn táng', english: 'Half sugar' },
  { chinese: '微糖', pinyin: 'wéi táng', english: 'A little sugar' },
  { chinese: '無糖', pinyin: 'wú táng', english: 'No sugar' },
]

/** Ice and temperature choices at drink stands. */
export const ICE_LEVELS: MandarinLine[] = [
  { chinese: '正常冰', pinyin: 'zhèngcháng bīng', english: 'Regular ice' },
  { chinese: '少冰', pinyin: 'shǎo bīng', english: 'Less ice' },
  { chinese: '微冰', pinyin: 'wéi bīng', english: 'A little ice' },
  { chinese: '去冰', pinyin: 'qù bīng', english: 'No ice (still cold)' },
  { chinese: '常溫', pinyin: 'chángwēn', english: 'Room temperature' },
  { chinese: '熱', pinyin: 'rè', english: 'Hot' },
]

/** How ordering works in places where an English menu or a translation app helps less. */
export const ORDERING_TIPS: { id: string; title: string; text: string }[] = [
  { id: 'menus', title: 'Printed menus and QR codes', text: 'Your phone camera’s translate feature (for example in Google Translate) works well on printed menus. Some restaurants have a QR code on the table that opens an online menu, sometimes in English.' },
  { id: 'breakfast', title: 'Breakfast shops', text: 'Many give you a paper menu in Chinese. Write how many you want next to each item and hand it to the counter. Ask for help, or point at the dish name from the food guide below.' },
  { id: 'buffet', title: 'Bento shops and buffets', text: 'At a bento shop, point at the main dish. At a self-serve buffet (自助餐), fill a box yourself; staff price it at the till, usually by weight or by item.' },
  { id: 'stalls', title: 'Stalls and handwritten signs', text: 'Camera translation struggles with handwritten or vertical signs and boards. Pointing and the phrases on this page work better.' },
  { id: 'drinks', title: 'Drink stands', text: 'Say the drink first, then the sugar level, then the ice level, for example 一杯珍奶，半糖少冰 (one bubble tea, half sugar, less ice).' },
]

/**
 * Well-known night markets. Every fact comes from the linked official page
 * (checked 2026-12-09). Opening hours and prices are deliberately not shown.
 */
export const NIGHT_MARKETS: NightMarket[] = [
  {
    id: 'shilin-night-market',
    name: 'Shilin Night Market',
    chinese: '士林夜市',
    pinyin: 'Shìlín yèshì',
    city: 'Taipei',
    area: 'Shilin District, around Dadong, Danan, Wenlin and Jihe Roads',
    knownFor: 'One of Taipei’s best-known night markets, with streets of snack stalls.',
    gettingThere: 'Near MRT Jiantan Station',
    image: 'images/markets/shilin.webp',
    imageAlt: 'Shoppers walking between stalls on Dadong Road, Shilin Night Market, Taipei',
    sources: [SOURCES.shilinNightMarket],
  },
  {
    id: 'raohe-night-market',
    name: 'Raohe Street Night Market',
    chinese: '饒河街觀光夜市',
    pinyin: 'Ráohé Jiē guānguāng yèshì',
    city: 'Taipei',
    area: 'Raohe Street, Songshan District',
    knownFor: 'A single 600-metre street of food stalls with a decorated archway at the entrance.',
    gettingThere: 'Next to MRT Songshan Station and Songshan railway station',
    image: 'images/night-market.webp',
    imageAlt: 'Crowds and food stalls at the entrance of Raohe Street Night Market, Taipei',
    sources: [SOURCES.raoheNightMarket],
  },
  {
    id: 'miaokou-night-market',
    name: 'Miaokou Night Market',
    chinese: '基隆廟口夜市',
    pinyin: 'Jīlóng Miàokǒu yèshì',
    city: 'Keelung',
    area: 'Ren 3rd Road, Ren’ai District',
    knownFor: 'More than 200 food stands in about 400 metres, known for snacks such as fried fish pastry, meat soup and fried oysters.',
    gettingThere: 'About a 10-minute walk from the south exit of Keelung railway station',
    image: 'images/markets/miaokou.webp',
    imageAlt: 'The main entrance of Keelung Miaokou Night Market with its sign and yellow lanterns',
    sources: [SOURCES.miaokouTourism, SOURCES.miaokouKeelung],
  },
  {
    id: 'fengjia-night-market',
    name: 'Fengjia Night Market',
    chinese: '逢甲夜市',
    pinyin: 'Féngjiǎ yèshì',
    city: 'Taichung',
    area: 'Around Feng Chia University and Wenhua Road, Xitun District',
    knownFor: 'A large area known for snacks, plus clothes and phone shops.',
    gettingThere: 'The nearest MRT station, Wenxin Yinghua, is about 1.2 km away',
    image: 'images/markets/fengjia.webp',
    imageAlt: 'Crowds walking under the lit entrance sign of Feng Chia Night Market, Taichung',
    sources: [SOURCES.fengjiaNightMarket],
  },
  {
    id: 'garden-night-market',
    name: 'Garden Night Market',
    chinese: '花園夜市',
    pinyin: 'Huāyuán yèshì',
    city: 'Tainan',
    area: 'Tainan City (see the official page for the map)',
    knownFor: 'Tainan’s best-known and largest night market. Tainan’s night markets take turns: each opens on certain days of the week only.',
    gettingThere: 'Check the Tainan tourism page for the days it opens before you go',
    image: 'images/markets/garden.webp',
    imageAlt: 'Busy food stalls with large illuminated menu boards at Garden Night Market, Tainan',
    sources: [SOURCES.tainanNightMarkets],
  },
  {
    id: 'liuhe-night-market',
    name: 'Liuhe Night Market',
    chinese: '六合夜市',
    pinyin: 'Liùhé yèshì',
    city: 'Kaohsiung',
    area: 'Liuhe 2nd Road, Xinxing District',
    knownFor: 'About 140 stalls; papaya milk and seafood are well known.',
    gettingThere: 'Near MRT Formosa Boulevard Station; about 10 minutes on foot from Kaohsiung railway station',
    image: 'images/markets/liuhe.webp',
    imageAlt: 'The lit archway over Liuhe 2nd Road at the start of Liuhe Night Market, Kaohsiung',
    sources: [SOURCES.liuheNightMarket],
  },
]

/** How night markets work. Labelled as common practice or depending on context, like culture guides. */
export const NIGHT_MARKET_TIPS: NightMarketTip[] = [
  { id: 'when', kind: 'common', title: 'When to go', text: 'Night markets are busiest in the evening and at weekends. Some, such as Keelung’s Miaokou, also have stalls open in the daytime; Tainan’s markets open on set days only.' },
  { id: 'cash', kind: 'context', title: 'Bring cash', text: 'Many stalls take cash only. Some accept mobile payments: look for logos at the stall. Small notes and coins make paying quicker.' },
  { id: 'order', kind: 'common', title: 'Order at the stall', text: 'Point at what you want or use the phrases in Ordering basics below. At busy stalls you usually pay when you order and wait nearby.' },
  { id: 'queue', kind: 'context', title: 'Queues', text: 'A long queue usually means a popular stall. Join the end of the line; some stalls hand out numbers.' },
  { id: 'seats', kind: 'common', title: 'Seating', text: 'Seats are limited. Some stalls have a few stools or tables, and sharing a table with strangers is normal.' },
  { id: 'rubbish', kind: 'common', title: 'Rubbish', text: 'Public bins are rare. Return bowls and rubbish to the stall you bought from, or carry them until you find a bin.' },
  { id: 'diet', kind: 'context', title: 'Dietary needs', text: 'Stalls are small and often share oil, grills and utensils, so cross-contact with meat, seafood and allergens is likely. Show your dietary card and ask before you buy.' },
]
