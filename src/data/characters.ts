import type { CharacterGroup, HanziEntry } from '../types/content'

export const CHARACTER_GROUPS: { id: CharacterGroup; label: string }[] = [
  { id: 'greetings', label: 'Greetings & polite words' },
  { id: 'signs', label: 'Signs & safety' },
  { id: 'places', label: 'Places & transport' },
  { id: 'directions', label: 'Directions' },
  { id: 'food', label: 'Food & drink' },
  { id: 'money', label: 'Money & shopping' },
  { id: 'convenience', label: 'Convenience stores' },
  { id: 'everyday', label: 'Campus & everyday' },
]

/**
 * Common characters a newcomer sees on signs, menus and price tags, in
 * Traditional Chinese with Hanyu Pinyin (dictionary tones) and one everyday
 * word that uses each character, and `where` says where you usually see it.
 * Numbers have their own tab.
 */
export const CHARACTERS: HanziEntry[] = [
  // Greetings & polite words
  { id: 'char-you', char: '你', pinyin: 'nǐ', meaning: 'you', where: 'Greetings', group: 'greetings', word: '你好', wordPinyin: 'nǐ hǎo', wordEnglish: 'hello' },
  { id: 'char-i', char: '我', pinyin: 'wǒ', meaning: 'I; me', where: 'Introductions', group: 'greetings', word: '我叫', wordPinyin: 'wǒ jiào', wordEnglish: 'my name is …' },
  { id: 'char-thank', char: '謝', pinyin: 'xiè', meaning: 'thank', where: 'Thanking', group: 'greetings', word: '謝謝', wordPinyin: 'xièxie', wordEnglish: 'thank you' },
  { id: 'char-guest', char: '客', pinyin: 'kè', meaning: 'guest', where: 'Replying to thanks', group: 'greetings', word: '不客氣', wordPinyin: 'bù kèqì', wordEnglish: 'you’re welcome' },
  { id: 'char-please', char: '請', pinyin: 'qǐng', meaning: 'please; invite', where: 'Asking politely', group: 'greetings', word: '請問', wordPinyin: 'qǐngwèn', wordEnglish: 'excuse me, may I ask …' },
  { id: 'char-ask', char: '問', pinyin: 'wèn', meaning: 'ask', where: 'Asking politely', group: 'greetings', word: '問題', wordPinyin: 'wèntí', wordEnglish: 'question; problem' },
  { id: 'char-correct', char: '對', pinyin: 'duì', meaning: 'correct; towards', where: 'Apologising', group: 'greetings', word: '對不起', wordPinyin: 'duìbùqǐ', wordEnglish: 'sorry' },
  { id: 'char-again', char: '再', pinyin: 'zài', meaning: 'again', where: 'Saying goodbye', group: 'greetings', word: '再見', wordPinyin: 'zàijiàn', wordEnglish: 'goodbye' },
  { id: 'char-see', char: '見', pinyin: 'jiàn', meaning: 'see; meet', where: 'Saying goodbye', group: 'greetings', word: '見面', wordPinyin: 'jiànmiàn', wordEnglish: 'to meet up' },
  { id: 'char-early', char: '早', pinyin: 'zǎo', meaning: 'early; morning', where: 'Mornings', group: 'greetings', word: '早安', wordPinyin: 'zǎo’ān', wordEnglish: 'good morning' },
  { id: 'char-joy', char: '歡', pinyin: 'huān', meaning: 'joyful', where: 'Shop entrances', group: 'greetings', word: '歡迎光臨', wordPinyin: 'huānyíng guānglín', wordEnglish: 'welcome (said as you enter a shop)' },

  // Signs & safety
  { id: 'char-enter', char: '入', pinyin: 'rù', meaning: 'enter', where: 'Entrances', group: 'signs', word: '入口', wordPinyin: 'rùkǒu', wordEnglish: 'entrance' },
  { id: 'char-exit', char: '出', pinyin: 'chū', meaning: 'go out', where: 'Exits', group: 'signs', word: '出口', wordPinyin: 'chūkǒu', wordEnglish: 'exit' },
  { id: 'char-mouth', char: '口', pinyin: 'kǒu', meaning: 'mouth; opening', where: 'Exits & corners', group: 'signs', word: '路口', wordPinyin: 'lùkǒu', wordEnglish: 'intersection' },
  { id: 'char-push', char: '推', pinyin: 'tuī', meaning: 'push', where: 'Doors', group: 'signs', word: '推', wordPinyin: 'tuī', wordEnglish: 'push (on doors)' },
  { id: 'char-pull', char: '拉', pinyin: 'lā', meaning: 'pull', where: 'Doors', group: 'signs', word: '拉', wordPinyin: 'lā', wordEnglish: 'pull (on doors)' },
  { id: 'char-open', char: '開', pinyin: 'kāi', meaning: 'open', where: 'Doors & shops', group: 'signs', word: '開門', wordPinyin: 'kāimén', wordEnglish: 'open the door' },
  { id: 'char-close', char: '關', pinyin: 'guān', meaning: 'close', where: 'Doors & shops', group: 'signs', word: '關門', wordPinyin: 'guānmén', wordEnglish: 'close the door; closed' },
  { id: 'char-male', char: '男', pinyin: 'nán', meaning: 'male', where: 'Toilets', group: 'signs', word: '男廁', wordPinyin: 'nán cè', wordEnglish: 'men’s toilet' },
  { id: 'char-female', char: '女', pinyin: 'nǚ', meaning: 'female', where: 'Toilets', group: 'signs', word: '女廁', wordPinyin: 'nǚ cè', wordEnglish: 'women’s toilet' },
  { id: 'char-toilet', char: '廁', pinyin: 'cè', meaning: 'toilet', where: 'Toilets', group: 'signs', word: '廁所', wordPinyin: 'cèsuǒ', wordEnglish: 'toilet' },
  { id: 'char-forbid', char: '禁', pinyin: 'jìn', meaning: 'forbid', where: 'Warning signs', group: 'signs', word: '禁止吸菸', wordPinyin: 'jìnzhǐ xīyān', wordEnglish: 'no smoking' },
  { id: 'char-stop', char: '停', pinyin: 'tíng', meaning: 'stop; park', where: 'Parking signs', group: 'signs', word: '禁止停車', wordPinyin: 'jìnzhǐ tíngchē', wordEnglish: 'no parking' },
  { id: 'char-urgent', char: '急', pinyin: 'jí', meaning: 'urgent', where: 'Emergency signs', group: 'signs', word: '緊急出口', wordPinyin: 'jǐnjí chūkǒu', wordEnglish: 'emergency exit' },
  { id: 'char-danger', char: '危', pinyin: 'wēi', meaning: 'danger', where: 'Warning signs', group: 'signs', word: '危險', wordPinyin: 'wēixiǎn', wordEnglish: 'dangerous' },
  { id: 'char-safe', char: '安', pinyin: 'ān', meaning: 'safe; calm', where: 'Safety signs', group: 'signs', word: '安全', wordPinyin: 'ānquán', wordEnglish: 'safe; safety' },

  // Places & transport
  { id: 'char-station', char: '站', pinyin: 'zhàn', meaning: 'station; stop', where: 'MRT & bus stops', group: 'places', word: '捷運站', wordPinyin: 'jiéyùn zhàn', wordEnglish: 'MRT station' },
  { id: 'char-vehicle', char: '車', pinyin: 'chē', meaning: 'vehicle', where: 'Transport', group: 'places', word: '公車', wordPinyin: 'gōngchē', wordEnglish: 'bus' },
  { id: 'char-ticket', char: '票', pinyin: 'piào', meaning: 'ticket', where: 'Ticket machines', group: 'places', word: '車票', wordPinyin: 'chēpiào', wordEnglish: 'train or bus ticket' },
  { id: 'char-electric', char: '電', pinyin: 'diàn', meaning: 'electricity', where: 'Lifts', group: 'places', word: '電梯', wordPinyin: 'diàntī', wordEnglish: 'lift; elevator' },
  { id: 'char-floor', char: '樓', pinyin: 'lóu', meaning: 'floor; building', where: 'Buildings', group: 'places', word: '樓梯', wordPinyin: 'lóutī', wordEnglish: 'stairs' },
  { id: 'char-door', char: '門', pinyin: 'mén', meaning: 'door; gate', where: 'Gates & doors', group: 'places', word: '門口', wordPinyin: 'ménkǒu', wordEnglish: 'doorway; entrance' },
  { id: 'char-road', char: '路', pinyin: 'lù', meaning: 'road', where: 'Street signs', group: 'places', word: '馬路', wordPinyin: 'mǎlù', wordEnglish: 'road; street' },
  { id: 'char-street', char: '街', pinyin: 'jiē', meaning: 'street', where: 'Street signs', group: 'places', word: '老街', wordPinyin: 'lǎojiē', wordEnglish: 'old street' },
  { id: 'char-medicine', char: '醫', pinyin: 'yī', meaning: 'medicine; doctor', where: 'Hospitals', group: 'places', word: '醫院', wordPinyin: 'yīyuàn', wordEnglish: 'hospital' },
  { id: 'char-drug', char: '藥', pinyin: 'yào', meaning: 'medicine (drug)', where: 'Pharmacies', group: 'places', word: '藥局', wordPinyin: 'yàojú', wordEnglish: 'pharmacy' },
  { id: 'char-post', char: '郵', pinyin: 'yóu', meaning: 'post; mail', where: 'Post offices', group: 'places', word: '郵局', wordPinyin: 'yóujú', wordEnglish: 'post office' },
  { id: 'char-silver', char: '銀', pinyin: 'yín', meaning: 'silver', where: 'Banks', group: 'places', word: '銀行', wordPinyin: 'yínháng', wordEnglish: 'bank' },
  { id: 'char-shop', char: '店', pinyin: 'diàn', meaning: 'shop', where: 'Shop signs', group: 'places', word: '便利商店', wordPinyin: 'biànlì shāngdiàn', wordEnglish: 'convenience store' },

  // Directions
  { id: 'char-east', char: '東', pinyin: 'dōng', meaning: 'east', where: 'Maps & names', group: 'directions', word: '東部', wordPinyin: 'dōngbù', wordEnglish: 'the east (of Taiwan)' },
  { id: 'char-west', char: '西', pinyin: 'xī', meaning: 'west', where: 'Maps & names', group: 'directions', word: '西門', wordPinyin: 'Xīmén', wordEnglish: 'Ximen (west gate), Taipei' },
  { id: 'char-south', char: '南', pinyin: 'nán', meaning: 'south', where: 'Maps & names', group: 'directions', word: '南部', wordPinyin: 'nánbù', wordEnglish: 'the south (of Taiwan)' },
  { id: 'char-north', char: '北', pinyin: 'běi', meaning: 'north', where: 'Maps & names', group: 'directions', word: '臺北', wordPinyin: 'Táiběi', wordEnglish: 'Taipei' },
  { id: 'char-left', char: '左', pinyin: 'zuǒ', meaning: 'left', where: 'Directions', group: 'directions', word: '左轉', wordPinyin: 'zuǒzhuǎn', wordEnglish: 'turn left' },
  { id: 'char-right', char: '右', pinyin: 'yòu', meaning: 'right', where: 'Directions', group: 'directions', word: '右轉', wordPinyin: 'yòuzhuǎn', wordEnglish: 'turn right' },
  { id: 'char-up', char: '上', pinyin: 'shàng', meaning: 'up; on', where: 'Buses & trains', group: 'directions', word: '上車', wordPinyin: 'shàngchē', wordEnglish: 'get on (a bus or train)' },
  { id: 'char-down', char: '下', pinyin: 'xià', meaning: 'down; off', where: 'Buses & trains', group: 'directions', word: '下車', wordPinyin: 'xiàchē', wordEnglish: 'get off' },
  { id: 'char-front', char: '前', pinyin: 'qián', meaning: 'front', where: 'Directions', group: 'directions', word: '前面', wordPinyin: 'qiánmiàn', wordEnglish: 'in front; ahead' },
  { id: 'char-back', char: '後', pinyin: 'hòu', meaning: 'back; after', where: 'Directions', group: 'directions', word: '後面', wordPinyin: 'hòumiàn', wordEnglish: 'behind' },

  // Food & drink
  { id: 'char-eat', char: '吃', pinyin: 'chī', meaning: 'eat', where: 'Eating out', group: 'food', word: '好吃', wordPinyin: 'hǎochī', wordEnglish: 'delicious' },
  { id: 'char-drink', char: '喝', pinyin: 'hē', meaning: 'drink', where: 'Drinks', group: 'food', word: '好喝', wordPinyin: 'hǎohē', wordEnglish: 'tastes good (drinks)' },
  { id: 'char-rice', char: '飯', pinyin: 'fàn', meaning: 'rice; meal', where: 'Menus', group: 'food', word: '白飯', wordPinyin: 'báifàn', wordEnglish: 'plain rice' },
  { id: 'char-noodles', char: '麵', pinyin: 'miàn', meaning: 'noodles', where: 'Menus', group: 'food', word: '牛肉麵', wordPinyin: 'niúròu miàn', wordEnglish: 'beef noodles' },
  { id: 'char-meat', char: '肉', pinyin: 'ròu', meaning: 'meat', where: 'Menus', group: 'food', word: '肉圓', wordPinyin: 'ròuyuán', wordEnglish: 'meatball dumpling (bawan)' },
  { id: 'char-cow', char: '牛', pinyin: 'niú', meaning: 'cow; beef', where: 'Menus', group: 'food', word: '牛肉', wordPinyin: 'niúròu', wordEnglish: 'beef' },
  { id: 'char-pig', char: '豬', pinyin: 'zhū', meaning: 'pig; pork', where: 'Menus', group: 'food', word: '豬肉', wordPinyin: 'zhūròu', wordEnglish: 'pork' },
  { id: 'char-chicken', char: '雞', pinyin: 'jī', meaning: 'chicken', where: 'Menus', group: 'food', word: '雞肉', wordPinyin: 'jīròu', wordEnglish: 'chicken meat' },
  { id: 'char-fish', char: '魚', pinyin: 'yú', meaning: 'fish', where: 'Menus', group: 'food', word: '魚丸', wordPinyin: 'yúwán', wordEnglish: 'fish ball' },
  { id: 'char-egg', char: '蛋', pinyin: 'dàn', meaning: 'egg', where: 'Breakfast shops', group: 'food', word: '蛋餅', wordPinyin: 'dànbǐng', wordEnglish: 'egg crêpe roll' },
  { id: 'char-vegetarian', char: '素', pinyin: 'sù', meaning: 'vegetarian; plain', where: 'Vegetarian food', group: 'food', word: '素食', wordPinyin: 'sùshí', wordEnglish: 'vegetarian food' },
  { id: 'char-spicy', char: '辣', pinyin: 'là', meaning: 'spicy', where: 'Menus', group: 'food', word: '小辣', wordPinyin: 'xiǎo là', wordEnglish: 'mildly spicy' },
  { id: 'char-tea', char: '茶', pinyin: 'chá', meaning: 'tea', where: 'Drink stands', group: 'food', word: '奶茶', wordPinyin: 'nǎichá', wordEnglish: 'milk tea' },
  { id: 'char-water', char: '水', pinyin: 'shuǐ', meaning: 'water', where: 'Drinks', group: 'food', word: '開水', wordPinyin: 'kāishuǐ', wordEnglish: 'drinking water (boiled)' },
  { id: 'char-ice', char: '冰', pinyin: 'bīng', meaning: 'ice; iced', where: 'Drink stands', group: 'food', word: '去冰', wordPinyin: 'qù bīng', wordEnglish: 'no ice' },
  { id: 'char-sugar', char: '糖', pinyin: 'táng', meaning: 'sugar', where: 'Drink stands', group: 'food', word: '半糖', wordPinyin: 'bàn táng', wordEnglish: 'half sugar' },
  { id: 'char-hot', char: '熱', pinyin: 'rè', meaning: 'hot', where: 'Drink stands', group: 'food', word: '熱的', wordPinyin: 'rè de', wordEnglish: 'a hot one (drink)' },

  // Money & shopping
  { id: 'char-yuan', char: '元', pinyin: 'yuán', meaning: 'dollar (written)', where: 'Price tags', group: 'money', word: '100元', wordPinyin: 'yībǎi yuán', wordEnglish: 'NT$100 on a price tag' },
  { id: 'char-kuai', char: '塊', pinyin: 'kuài', meaning: 'dollar (spoken)', where: 'Talking prices', group: 'money', word: '一百塊', wordPinyin: 'yībǎi kuài', wordEnglish: 'a hundred dollars' },
  { id: 'char-money', char: '錢', pinyin: 'qián', meaning: 'money', where: 'Paying', group: 'money', word: '多少錢', wordPinyin: 'duōshǎo qián', wordEnglish: 'how much?' },
  { id: 'char-buy', char: '買', pinyin: 'mǎi', meaning: 'buy', where: 'Shopping', group: 'money', word: '買票', wordPinyin: 'mǎi piào', wordEnglish: 'buy a ticket' },
  { id: 'char-sell', char: '賣', pinyin: 'mài', meaning: 'sell', where: 'Shops & stalls', group: 'money', word: '賣完了', wordPinyin: 'mài wán le', wordEnglish: 'sold out' },
  { id: 'char-discount', char: '折', pinyin: 'zhé', meaning: 'discount', where: 'Sales', group: 'money', word: '八折', wordPinyin: 'bā zhé', wordEnglish: '20% off (you pay 80%)' },
  { id: 'char-card', char: '卡', pinyin: 'kǎ', meaning: 'card', where: 'Paying', group: 'money', word: '悠遊卡', wordPinyin: 'Yōuyóukǎ', wordEnglish: 'EasyCard' },
  { id: 'char-cash', char: '現', pinyin: 'xiàn', meaning: 'now; in cash', where: 'Paying', group: 'money', word: '現金', wordPinyin: 'xiànjīn', wordEnglish: 'cash' },

  // Convenience stores
  { id: 'char-super', char: '超', pinyin: 'chāo', meaning: 'super; beyond', where: 'Store names', group: 'convenience', word: '超商', wordPinyin: 'chāoshāng', wordEnglish: 'convenience store' },
  { id: 'char-trade', char: '商', pinyin: 'shāng', meaning: 'trade; business', where: 'Shop signs', group: 'convenience', word: '商店', wordPinyin: 'shāngdiàn', wordEnglish: 'shop' },
  { id: 'char-convenient', char: '便', pinyin: 'biàn', meaning: 'convenient', where: 'Shop signs', group: 'convenience', word: '便利商店', wordPinyin: 'biànlì shāngdiàn', wordEnglish: 'convenience store' },
  { id: 'char-bag', char: '袋', pinyin: 'dài', meaning: 'bag', where: 'Checkout', group: 'convenience', word: '袋子', wordPinyin: 'dàizi', wordEnglish: 'bag' },
  { id: 'char-bill', char: '帳', pinyin: 'zhàng', meaning: 'account; bill', where: 'Checkout', group: 'convenience', word: '結帳', wordPinyin: 'jiézhàng', wordEnglish: 'pay; check out' },
  { id: 'char-add', char: '加', pinyin: 'jiā', meaning: 'add', where: 'Heating food', group: 'convenience', word: '加熱', wordPinyin: 'jiārè', wordEnglish: 'heat up' },
  { id: 'char-value', char: '值', pinyin: 'zhí', meaning: 'value', where: 'EasyCard top-ups', group: 'convenience', word: '加值', wordPinyin: 'jiāzhí', wordEnglish: 'top up (a card)' },
  { id: 'char-issue', char: '發', pinyin: 'fā', meaning: 'issue; send out', where: 'Receipts', group: 'convenience', word: '發票', wordPinyin: 'fāpiào', wordEnglish: 'receipt (also a lottery ticket)' },
  { id: 'char-print', char: '印', pinyin: 'yìn', meaning: 'print', where: 'Printing kiosks', group: 'convenience', word: '列印', wordPinyin: 'lièyìn', wordEnglish: 'print' },
  { id: 'char-collect', char: '取', pinyin: 'qǔ', meaning: 'take; collect', where: 'Parcel pickup', group: 'convenience', word: '取貨', wordPinyin: 'qǔhuò', wordEnglish: 'collect a parcel' },
  { id: 'char-send', char: '寄', pinyin: 'jì', meaning: 'send by post', where: 'Sending parcels', group: 'convenience', word: '寄件', wordPinyin: 'jìjiàn', wordEnglish: 'send a parcel' },
  { id: 'char-pay-bill', char: '繳', pinyin: 'jiǎo', meaning: 'pay (a bill)', where: 'Bill payments', group: 'convenience', word: '繳費', wordPinyin: 'jiǎofèi', wordEnglish: 'pay a bill' },
  { id: 'char-fee', char: '費', pinyin: 'fèi', meaning: 'fee; cost', where: 'Bill payments', group: 'convenience', word: '電費', wordPinyin: 'diànfèi', wordEnglish: 'electricity bill' },

  // Campus & everyday
  { id: 'char-study', char: '學', pinyin: 'xué', meaning: 'study; learn', where: 'Campus', group: 'everyday', word: '學生', wordPinyin: 'xuéshēng', wordEnglish: 'student' },
  { id: 'char-school', char: '校', pinyin: 'xiào', meaning: 'school', where: 'Campus', group: 'everyday', word: '學校', wordPinyin: 'xuéxiào', wordEnglish: 'school' },
  { id: 'char-class', char: '課', pinyin: 'kè', meaning: 'class; lesson', where: 'Campus', group: 'everyday', word: '上課', wordPinyin: 'shàngkè', wordEnglish: 'go to class' },
  { id: 'char-big', char: '大', pinyin: 'dà', meaning: 'big', where: 'Campus', group: 'everyday', word: '大學', wordPinyin: 'dàxué', wordEnglish: 'university' },
  { id: 'char-small', char: '小', pinyin: 'xiǎo', meaning: 'small', where: 'Menus & signs', group: 'everyday', word: '小吃', wordPinyin: 'xiǎochī', wordEnglish: 'snacks; street food' },
  { id: 'char-middle', char: '中', pinyin: 'zhōng', meaning: 'middle', where: 'Language', group: 'everyday', word: '中文', wordPinyin: 'Zhōngwén', wordEnglish: 'Chinese (language)' },
  { id: 'char-writing', char: '文', pinyin: 'wén', meaning: 'writing; language', where: 'Language', group: 'everyday', word: '英文', wordPinyin: 'Yīngwén', wordEnglish: 'English (language)' },
  { id: 'char-person', char: '人', pinyin: 'rén', meaning: 'person', where: 'Everyday', group: 'everyday', word: '外國人', wordPinyin: 'wàiguó rén', wordEnglish: 'foreigner' },
  { id: 'char-good', char: '好', pinyin: 'hǎo', meaning: 'good', where: 'Everyday', group: 'everyday', word: '你好', wordPinyin: 'nǐ hǎo', wordEnglish: 'hello' },
  { id: 'char-not', char: '不', pinyin: 'bù', meaning: 'not; no', where: 'Everyday', group: 'everyday', word: '不要', wordPinyin: 'bù yào', wordEnglish: 'don’t want' },
  { id: 'char-have', char: '有', pinyin: 'yǒu', meaning: 'have; there is', where: 'Shops', group: 'everyday', word: '有沒有', wordPinyin: 'yǒu méiyǒu', wordEnglish: 'do you have …?' },
  { id: 'char-not-have', char: '沒', pinyin: 'méi', meaning: 'not have', where: 'Shops', group: 'everyday', word: '沒有', wordPinyin: 'méiyǒu', wordEnglish: 'don’t have; there isn’t' },
]
