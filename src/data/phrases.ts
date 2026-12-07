import type { Phrase, PhraseCategory } from '../types/content'

export const PHRASE_CATEGORIES: { id: PhraseCategory; label: string }[] = [
  { id: 'greetings', label: 'Greetings & basics' },
  { id: 'transport', label: 'Transport & directions' },
  { id: 'food', label: 'Food & dining' },
  { id: 'shopping', label: 'Shopping & payment' },
  { id: 'campus', label: 'University & campus' },
  { id: 'housing', label: 'Accommodation' },
  { id: 'numbers', label: 'Numbers & money' },
  { id: 'help', label: 'Asking for help' },
]

/**
 * Practical phrases in Taiwanese Mandarin usage, written in Traditional
 * Chinese with Hanyu Pinyin tone marks. Tone sandhi (e.g. 不 bù → bú) is
 * shown as written in dictionaries, not as spoken.
 */
export const PHRASES: Phrase[] = [
  // Greetings & basics
  { id: 'hello', category: 'greetings', english: 'Hello', chinese: '你好', pinyin: 'Nǐ hǎo', context: 'A polite all-purpose greeting.' },
  { id: 'thank-you', category: 'greetings', english: 'Thank you', chinese: '謝謝', pinyin: 'Xièxie', context: 'Use it often — in shops, on buses and with staff.' },
  { id: 'youre-welcome', category: 'greetings', english: 'You’re welcome', chinese: '不客氣', pinyin: 'Bù kèqì', context: 'Reply when someone thanks you.' },
  { id: 'sorry', category: 'greetings', english: 'Sorry', chinese: '對不起', pinyin: 'Duìbùqǐ', context: 'An apology, e.g. after bumping into someone.' },
  { id: 'excuse-me', category: 'greetings', english: 'Excuse me (to get attention)', chinese: '不好意思', pinyin: 'Bù hǎoyìsi', context: 'Very common in Taiwan: to get attention, squeeze past or apologise lightly.' },
  { id: 'goodbye', category: 'greetings', english: 'Goodbye', chinese: '再見', pinyin: 'Zàijiàn', context: 'When leaving. “Bye-bye” (拜拜) is also widely used.' },
  { id: 'my-name-is', category: 'greetings', english: 'My name is …', chinese: '我叫…', pinyin: 'Wǒ jiào …', context: 'Introduce yourself; add your name at the end.' },
  { id: 'im-a-student', category: 'greetings', english: 'I am an international student', chinese: '我是國際學生', pinyin: 'Wǒ shì guójì xuéshēng', context: 'Helpful context when dealing with offices or new people.' },
  { id: 'little-chinese', category: 'greetings', english: 'I only speak a little Chinese', chinese: '我只會說一點中文', pinyin: 'Wǒ zhǐ huì shuō yīdiǎn Zhōngwén', context: 'Sets expectations so people slow down or use gestures.' },
  { id: 'speak-slowly', category: 'greetings', english: 'Could you speak more slowly?', chinese: '可以說慢一點嗎？', pinyin: 'Kěyǐ shuō màn yīdiǎn ma?', context: 'When someone is speaking too fast.' },
  { id: 'dont-understand', category: 'greetings', english: 'I don’t understand', chinese: '我聽不懂', pinyin: 'Wǒ tīng bù dǒng', context: 'Literally “I hear but don’t understand”.' },
  { id: 'speak-english', category: 'greetings', english: 'Do you speak English?', chinese: '你會說英文嗎？', pinyin: 'Nǐ huì shuō Yīngwén ma?', context: 'Ask politely before switching language.' },

  // Transport & directions
  { id: 'where-mrt', category: 'transport', english: 'Where is the MRT station?', chinese: '捷運站在哪裡？', pinyin: 'Jiéyùn zhàn zài nǎlǐ?', context: 'MRT is called 捷運 (jiéyùn) in Taiwan.' },
  { id: 'where-bus-stop', category: 'transport', english: 'Where is the bus stop?', chinese: '公車站在哪裡？', pinyin: 'Gōngchē zhàn zài nǎlǐ?', context: 'In Taiwan a city bus is 公車 (gōngchē).' },
  { id: 'go-to-address', category: 'transport', english: 'Please take me to this address', chinese: '請帶我到這個地址', pinyin: 'Qǐng dài wǒ dào zhège dìzhǐ', context: 'Say this to a taxi driver while showing the address in Chinese.' },
  { id: 'does-this-go', category: 'transport', english: 'Does this go to Taipei Main Station?', chinese: '這個有到台北車站嗎？', pinyin: 'Zhège yǒu dào Táiběi Chēzhàn ma?', context: 'Replace the destination with where you are going.' },
  { id: 'which-exit', category: 'transport', english: 'Which exit should I take?', chinese: '我要從幾號出口出去？', pinyin: 'Wǒ yào cóng jǐ hào chūkǒu chūqù?', context: 'MRT stations have numbered exits.' },
  { id: 'get-off-here', category: 'transport', english: 'I’d like to get off here', chinese: '我要在這裡下車', pinyin: 'Wǒ yào zài zhèlǐ xià chē', context: 'Tell a taxi or bus driver where to stop.' },
  { id: 'how-long', category: 'transport', english: 'How long does it take?', chinese: '要多久？', pinyin: 'Yào duōjiǔ?', context: 'Ask about travel time.' },
  { id: 'turn-left-right', category: 'transport', english: 'Turn left / turn right', chinese: '左轉／右轉', pinyin: 'Zuǒ zhuǎn / Yòu zhuǎn', context: 'Useful when guiding a taxi driver.' },
  { id: 'go-straight', category: 'transport', english: 'Go straight', chinese: '直走', pinyin: 'Zhí zǒu', context: 'Directions for walking or driving.' },

  // Food & dining
  { id: 'this-one', category: 'food', english: 'I’d like this one, please', chinese: '我要這個，謝謝', pinyin: 'Wǒ yào zhège, xièxie', context: 'Point at a menu photo or dish while saying this.' },
  { id: 'for-here', category: 'food', english: 'For here, please', chinese: '內用', pinyin: 'Nèiyòng', context: 'Staff often ask 內用還是外帶？ — eat in or take away?' },
  { id: 'take-away', category: 'food', english: 'To take away, please', chinese: '外帶', pinyin: 'Wàidài', context: 'Answer when you want your food packed.' },
  { id: 'no-spicy', category: 'food', english: 'Not spicy, please', chinese: '不要辣', pinyin: 'Bù yào là', context: 'Ask for no chilli.' },
  { id: 'little-spicy', category: 'food', english: 'A little spicy', chinese: '小辣', pinyin: 'Xiǎo là', context: 'Common spice levels: 小辣, 中辣 (medium), 大辣 (hot).' },
  { id: 'vegetarian-q', category: 'food', english: 'Is there a vegetarian option?', chinese: '有素食嗎？', pinyin: 'Yǒu sùshí ma?', context: 'Taiwan has many vegetarian (素食) restaurants.' },
  { id: 'no-meat', category: 'food', english: 'I don’t eat meat', chinese: '我不吃肉', pinyin: 'Wǒ bù chī ròu', context: 'A simple statement of preference.' },
  { id: 'menu', category: 'food', english: 'May I see the menu?', chinese: '可以給我菜單嗎？', pinyin: 'Kěyǐ gěi wǒ càidān ma?', context: 'Ask for the menu.' },
  { id: 'english-menu', category: 'food', english: 'Do you have an English menu?', chinese: '有英文菜單嗎？', pinyin: 'Yǒu Yīngwén càidān ma?', context: 'Many restaurants near universities have one.' },
  { id: 'bill', category: 'food', english: 'The bill, please', chinese: '請幫我結帳', pinyin: 'Qǐng bāng wǒ jiézhàng', context: 'In many small eateries you pay at the counter instead.' },
  { id: 'less-sugar', category: 'food', english: 'Half sugar, less ice', chinese: '半糖少冰', pinyin: 'Bàn táng shǎo bīng', context: 'Drink shops let you choose sugar and ice levels.' },
  { id: 'delicious', category: 'food', english: 'This is delicious!', chinese: '很好吃！', pinyin: 'Hěn hǎochī!', context: 'A friendly compliment to the cook.' },

  // Shopping & payment
  { id: 'how-much', category: 'shopping', english: 'How much is this?', chinese: '這個多少錢？', pinyin: 'Zhège duōshǎo qián?', context: 'Point to the item while asking.' },
  { id: 'card-ok', category: 'shopping', english: 'Can I pay by card?', chinese: '可以刷卡嗎？', pinyin: 'Kěyǐ shuākǎ ma?', context: '刷卡 means paying by credit or debit card.' },
  { id: 'easycard-pay', category: 'shopping', english: 'Can I pay with EasyCard?', chinese: '可以用悠遊卡嗎？', pinyin: 'Kěyǐ yòng Yōuyóukǎ ma?', context: 'Many convenience stores and chains accept EasyCard.' },
  { id: 'top-up', category: 'shopping', english: 'I’d like to top up my card', chinese: '我要加值', pinyin: 'Wǒ yào jiāzhí', context: 'Say this at a convenience store counter with your EasyCard.' },
  { id: 'need-bag', category: 'shopping', english: 'I need a bag', chinese: '我需要袋子', pinyin: 'Wǒ xūyào dàizi', context: 'Plastic bags are usually not free in Taiwan.' },
  { id: 'no-bag', category: 'shopping', english: 'No bag, thanks', chinese: '不用袋子，謝謝', pinyin: 'Bù yòng dàizi, xièxie', context: 'Bring a reusable bag.' },
  { id: 'heat-up', category: 'shopping', english: 'Could you heat this up?', chinese: '可以幫我加熱嗎？', pinyin: 'Kěyǐ bāng wǒ jiārè ma?', context: 'Convenience stores often heat packaged meals for you.' },
  { id: 'receipt-carrier', category: 'shopping', english: 'No need for a printed receipt', chinese: '不用發票，謝謝', pinyin: 'Bù yòng fāpiào, xièxie', context: 'Receipts (發票) double as lottery tickets; you may be asked about them.' },

  // University & campus
  { id: 'where-library', category: 'campus', english: 'Where is the library?', chinese: '圖書館在哪裡？', pinyin: 'Túshūguǎn zài nǎlǐ?', context: 'Swap 圖書館 for any building name.' },
  { id: 'intl-office', category: 'campus', english: 'Where is the Office of International Affairs?', chinese: '國際事務處在哪裡？', pinyin: 'Guójì Shìwù Chù zài nǎlǐ?', context: 'The office that supports international students.' },
  { id: 'which-classroom', category: 'campus', english: 'Which classroom is this course in?', chinese: '這門課在哪間教室？', pinyin: 'Zhè mén kè zài nǎ jiān jiàoshì?', context: 'Useful during the first week of classes.' },
  { id: 'student-id-q', category: 'campus', english: 'Where do I get my student ID?', chinese: '學生證要在哪裡領？', pinyin: 'Xuéshēng zhèng yào zài nǎlǐ lǐng?', context: 'Ask at registration or the international office.' },
  { id: 'professor-question', category: 'campus', english: 'Professor, I have a question', chinese: '老師，我有一個問題', pinyin: 'Lǎoshī, wǒ yǒu yī gè wèntí', context: 'Students usually address teachers as 老師.' },
  { id: 'print-here', category: 'campus', english: 'Can I print here?', chinese: '這裡可以列印嗎？', pinyin: 'Zhèlǐ kěyǐ lièyìn ma?', context: 'Ask at the library, computer centre or a copy shop.' },
  { id: 'wifi-password', category: 'campus', english: 'What is the Wi-Fi password?', chinese: 'Wi-Fi 密碼是什麼？', pinyin: 'Wi-Fi mìmǎ shì shénme?', context: 'Cafés and study spaces often post the password.' },

  // Accommodation
  { id: 'check-in-phrase', category: 'housing', english: 'I’d like to check in', chinese: '我要辦理入住', pinyin: 'Wǒ yào bànlǐ rùzhù', context: 'At a dormitory office or hotel.' },
  { id: 'broken', category: 'housing', english: 'This is broken', chinese: '這個壞了', pinyin: 'Zhège huài le', context: 'Report a problem; point at the item.' },
  { id: 'no-hot-water', category: 'housing', english: 'There is no hot water', chinese: '沒有熱水', pinyin: 'Méiyǒu rèshuǐ', context: 'Tell the dorm office or landlord.' },
  { id: 'garbage-time', category: 'housing', english: 'When does the garbage truck come?', chinese: '垃圾車幾點來？', pinyin: 'Lèsè chē jǐ diǎn lái?', context: 'Garbage trucks come at set times in many neighbourhoods.' },
  { id: 'aircon', category: 'housing', english: 'How do I use the air conditioner?', chinese: '冷氣要怎麼用？', pinyin: 'Lěngqì yào zěnme yòng?', context: 'Some dorms use prepaid or card-operated air conditioning.' },

  // Numbers & money
  { id: 'num-1-5', category: 'numbers', english: 'One, two, three, four, five', chinese: '一、二、三、四、五', pinyin: 'Yī, èr, sān, sì, wǔ', context: 'Basic counting.' },
  { id: 'num-6-10', category: 'numbers', english: 'Six, seven, eight, nine, ten', chinese: '六、七、八、九、十', pinyin: 'Liù, qī, bā, jiǔ, shí', context: 'Basic counting.' },
  { id: 'hundred', category: 'numbers', english: 'One hundred dollars', chinese: '一百塊', pinyin: 'Yībǎi kuài', context: '塊 (kuài) is the everyday word for a dollar; 元 (yuán) is written on signs.' },
  { id: 'too-expensive', category: 'numbers', english: 'That’s a bit expensive', chinese: '有點貴', pinyin: 'Yǒudiǎn guì', context: 'Bargaining is uncommon in shops but sometimes possible at markets.' },
  { id: 'two-of-these', category: 'numbers', english: 'Two of these, please', chinese: '這個兩個', pinyin: 'Zhège liǎng gè', context: 'When counting things, “two” is 兩 (liǎng), not 二.' },
  { id: 'change', category: 'numbers', english: 'Do you have change?', chinese: '有零錢嗎？', pinyin: 'Yǒu língqián ma?', context: '零錢 means small change or coins.' },

  // Asking for help
  { id: 'help', category: 'help', english: 'Help!', chinese: '救命！', pinyin: 'Jiùmìng!', context: 'For emergencies. Call 110 for police and 119 for fire or ambulance.' },
  { id: 'call-ambulance', category: 'help', english: 'Please call an ambulance', chinese: '請叫救護車', pinyin: 'Qǐng jiào jiùhùchē', context: 'Emergency number for ambulances is 119.' },
  { id: 'im-lost', category: 'help', english: 'I’m lost', chinese: '我迷路了', pinyin: 'Wǒ mílù le', context: 'Shop staff and police stations can help.' },
  { id: 'feel-unwell', category: 'help', english: 'I don’t feel well', chinese: '我不舒服', pinyin: 'Wǒ bù shūfu', context: 'Tell staff, a teacher or a pharmacist.' },
  { id: 'where-hospital', category: 'help', english: 'Where is the nearest hospital?', chinese: '最近的醫院在哪裡？', pinyin: 'Zuìjìn de yīyuàn zài nǎlǐ?', context: 'For smaller problems, ask for a clinic: 診所 (zhěnsuǒ).' },
  { id: 'lost-wallet', category: 'help', english: 'I lost my wallet', chinese: '我的錢包不見了', pinyin: 'Wǒ de qiánbāo bùjiàn le', context: 'Report to the nearest police station or MRT lost and found.' },
  { id: 'can-you-help', category: 'help', english: 'Could you help me?', chinese: '可以幫我一下嗎？', pinyin: 'Kěyǐ bāng wǒ yīxià ma?', context: 'A polite way to ask anyone for help.' },
  { id: 'allergic', category: 'help', english: 'I am allergic to …', chinese: '我對…過敏', pinyin: 'Wǒ duì … guòmǐn', context: 'Add the allergen in the middle, e.g. 我對花生過敏 (peanuts).' },
]
