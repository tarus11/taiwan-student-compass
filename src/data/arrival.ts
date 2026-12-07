import type { ArrivalStage, ArrivalTask } from '../types/content'
import { SOURCES } from './sources'

export const ARRIVAL_STAGES: ArrivalStage[] = [
  { id: 'before', title: 'Before departure', summary: 'Documents, money and plans to sort out at home.' },
  { id: 'airport', title: 'Airport arrival', summary: 'From the plane to the road into the city.' },
  { id: 'first72', title: 'First 72 hours', summary: 'Settle in, get connected and stock up.' },
  { id: 'week1', title: 'First week', summary: 'Register, get your student accounts and learn the campus.' },
  { id: 'month1', title: 'First month', summary: 'Residence, banking, insurance and finding your rhythm.' },
]

export const ARRIVAL_TASKS: ArrivalTask[] = [
  // ── Before departure ──────────────────────────────────────────────
  {
    id: 'passport-validity',
    stage: 'before',
    title: 'Check your passport and admission documents',
    details:
      'Make sure your passport is valid for your whole planned stay (many visa rules expect extra months of validity). Keep your admission letter, passport and visa together in your hand luggage, and store scans in a secure place you can reach offline.',
    steps: ['Check the passport expiry date.', 'Print the admission letter and any scholarship letter.', 'Save scans of every document to your phone and a secure cloud folder.'],
    essential: true,
    sources: [SOURCES.boca],
  },
  {
    id: 'visa-check',
    stage: 'before',
    title: 'Confirm which visa or entry route applies to you',
    details:
      'Degree students usually need a resident visa, but the correct route depends on your nationality, programme length and where you apply. Some students enter visa-free or on a visitor visa and convert later — only do this if the official rules for your nationality allow it.',
    steps: ['Read the visa rules for your nationality on the Bureau of Consular Affairs site.', 'Ask your university international office which visa they expect you to hold.', 'Apply early: processing times vary by mission.'],
    essential: true,
    varies: 'Visa type and requirements depend on your nationality and programme. Always follow the official rules for your case.',
    sources: [SOURCES.boca, SOURCES.ntustOia],
  },
  {
    id: 'accommodation',
    stage: 'before',
    title: 'Arrange your first accommodation',
    details:
      'Confirm a dormitory place or book somewhere to stay for your first nights. If renting privately, never pay a deposit for a flat you have not seen or verified, and ask what utilities are included.',
    steps: ['Check dormitory application deadlines with your university.', 'Save the address in Chinese characters to show a taxi driver.', 'Note the check-in time and who to contact if you arrive late.'],
    essential: true,
    varies: 'Dormitory availability and rules are set by each university.',
    sources: [SOURCES.ntustOia],
  },
  {
    id: 'money',
    stage: 'before',
    title: 'Prepare money for your first weeks',
    details:
      'Bring a mix of payment options: a debit or credit card that works abroad, and some cash. Many small shops, night-market stalls and some university offices prefer cash (New Taiwan Dollars, NT$).',
    steps: ['Tell your bank you will be using your card in Taiwan.', 'Check your card’s foreign withdrawal fees.', 'Budget for deposits, fees and the weeks before your first allowance arrives.'],
    essential: true,
  },
  {
    id: 'scholarship-docs',
    stage: 'before',
    title: 'Organise scholarship paperwork',
    details:
      'If you hold a scholarship, keep the award letter and its conditions handy. Scholarships often require registration steps or reports soon after arrival.',
    essential: false,
    varies: 'Only applies if you have a scholarship; conditions differ by scholarship.',
  },
  {
    id: 'flight-plan',
    stage: 'before',
    title: 'Book your flight and plan your arrival time',
    details:
      'Most international students arrive at Taiwan Taoyuan International Airport (TPE). Arriving during the day makes it easier to reach campus by public transport and to check in.',
    steps: ['Check whether your accommodation accepts late arrivals.', 'Look up how to get from the airport to your address.', 'Share your flight details with someone you trust.'],
    essential: true,
    sources: [SOURCES.airport],
  },
  {
    id: 'packing',
    stage: 'before',
    title: 'Pack the essentials',
    details:
      'Pack prescription medicine in its original packaging with a doctor’s note, adapters (Taiwan uses Type A/B plugs), an umbrella or rain jacket, and a few passport-size photos for applications.',
    steps: ['Check customs rules for medicines you carry.', 'Bring several passport-size photos.', 'Pack light clothes plus one warm layer for winter or air-conditioned rooms.'],
    essential: false,
  },
  {
    id: 'university-contacts',
    stage: 'before',
    title: 'Save your university contacts offline',
    details:
      'Save the international office contact details, your department office, and your accommodation’s address and phone number somewhere you can open without internet.',
    essential: true,
    sources: [SOURCES.ntustOia],
  },
  // ── Airport arrival ──────────────────────────────────────────────
  {
    id: 'immigration',
    stage: 'airport',
    title: 'Go through immigration',
    details:
      'Have your passport, visa (if required) and admission letter ready. Fill in the arrival card — this can be done online before you fly.',
    steps: ['Complete the online arrival card if available to you.', 'Queue in the lane for foreign passport holders.', 'Keep your accommodation address ready in case an officer asks.'],
    essential: true,
    sources: [SOURCES.niaArrivalCard, SOURCES.nia],
  },
  {
    id: 'baggage',
    stage: 'airport',
    title: 'Collect your baggage and clear customs',
    details:
      'Collect checked bags from the carousel shown on the screens, then walk through customs. Use the red channel if you have items to declare.',
    essential: true,
    sources: [SOURCES.airport],
  },
  {
    id: 'currency',
    stage: 'airport',
    title: 'Get some New Taiwan Dollars',
    details:
      'Airport banks and ATMs are available in the arrivals halls. Withdraw or exchange enough cash for transport, a SIM card and your first meals.',
    essential: true,
  },
  {
    id: 'connectivity',
    stage: 'airport',
    title: 'Get mobile data',
    details:
      'Telecom counters in the arrivals hall sell prepaid SIM cards and eSIM data plans for visitors. You will need your passport. A data connection makes maps, translation and messaging much easier from day one.',
    essential: false,
  },
  {
    id: 'airport-transport',
    stage: 'airport',
    title: 'Travel from the airport to campus',
    details:
      'Options include the Taoyuan Airport MRT to Taipei Main Station, airport buses, and taxis from the official taxi queue. With heavy luggage at night, a taxi may be the easiest choice.',
    steps: ['Decide your route before landing.', 'Follow airport signs to the MRT, bus or taxi area.', 'Show your destination in Chinese characters if taking a taxi.'],
    essential: true,
    sources: [SOURCES.airport, SOURCES.tymetro],
  },
  // ── First 72 hours ───────────────────────────────────────────────
  {
    id: 'check-in',
    stage: 'first72',
    title: 'Check in to your accommodation',
    details:
      'Bring your passport and admission documents. Ask about rules for guests, quiet hours, laundry, and how rubbish and recycling are handled in the building.',
    essential: true,
  },
  {
    id: 'easycard',
    stage: 'first72',
    title: 'Get an EasyCard',
    details:
      'An EasyCard (悠遊卡) is a stored-value card for the MRT, buses, YouBike, Taiwan Railway and many convenience-store purchases. Buy one at MRT stations or convenience stores and top it up with cash.',
    steps: ['Buy a card at an MRT station or convenience store.', 'Top up at a station machine or store counter.', 'Tap on and off when you travel.'],
    essential: true,
    sources: [SOURCES.easycard],
  },
  {
    id: 'sim-setup',
    stage: 'first72',
    title: 'Set up a longer-term phone plan',
    details:
      'Visitor SIMs are short-term. Once you have the documents a telecom shop asks for, you can move to a monthly or longer prepaid plan. Many services in Taiwan send verification codes by SMS, so a local number helps.',
    essential: false,
    varies: 'Telecom shops set their own document requirements for foreign customers.',
  },
  {
    id: 'essential-shopping',
    stage: 'first72',
    title: 'Buy everyday essentials',
    details:
      'Convenience stores and supermarkets sell toiletries, snacks, drinking water and basic household items. Look for bedding and household shops if your room is unfurnished.',
    essential: false,
  },
  {
    id: 'find-campus',
    stage: 'first72',
    title: 'Find the campus and nearby services',
    details:
      'Walk the route from your accommodation to campus. Note the nearest MRT station, bus stops, convenience store, clinic and the international office.',
    essential: true,
  },
  // ── First week ──────────────────────────────────────────────────
  {
    id: 'registration',
    stage: 'week1',
    title: 'Complete university registration',
    details:
      'Follow your university’s registration steps — usually confirming enrolment, submitting documents and paying fees. Bring originals and copies of the documents your university lists.',
    essential: true,
    varies: 'Registration steps and dates are set by your university.',
    sources: [SOURCES.ntustOia],
  },
  {
    id: 'student-id',
    stage: 'week1',
    title: 'Collect your student ID card',
    details:
      'Your student ID is used for library access, building entry and often student discounts. Ask the international office or registration desk where to collect it.',
    essential: true,
  },
  {
    id: 'student-email',
    stage: 'week1',
    title: 'Activate your university email and portal accounts',
    details:
      'Course announcements, scholarship notices and official messages arrive by university email and the student portal. Activate your accounts and check them daily.',
    essential: true,
    sources: [SOURCES.ntust],
  },
  {
    id: 'campus-wifi',
    stage: 'week1',
    title: 'Connect to campus Wi-Fi',
    details: 'Campus Wi-Fi usually uses your university account. Ask the computer centre for setup instructions if you cannot connect.',
    essential: false,
  },
  {
    id: 'orientation',
    stage: 'week1',
    title: 'Attend orientation',
    details:
      'Orientation explains academic rules, residence permits, insurance and campus life. It is also the easiest place to meet other new students.',
    essential: true,
    sources: [SOURCES.ntustOia],
  },
  {
    id: 'campus-facilities',
    stage: 'week1',
    title: 'Learn the campus facilities',
    details:
      'Locate the library, health centre, sports facilities, canteens, printing points and your department office. Note their opening hours.',
    essential: false,
  },
  {
    id: 'waste',
    stage: 'week1',
    title: 'Learn how rubbish and recycling work',
    details:
      'Many Taiwanese cities do not have public bins on every street. Households sort general waste, recycling and food waste, and in many areas hand rubbish directly to collection trucks at set times. Taipei requires general waste to go in official city garbage bags.',
    steps: ['Ask your building manager how waste is collected.', 'Learn which items are recyclable locally.', 'In Taipei, buy official garbage bags from convenience stores or supermarkets.'],
    essential: true,
    varies: 'Rules differ by city and building.',
    sources: [SOURCES.taipeiDep],
  },
  // ── First month ─────────────────────────────────────────────────
  {
    id: 'residence-permit',
    stage: 'month1',
    title: 'Apply for your Alien Resident Certificate (ARC), if required',
    details:
      'Students who stay long-term on a resident visa usually need an Alien Resident Certificate (ARC) from the National Immigration Agency. There is a deadline counted from your arrival or visa date — university and official sources state different periods, so confirm yours with the NIA or your international office as soon as you arrive and do not leave it to the end of the month.',
    steps: ['Ask your international office which documents and deadline apply to you.', 'Apply through the NIA (online or in person, as instructed).', 'Keep the ARC with you once issued; you need it for banking, phones and insurance.'],
    essential: true,
    varies: 'Depends on your visa type and nationality. Students who entered on other visas may need a different process.',
    sources: [SOURCES.nia, SOURCES.ntustOia],
  },
  {
    id: 'bank-account',
    stage: 'month1',
    title: 'Open a local bank account',
    details:
      'A local account makes it easier to receive scholarships, pay rent and use mobile payments. Banks usually ask for your passport and ARC; some ask for a student ID or a local phone number. Your university may recommend a bank branch near campus.',
    essential: false,
    varies: 'Each bank sets its own requirements for foreign customers.',
  },
  {
    id: 'health-insurance',
    stage: 'month1',
    title: 'Confirm your health insurance',
    details:
      'Foreign students with an ARC generally join Taiwan’s National Health Insurance (NHI) after a qualifying period of residence (commonly six months). Until then you need other cover, such as your university’s student insurance or private insurance. Ask your international office how this works for you.',
    essential: true,
    varies: 'Eligibility rules can change and depend on your residence status and travel abroad.',
    sources: [SOURCES.studyInTaiwan, SOURCES.nhi, SOURCES.ntustOia],
  },
  {
    id: 'academic-adjustment',
    stage: 'month1',
    title: 'Settle into your studies',
    details:
      'Meet your advisor, confirm course selection deadlines and learn how your courses use the learning platform. Ask about academic writing or Mandarin courses if you want support.',
    essential: true,
  },
  {
    id: 'neighbourhood',
    stage: 'month1',
    title: 'Explore your neighbourhood',
    details:
      'Find a favourite breakfast shop, the nearest traditional market, a clinic, a pharmacy and a quiet place to study. Small routines make a new city feel like home.',
    essential: false,
  },
]
