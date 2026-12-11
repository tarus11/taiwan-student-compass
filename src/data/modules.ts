/** Single source of truth for the eight learning modules and the main navigation. */
export type IconName =
  | 'ClipboardCheck'
  | 'Languages'
  | 'TrainFront'
  | 'UtensilsCrossed'
  | 'Store'
  | 'Landmark'
  | 'Mountain'
  | 'Smartphone'

export interface ModuleInfo {
  id: string
  path: string
  title: string
  subtitle: string
  blurb: string
  icon: IconName
  group: 'arrive' | 'live' | 'explore' | 'digital'
}

export const MODULES: ModuleInfo[] = [
  { id: 'arrival', path: '/arrive/checklist', title: 'Arrival Checklist', subtitle: 'Your step-by-step guide to arriving and settling into Taiwan.', blurb: 'Thirty practical tasks from packing to your first month, with progress you can save.', icon: 'ClipboardCheck', group: 'arrive' },
  { id: 'mandarin', path: '/arrive/mandarin', title: 'Mandarin Survival Kit', subtitle: 'Essential Mandarin for everyday student life.', blurb: 'Phrases with characters, Pinyin and audio — plus flashcards and a show-to-staff mode.', icon: 'Languages', group: 'arrive' },
  { id: 'transport', path: '/live/transport', title: 'Getting Around Taiwan', subtitle: 'Understand how Taiwan’s public transportation system works.', blurb: 'EasyCard, MRT, buses, YouBike and trains explained, with a trip recommender and comparison tool.', icon: 'TrainFront', group: 'live' },
  { id: 'food', path: '/live/food', title: 'Taiwanese Food', subtitle: 'Discover Taiwanese food and navigate dietary needs.', blurb: 'Know what you are ordering and show your dietary needs in Chinese.', icon: 'UtensilsCrossed', group: 'live' },
  { id: 'essentials', path: '/live/essentials', title: 'Everyday Essentials', subtitle: 'Convenience stores, supermarkets and everyday services.', blurb: 'Printing, parcels, top-ups and groceries — where to go and what to say.', icon: 'Store', group: 'live' },
  { id: 'culture', path: '/explore/culture', title: 'Understanding Taiwan', subtitle: 'Culture, customs and everyday expectations.', blurb: 'Everyday customs explained, then test yourself in the Taiwan Culture Challenge.', icon: 'Landmark', group: 'explore' },
  { id: 'discover', path: '/explore/discover', title: 'Discover Taiwan', subtitle: 'Beyond the classroom.', blurb: 'Twenty-nine destinations to save, plan and tick off across the island.', icon: 'Mountain', group: 'explore' },
  { id: 'resources', path: '/digital-lifelines', title: 'Digital Lifelines', subtitle: 'Essential websites, applications and online services.', blurb: 'A checked directory of official sites and apps students actually use.', icon: 'Smartphone', group: 'digital' },
]

export const moduleById = (id: string) => MODULES.find((m) => m.id === id)!

export interface NavItem {
  label: string
  path: string
  children?: { label: string; path: string }[]
}

export const NAV: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Arrive', path: '/arrive', children: MODULES.filter((m) => m.group === 'arrive').map((m) => ({ label: m.title, path: m.path })) },
  { label: 'Living', path: '/live', children: MODULES.filter((m) => m.group === 'live').map((m) => ({ label: m.title, path: m.path })) },
  { label: 'Explore', path: '/explore', children: MODULES.filter((m) => m.group === 'explore').map((m) => ({ label: m.title, path: m.path })) },
  { label: 'Digital Lifelines', path: '/digital-lifelines' },
  { label: 'My Compass', path: '/my-compass' },
]

export const GROUPS = {
  arrive: { title: 'Arrive', intro: 'Prepare, land and settle in with confidence.' },
  live: { title: 'Living', intro: 'Get around, eat well and handle everyday errands.' },
  explore: { title: 'Explore', intro: 'Understand local culture and discover the island.' },
  digital: { title: 'Digital Lifelines', intro: 'The websites and apps that keep student life running.' },
} as const
