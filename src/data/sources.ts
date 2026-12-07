import type { SourceLink } from '../types/content'

/**
 * Date on which the links marked `verified` below were confirmed to respond
 * (HTTP 200 after redirects) during content preparation. Re-check links and
 * update this date — and CONTENT_REVIEW.md — whenever content is reviewed.
 */
export const LAST_LINK_CHECK = '2026-12-07'

const v = LAST_LINK_CHECK

/** Central registry of official sources referenced across modules. */
export const SOURCES = {
  nia: { organisation: 'National Immigration Agency (NIA)', url: 'https://www.immigration.gov.tw/5475/', description: 'Official English site: residence permits (ARC), entry rules and foreign resident services.', verified: v },
  niaArrivalCard: { organisation: 'National Immigration Agency (NIA)', url: 'https://twac.immigration.gov.tw/', description: 'Online arrival card for travellers entering Taiwan.', verified: v },
  niaHotline: { organisation: 'National Immigration Agency (NIA)', url: 'https://www.immigration.gov.tw/5475/5478/6928/6940/204896/204917/', description: 'Notice that the Foreigners in Taiwan hotline moved to the short number 1990.', verified: v },
  boca: { organisation: 'Bureau of Consular Affairs, MOFA', url: 'https://www.boca.gov.tw/mp-2.html', description: 'Official visa types, eligibility and application rules by nationality.', verified: v },
  studyInTaiwan: { organisation: 'Study in Taiwan (Ministry of Education)', url: 'https://www.studyintaiwan.org/', description: 'Government portal for international students, including living and insurance information.', verified: v },
  nhi: { organisation: 'National Health Insurance Administration', url: 'https://www.nhi.gov.tw/en/', description: 'National Health Insurance eligibility and enrolment for foreign residents.' },
  ntust: { organisation: 'National Taiwan University of Science and Technology', url: 'https://www.ntust.edu.tw/home.php?Lang=en', description: 'Official NTUST English website.', verified: v },
  ntustOia: { organisation: 'NTUST Office of International Affairs', url: 'https://oia.ntust.edu.tw/index.php?Lang=en', description: 'Admission, arrival, residence and insurance guidance for NTUST international students.', verified: v },
  airport: { organisation: 'Taoyuan International Airport', url: 'https://www.taoyuan-airport.com/english', description: 'Official airport information: terminals, transport and services.', verified: v },
  tymetro: { organisation: 'Taoyuan Metro Corporation', url: 'https://www.tymetro.com.tw/', description: 'Taoyuan Airport MRT routes, timetables and fares.', verified: v },
  metroTaipei: { organisation: 'Taipei Rapid Transit Corporation', url: 'https://english.metro.taipei/', description: 'Taipei Metro maps, fares, rules and service updates.', verified: v },
  easycard: { organisation: 'EasyCard Corporation', url: 'https://www.easycard.com.tw/en/', description: 'Where to buy, top up and use EasyCard.', verified: v },
  youbike: { organisation: 'YouBike', url: 'https://www.youbike.com.tw/region/main/', description: 'YouBike registration, rental rules and station map.', verified: v },
  tra: { organisation: 'Taiwan Railway Corporation', url: 'https://www.railway.gov.tw/tra-tip-web/tip?lang=EN_US', description: 'Taiwan Railway timetables, tickets and fares.', verified: v },
  thsr: { organisation: 'Taiwan High Speed Rail Corporation', url: 'https://en.thsrc.com.tw/', description: 'High Speed Rail timetables, tickets, fares and student discounts.', verified: v },
  taipeiBus: { organisation: 'Taipei City Government — Taipei e-Bus', url: 'https://ebus.gov.taipei/', description: 'Real-time Taipei and New Taipei bus routes and arrival estimates.', verified: v },
  taiwanBus: { organisation: 'Ministry of Transportation — Taiwan Bus', url: 'https://www.taiwanbus.tw/', description: 'Intercity and highway bus information across Taiwan.', verified: v },
  taipeiDep: { organisation: 'Taipei City Department of Environmental Protection', url: 'https://www.dep.gov.taipei/', description: 'Waste collection, recycling and per-bag garbage fee rules in Taipei.', verified: v },
  cwa: { organisation: 'Central Weather Administration', url: 'https://www.cwa.gov.tw/eng/', description: 'Official forecasts, typhoon and earthquake information.', verified: v },
  tourism: { organisation: 'Taiwan Tourism Administration', url: 'https://eng.taiwan.net.tw/', description: 'Official tourism information for destinations and festivals.', verified: v },
  travelTaipei: { organisation: 'Taipei City Government — Travel Taipei', url: 'https://www.travel.taipei/', description: 'Official Taipei travel information.', verified: v },
  moe: { organisation: 'Ministry of Education', url: 'https://www.moe.gov.tw/', description: 'Education policy and international student regulations.', verified: v },
} satisfies Record<string, SourceLink>
