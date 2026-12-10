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
  nhi: { organisation: 'National Health Insurance Administration', url: 'https://www.nhi.gov.tw/en/', description: 'National Health Insurance eligibility and enrolment for foreign residents.', verified: '2026-12-11' },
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
  // Payment sources, checked on 2026-12-09.
  metroBankCard: { organisation: 'Taipei Rapid Transit Corporation', url: 'https://english.metro.taipei/News_Content.aspx?n=034BD8E0AB821D47&sms=5B794C46F3CDE718&s=19CEC09373C12170', description: 'FAQ: which bank cards and phone wallets work at Taipei Metro gates.', verified: '2026-12-09' },
  taipeiQrPayment: { organisation: 'Taipei Times (news report, 31 Dec 2025)', url: 'https://www.taipeitimes.com/News/taiwan/archives/2025/12/31/2003849799', description: 'Taipei and New Taipei add transport QR-code payment on buses and the MRT; buses do not take bank cards or phone wallets.', verified: '2026-12-09' },
  thsrTicketMachine: { organisation: 'Taiwan High Speed Rail Corporation', url: 'https://en.thsrc.com.tw/ArticleContent/80b78cc8-1d34-43b1-8b74-67fa01e70086', description: 'Ticket vending machines: cash, credit and debit cards, and phone wallets.', verified: '2026-12-09' },
  youbikeRate: { organisation: 'YouBike', url: 'https://en.youbike.com.tw/region/taipei/rate/', description: 'Taipei fees page: one-time rentals are paid by credit card only, with a refundable deposit.', verified: '2026-12-09' },
  traPayments: { organisation: 'Focus Taiwan (CNA news report, 8 Sep 2026)', url: 'https://focustaiwan.tw/society/202609080022', description: 'Taiwan Railway accepts cards and mobile payment for fare adjustments at stations and on board.', verified: '2026-12-09' },
  taiwanBus: { organisation: 'Ministry of Transportation — Taiwan Bus', url: 'https://www.taiwanbus.tw/', description: 'Intercity and highway bus information across Taiwan.', verified: v },
  taipeiDep: { organisation: 'Taipei City Department of Environmental Protection', url: 'https://www.dep.gov.taipei/', description: 'Waste collection, recycling and per-bag garbage fee rules in Taipei.', verified: v },
  cwa: { organisation: 'Central Weather Administration', url: 'https://www.cwa.gov.tw/eng/', description: 'Official forecasts, typhoon and earthquake information.', verified: v },
  tourism: { organisation: 'Taiwan Tourism Administration', url: 'https://eng.taiwan.net.tw/', description: 'Official tourism information for destinations and festivals.', verified: v },
  travelTaipei: { organisation: 'Taipei City Government — Travel Taipei', url: 'https://www.travel.taipei/', description: 'Official Taipei travel information.', verified: v },
  moe: { organisation: 'Ministry of Education', url: 'https://www.moe.gov.tw/', description: 'Education policy and international student regulations.', verified: v },
  // Night markets (links confirmed to respond on 2026-12-09).
  tourismSnacks: { organisation: 'Taiwan Tourism Administration', url: 'https://eng.taiwan.net.tw/m1.aspx?sNo=0024013', description: 'Taiwan snacks and the night markets where they are sold.', verified: '2026-12-09' },
  shilinNightMarket: { organisation: 'Taiwan Tourism Administration', url: 'https://eng.taiwan.net.tw/m1.aspx?sNo=0002016&id=154', description: 'Shilin Night Market: location and nearest MRT station.', verified: '2026-12-09' },
  raoheNightMarket: { organisation: 'Taiwan Tourism Administration', url: 'https://eng.taiwan.net.tw/m1.aspx?sNo=0002016&id=R177', description: 'Raohe Street Tourist Night Market: location and nearest stations.', verified: '2026-12-09' },
  miaokouTourism: { organisation: 'Taiwan Tourism Administration', url: 'https://eng.taiwan.net.tw/m1.aspx?sNo=0002016&id=298', description: 'Keelung Miaokou snacks: location and well-known dishes.', verified: '2026-12-09' },
  miaokouKeelung: { organisation: 'Keelung City Government — Travel Keelung', url: 'https://travel.klcg.gov.tw/en/TourContent.aspx?n=8519&s=786', description: 'Keelung Miaokou Night Market: walking route from Keelung Station.', verified: '2026-12-09' },
  fengjiaNightMarket: { organisation: 'Taiwan Tourism Administration', url: 'https://eng.taiwan.net.tw/m1.aspx?sNo=0002016&id=5424', description: 'Fengjia Night Market: location and what it is known for.', verified: '2026-12-09' },
  tainanNightMarkets: { organisation: 'Tainan City Government — Travel Tainan', url: 'https://www.twtainan.net/en/statics/night-market/', description: 'Tainan night markets, including Garden Night Market, and the days each one opens.', verified: '2026-12-09' },
  liuheNightMarket: { organisation: 'Taiwan Tourism Administration', url: 'https://eng.taiwan.net.tw/m1.aspx?sNo=0002016&id=2245', description: 'Liuhe Tourist Night Market: location, stalls and nearest stations.', verified: '2026-12-09' },
  // Festivals and public holidays (links confirmed to respond on 2026-12-09).
  dgpaHolidays: { organisation: 'Directorate-General of Personnel Administration', url: 'https://www.dgpa.gov.tw/information?uid=30&pid=12982', description: 'Official government office calendar notice, quoting the holiday rules of the Act on Commemorative Days and Festivals (in Chinese).', verified: '2026-12-09' },
  tourismFestivals: { organisation: 'Taiwan Tourism Administration', url: 'https://eng.taiwan.net.tw/m1.aspx?sNo=0002020', description: 'Traditional festivals in Taiwan and their customs.', verified: '2026-12-09' },
} satisfies Record<string, SourceLink>
