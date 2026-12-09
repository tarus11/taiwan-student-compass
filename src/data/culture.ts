import type { CultureScenario, CultureTopic, Holiday } from '../types/content'
import { SOURCES } from './sources'

/**
 * Point kinds:
 *  - rule:    an official rule or regulation (check the operator or city for details)
 *  - common:  a widespread custom — many, not all, people follow it
 *  - context: depends on the setting, region, generation or individual
 */
export const CULTURE_TOPICS: CultureTopic[] = [
  { id: 'etiquette', title: 'Social etiquette', summary: 'Politeness, modesty and consideration for others shape many everyday interactions.', image: 'images/culture/etiquette.webp', imageAlt: 'A wooden tea house room with a low table and stools in Jiufen, New Taipei', imageCaption: 'Tea houses are a common place to host guests; being a considerate guest matters.', points: [
    { kind: 'common', text: 'Giving and receiving items — especially business cards or gifts — with both hands is a polite gesture.' },
    { kind: 'common', text: 'Removing shoes before entering someone’s home is usual; look for shoes at the door.' },
    { kind: 'context', text: 'People may decline a compliment or gift at first out of modesty. Gently offering again is normal.' },
  ] },
  { id: 'communication', title: 'Greetings & communication', summary: 'Communication is often friendly and indirect, especially with people you have just met.', image: 'images/culture/communication.webp', imageAlt: 'The LINE app logo: a white speech bubble with the word LINE on a green square', imageCaption: 'LINE is the messaging app most people in Taiwan use.', points: [
    { kind: 'common', text: 'A smile and a nod or a simple 你好 is a usual greeting; hugs and kisses on the cheek are uncommon with new acquaintances.' },
    { kind: 'context', text: 'Saying “no” directly can feel impolite to some people, so you may hear “maybe” or “I’ll think about it” instead.' },
    { kind: 'common', text: 'LINE is the main messaging app for friends, classmates, landlords and many offices.' },
  ] },
  { id: 'queuing', title: 'Queuing & public spaces', summary: 'Orderly queues and quiet public spaces are widely valued.', image: 'images/culture/queuing.webp', imageAlt: 'People standing in an orderly line along a covered walkway in Taipei', imageCaption: 'Queues form along walls and markings, even without staff.', points: [
    { kind: 'common', text: 'People queue at bus stops, MRT platform markings, shops and food stalls. A long queue at a food stall is often seen as a recommendation.' },
    { kind: 'common', text: 'Speaking quietly on public transport and in libraries is expected.' },
  ] },
  { id: 'transport-etiquette', title: 'Public transport etiquette', summary: 'Transport rules are clear and widely followed.', image: 'images/culture/transport-etiquette.webp', imageAlt: 'A blue Priority Seat (優先席) sign on a Taipei MRT train showing who the seats are for', imageCaption: 'Priority seats are marked with a sign showing who they are for.', points: [
    { kind: 'rule', text: 'Eating, drinking and chewing gum are prohibited in the paid area of Taipei MRT stations and on trains; fines can apply.' },
    { kind: 'common', text: 'Priority seats (博愛座) are often left empty for those who need them, even when the train is busy.' },
    { kind: 'common', text: 'Let passengers off first, and queue at the markings on the platform.' },
  ] },
  { id: 'waste', title: 'Waste collection & recycling', summary: 'Taiwan is known for its detailed waste sorting — and its musical garbage trucks.', image: 'images/culture/waste.webp', imageAlt: 'A yellow Taipei City garbage truck parked at the roadside in Songshan District', imageCaption: 'Garbage trucks stop at set times; people bring their bags out to meet them.', points: [
    { kind: 'rule', text: 'Households must sort general waste, recyclables and food waste. In Taipei, general waste must go in official city garbage bags.' },
    { kind: 'context', text: 'Collection systems differ: many neighbourhoods meet garbage trucks at set times (they often play music), while some buildings have their own collection rooms.' },
    { kind: 'common', text: 'There are few public bins on streets — many people carry rubbish home or use convenience-store bins for items bought there.' },
  ] },
  { id: 'classroom', title: 'University & classroom culture', summary: 'Expectations vary by department, professor and programme.', image: 'images/culture/classroom.webp', imageAlt: 'An aerial view of the hillside campus of National Chengchi University, Taipei', imageCaption: 'Campuses vary: many are large, with teaching buildings spread across them.', points: [
    { kind: 'common', text: 'Students usually address teachers as 老師 (lǎoshī) or by title and surname.' },
    { kind: 'context', text: 'Some classes are lecture-based with fewer open discussions; others are highly interactive. Ask professors about their expectations.' },
    { kind: 'common', text: 'Group work is common, and groups often coordinate in LINE chats.' },
    { kind: 'rule', text: 'Academic integrity rules apply — learn your university’s rules on citation and AI use.' },
  ] },
  { id: 'dining', title: 'Dining customs', summary: 'Meals are often shared, and food is a key part of friendship.', image: 'images/culture/dining.webp', imageAlt: 'Tables and diners in a busy restaurant in Taipei', imageCaption: 'Meals are often shared; it is normal to order several dishes for the table.', points: [
    { kind: 'common', text: 'Dishes are often shared at the table. Use serving chopsticks or a spoon if they are provided.' },
    { kind: 'common', text: 'Avoid sticking chopsticks upright in a bowl of rice; it resembles incense offerings for the dead.' },
    { kind: 'context', text: 'Tipping is not generally expected in everyday restaurants; some restaurants add a service charge.' },
  ] },
  { id: 'temples', title: 'Religion & temple etiquette', summary: 'Taiwan has a rich mix of Buddhist, Taoist and folk religious practices, plus Christianity, Islam and other faiths.', image: 'images/culture/temples.webp', imageAlt: 'A large brass incense burner decorated with orchids at Longshan Temple, Taipei', imageCaption: 'The incense burner stands at the front of the main hall; worshippers place incense here.', points: [
    { kind: 'common', text: 'Visitors are welcome in most temples. Dress modestly, speak quietly and avoid stepping on raised door thresholds.' },
    { kind: 'context', text: 'Ask before photographing people praying or ceremonies.' },
    { kind: 'common', text: 'Many temples have customs for entering through the right door and leaving through the left; follow signs or others.' },
  ] },
  { id: 'festivals', title: 'Festivals & traditions', summary: 'Major festivals follow the lunar calendar, so dates change every year.', image: 'images/culture/festivals.webp', imageAlt: 'Lantern displays and searchlights at night at the 2025 Taiwan Lantern Festival in Taoyuan', imageCaption: 'The 2025 Taiwan Lantern Festival in Taoyuan.', points: [
    { kind: 'common', text: 'Lunar New Year is the biggest holiday; many shops close and transport is very busy.' },
    { kind: 'common', text: 'Other key festivals include the Lantern Festival, Tomb Sweeping Day, Dragon Boat Festival and Mid-Autumn Festival.' },
    { kind: 'context', text: 'Ghost Month (the seventh lunar month) comes with traditions some people follow, such as avoiding certain activities at night.' },
  ] },
  { id: 'belonging', title: 'Community, friendship & belonging', summary: 'Building a support network makes adjusting easier.', image: 'images/culture/belonging.webp', imageAlt: 'Taipei 101 and the city skyline at sunset, seen from Elephant Mountain (Xiangshan), Taipei', imageCaption: 'Hiking with classmates or clubs is a popular way to make friends. This is the view from Elephant Mountain (象山) in Taipei.', points: [
    { kind: 'common', text: 'Student clubs, language exchanges and volunteer groups are great ways to meet local and international students.' },
    { kind: 'context', text: 'Friendships may start more slowly but are often very loyal. Shared meals and small favours matter.' },
    { kind: 'common', text: 'Feeling homesick or tired in the first months is normal. University counselling services are there to help.' },
  ] },
]

export const CULTURE_SCENARIOS: CultureScenario[] = [
  { id: 'mrt-boarding', topic: 'Public transport', situation: 'You are waiting for an MRT train. The train arrives, and passengers are still getting off. What should you do?', options: [
    { id: 'a', text: 'Step in quickly to get a seat before it fills up.', feedback: 'Boarding before people get off blocks the doors and slows everyone down.' },
    { id: 'b', text: 'Wait to the side of the doors until passengers have got off, then board.', feedback: 'Yes. Platforms have markings showing where to queue at the sides of the doors so exiting passengers have a clear path.' },
    { id: 'c', text: 'Wait for the next train.', feedback: 'Not necessary — you can board this train once passengers have left.' },
  ], recommended: 'b', context: 'Orderly queuing on platform markings is a widely followed norm on Taiwan’s metro systems and helps trains stay on schedule.' },
  { id: 'mrt-water', topic: 'Public transport', situation: 'It is a hot day and you are thirsty while walking to the MRT platform after the ticket gates. What should you do?', options: [
    { id: 'a', text: 'Drink some water quickly before the train comes.', feedback: 'In Taipei, drinking — including water — is not allowed inside the paid area beyond the gates, and fines can apply.' },
    { id: 'b', text: 'Drink before you pass the gates, or wait until you exit.', feedback: 'Correct. Finish your drink before tapping in, or wait until you leave the paid area.' },
    { id: 'c', text: 'Drink only if no staff are watching.', feedback: 'The rule applies whether or not you are seen, and there are cameras and staff.' },
  ], recommended: 'b', context: 'This is an official rule of the Taipei Metro, not just a custom. Other cities have similar rules; check local signs.' },
  { id: 'priority-seat', topic: 'Public transport', situation: 'The bus is crowded and the only empty seat is a dark blue priority seat. You are young and healthy. What is the most common choice?', options: [
    { id: 'a', text: 'Sit down, but get up if someone who needs it boards.', feedback: 'This is allowed, but many passengers prefer to leave priority seats free in crowded vehicles to avoid awkward moments.' },
    { id: 'b', text: 'Leave the seat free for someone who may need it.', feedback: 'This is what many people do in Taiwan, especially at busy times.' },
    { id: 'c', text: 'Put your bag on it to keep it clean.', feedback: 'Seats are for people, not bags — especially on a crowded bus.' },
  ], recommended: 'b', context: 'Priority seats (博愛座) are intended for older people, pregnant passengers, people with disabilities or injuries, and those with young children. Attitudes vary, but leaving them free is common.' },
  { id: 'garbage-truck', topic: 'Waste', situation: 'You hear music playing on your street in the evening. Your neighbours walk outside holding bags of rubbish. What is happening?', options: [
    { id: 'a', text: 'An ice-cream van has arrived.', feedback: 'Good guess elsewhere, but in Taiwan the music usually signals the garbage truck.' },
    { id: 'b', text: 'The garbage and recycling truck is arriving — bring your sorted waste.', feedback: 'Correct. Many neighbourhoods hand rubbish directly to collection trucks at set times.' },
    { id: 'c', text: 'A street festival is starting.', feedback: 'Festivals have music too, but nightly music with neighbours carrying bags is the garbage truck.' },
  ], recommended: 'b', context: 'Collection times and recycling days are set locally. Ask your building manager or check your city environmental department.' },
  { id: 'recycling', topic: 'Waste', situation: 'You finished a bubble tea. There is a bin outside a shop that is not where you bought the drink. What is the most considerate thing to do?', options: [
    { id: 'a', text: 'Leave the cup on top of the bin.', feedback: 'Leaving rubbish beside or on top of bins causes extra work and mess.' },
    { id: 'b', text: 'Empty any leftover drink and ice, then recycle the cup where you bought it or at home.', feedback: 'Yes. Many drink shops and convenience stores have sorting stations; liquids should be emptied first.' },
    { id: 'c', text: 'Put it in any bin you find, with the drink still inside.', feedback: 'Liquids and ice spoil other recyclables. Empty the cup first and sort it.' },
  ], recommended: 'b', context: 'Street bins are relatively rare. Carrying a small bag for your own rubbish is a common habit.' },
  { id: 'shoes', topic: 'Social etiquette', situation: 'A classmate invites you to their family’s home. You see several pairs of shoes by the door. What do you do?', options: [
    { id: 'a', text: 'Take off your shoes and use slippers if offered.', feedback: 'Exactly right — shoes at the door are a clear sign.' },
    { id: 'b', text: 'Keep your shoes on to be formal.', feedback: 'In most homes this would feel unhygienic. Follow the household’s lead.' },
    { id: 'c', text: 'Ask whether you should keep them on, but walk in first.', feedback: 'Asking is fine, but do so before stepping inside.' },
  ], recommended: 'a', context: 'Removing shoes at home is very common, though practices vary in some households and many workplaces.' },
  { id: 'gift-modesty', topic: 'Social etiquette', situation: 'You give a small gift from your home country to your landlord. They politely say it is not necessary. What should you do?', options: [
    { id: 'a', text: 'Take the gift back — they do not want it.', feedback: 'Polite refusal is often modesty, not a real “no”.' },
    { id: 'b', text: 'Gently offer again, explaining it is a small thank-you.', feedback: 'Yes. A second gentle offer, using both hands, is a common and polite approach.' },
    { id: 'c', text: 'Leave it at their door later without saying anything.', feedback: 'This could be confusing. A simple, warm second offer works better.' },
  ], recommended: 'b', context: 'Modest refusal is a common custom, but individuals differ. Read the person’s response and do not insist too strongly.' },
  { id: 'temple-visit', topic: 'Religion', situation: 'You visit a famous temple with friends. People are praying and lighting incense. What is appropriate?', options: [
    { id: 'a', text: 'Take close-up photos of people praying for social media.', feedback: 'Taking close-up photos of worshippers without asking can be intrusive.' },
    { id: 'b', text: 'Walk around quietly, dress modestly and avoid stepping on door thresholds.', feedback: 'Correct. Respectful behaviour lets you enjoy the temple without disturbing worshippers.' },
    { id: 'c', text: 'Join the prayers even if you do not know the customs.', feedback: 'Visitors may participate, but watch others or ask first so you follow the customs respectfully.' },
  ], recommended: 'b', context: 'Temples are active places of worship as well as cultural landmarks. Many welcome visitors who behave respectfully.' },
  { id: 'chopsticks', topic: 'Dining', situation: 'At a shared dinner, you need to put your chopsticks down for a moment. Where should they go?', options: [
    { id: 'a', text: 'Stand them upright in your bowl of rice.', feedback: 'Upright chopsticks in rice resemble incense at funerals and make many people uncomfortable.' },
    { id: 'b', text: 'Rest them across your bowl or on a chopstick rest.', feedback: 'That’s the usual practice.' },
    { id: 'c', text: 'Point them at the person next to you.', feedback: 'Pointing with chopsticks is generally considered rude.' },
  ], recommended: 'b', context: 'This custom is shared across many East Asian food cultures.' },
  { id: 'professor-email', topic: 'University', situation: 'You need to ask your professor about an assignment. How should you write your first message?', options: [
    { id: 'a', text: 'A short LINE message: “hey, what’s the homework?”', feedback: 'Too informal for a first contact. Use the channel your professor prefers and include context.' },
    { id: 'b', text: 'A polite email with your name, student number, course name and a clear question.', feedback: 'Yes. Clear, polite and complete messages are appreciated and get faster answers.' },
    { id: 'c', text: 'Wait until the exam and ask then.', feedback: 'Asking early is better — professors and teaching assistants generally welcome questions.' },
  ], recommended: 'b', context: 'Some professors do use LINE groups for their classes. Follow the channel they announce in class.' },
  { id: 'group-project', topic: 'University', situation: 'Your group members are discussing the project in Chinese in a LINE group and you cannot follow everything. What is the best response?', options: [
    { id: 'a', text: 'Stay silent and hope someone gives you a task.', feedback: 'Silence can be mistaken for lack of interest.' },
    { id: 'b', text: 'Politely ask for a summary in English or volunteer for a specific task.', feedback: 'Great. Most groups are happy to help, and offering a task shows commitment.' },
    { id: 'c', text: 'Complain to the professor immediately.', feedback: 'Try communicating with the group first; ask the professor if problems continue.' },
  ], recommended: 'b', context: 'Translation tools help, but direct, friendly communication builds trust fastest.' },
  { id: 'night-market-queue', topic: 'Queuing', situation: 'At a night market, there is a long queue at one food stall and no queue at the stall next to it. What does the long queue usually mean?', options: [
    { id: 'a', text: 'The stall is popular — many people consider the queue worth it.', feedback: 'Exactly. Queuing for well-known food is part of the fun.' },
    { id: 'b', text: 'The stall is slow, so avoid it.', feedback: 'Possibly slow, but queues usually signal popularity.' },
    { id: 'c', text: 'It is fine to stand near the front and order.', feedback: 'Skipping the queue is considered rude. Join at the back.' },
  ], recommended: 'a', context: 'Queuing at food stalls is common in Taiwan — and everyone is expected to wait their turn.' },
]

/**
 * Festivals and public holidays, in calendar order. Day-off rules come from the
 * Act on Commemorative Days and Festivals (promulgated 28 May 2025) as quoted
 * by the DGPA; customs come from the Taiwan Tourism Administration. Exact dates
 * are not listed: lunar dates move every year, so link to the DGPA calendar.
 */
export const HOLIDAYS: Holiday[] = [
  { id: 'new-year', name: 'New Year’s Day (Founding of the Republic of China)', chinese: '開國紀念日', calendar: 'solar', when: '1 January', dayOff: 'yes', customs: 'A national commemorative day at the start of the calendar year.', image: 'images/holidays/new-year.webp', imageAlt: 'Fireworks above the New Year’s Eve stage in Taipei with a Happy New Year 2025 screen', sources: [SOURCES.dgpaHolidays] },
  { id: 'lunar-new-year', name: 'Lunar New Year (Spring Festival)', chinese: '除夕及春節', calendar: 'lunar', when: 'From the day before Lunar New Year’s Eve to the 3rd day of the 1st lunar month (usually late January or February)', dayOff: 'yes', customs: 'Taiwan’s most important holiday. Families post characters on their doors, prepare rice cakes and gather for a big dinner on New Year’s Eve; firecrackers go off at midnight.', tip: 'This is five days off in a row. Many small shops and restaurants close for a few days and trains and buses are very busy, so plan travel and food ahead.', image: 'images/holidays/lunar-new-year.webp', imageAlt: 'A large red Lunar New Year lantern with the character 氣, Taichung, 2025', sources: [SOURCES.dgpaHolidays, SOURCES.tourismFestivals] },
  { id: 'lantern-festival', name: 'Lantern Festival', chinese: '元宵節', calendar: 'lunar', when: '15th day of the 1st lunar month', dayOff: 'no', customs: 'Known as the “little New Year”. People guess lantern riddles, eat rice-flour dumplings and release sky lanterns in Pingxi, New Taipei City.', image: 'images/holidays/lantern-festival.webp', imageAlt: 'The infinity-shaped main lantern of the 2025 Taiwan Lantern Festival in Taoyuan', sources: [SOURCES.tourismFestivals] },
  { id: 'peace-memorial-day', name: 'Peace Memorial Day', chinese: '和平紀念日', calendar: 'solar', when: '28 February', dayOff: 'yes', customs: 'A national commemorative day remembering the 228 Incident of 1947.', image: 'images/holidays/peace-memorial-day.webp', imageAlt: 'Visitors at 228 Peace Memorial Park in Taipei on 28 February 2025', sources: [SOURCES.dgpaHolidays] },
  { id: 'childrens-day-tomb-sweeping', name: 'Children’s Day and Tomb Sweeping Day', chinese: '兒童節・清明節', calendar: 'solar', when: 'Children’s Day is 4 April; Tomb Sweeping Day is on the Qingming solar term, in early April', dayOff: 'yes', customs: 'One day off for each. Tomb Sweeping Day is when many families visit and tidy their ancestors’ graves.', tip: 'When both fall on the same day, the extra day off is moved next to it, which often makes a long weekend.', image: 'images/holidays/childrens-day-tomb-sweeping.webp', imageAlt: 'Graves on a hillside cemetery at Yangmingshan, Taipei', sources: [SOURCES.dgpaHolidays] },
  { id: 'labour-day', name: 'Labour Day', chinese: '勞動節', calendar: 'solar', when: '1 May', dayOff: 'varies', customs: 'A day off under the Act. Government offices close; for private employers it is arranged under labour law.', tip: 'If you have a part-time job, check with your employer.', image: 'images/holidays/labour-day.webp', imageAlt: 'Marchers holding signs at a Labour Day march in Taipei', sources: [SOURCES.dgpaHolidays] },
  { id: 'dragon-boat', name: 'Dragon Boat Festival', chinese: '端午節', calendar: 'lunar', when: '5th day of the 5th lunar month (between late May and late June)', dayOff: 'yes', customs: 'One of Taiwan’s three major traditional festivals, with dragon boat races and rice dumplings (粽子, zòngzi).', image: 'images/holidays/dragon-boat.webp', imageAlt: 'Dragon boats racing on the river at Dajia Riverside Park, Taipei', sources: [SOURCES.dgpaHolidays, SOURCES.tourismFestivals] },
  { id: 'ghost-month', name: 'Ghost Month (Zhongyuan Festival)', chinese: '中元節', calendar: 'lunar', when: 'The 7th lunar month, peaking on the 15th day', dayOff: 'no', customs: 'People make offerings to “hungry ghosts”, and some places float water lanterns.', tip: 'You may see tables of food offerings outside shops, homes and offices. Do not take food from them.', image: 'images/holidays/ghost-month.webp', imageAlt: 'A night procession at the Keelung Ghost Festival, 2025', sources: [SOURCES.tourismFestivals] },
  { id: 'mid-autumn', name: 'Mid-Autumn Festival (Moon Festival)', chinese: '中秋節', calendar: 'lunar', when: '15th day of the 8th lunar month (usually September or early October)', dayOff: 'yes', customs: 'People eat mooncakes, which symbolise togetherness, and pomelos. Outdoor barbecues have become a popular recent custom.', image: 'images/holidays/mid-autumn.webp', imageAlt: 'A mooncake in its individual wrapper', sources: [SOURCES.dgpaHolidays, SOURCES.tourismFestivals] },
  { id: 'teachers-day', name: 'Teachers’ Day and Confucius’ Birthday', chinese: '教師節・孔子誕辰紀念日', calendar: 'solar', when: '28 September', dayOff: 'yes', customs: 'Honours teachers and Confucius. It became a day off under the 2025 Act.', image: 'images/holidays/teachers-day.webp', imageAlt: 'Dacheng Hall of the Taipei Confucius Temple', sources: [SOURCES.dgpaHolidays] },
  { id: 'national-day', name: 'National Day (Double Tenth Day)', chinese: '國慶日', calendar: 'solar', when: '10 October', dayOff: 'yes', customs: 'Taiwan’s national day, marked with official celebrations and fireworks.', image: 'images/holidays/national-day.webp', imageAlt: 'Taipei 101 lit up during the National Day fireworks, 2025', sources: [SOURCES.dgpaHolidays] },
  { id: 'retrocession-day', name: 'Taiwan Retrocession Day', chinese: '臺灣光復暨金門古寧頭大捷紀念日', calendar: 'solar', when: '25 October', dayOff: 'yes', customs: 'A national commemorative day. It became a day off under the 2025 Act.', image: 'images/holidays/retrocession-day.webp', imageAlt: 'An entrance with stone columns at Zhongshan Hall, Taipei', sources: [SOURCES.dgpaHolidays] },
  { id: 'constitution-day', name: 'Constitution Day', chinese: '行憲紀念日', calendar: 'solar', when: '25 December', dayOff: 'yes', customs: 'A national commemorative day. It became a day off under the 2025 Act. Christmas itself is not a public holiday.', image: 'images/holidays/constitution-day.webp', imageAlt: 'The Judicial Yuan Building in Taipei, home of the Constitutional Court', sources: [SOURCES.dgpaHolidays] },
]
