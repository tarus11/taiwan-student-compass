/**
 * Shared content types. All site content lives in src/data as typed records
 * with stable string ids so that progress stored in localStorage keeps
 * pointing at the right item when content is edited.
 */

/** A reference to an external source used to back up factual content. */
export interface SourceLink {
  /** Organisation that publishes the source, e.g. "National Immigration Agency". */
  organisation: string
  url: string
  /** What the source covers. */
  description: string
  /**
   * ISO date (YYYY-MM-DD) on which the link was confirmed to resolve.
   * Omit if it has not been checked; the UI then labels it "verify".
   */
  verified?: string
}

export type ArrivalStageId = 'before' | 'airport' | 'first72' | 'week1' | 'month1'

export interface ArrivalStage {
  id: ArrivalStageId
  title: string
  summary: string
}

export interface ArrivalTask {
  id: string
  stage: ArrivalStageId
  title: string
  /** Actionable explanation shown when the task is expanded. */
  details: string
  steps?: string[]
  essential: boolean
  /** Flags guidance that depends on nationality, visa type or university. */
  varies?: string
  sources?: SourceLink[]
}

export type PhraseCategory =
  | 'greetings'
  | 'transport'
  | 'food'
  | 'shopping'
  | 'campus'
  | 'housing'
  | 'numbers'
  | 'help'

export interface Phrase {
  id: string
  category: PhraseCategory
  english: string
  chinese: string
  pinyin: string
  context: string
}

export type CharacterGroup = 'greetings' | 'signs' | 'places' | 'directions' | 'food' | 'money' | 'convenience' | 'everyday' | 'market-buying'

/** One entry in the character index: a single character and an everyday word that uses it. */
export interface HanziEntry {
  id: string
  char: string
  pinyin: string
  meaning: string
  /** Short label: where the character is usually seen, e.g. “Doors” or “Price tags”. */
  where: string
  /** Main category, shown on the card in mixed quizzes. */
  group: CharacterGroup
  /** Other categories whose filter, quiz and listening set also include this character. */
  also?: CharacterGroup[]
  word: string
  wordPinyin: string
  wordEnglish: string
}

export type TransportId = 'easycard' | 'mrt' | 'bus' | 'youbike' | 'tra' | 'hsr' | 'airport-mrt' | 'taxi'

export interface TransportGuide {
  id: TransportId
  name: string
  chinese: string
  summary: string
  whatItIs: string
  whenUseful: string
  access: string
  payment: string
  steps: string[]
  etiquette: string[]
  mistakes: string[]
  apps: string[]
  /** 1 (low) – 3 (high), used only by the comparison tool. */
  ratings: { cost: 1 | 2 | 3; speed: 1 | 2 | 3; range: 1 | 2 | 3; flexibility: 1 | 2 | 3 }
  bestFor: string[]
  sources: SourceLink[]
  /** Optional photo (path under public/, credited in imageCredits.ts). */
  image?: string
  imageAlt?: string
  /** CSS object-position for the wide desktop crop, e.g. 'center 80%'. Defaults to centre. */
  imagePosition?: string
  /** "Explained" section: how this option works and how it differs from its closest alternatives. */
  explainer: TransportExplainer
  /** Ways to pay, one entry per PaymentMethodId in PAYMENT_METHODS order. */
  payments: TransportPayment[]
  /** One-line advice on what to have with you. */
  carry: string
  /** Where the payment details were checked. */
  paymentSources: SourceLink[]
}

export type PaymentMethodId = 'cash' | 'transit-card' | 'bank-card' | 'mobile-app'
/** yes = accepted; some = only in some cases (see note); no = not accepted; check = not confirmed, check before you travel. */
export type PaymentStatus = 'yes' | 'some' | 'no' | 'check'
export interface TransportPayment {
  method: PaymentMethodId
  status: PaymentStatus
  note: string
}

export interface TransportExplainer {
  question: string
  intro: string
  /** Four short steps for the diagram (label ≈ 16 characters, sub ≈ 22 characters). */
  flow: { label: string; sub: string }[]
  /** Optional tags drawn above the first and last steps, e.g. GATE / EXIT 2. */
  startTag?: string
  endTag?: string
  /** First column is this option; values follow the column order. */
  table: { caption: string; columns: string[]; rows: { label: string; values: string[] }[] }
}

export type MealType = 'breakfast' | 'rice' | 'noodles' | 'dumplings' | 'bento' | 'street' | 'drinks' | 'dessert' | 'vegetarian'
export type Ingredient = 'pork' | 'beef' | 'chicken' | 'seafood' | 'egg' | 'dairy' | 'soy' | 'wheat' | 'peanut' | 'vegetables' | 'rice'
export type DietaryNote = 'often-vegetarian' | 'vegetarian-versions' | 'contains-meat' | 'contains-pork' | 'contains-seafood' | 'common-allergens' | 'can-be-spicy'

export interface FoodProfile {
  id: string
  english: string
  chinese: string
  pinyin: string
  meal: MealType
  description: string
  ingredients: Ingredient[]
  ingredientText: string
  dietary: DietaryNote[]
  /** Emoji-free illustration theme for the generated food tile. */
  tone: 'warm' | 'green' | 'cream' | 'deep'
  /** Optional photo of the dish (path under public/, credited in imageCredits.ts). Falls back to the tile. */
  image?: string
  imageAlt?: string
}

/** A short Mandarin line with Pinyin and an English meaning (ordering basics, sugar and ice levels). */
export interface MandarinLine {
  chinese: string
  pinyin: string
  english: string
}

export interface NightMarket {
  id: string
  name: string
  chinese: string
  pinyin: string
  city: string
  /** District and the streets or landmark it is around, from the official page. */
  area: string
  /** What the official page says it is known for. */
  knownFor: string
  /** Nearest MRT or railway station as stated on the official page. */
  gettingThere: string
  image: string
  imageAlt: string
  sources: SourceLink[]
}

/** A practical night-market tip, labelled like culture points. */
export interface NightMarketTip {
  id: string
  kind: 'common' | 'context'
  title: string
  text: string
}

export interface DietaryOption {
  id: string
  label: string
  chinese: string
  pinyin: string
  group: 'diet' | 'avoid' | 'allergy'
}

export type StoreCategory = 'convenience' | 'supermarket' | 'warehouse' | 'market' | 'personal-care' | 'international' | 'household'

export type ServiceId =
  | 'groceries'
  | 'ready-meals'
  | 'heat-meal'
  | 'printing'
  | 'parcels'
  | 'atm'
  | 'bills'
  | 'easycard'
  | 'personal-care'
  | 'kiosk'

export interface StoreProfile {
  id: string
  name: string
  chinese: string
  category: StoreCategory
  description: string
  services: ServiceId[]
  tips: string[]
  website?: SourceLink
  /** Optional storefront photo (path under public/, credited in imageCredits.ts). */
  image?: string
  /** Describes what the photo shows, e.g. which branch, for screen readers. */
  imageAlt?: string
}

export interface ServiceGuide {
  id: ServiceId
  title: string
  question: string
  storeCategories: StoreCategory[]
  providers: string[]
  steps: string[]
  phraseIds: string[]
  considerations: string[]
}

export interface CultureTopic {
  id: string
  title: string
  summary: string
  points: { kind: 'rule' | 'common' | 'context'; text: string }[]
  /** Optional photo of something to recognise (credited in imageCredits.ts). Only for topics with a concrete thing or place. */
  image?: string
  imageAlt?: string
  /** One line telling the reader what to notice in the photo. */
  imageCaption?: string
}

/** A festival or public holiday. Dates are rules, not fixed dates: lunar festivals move every year. */
export interface Holiday {
  id: string
  name: string
  chinese: string
  calendar: 'lunar' | 'solar'
  /** The date rule, e.g. "15th day of the 8th lunar month". */
  when: string
  /** yes = public day off by law; no = not a day off; varies = depends on the employer or institution. */
  dayOff: 'yes' | 'no' | 'varies'
  /** Customs, from official tourism pages where available. */
  customs: string
  /** Optional practical note for students. */
  tip?: string
  image: string
  imageAlt: string
  sources: SourceLink[]
}

export interface CultureScenario {
  id: string
  topic: string
  situation: string
  options: { id: string; text: string; feedback: string }[]
  /** id of the recommended option. */
  recommended: string
  context: string
}

export type Region = 'north' | 'central' | 'south' | 'east' | 'islands'
export type Interest = 'urban' | 'nature' | 'heritage' | 'weekend' | 'coast' | 'festivals'
export type TripLength = 'half-day' | 'day' | 'overnight' | 'multi-day'

export interface Destination {
  id: string
  name: string
  chinese: string
  region: Region
  area: string
  interests: Interest[]
  duration: TripLength
  description: string
  significance: string
  experiences: string[]
  transport: string
  considerations: string
  /** Approximate WGS84 coordinates, used for the SVG map and external map links. */
  coords: { lat: number; lon: number }
  image?: string
  official?: SourceLink
}

export type ResourceCategory =
  | 'emergency'
  | 'university'
  | 'immigration'
  | 'government'
  | 'transport'
  | 'navigation'
  | 'communication'
  | 'language'
  | 'weather'
  | 'safety'
  | 'tourism'
  | 'shopping'
  | 'waste'

export interface DigitalResource {
  id: string
  name: string
  category: ResourceCategory
  description: string
  whyUseful: string
  platforms: ('Web' | 'iOS' | 'Android')[]
  /** true = English interface confirmed, false = Chinese only, undefined = not verified. */
  english?: boolean
  url: string
  verified?: string
  /** Phone number shown as a “Call” button (emergency numbers only). */
  call?: string
}

export interface ImageCredit {
  file: string
  subject: string
  title: string
  author: string
  license: string
  licenseUrl: string
  source: string
}
