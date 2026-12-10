import type { DigitalResource, ResourceCategory } from '../types/content'
import { LAST_LINK_CHECK } from './sources'

const v = LAST_LINK_CHECK

export const RESOURCE_CATEGORIES: { id: ResourceCategory; label: string }[] = [
  { id: 'emergency', label: 'Emergencies' },
  { id: 'university', label: 'University services' },
  { id: 'immigration', label: 'Immigration' },
  { id: 'government', label: 'Government services' },
  { id: 'transport', label: 'Transportation' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'communication', label: 'Communication' },
  { id: 'language', label: 'Language assistance' },
  { id: 'weather', label: 'Weather' },
  { id: 'safety', label: 'Safety' },
  { id: 'tourism', label: 'Tourism' },
  { id: 'shopping', label: 'Online shopping' },
  { id: 'waste', label: 'Waste collection' },
]

/**
 * `verified` is set only for links that responded successfully during the
 * last link check. `english` is set only where an English interface was
 * observed; leave undefined when unknown.
 */
export const RESOURCES: DigitalResource[] = [
  // Emergencies (links checked 2026-12-11)
  { id: 'police-110', name: 'Police: call 110', category: 'emergency', description: 'Taiwan’s police emergency number, run by the National Police Agency. Call 110 for crime, traffic accidents or when you feel unsafe.', whyUseful: 'Tell the operator where you are first. The agency’s English website has information on police services.', platforms: ['Web'], english: true, url: 'https://www.npa.gov.tw/en/', verified: '2026-12-11', call: '110' },
  { id: 'nfa', name: 'Fire and ambulance: call 119', category: 'emergency', description: 'Taiwan’s number for fire, ambulance and rescue, run by the National Fire Agency.', whyUseful: 'Call 119 for fires, medical emergencies and rescues. The agency’s website also covers fire safety and earthquake and typhoon preparedness.', platforms: ['Web'], english: true, url: 'https://www.nfa.gov.tw/eng/', verified: '2026-12-11', call: '119' },
  // University (NTUST)
  { id: 'ntust-website', name: 'NTUST official website', category: 'university', description: 'The university’s official English site with news, academic calendar and department links.', whyUseful: 'The authoritative starting point for anything about Taiwan Tech.', platforms: ['Web'], english: true, url: 'https://www.ntust.edu.tw/home.php?Lang=en', verified: v },
  { id: 'ntust-oia', name: 'NTUST Office of International Affairs', category: 'university', description: 'Support for international students: admission, arrival, residence, insurance and events.', whyUseful: 'Your first contact for visas, ARC, insurance and arrival questions at NTUST.', platforms: ['Web'], english: true, url: 'https://oia.ntust.edu.tw/index.php?Lang=en', verified: v },
  { id: 'ntust-portal', name: 'NTUST Student Information System', category: 'university', description: 'The campus information portal for course selection, grades and student records.', whyUseful: 'Where you select courses and check academic records.', platforms: ['Web'], url: 'https://i.ntust.edu.tw/', verified: v },
  { id: 'ntust-library', name: 'NTUST Library', category: 'university', description: 'Library catalogue, databases, study spaces and borrowing services.', whyUseful: 'Access e-journals and books for research, and book study rooms.', platforms: ['Web'], url: 'https://library.ntust.edu.tw/', verified: v },
  { id: 'ntust-moodle', name: 'NTUST Moodle', category: 'university', description: 'The learning management platform used by many NTUST courses.', whyUseful: 'Course materials, assignment submissions and announcements.', platforms: ['Web'], url: 'https://moodle2.ntust.edu.tw/', verified: v },
  { id: 'study-in-taiwan', name: 'Study in Taiwan', category: 'university', description: 'Ministry of Education portal for international students in Taiwan.', whyUseful: 'Official overview of studying, scholarships and living in Taiwan.', platforms: ['Web'], english: true, url: 'https://www.studyintaiwan.org/', verified: v },
  // Immigration
  { id: 'nia', name: 'National Immigration Agency', category: 'immigration', description: 'Residence permits (ARC), extensions and services for foreign residents.', whyUseful: 'The official source for ARC applications and residence rules.', platforms: ['Web'], english: true, url: 'https://www.immigration.gov.tw/5475/', verified: v },
  { id: 'boca', name: 'Bureau of Consular Affairs', category: 'immigration', description: 'Ministry of Foreign Affairs information on visas and entry.', whyUseful: 'Check the visa rules that apply to your nationality.', platforms: ['Web'], english: true, url: 'https://www.boca.gov.tw/mp-2.html', verified: v },
  { id: 'arrival-card', name: 'Online Arrival Card', category: 'immigration', description: 'Submit your arrival card online before landing.', whyUseful: 'Saves time at the immigration counter.', platforms: ['Web'], url: 'https://twac.immigration.gov.tw/', verified: v },
  // Government
  { id: 'nhi', name: 'National Health Insurance Administration', category: 'government', description: 'Information on Taiwan’s National Health Insurance for foreign residents.', whyUseful: 'Understand NHI eligibility and how to use your NHI card.', platforms: ['Web'], url: 'https://www.nhi.gov.tw/en/', verified: '2026-12-11' },
  { id: 'taiwan-gov', name: 'Taiwan.gov.tw', category: 'government', description: 'The Executive Yuan’s portal with general information about Taiwan.', whyUseful: 'Background on public holidays, government and society.', platforms: ['Web'], url: 'https://www.taiwan.gov.tw/', verified: v },
  // Transport
  { id: 'taipei-metro', name: 'Taipei Metro', category: 'transport', description: 'Maps, fares, rules and service updates for the Taipei MRT.', whyUseful: 'Plan metro trips and check service disruptions.', platforms: ['Web', 'iOS', 'Android'], english: true, url: 'https://english.metro.taipei/', verified: v },
  { id: 'tra', name: 'Taiwan Railway', category: 'transport', description: 'Timetables and tickets for conventional trains around Taiwan.', whyUseful: 'Book reserved seats for weekend trips.', platforms: ['Web', 'iOS', 'Android'], english: true, url: 'https://www.railway.gov.tw/tra-tip-web/tip?lang=EN_US', verified: v },
  { id: 'thsr', name: 'Taiwan High Speed Rail', category: 'transport', description: 'Timetables, fares and booking for the High Speed Rail.', whyUseful: 'Book fast trips along the west coast and check student discounts.', platforms: ['Web', 'iOS', 'Android'], english: true, url: 'https://en.thsrc.com.tw/', verified: v },
  { id: 'tymetro', name: 'Taoyuan Metro', category: 'transport', description: 'The Taoyuan Airport MRT linking the airport and Taipei Main Station.', whyUseful: 'Check airport train times and fares.', platforms: ['Web'], url: 'https://www.tymetro.com.tw/', verified: v },
  { id: 'easycard', name: 'EasyCard', category: 'transport', description: 'Official information about the EasyCard stored-value card.', whyUseful: 'Find where to buy and top up, and how to report a lost card.', platforms: ['Web', 'iOS', 'Android'], url: 'https://www.easycard.com.tw/en/', verified: v },
  { id: 'youbike', name: 'YouBike', category: 'transport', description: 'Public bike sharing: registration, station map and rental rules.', whyUseful: 'Register and find bikes near you.', platforms: ['Web', 'iOS', 'Android'], url: 'https://www.youbike.com.tw/region/main/', verified: v },
  { id: 'taipei-ebus', name: 'Taipei e-Bus', category: 'transport', description: 'Real-time bus arrival information for Taipei and New Taipei.', whyUseful: 'See when your bus will arrive.', platforms: ['Web'], url: 'https://ebus.gov.taipei/', verified: v },
  // Navigation
  { id: 'google-maps', name: 'Google Maps', category: 'navigation', description: 'Maps, public transport directions and place reviews.', whyUseful: 'Plan routes across MRT, buses and trains, and find restaurants.', platforms: ['Web', 'iOS', 'Android'], english: true, url: 'https://www.google.com/maps', verified: v },
  // Communication
  { id: 'line', name: 'LINE', category: 'communication', description: 'The most widely used messaging app in Taiwan.', whyUseful: 'Class groups, landlords, friends and many businesses communicate through LINE.', platforms: ['iOS', 'Android', 'Web'], english: true, url: 'https://line.me/', verified: v },
  // Language
  { id: 'google-translate', name: 'Google Translate', category: 'language', description: 'Text, voice and camera translation.', whyUseful: 'Translate menus, signs and labels with your camera.', platforms: ['Web', 'iOS', 'Android'], english: true, url: 'https://translate.google.com/', verified: v },
  { id: 'pleco', name: 'Pleco', category: 'language', description: 'A Chinese–English dictionary app with handwriting and camera lookup.', whyUseful: 'Look up characters you cannot type, and study vocabulary.', platforms: ['iOS', 'Android'], english: true, url: 'https://www.pleco.com/', verified: v },
  // Weather
  { id: 'cwa', name: 'Central Weather Administration', category: 'weather', description: 'Official forecasts, typhoon warnings and earthquake reports.', whyUseful: 'Check typhoon alerts and the weather before trips.', platforms: ['Web', 'iOS', 'Android'], english: true, url: 'https://www.cwa.gov.tw/eng/', verified: v },
  // Safety
  { id: 'nia-1990', name: 'Foreigners in Taiwan hotline (1990)', category: 'safety', description: 'National Immigration Agency notice about its multilingual information hotline for foreign residents, reached by dialling 1990 in Taiwan.', whyUseful: 'Ask questions about living in Taiwan in English and other languages. In an emergency call 110 (police) or 119 (fire and ambulance).', platforms: ['Web'], english: true, url: 'https://www.immigration.gov.tw/5475/5478/6928/6940/204896/204917/', verified: v },
  { id: 'cdc', name: 'Taiwan Centers for Disease Control', category: 'safety', description: 'Public health information, vaccinations and disease alerts.', whyUseful: 'Check health advisories such as dengue fever alerts in summer.', platforms: ['Web'], url: 'https://www.cdc.gov.tw/', verified: v },
  // Tourism
  { id: 'taiwan-tourism', name: 'Taiwan Tourism Administration', category: 'tourism', description: 'Official tourism information about destinations and events.', whyUseful: 'Plan weekend trips and discover festivals.', platforms: ['Web'], english: true, url: 'https://eng.taiwan.net.tw/', verified: v },
  { id: 'travel-taipei', name: 'Travel Taipei', category: 'tourism', description: 'The Taipei City Government’s travel website.', whyUseful: 'Find attractions, events and itineraries in Taipei.', platforms: ['Web'], url: 'https://www.travel.taipei/', verified: v },
  // Shopping
  { id: 'shopee', name: 'Shopee Taiwan', category: 'shopping', description: 'A large online marketplace with convenience-store pick-up.', whyUseful: 'Buy affordable room essentials and collect them at a nearby store.', platforms: ['Web', 'iOS', 'Android'], url: 'https://shopee.tw/', verified: v },
  { id: 'pchome', name: 'PChome 24h', category: 'shopping', description: 'An online retailer known for fast delivery.', whyUseful: 'Electronics and household items with quick delivery.', platforms: ['Web', 'iOS', 'Android'], url: 'https://24h.pchome.com.tw/', verified: v },
  // Waste
  { id: 'taipei-dep', name: 'Taipei Department of Environmental Protection', category: 'waste', description: 'Taipei’s rules on garbage bags, recycling and collection times.', whyUseful: 'Find out how and when to dispose of waste in Taipei.', platforms: ['Web'], url: 'https://www.dep.gov.taipei/', verified: v },
]
