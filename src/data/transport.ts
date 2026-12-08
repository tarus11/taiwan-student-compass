import type { PaymentMethodId, PaymentStatus, TransportExplainer, TransportGuide, TransportId, TransportPayment } from '../types/content'
import { SOURCES } from './sources'

/**
 * General, non-live descriptions of Taiwan's transport systems. Fares,
 * timetables and routes change, so this module never states prices or
 * exact durations — it links to official operators instead.
 */
/** The four ways to pay shown for every transport option, in display order. */
export const PAYMENT_METHODS: {
  id: PaymentMethodId
  label: string
  short: string
}[] = [
  { id: 'cash', label: 'Cash', short: 'Cash' },
  {
    id: 'transit-card',
    label: 'EasyCard / iPASS (tap card)',
    short: 'EasyCard / iPASS',
  },
  {
    id: 'bank-card',
    label: 'Bank card or phone wallet (Visa, Mastercard, Apple Pay, Google Pay…)',
    short: 'Bank card / phone',
  },
  {
    id: 'mobile-app',
    label: 'Payment apps and QR codes',
    short: 'Payment apps',
  },
]

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  yes: 'Yes',
  some: 'Sometimes',
  no: 'No',
  check: 'Check first',
}

const pay = (cash: [PaymentStatus, string], card: [PaymentStatus, string], bank: [PaymentStatus, string], app: [PaymentStatus, string]): TransportPayment[] => [
  { method: 'cash', status: cash[0], note: cash[1] },
  { method: 'transit-card', status: card[0], note: card[1] },
  { method: 'bank-card', status: bank[0], note: bank[1] },
  { method: 'mobile-app', status: app[0], note: app[1] },
]

/** The three rail systems compared; each rail explainer shows its own system first. */
const RAIL_COLUMNS = {
  mrt: 'MRT 捷運',
  tra: 'Taiwan Railway 台鐵',
  hsr: 'High Speed Rail 高鐵',
} as const
const RAIL_ROWS: {
  label: string
  values: Record<keyof typeof RAIL_COLUMNS, string>
}[] = [
  {
    label: 'Best for',
    values: {
      mrt: 'Trips within a city',
      tra: 'Town-to-town trips, including the east coast',
      hsr: 'Fast trips between major west-coast cities',
    },
  },
  {
    label: 'Stations',
    values: {
      mrt: 'Many, close together',
      tra: 'Usually in town centres',
      hsr: 'Few; some outside city centres',
    },
  },
  {
    label: 'Tickets',
    values: {
      mrt: 'Tap EasyCard; no booking',
      tra: 'EasyCard on local trains; book express seats',
      hsr: 'Book seats or use non-reserved cars',
    },
  },
  {
    label: 'Typical cost',
    values: { mrt: 'Lowest', tra: 'Moderate', hsr: 'Highest' },
  },
]
function railTable(order: (keyof typeof RAIL_COLUMNS)[]): TransportExplainer['table'] {
  return {
    caption: 'Differences between the MRT, Taiwan Railway and High Speed Rail',
    columns: order.map((k) => RAIL_COLUMNS[k]),
    rows: RAIL_ROWS.map((r) => ({
      label: r.label,
      values: order.map((k) => r.values[k]),
    })),
  }
}

/**
 * The guides themselves.
 */
export const TRANSPORT_GUIDES: TransportGuide[] = [
  {
    id: 'easycard',
    image: 'images/transport/easycard.webp',
    imageAlt: 'EasyCard (悠遊卡) add-value machines in Taipei Main Station MRT',
    imagePosition: 'center 15%',
    name: 'EasyCard & stored-value cards',
    chinese: '悠遊卡',
    summary: 'One tap card for metro, buses, bikes, trains and small purchases.',
    whatItIs:
      'EasyCard is a contactless stored-value card. You load money onto it and tap it on readers. iPASS (一卡通) is a similar card that is widely accepted too — especially in southern Taiwan.',
    whenUseful: 'Every day: MRT, city buses, YouBike, many Taiwan Railway trains, convenience stores and some shops.',
    access: 'Buy one at MRT station service counters or vending machines and at convenience stores.',
    payment: 'Top up with cash at MRT machines and convenience-store counters. Some cards can be linked to auto top-up; check the official site.',
    steps: [
      'Buy a card at an MRT station or convenience store.',
      'Add value with cash at a machine or store counter.',
      'Tap the card on the reader when entering and leaving the MRT, and when boarding (and often leaving) buses.',
      'Check your balance on station machines or the receipt after topping up.',
    ],
    etiquette: ['Have the card ready before you reach the gate so you do not block the queue.'],
    mistakes: ['Forgetting to tap out at the end of a bus or train journey.', 'Letting the balance run low before boarding a bus.', 'Assuming every taxi or shop accepts it — many do, but not all.'],
    apps: ['EasyCard official app (balance and card services)'],
    ratings: { cost: 1, speed: 3, range: 3, flexibility: 3 },
    bestFor: ['Everyday payments', 'Combining several transport modes'],
    sources: [SOURCES.easycard],
    payments: pay(
      ['yes', 'Buy and top up with cash at MRT machines and convenience-store counters.'],
      ['yes', 'This is the card itself. iPASS works the same way and is widely accepted too.'],
      ['some', 'Top-ups are usually cash only. Some EasyCard co-branded bank cards top up automatically — check the official site.'],
      ['check', 'EasyCard offers phone-based services, but what visitors can use varies. Check the official site.'],
    ),
    carry: 'Get one on day one and keep cash for top-ups — most machines and counters take cash only.',
    paymentSources: [SOURCES.easycard],
    explainer: {
      question: 'How does an EasyCard work?',
      intro: 'One card, topped up with cash, pays for most everyday travel. You tap it on a reader each time you ride, so you never need to buy single tickets.',
      flow: [
        { label: 'Buy a card', sub: 'MRT station or store' },
        { label: 'Top up', sub: 'Cash, machine or till' },
        { label: 'Tap to ride', sub: 'MRT, bus, bike, train' },
        { label: 'Check balance', sub: 'Machine or receipt' },
      ],
      table: {
        caption: 'Differences between EasyCard, iPASS and single tickets',
        columns: ['EasyCard 悠遊卡', 'iPASS 一卡通', 'Single tickets & tokens'],
        rows: [
          {
            label: 'What it is',
            values: ['Stored-value tap card', 'A similar stored-value tap card', 'One ride, bought each time'],
          },
          {
            label: 'Where it is common',
            values: ['Across Taiwan; very common in Taipei', 'Widely accepted; especially common in the south', 'MRT and Taiwan Railway stations'],
          },
          {
            label: 'Also pays for',
            values: ['Buses, YouBike, convenience stores', 'Buses, YouBike, convenience stores', 'Only that ride'],
          },
          {
            label: 'Best for',
            values: ['Daily travel and small purchases', 'Daily travel, especially in southern Taiwan', 'One or two trips only'],
          },
        ],
      },
    },
  },
  {
    id: 'mrt',
    image: 'images/transport/mrt.webp',
    imageAlt: 'A row of Taipei Metro fare gates with card readers',
    name: 'MRT (metro)',
    chinese: '捷運',
    summary: 'Fast, frequent and easy to navigate in Taipei, New Taipei, Taoyuan, Taichung and Kaohsiung.',
    whatItIs: 'The MRT (Mass Rapid Transit) is the metro system. Each line has a colour and a name; stations have bilingual signs and numbered codes.',
    whenUseful: 'For most trips inside a metropolitan area, especially at busy times when roads are congested.',
    access: 'Enter at any station. Gates accept EasyCard, iPASS and single-journey tokens from machines.',
    payment: 'Fares depend on distance. Tap your card at the entry and exit gates. Tokens can be bought from station machines.',
    steps: [
      'Find your destination station and line colour on the map.',
      'Tap your EasyCard at the gate (or buy a token).',
      'Follow signs for your line and the direction (the final station on that line).',
      'Transfer at stations where lines meet by following coloured signs.',
      'Tap out at the exit gate and use the exit number nearest your destination.',
    ],
    etiquette: [
      'Let passengers off before boarding.',
      'Eating and drinking — including water and chewing gum — is not allowed inside the paid area and trains in Taipei.',
      'Priority seats are for older people, pregnant passengers, people with disabilities and people with small children.',
      'Stand on the right on escalators if your city follows this custom, and keep voices low.',
    ],
    mistakes: ['Drinking water on the platform (it is in the paid area).', 'Following the line colour but in the wrong direction.', 'Leaving by the wrong exit and walking far above ground.'],
    apps: ['Taipei Metro Go (official app)', 'Google Maps for route planning'],
    ratings: { cost: 1, speed: 3, range: 2, flexibility: 2 },
    bestFor: ['Commuting in a city', 'Avoiding traffic'],
    sources: [SOURCES.metroTaipei],
    payments: pay(
      ['yes', 'Buy a single-journey token from station machines.'],
      ['yes', 'Tap EasyCard, iPASS or icash at the gate — the usual choice for students.'],
      [
        'yes',
        'Taipei Metro gates accept contactless Visa, Mastercard, JCB, UnionPay, Diners Club and Discover cards, and Apple Pay, Google Pay and Samsung Pay (since July 2026). Other cities’ metros may differ.',
      ],
      ['yes', 'In Taipei, transport QR codes from Easy Wallet, iPASS MONEY, icash Pay, JKOPay or PXPay Plus work at the gates (since January 2026).'],
    ),
    carry: 'An EasyCard is easiest; a contactless bank card or phone also works at Taipei Metro gates.',
    paymentSources: [SOURCES.metroBankCard, SOURCES.taipeiQrPayment],
    explainer: {
      question: 'MRT, Taiwan Railway or High Speed Rail?',
      intro: 'Taiwan has three kinds of rail. The MRT is the metro for getting around inside a city: frequent trains, stations close together and no booking.',
      flow: [
        { label: 'Tap in', sub: 'EasyCard at the gate' },
        { label: 'Find your line', sub: 'Colour + direction' },
        { label: 'Ride & transfer', sub: 'Follow line signs' },
        { label: 'Tap out', sub: 'Use the right exit no.' },
      ],
      startTag: 'GATE',
      endTag: 'EXIT 2',
      table: railTable(['mrt', 'tra', 'hsr']),
    },
  },
  {
    id: 'bus',
    image: 'images/transport/bus.webp',
    imageAlt: 'A Taipei city bus at a Taipei Main Station bus stop, with route numbers on the stop sign',
    imagePosition: 'center 40%',
    name: 'City buses',
    chinese: '公車',
    summary: 'Reach places the MRT does not; extensive and cheap, but needs a little practice.',
    whatItIs: 'City buses cover dense networks inside and between cities. Route numbers and destinations are shown on the front; many buses show stops in English.',
    whenUseful: 'For short hops, areas without MRT, or direct routes that avoid MRT transfers.',
    access: 'Wait at the stop for your route number and raise your hand to signal the driver to stop.',
    payment: 'Tap your EasyCard. Some routes ask you to tap when boarding, when alighting, or both — signs above the driver or a screen show which.',
    steps: [
      'Check the route and real-time arrival in a bus app.',
      'Raise your hand as your bus approaches.',
      'Board, tap your card and hold on.',
      'Press the stop button before your stop.',
      'Tap again when leaving if the sign says to.',
    ],
    etiquette: ['Offer priority seats to those who need them.', 'Move towards the back to let others board.'],
    mistakes: ['Not signalling at the stop, so the bus does not stop.', 'Missing the tap-off when it is required.'],
    apps: ['Taipei e-Bus (official real-time bus info)', 'Bus+ and Google Maps for real-time arrivals'],
    ratings: { cost: 1, speed: 1, range: 3, flexibility: 2 },
    bestFor: ['Areas without MRT', 'Short city trips'],
    sources: [SOURCES.taipeiBus, SOURCES.taiwanBus],
    payments: pay(
      ['yes', 'Coins in the fare box. Drivers do not give change, so have the exact amount.'],
      ['yes', 'Tap EasyCard, iPASS or icash — and you may get a transfer discount with the MRT.'],
      ['no', 'Taipei and New Taipei buses do not accept bank cards or Apple Pay, Google Pay or Samsung Pay.'],
      ['yes', 'Transport QR codes from Easy Wallet, iPASS MONEY, icash Pay, JKOPay or PXPay Plus (Taipei and New Taipei, since January 2026).'],
    ),
    carry: 'Bring an EasyCard or exact coins — a bank card will not work on Taipei buses.',
    paymentSources: [SOURCES.taipeiQrPayment],
    explainer: {
      question: 'How do city buses work?',
      intro: 'Buses fill the gaps between MRT lines and reach neighbourhoods the metro does not. Unlike the MRT, you signal the bus to stop and tap your card on board.',
      flow: [
        { label: 'Check arrival', sub: 'Real-time bus app' },
        { label: 'Signal', sub: 'Raise your hand' },
        { label: 'Tap on board', sub: 'EasyCard reader' },
        { label: 'Press stop', sub: 'Tap off if signs say' },
      ],
      table: {
        caption: 'Differences between city buses, the MRT and YouBike',
        columns: ['City bus 公車', 'MRT 捷運', 'YouBike'],
        rows: [
          {
            label: 'Best for',
            values: ['Areas without MRT; direct routes', 'Fast trips inside a city', 'Short trips and the last stretch'],
          },
          {
            label: 'Where to get on',
            values: ['Bus stops; signal the driver', 'Stations with ticket gates', 'Docks near MRT exits and campuses'],
          },
          {
            label: 'Paying',
            values: ['Tap on board, sometimes also when leaving', 'Tap at the entry and exit gates', 'Charged by time; register first'],
          },
          {
            label: 'Traffic',
            values: ['Can be slowed by road traffic', 'Not affected by road traffic', 'You set the pace; weather matters'],
          },
        ],
      },
    },
  },
  {
    id: 'youbike',
    image: 'images/transport/youbike.webp',
    imageAlt: 'A yellow and white YouBike 2.0 bicycle docked at a station post',
    imagePosition: 'center 60%',
    name: 'YouBike',
    chinese: 'YouBike 微笑單車',
    summary: 'Public bike sharing with docks across Taipei, New Taipei and many other cities.',
    whatItIs: 'YouBike is a public bike-sharing system. Bikes are rented from and returned to docks; many stations are near MRT exits and campuses.',
    whenUseful: 'Short trips, the “last mile” from an MRT station, and riverside cycling paths.',
    access: 'Register through the official YouBike app or website and link a payment method such as an EasyCard.',
    payment: 'Charged by time used. Prices and any discounts are set by each city — check the official site.',
    steps: [
      'Register in the YouBike app and link your EasyCard or other payment.',
      'Tap the card on a dock to unlock a bike.',
      'Check the brakes, tyres and seat height before you ride.',
      'Return the bike to any dock and make sure it locks.',
    ],
    etiquette: ['Ride on bike paths or the road where allowed; walk your bike in crowded areas.', 'Do not ride on sidewalks where it is prohibited.'],
    mistakes: ['Not docking the bike fully so the rental keeps running.', 'Riding without lights at night.'],
    apps: ['YouBike official app'],
    ratings: { cost: 1, speed: 2, range: 1, flexibility: 3 },
    bestFor: ['Short trips', 'Exercise and riverside paths'],
    sources: [SOURCES.youbike],
    payments: pay(
      ['no', 'Bikes cannot be paid for with cash.'],
      ['yes', 'Registered members tap their linked EasyCard or iPASS on the dock.'],
      ['yes', 'One-time rentals (no membership) are paid only by credit card in the app; a refundable deposit is held on the card.'],
      ['check', 'YouBike lists some e-payment options for members. Check the YouBike FAQ for your city.'],
    ),
    carry: 'Register with an EasyCard if you can; visitors without membership need a credit card.',
    paymentSources: [SOURCES.youbikeRate, SOURCES.youbike],
    explainer: {
      question: 'How does YouBike work?',
      intro: 'Pick up a bike at one dock and return it to any other. It is ideal for short trips and for the last stretch between an MRT station and where you are going.',
      flow: [
        { label: 'Register', sub: 'App + linked payment' },
        { label: 'Unlock', sub: 'Tap card on the dock' },
        { label: 'Ride', sub: 'Check brakes and seat' },
        { label: 'Return', sub: 'Dock it until it locks' },
      ],
      startTag: 'DOCK',
      endTag: 'DOCK',
      table: {
        caption: 'Differences between YouBike, city buses and taxis',
        columns: ['YouBike', 'City bus 公車', 'Taxi 計程車'],
        rows: [
          {
            label: 'Best for',
            values: ['Short trips and the last stretch', 'Areas without MRT', 'Luggage, late nights, groups'],
          },
          { label: 'Typical cost', values: ['Low', 'Low', 'Highest'] },
          {
            label: 'Weather',
            values: ['Exposed to rain and heat', 'Covered', 'Covered'],
          },
          {
            label: 'What you need',
            values: ['Registration and a linked card', 'An EasyCard', 'Your address written in Chinese'],
          },
        ],
      },
    },
  },
  {
    id: 'tra',
    image: 'images/transport/tra.webp',
    imageAlt: 'Taiwan Railway EMU3000 express trains at Qidu Station',
    name: 'Taiwan Railway',
    chinese: '台鐵',
    summary: 'Conventional trains around the whole island, including the scenic east coast.',
    whatItIs: 'Taiwan Railway runs local commuter trains and limited-express trains (such as Tze-Chiang and Puyuma) around the island. Stations are usually in town centres.',
    whenUseful: 'Day trips and travel between cities, especially to places the High Speed Rail does not reach, like Hualien and Taitung.',
    access: 'Board at Taiwan Railway stations. Many city stations connect to the MRT.',
    payment: 'Local trains accept EasyCard. Reserved seats on express trains are bought online, through the app or at stations.',
    steps: [
      'Check the timetable and train type on the official site or app.',
      'Buy a reserved ticket for express trains, especially at weekends and holidays.',
      'Find your platform on the departure boards.',
      'For local trains, tap your EasyCard at the gate.',
    ],
    etiquette: ['Sit only in your reserved seat on express trains.', 'Keep luggage out of the aisle.'],
    mistakes: ['Assuming all trains stop at every station.', 'Leaving booking until a long weekend when seats sell out.'],
    apps: ['Taiwan Railway official app'],
    ratings: { cost: 2, speed: 2, range: 3, flexibility: 2 },
    bestFor: ['Intercity travel', 'East coast trips'],
    sources: [SOURCES.tra],
    payments: pay(
      ['yes', 'At station ticket windows and machines.'],
      ['yes', 'Tap in and out for local and unreserved travel. Reserved express seats need a ticket.'],
      ['yes', 'Credit cards for buying tickets online and in the official app; also accepted for fare adjustments at stations.'],
      ['some', 'Mobile payment apps are accepted for fare adjustments at stations and on board (since 2026).'],
    ),
    carry: 'Use an EasyCard for local trains; book express seats online or at the station.',
    paymentSources: [SOURCES.tra, SOURCES.traPayments],
    explainer: {
      question: 'Taiwan Railway, High Speed Rail or MRT?',
      intro: 'Taiwan Railway is the island-wide conventional network. Its stations are usually in town centres, and it is the only rail line along the east coast.',
      flow: [
        { label: 'Check timetable', sub: 'Train type and stops' },
        { label: 'Get a ticket', sub: 'Book express seats' },
        { label: 'Find platform', sub: 'Departure boards' },
        { label: 'Board', sub: 'Seat or tap (local)' },
      ],
      table: railTable(['tra', 'hsr', 'mrt']),
    },
  },
  {
    id: 'hsr',
    image: 'images/transport/hsr.webp',
    imageAlt: 'A white and orange Taiwan High Speed Rail train at Taichung station',
    name: 'Taiwan High Speed Rail',
    chinese: '台灣高鐵',
    summary: 'The quickest way between major west-coast cities.',
    whatItIs: 'The High Speed Rail (HSR) runs along the western corridor from Nangang in Taipei to Zuoying in Kaohsiung. Some HSR stations are outside city centres.',
    whenUseful: 'Long trips along the west coast, such as Taipei to Taichung, Tainan or Kaohsiung.',
    access: 'Board at HSR stations; some share buildings with MRT or Taiwan Railway stations, others need a connecting shuttle or train.',
    payment: 'Buy tickets online, in the app, at machines or at counters, or use the non-reserved cars. Student and early-bird discounts may be available — check eligibility on the official site.',
    steps: [
      'Book in the official app or website, or buy at the station.',
      'Choose reserved or non-reserved seating.',
      'Pass the ticket gates and check your car number.',
      'Wait at the marked position on the platform for your car.',
    ],
    etiquette: ['Use the quiet atmosphere: take phone calls in the vestibule.', 'Store large luggage in the racks.'],
    mistakes: ['Forgetting that some HSR stations are far from the city centre.', 'Standing at the wrong car position on the platform.'],
    apps: ['THSR T Express (official app)'],
    ratings: { cost: 3, speed: 3, range: 2, flexibility: 1 },
    bestFor: ['Fast intercity travel on the west coast'],
    sources: [SOURCES.thsr],
    payments: pay(
      ['yes', 'At ticket machines and windows, and at 7-Eleven, FamilyMart, Hi-Life and OK mart (cash only there, with a small handling fee).'],
      ['some', 'A regular EasyCard or iPASS does not work. Only EasyCard co-branded credit cards can be tapped, for non-reserved seats.'],
      ['yes', 'Ticket machines take credit and debit cards and Apple Pay, Google Pay and Samsung Pay; online booking takes Visa, Mastercard, JCB, American Express and UnionPay.'],
      ['check', 'Pay by card in the official T Express app; other payment apps are not confirmed.'],
    ),
    carry: 'Bring a bank card or cash for the ticket — your EasyCard will not open the gates.',
    paymentSources: [SOURCES.thsrTicketMachine, SOURCES.thsr],
    explainer: {
      question: 'High Speed Rail, Taiwan Railway or MRT?',
      intro: 'The High Speed Rail is the fastest way along the west coast. It costs the most, and some stations are outside city centres, so allow time to get to them.',
      flow: [
        { label: 'Book', sub: 'App, web or station' },
        { label: 'Choose seat', sub: 'Reserved or not' },
        { label: 'Pass the gate', sub: 'Check your car no.' },
        { label: 'Wait at marker', sub: 'Your car position' },
      ],
      startTag: 'GATE',
      endTag: 'CAR 5',
      table: railTable(['hsr', 'tra', 'mrt']),
    },
  },
  {
    id: 'airport-mrt',
    image: 'images/transport/airport-mrt.webp',
    imageAlt: 'A Taoyuan Airport MRT train on its elevated track in Linkou',
    imagePosition: 'center 60%',
    name: 'Taoyuan Airport MRT',
    chinese: '桃園機場捷運',
    summary: 'Rail link between Taoyuan International Airport and Taipei Main Station.',
    whatItIs: 'A metro line connecting both airport terminals with Taipei Main Station and stops in Taoyuan and New Taipei, including the Taoyuan HSR station.',
    whenUseful: 'Getting from the airport into Taipei, especially during the day with manageable luggage.',
    access: 'Follow signs in the airport terminals to the Airport MRT.',
    payment: 'Tap EasyCard or buy a token or ticket from machines.',
    steps: [
      'Follow the Airport MRT signs from arrivals.',
      'Tap your EasyCard or buy a token.',
      'Check whether the train is an Express or Commuter service — Express trains stop at fewer stations.',
      'At Taipei Main Station, follow signs to the Taipei Metro, Taiwan Railway or HSR.',
    ],
    etiquette: ['Keep luggage in the racks or beside you, not blocking doors.'],
    mistakes: ['Boarding a Commuter train when you wanted the faster Express.', 'Underestimating the walk between the Airport MRT and Taipei Metro platforms at Taipei Main Station.'],
    apps: ['Taoyuan Metro official website'],
    ratings: { cost: 2, speed: 3, range: 1, flexibility: 1 },
    bestFor: ['Airport transfers'],
    sources: [SOURCES.tymetro, SOURCES.airport],
    payments: pay(
      ['yes', 'Buy a token or ticket from station machines.'],
      ['yes', 'Tap EasyCard or iPASS. You can buy an EasyCard at the airport.'],
      ['some', 'Contactless bank cards and phone wallets are being added at marked gates. Look for the card logo on the gate.'],
      ['check', 'Not confirmed. Check with Taoyuan Metro.'],
    ),
    carry: 'Buy an EasyCard at the airport — it works here and on the rest of your trip.',
    paymentSources: [SOURCES.tymetro],
    explainer: {
      question: 'How do I get from the airport into the city?',
      intro: 'The Airport MRT links both terminals with Taipei Main Station and with the Taoyuan HSR station. A taxi is easier with heavy luggage or late at night.',
      flow: [
        { label: 'Follow signs', sub: 'From arrivals' },
        { label: 'Pay', sub: 'EasyCard or token' },
        { label: 'Pick a train', sub: 'Express or Commuter' },
        { label: 'Change', sub: 'At Taipei Main Station' },
      ],
      startTag: 'AIRPORT',
      endTag: 'TAIPEI',
      table: {
        caption: 'Ways to leave Taoyuan International Airport',
        columns: ['Airport MRT 機場捷運', 'Taxi 計程車', 'HSR via Taoyuan station'],
        rows: [
          {
            label: 'Best for',
            values: ['Daytime arrivals with manageable luggage', 'Heavy luggage, late at night, groups', 'Going straight on to another west-coast city'],
          },
          {
            label: 'How',
            values: ['Follow signs in the terminal', 'Taxi queue at arrivals', 'Airport MRT to Taoyuan HSR station, then HSR'],
          },
          {
            label: 'Paying',
            values: ['Tap EasyCard or buy a token', 'Metered; ask about card payment', 'Book an HSR ticket'],
          },
          { label: 'Typical cost', values: ['Moderate', 'Highest', 'Higher'] },
        ],
      },
    },
  },
  {
    id: 'taxi',
    image: 'images/transport/taxi.webp',
    imageAlt: 'A yellow taxi on a Taipei street',
    imagePosition: 'center 85%',
    name: 'Taxis',
    chinese: '計程車',
    summary: 'Door-to-door, useful with luggage, late at night or in groups.',
    whatItIs: 'Yellow metered taxis operate in every city. Ride-hailing apps also operate in Taiwan.',
    whenUseful: 'Late at night, with heavy luggage, in bad weather, or when sharing the cost with friends.',
    access: 'Wave one down, use a taxi queue, call a dispatch service or book through an app.',
    payment: 'Metered fare. Many taxis accept cash; some accept EasyCard, cards or in-app payment — ask before the ride.',
    steps: [
      'Have your destination written in Chinese characters.',
      'Check the meter is running once you start.',
      'Ask “可以刷卡嗎？” if you want to pay by card.',
      'Ask for a receipt (收據) in case you leave something behind.',
    ],
    etiquette: ['Wear your seatbelt — this is required, including in the back seat.', 'Sit in the back unless the car is full.'],
    mistakes: ['Showing an English-only address.', 'Assuming every taxi takes cards.'],
    apps: ['Taxi dispatch apps and ride-hailing apps (check current providers)'],
    ratings: { cost: 3, speed: 2, range: 2, flexibility: 3 },
    bestFor: ['Luggage', 'Late nights', 'Groups'],
    sources: [SOURCES.airport],
    payments: pay(
      ['yes', 'Always accepted. Carry small notes, as drivers may not have change for large ones.'],
      ['some', 'Many Taipei taxis have an EasyCard reader behind the driver’s seat — ask first.'],
      ['some', 'A growing number have card terminals. Ask “可以刷卡嗎？” before the ride.'],
      ['some', 'Taxi and ride-hailing apps can take payment in the app with a linked card.'],
    ),
    carry: 'Carry cash; ask before the ride if you want to pay by card.',
    paymentSources: [SOURCES.airport],
    explainer: {
      question: 'When should I take a taxi?',
      intro: 'Taxis cost more but go door to door. They make sense with luggage, late at night, in bad weather or when a group shares the fare.',
      flow: [
        { label: 'Hail or book', sub: 'Street, queue or app' },
        { label: 'Show address', sub: 'Written in Chinese' },
        { label: 'Check meter', sub: 'Running once you go' },
        { label: 'Pay & receipt', sub: 'Ask for 收據' },
      ],
      table: {
        caption: 'Differences between taxis, ride-hailing apps and public transport',
        columns: ['Taxi 計程車', 'Ride-hailing app', 'Bus or MRT'],
        rows: [
          {
            label: 'How to get one',
            values: ['Wave one down, use a queue or call dispatch', 'Book in the app', 'Go to a stop or station'],
          },
          {
            label: 'Paying',
            values: ['Cash; some take cards or EasyCard — ask first', 'Through the app', 'Tap EasyCard'],
          },
          {
            label: 'Typical cost',
            values: ['Highest', 'Varies; check the app', 'Lowest'],
          },
          {
            label: 'Best for',
            values: ['Luggage, late nights, groups', 'Booking ahead; destination set in the app', 'Everyday trips'],
          },
        ],
      },
    },
  },
]

export function guideById(id: TransportId): TransportGuide | undefined {
  return TRANSPORT_GUIDES.find((g) => g.id === id)
}

/** Questions for the "What journey are you planning?" selector. */
export const JOURNEY_TYPES: {
  id: string
  label: string
  recommend: TransportId[]
  note: string
}[] = [
  {
    id: 'airport',
    label: 'Airport to the city',
    recommend: ['airport-mrt', 'taxi', 'easycard'],
    note: 'Airport MRT is good for daytime arrivals; a taxi is easier with heavy luggage or late at night.',
  },
  {
    id: 'daily',
    label: 'Daily commute in a city',
    recommend: ['mrt', 'bus', 'easycard'],
    note: 'Tap one EasyCard across MRT and buses. Combine them for door-to-door trips.',
  },
  {
    id: 'short',
    label: 'Short trip under 3 km',
    recommend: ['youbike', 'bus'],
    note: 'YouBike is often fastest for short distances; buses help in bad weather.',
  },
  {
    id: 'intercity-fast',
    label: 'Fast trip to another west-coast city',
    recommend: ['hsr', 'tra'],
    note: 'HSR is the fastest; Taiwan Railway is cheaper and stops in city centres.',
  },
  {
    id: 'east',
    label: 'Trip to the east coast',
    recommend: ['tra'],
    note: 'The HSR does not serve the east coast; book Taiwan Railway express seats early.',
  },
  {
    id: 'late',
    label: 'Late at night or with luggage',
    recommend: ['taxi'],
    note: 'Metro services stop overnight; check the last train time before you go out.',
  },
]

export const COMPARISON_CRITERIA: {
  key: keyof TransportGuide['ratings']
  label: string
  low: string
  high: string
}[] = [
  { key: 'cost', label: 'Typical cost', low: 'Low', high: 'Higher' },
  { key: 'speed', label: 'Speed', low: 'Slower', high: 'Faster' },
  {
    key: 'range',
    label: 'Distance covered',
    low: 'Local',
    high: 'Island-wide',
  },
  {
    key: 'flexibility',
    label: 'Flexibility',
    low: 'Fixed routes',
    high: 'Door to door',
  },
]
