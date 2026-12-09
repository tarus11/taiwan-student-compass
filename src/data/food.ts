import type { DietaryNote, DietaryOption, FoodProfile, Ingredient, MealType } from '../types/content'

export const MEAL_TYPES: { id: MealType; label: string }[] = [
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'rice', label: 'Rice dishes' },
  { id: 'noodles', label: 'Noodles' },
  { id: 'dumplings', label: 'Dumplings & buns' },
  { id: 'bento', label: 'Bento & set meals' },
  { id: 'street', label: 'Street & night-market food' },
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'dessert', label: 'Desserts & snacks' },
]

export const INGREDIENTS: { id: Ingredient; label: string }[] = [
  { id: 'pork', label: 'Pork' },
  { id: 'beef', label: 'Beef' },
  { id: 'chicken', label: 'Chicken' },
  { id: 'seafood', label: 'Seafood' },
  { id: 'egg', label: 'Egg' },
  { id: 'dairy', label: 'Dairy' },
  { id: 'soy', label: 'Soy' },
  { id: 'wheat', label: 'Wheat' },
  { id: 'peanut', label: 'Peanut' },
  { id: 'vegetables', label: 'Vegetables' },
  { id: 'rice', label: 'Rice' },
]

export const DIETARY_NOTES: { id: DietaryNote; label: string }[] = [
  { id: 'often-vegetarian', label: 'Often vegetarian' },
  { id: 'vegetarian-versions', label: 'Vegetarian versions exist' },
  { id: 'contains-meat', label: 'Usually contains meat' },
  { id: 'contains-pork', label: 'Usually contains pork' },
  { id: 'contains-seafood', label: 'Usually contains seafood' },
  { id: 'common-allergens', label: 'Common allergens likely' },
  { id: 'can-be-spicy', label: 'Can be spicy' },
]

/**
 * Typical ingredients only. Recipes vary between vendors; nothing here
 * guarantees that a dish is vegetarian, halal or free of any allergen.
 */
export const FOODS: FoodProfile[] = [
  { id: 'dan-bing', english: 'Egg crepe (dan bing)', chinese: '蛋餅', pinyin: 'dànbǐng', meal: 'breakfast', description: 'A soft, rolled crepe cooked with egg, often filled with cheese, corn, ham or tuna. A classic of Taiwanese breakfast shops.', ingredients: ['egg', 'wheat'], ingredientText: 'Wheat-flour crepe, egg, optional fillings', dietary: ['vegetarian-versions', 'common-allergens'], tone: 'cream', image: 'images/food/dan-bing.webp', imageAlt: 'Egg crepe rolls with corn, cut into pieces in a takeaway box' },
  { id: 'soy-milk', english: 'Soy milk', chinese: '豆漿', pinyin: 'dòujiāng', meal: 'breakfast', description: 'Served hot or cold, sweet or unsweetened. Salty soy milk (鹹豆漿) is a curdled savoury version with toppings.', ingredients: ['soy'], ingredientText: 'Soybeans, water, optional sugar', dietary: ['often-vegetarian', 'common-allergens'], tone: 'cream', image: 'images/food/soy-milk.webp', imageAlt: 'Inside a soy milk breakfast shop in Taipei, with a counter and menu boards' },
  { id: 'fan-tuan', english: 'Rice roll (fan tuan)', chinese: '飯糰', pinyin: 'fàntuán', meal: 'breakfast', description: 'Sticky rice wrapped tightly around fillings such as fried dough stick, pickled radish and pork floss.', ingredients: ['rice', 'pork', 'wheat', 'egg'], ingredientText: 'Glutinous rice, fried dough, pickles, pork floss, egg', dietary: ['vegetarian-versions', 'contains-pork'], tone: 'warm' },
  { id: 'you-tiao', english: 'Fried dough stick', chinese: '油條', pinyin: 'yóutiáo', meal: 'breakfast', description: 'A long golden fried dough stick, often eaten with soy milk or wrapped in a sesame flatbread (燒餅油條).', ingredients: ['wheat'], ingredientText: 'Wheat flour, oil', dietary: ['often-vegetarian'], tone: 'warm', image: 'images/food/you-tiao.webp', imageAlt: 'A pile of golden fried dough sticks' },
  { id: 'lu-rou-fan', english: 'Braised pork rice', chinese: '滷肉飯', pinyin: 'lǔròufàn', meal: 'rice', description: 'Finely chopped pork belly braised in soy sauce and spices, spooned over rice. Cheap, filling and everywhere.', ingredients: ['pork', 'soy', 'rice'], ingredientText: 'Pork belly, soy sauce, shallots, spices, rice', dietary: ['contains-pork', 'contains-meat'], tone: 'deep', image: 'images/food/lu-rou-fan.webp', imageAlt: 'A bowl of braised pork rice with a piece of braised pork and pickled cucumber, Taichung' },
  { id: 'chicken-rice', english: 'Turkey or chicken rice', chinese: '雞肉飯', pinyin: 'jīròufàn', meal: 'rice', description: 'Shredded chicken or turkey over rice with a savoury sauce and fried shallots — famously associated with Chiayi.', ingredients: ['chicken', 'rice', 'soy'], ingredientText: 'Shredded poultry, rice, shallot oil (may use lard)', dietary: ['contains-meat'], tone: 'cream', image: 'images/food/chicken-rice.webp', imageAlt: 'A bowl of shredded turkey rice topped with fried shallots' },
  { id: 'beef-noodles', english: 'Beef noodle soup', chinese: '牛肉麵', pinyin: 'niúròu miàn', meal: 'noodles', description: 'Taiwan’s signature noodle soup: tender braised beef in a rich broth, either red-braised (紅燒) or clear (清燉).', ingredients: ['beef', 'wheat', 'soy'], ingredientText: 'Beef, wheat noodles, soy-based or clear broth, vegetables', dietary: ['contains-meat', 'can-be-spicy'], tone: 'deep', image: 'images/food/beef-noodles.webp', imageAlt: 'A bowl of red-braised beef noodle soup with chunks of beef' },
  { id: 'dan-dan', english: 'Sesame noodles', chinese: '麻醬麵', pinyin: 'májiàng miàn', meal: 'noodles', description: 'Noodles tossed in sesame paste, soy sauce and vinegar. Often vegetarian, though some versions add minced meat.', ingredients: ['wheat', 'soy'], ingredientText: 'Wheat noodles, sesame paste, soy sauce', dietary: ['vegetarian-versions', 'common-allergens'], tone: 'warm', image: 'images/food/dan-dan.webp', imageAlt: 'Noodles with shredded cucumber and a small bowl of sesame sauce' },
  { id: 'wonton', english: 'Wonton soup', chinese: '餛飩湯', pinyin: 'húntun tāng', meal: 'dumplings', description: 'Silky dumplings, often filled with pork or shrimp, in a light broth.', ingredients: ['pork', 'seafood', 'wheat'], ingredientText: 'Wheat wrappers, pork and/or shrimp filling, broth', dietary: ['contains-pork', 'contains-seafood'], tone: 'cream', image: 'images/food/wonton.webp', imageAlt: 'A bowl of wonton soup with greens, Taipei' },
  { id: 'dumplings', english: 'Boiled dumplings', chinese: '水餃', pinyin: 'shuǐjiǎo', meal: 'dumplings', description: 'Ordered by the piece. Pork and cabbage is the classic; many shops also sell vegetable dumplings.', ingredients: ['pork', 'wheat', 'vegetables'], ingredientText: 'Wheat wrappers, pork or vegetable filling', dietary: ['vegetarian-versions', 'contains-pork'], tone: 'cream', image: 'images/food/dumplings.webp', imageAlt: 'Boiled dumplings in a bowl' },
  { id: 'xiao-long-bao', english: 'Soup dumplings', chinese: '小籠包', pinyin: 'xiǎolóngbāo', meal: 'dumplings', description: 'Steamed dumplings filled with pork and hot broth. Bite a small hole and let them cool before eating.', ingredients: ['pork', 'wheat'], ingredientText: 'Wheat wrapper, pork, gelatinous broth', dietary: ['contains-pork'], tone: 'cream', image: 'images/food/xiao-long-bao.webp', imageAlt: 'Soup dumplings in a bamboo steamer at Din Tai Fung' },
  { id: 'bento', english: 'Taiwanese bento', chinese: '便當', pinyin: 'biàndāng', meal: 'bento', description: 'A boxed meal of rice, a main (fried chicken leg, pork chop, fish) and several vegetable sides. Sold at bento shops, stations and convenience stores.', ingredients: ['rice', 'chicken', 'pork', 'vegetables', 'egg'], ingredientText: 'Rice, a meat or fish main, vegetables, egg', dietary: ['contains-meat', 'vegetarian-versions'], tone: 'green', image: 'images/food/bento.webp', imageAlt: 'A railway bento box with rice, a meat main, sausage and vegetables, Fenqihu' },
  { id: 'self-serve-buffet', english: 'Self-serve buffet (zi zhu can)', chinese: '自助餐', pinyin: 'zìzhùcān', meal: 'bento', description: 'Choose dishes from a counter and pay by weight or by item. Common near universities and great for vegetables.', ingredients: ['rice', 'vegetables', 'pork', 'chicken', 'seafood'], ingredientText: 'Varies — many vegetable and meat dishes', dietary: ['vegetarian-versions'], tone: 'green', image: 'images/food/self-serve-buffet.webp', imageAlt: 'A self-serve buffet counter with trays of vegetables and other dishes, Taipei' },
  { id: 'scallion-pancake', english: 'Scallion pancake', chinese: '蔥油餅', pinyin: 'cōngyóubǐng', meal: 'street', description: 'Flaky pan-fried flatbread with spring onions, often with an egg added.', ingredients: ['wheat', 'egg'], ingredientText: 'Wheat dough, spring onion, oil, optional egg', dietary: ['often-vegetarian'], tone: 'warm', image: 'images/food/scallion-pancake.webp', imageAlt: 'A pan-fried scallion pancake cut into wedges on a plate, Taipei' },
  { id: 'gua-bao', english: 'Pork belly bun (gua bao)', chinese: '刈包', pinyin: 'guàbāo', meal: 'street', description: 'A soft folded bun filled with braised pork belly, pickled mustard greens, peanut powder and coriander.', ingredients: ['pork', 'wheat', 'peanut'], ingredientText: 'Steamed bun, pork belly, peanut powder, greens', dietary: ['contains-pork', 'common-allergens'], tone: 'deep', image: 'images/food/gua-bao.webp', imageAlt: 'A gua bao: a folded steamed bun filled with braised pork belly, in a paper wrapper' },
  { id: 'oyster-omelette', english: 'Oyster omelette', chinese: '蚵仔煎', pinyin: 'ézǎi jiān (Taiwanese: ô-á-tsian)', meal: 'street', description: 'A night-market classic of small oysters, egg and starch, topped with a sweet red sauce.', ingredients: ['seafood', 'egg'], ingredientText: 'Oysters, egg, sweet-potato starch, greens, sauce', dietary: ['contains-seafood', 'common-allergens'], tone: 'warm', image: 'images/food/oyster-omelette.webp', imageAlt: 'An oyster omelette topped with a sweet red sauce, Tainan' },
  { id: 'fried-chicken', english: 'Taiwanese fried chicken', chinese: '雞排', pinyin: 'jīpái', meal: 'street', description: 'A huge, crispy flattened chicken cutlet seasoned with pepper salt and optionally chilli.', ingredients: ['chicken', 'wheat'], ingredientText: 'Chicken, batter, seasoning', dietary: ['contains-meat', 'can-be-spicy'], tone: 'warm', image: 'images/food/fried-chicken.webp', imageAlt: 'Two large fried chicken cutlets on a grill rack at Shilin Market' },
  { id: 'sweet-potato', english: 'Roasted sweet potato', chinese: '烤地瓜', pinyin: 'kǎo dìguā', meal: 'dessert', description: 'Sold warm in convenience stores and from street carts — a cheap, filling snack.', ingredients: ['vegetables'], ingredientText: 'Sweet potato', dietary: ['often-vegetarian'], tone: 'warm', image: 'images/food/sweet-potato.webp', imageAlt: 'A small truck selling roasted sweet potatoes on a Taipei street' },
  { id: 'shaved-ice', english: 'Shaved ice', chinese: '剉冰', pinyin: 'cuòbīng', meal: 'dessert', description: 'Fluffy ice topped with fruit, beans, taro balls or condensed milk. Perfect in summer.', ingredients: ['dairy'], ingredientText: 'Ice, syrup, toppings, sometimes condensed milk', dietary: ['often-vegetarian'], tone: 'green', image: 'images/food/shaved-ice.webp', imageAlt: 'A bowl of shaved ice topped with brown sugar syrup' },
  { id: 'bubble-tea', english: 'Bubble tea', chinese: '珍珠奶茶', pinyin: 'zhēnzhū nǎichá', meal: 'drinks', description: 'Milk tea with chewy tapioca pearls, invented in Taiwan. Customise sweetness and ice level.', ingredients: ['dairy'], ingredientText: 'Tea, milk or creamer, tapioca pearls, sugar', dietary: ['often-vegetarian', 'common-allergens'], tone: 'cream', image: 'images/food/bubble-tea.webp', imageAlt: 'A glass of iced milk tea with tapioca pearls at Chun Shui Tang, Taipei' },
  { id: 'winter-melon-tea', english: 'Winter melon tea', chinese: '冬瓜茶', pinyin: 'dōngguā chá', meal: 'drinks', description: 'Despite the name there are no tea leaves: winter melon is cooked down with sugar into a sweet, caramel-like drink. Sold at drink stands, night markets and in cartons at convenience stores. It is usually pre-sweetened.', ingredients: [], ingredientText: 'Winter melon, brown or cane sugar, water', dietary: ['often-vegetarian'], tone: 'warm', image: 'images/food/winter-melon-tea.webp', imageAlt: 'A cup of iced winter melon tea held in a hand' },
  { id: 'papaya-milk', english: 'Papaya milk', chinese: '木瓜牛奶', pinyin: 'mùguā niúnǎi', meal: 'drinks', description: 'Fresh papaya blended with milk and ice: a classic at fruit-juice stands and night markets. Many stands make other fruit milks too, such as watermelon or banana.', ingredients: ['dairy'], ingredientText: 'Papaya, milk, ice, often sugar', dietary: ['often-vegetarian', 'common-allergens'], tone: 'cream', image: 'images/food/papaya-milk.webp', imageAlt: 'A cup of papaya milk (木瓜牛奶) bought at Liuhe Night Market, Kaohsiung' },
  { id: 'sugarcane-juice', english: 'Sugarcane juice', chinese: '甘蔗汁', pinyin: 'gānzhè zhī', meal: 'drinks', description: 'Juice pressed from fresh sugarcane, sold at stalls in markets, night markets and old streets. Naturally very sweet; some stalls add lemon.', ingredients: [], ingredientText: 'Fresh sugarcane, sometimes lemon', dietary: ['often-vegetarian'], tone: 'green', image: 'images/food/sugarcane-juice.webp', imageAlt: 'A sugarcane juice stall with sugarcane stalks and bottles of green juice, Liuhe Night Market, Kaohsiung' },
  { id: 'lemon-aiyu', english: 'Lemon aiyu jelly drink', chinese: '檸檬愛玉', pinyin: 'níngméng àiyù', meal: 'drinks', description: 'A cool, tangy drink with soft cubes of aiyu jelly, made from the seeds of a fig that grows in Taiwan, in lemon juice and syrup. Popular in summer.', ingredients: [], ingredientText: 'Aiyu jelly, lemon juice, sugar syrup, ice', dietary: ['often-vegetarian'], tone: 'cream', image: 'images/food/lemon-aiyu.webp', imageAlt: 'A large pot of aiyu jelly with floating limes, Shilin Night Market, Taipei' },
  { id: 'oolong-tea', english: 'Oolong tea', chinese: '烏龍茶', pinyin: 'wūlóng chá', meal: 'drinks', description: 'Taiwan is famous for oolong teas such as high-mountain oolong (高山茶). Tea shops serve it hot or iced, and convenience stores sell bottled versions. Check the label or ask if you want it unsweetened.', ingredients: [], ingredientText: 'Oolong tea leaves, water, optional sugar', dietary: ['often-vegetarian'], tone: 'green', image: 'images/food/oolong-tea.webp', imageAlt: 'An oolong tea shop front with a blue sign, Shilin, Taipei' },
  { id: 'passion-fruit-green-tea', english: 'Passion fruit green tea', chinese: '百香綠茶', pinyin: 'bǎixiāng lǜchá', meal: 'drinks', description: 'Green tea shaken with passion fruit pulp and seeds: a popular, milk-free choice at tea shops. Like bubble tea, you can choose the sugar and ice level.', ingredients: [], ingredientText: 'Green tea, passion fruit, sugar, ice', dietary: ['often-vegetarian'], tone: 'warm' },
  { id: 'veg-buffet', english: 'Vegetarian buffet', chinese: '素食自助餐', pinyin: 'sùshí zìzhùcān', meal: 'vegetarian', description: 'Buddhist-style vegetarian restaurants with many dishes, often priced by weight. Many avoid garlic and onion too.', ingredients: ['vegetables', 'soy', 'rice'], ingredientText: 'Vegetables, tofu, mushrooms, rice; may contain egg or dairy', dietary: ['often-vegetarian'], tone: 'green', image: 'images/food/veg-buffet.webp', imageAlt: 'A vegetarian buffet restaurant with a green sign in Taipei' },
  { id: 'stinky-tofu', english: 'Stinky tofu', chinese: '臭豆腐', pinyin: 'chòu dòufu', meal: 'street', description: 'Fermented tofu, fried or stewed, with pickled cabbage. The smell is strong; the taste is milder than you expect.', ingredients: ['soy', 'vegetables'], ingredientText: 'Fermented tofu, pickled cabbage, sauce (may contain pork or seafood)', dietary: ['vegetarian-versions', 'can-be-spicy'], tone: 'deep', image: 'images/food/stinky-tofu.webp', imageAlt: 'Fried stinky tofu served with pickled cabbage' },
  { id: 'lu-wei', english: 'Braised snacks (lu wei)', chinese: '滷味', pinyin: 'lǔwèi', meal: 'street', description: 'Pick items from a basket — tofu, noodles, vegetables, meat — and they are simmered in a spiced broth.', ingredients: ['soy', 'vegetables', 'pork', 'wheat'], ingredientText: 'Your choice of items simmered in a shared broth', dietary: ['vegetarian-versions', 'can-be-spicy'], tone: 'deep', image: 'images/food/lu-wei.webp', imageAlt: 'A plate of braised snacks: dried tofu and fish cakes with spring onion, Tainan' },
]

export const DIETARY_OPTIONS: DietaryOption[] = [
  { id: 'vegetarian', label: 'I am vegetarian', chinese: '我吃素，不吃肉和海鮮。', pinyin: 'Wǒ chī sù, bù chī ròu hé hǎixiān.', group: 'diet' },
  { id: 'vegan', label: 'I am vegan', chinese: '我吃全素，不吃肉、海鮮、蛋、奶製品和蜂蜜。', pinyin: 'Wǒ chī quánsù, bù chī ròu, hǎixiān, dàn, nǎizhìpǐn hé fēngmì.', group: 'diet' },
  { id: 'halal', label: 'I eat halal food only', chinese: '我只吃清真食物，不吃豬肉，也不吃含酒精的食物。', pinyin: 'Wǒ zhǐ chī qīngzhēn shíwù, bù chī zhūròu, yě bù chī hán jiǔjīng de shíwù.', group: 'diet' },
  { id: 'no-pork', label: 'No pork', chinese: '我不吃豬肉（包含豬油）。', pinyin: 'Wǒ bù chī zhūròu (bāohán zhūyóu).', group: 'avoid' },
  { id: 'no-beef', label: 'No beef', chinese: '我不吃牛肉。', pinyin: 'Wǒ bù chī niúròu.', group: 'avoid' },
  { id: 'no-seafood', label: 'No seafood', chinese: '我不吃海鮮。', pinyin: 'Wǒ bù chī hǎixiān.', group: 'avoid' },
  { id: 'no-spicy', label: 'No spicy food', chinese: '我不吃辣。', pinyin: 'Wǒ bù chī là.', group: 'avoid' },
  { id: 'no-alcohol', label: 'No alcohol in food', chinese: '請不要加酒（米酒、料理酒）。', pinyin: 'Qǐng bù yào jiā jiǔ (mǐjiǔ, liàolǐ jiǔ).', group: 'avoid' },
  { id: 'allergy-peanut', label: 'Peanut allergy', chinese: '我對花生過敏。', pinyin: 'Wǒ duì huāshēng guòmǐn.', group: 'allergy' },
  { id: 'allergy-nuts', label: 'Tree-nut allergy', chinese: '我對堅果過敏。', pinyin: 'Wǒ duì jiānguǒ guòmǐn.', group: 'allergy' },
  { id: 'allergy-shellfish', label: 'Shellfish allergy', chinese: '我對蝦、蟹和貝類過敏。', pinyin: 'Wǒ duì xiā, xiè hé bèilèi guòmǐn.', group: 'allergy' },
  { id: 'allergy-egg', label: 'Egg allergy', chinese: '我對蛋過敏。', pinyin: 'Wǒ duì dàn guòmǐn.', group: 'allergy' },
  { id: 'allergy-milk', label: 'Milk allergy', chinese: '我對牛奶和乳製品過敏。', pinyin: 'Wǒ duì niúnǎi hé rǔzhìpǐn guòmǐn.', group: 'allergy' },
  { id: 'allergy-wheat', label: 'Wheat / gluten allergy', chinese: '我對小麥（麩質）過敏。', pinyin: 'Wǒ duì xiǎomài (fūzhì) guòmǐn.', group: 'allergy' },
  { id: 'allergy-soy', label: 'Soy allergy', chinese: '我對黃豆過敏。', pinyin: 'Wǒ duì huángdòu guòmǐn.', group: 'allergy' },
]

/** Closing sentences added to every generated dietary card. */
export const DIETARY_CARD_CLOSING = {
  allergy: { chinese: '過敏很嚴重，請確認食材，也請避免交叉污染。', pinyin: 'Guòmǐn hěn yánzhòng, qǐng quèrèn shícái, yě qǐng bìmiǎn jiāochā wūrǎn.', english: 'My allergy is serious. Please check the ingredients and avoid cross-contact.' },
  general: { chinese: '請問這道菜可以嗎？謝謝！', pinyin: 'Qǐngwèn zhè dào cài kěyǐ ma? Xièxie!', english: 'Is this dish OK for me? Thank you!' },
}

export interface DietaryCard {
  lines: DietaryOption[]
  hasAllergy: boolean
  chinese: string
  pinyin: string
  english: string
}

/** Build the text of a dietary communication card from selected option ids (unknown ids ignored, order follows DIETARY_OPTIONS). */
export function buildDietaryCard(selectedIds: string[]): DietaryCard | null {
  const lines = DIETARY_OPTIONS.filter((o) => selectedIds.includes(o.id))
  if (lines.length === 0) return null
  const hasAllergy = lines.some((l) => l.group === 'allergy')
  const closing = [...(hasAllergy ? [DIETARY_CARD_CLOSING.allergy] : []), DIETARY_CARD_CLOSING.general]
  return {
    lines,
    hasAllergy,
    chinese: ['不好意思，', ...lines.map((l) => l.chinese), ...closing.map((c) => c.chinese)].join('\n'),
    pinyin: ['Bù hǎoyìsi,', ...lines.map((l) => l.pinyin), ...closing.map((c) => c.pinyin)].join('\n'),
    english: ['Excuse me,', ...lines.map((l) => l.label + '.'), ...closing.map((c) => c.english)].join('\n'),
  }
}
