// All trip content lives here. Edit this file to change the plan;
// the page layout reads from it.
//
// This site is PUBLIC. Keep names, passport numbers, booking/PNR codes,
// hotel names/addresses and PINs out of this file.

export type City = 'travel' | 'hangzhou' | 'shanghai';

export interface Stop {
  time?: string;
  title: string;
  zh?: string; // Chinese name: tap it on the site to show a big version to a driver
  note?: string;
  booked?: boolean;
}

export interface Day {
  date: string; // YYYY-MM-DD, local China time
  city: City;
  title: string;
  summary: string;
  stay?: string;
  stops: Stop[];
}

export const trip = {
  title: 'Shanghai & Hangzhou',
  start: '2026-12-06',
  end: '2026-12-12',
  lede: 'Two nights by West Lake, three in Shanghai, one whole day at Disneyland.',
  route: ['Bangkok', 'Shanghai Pudong', 'Hangzhou', 'Shanghai', 'Bangkok'],
};

export const days: Day[] = [
  {
    date: '2026-12-06',
    city: 'hangzhou',
    title: 'Fly in, train to Hangzhou',
    summary: 'A very early flight, an easy afternoon train, and a first look at West Lake at night.',
    stay: 'Hangzhou, beside Fengqi Road metro station, breakfast included',
    stops: [
      { time: '02:05', title: 'Be at Suvarnabhumi', note: 'Check in with Shanghai Airlines. The e-ticket asks for 3 hours before departure.' },
      { time: '05:05', title: 'Flight FM848 to Shanghai Pudong', note: 'Lands 10:35 local time. Shanghai Airlines uses Pudong Terminal 1. Sleep on the plane.', booked: true },
      { time: '10:35', title: 'Land and clear immigration', note: 'Thai passports enter visa-free for up to 30 days. Fill in the online arrival card before we fly. Check that roaming and Alipay work before leaving the airport.' },
      { time: '11:45', title: 'Airport Link Line to Hongqiao', zh: '机场联络线', note: 'From Pudong Airport T1&2 station to Hongqiao Airport T2: about 40 minutes, a train roughly every 15 minutes. Then a 10-minute walk to Hongqiao Railway Station. Backup: Metro Line 2 goes all the way (about 1h40).' },
      { time: '13:00', title: 'Lunch at Hongqiao Railway Station', zh: '虹桥火车站', note: 'Plenty of food inside the station. Our passports are the train tickets. Be at the gate 30 minutes early.' },
      { time: '15:56', title: 'High-speed train to Hangzhou East', zh: '杭州东站', note: 'Arrives 16:41.', booked: true },
      { time: '17:00', title: 'Metro Line 1 to Fengqi Road', zh: '凤起路', note: 'Direct, no change, about 15 minutes. The hotel is right by the station.' },
      { time: 'Evening', title: 'First look at West Lake', zh: '西湖', note: 'Walk down to the lakeshore at Hubin (about 20 minutes) for the night view, then an easy dinner. Early night after a 2 a.m. start.' },
    ],
  },
  {
    date: '2026-12-07',
    city: 'hangzhou',
    title: 'Temple, tea hills and the lake',
    summary: 'The one full day in Hangzhou: Lingyin Temple in the morning, Dragon Well tea village for lunch, West Lake until sunset.',
    stay: 'Hangzhou, same hotel',
    stops: [
      { time: '08:00', title: 'Breakfast at the hotel', note: 'Included for both of us.', booked: true },
      { time: '08:45', title: 'Lingyin Temple and Feilai Feng', zh: '灵隐寺', note: 'Entry to the scenic area is free but needs a timed reservation made in advance with our passports, in the “Hangzhou Lingyin Feilai Peak” mini-program on Alipay or WeChat. The temple halls need an extra ¥30 ticket, bought on site. Open 7:30–17:30. About 25 minutes by taxi.' },
      { time: '12:00', title: 'Lunch in Longjing tea village', zh: '龙井村', note: 'Tea terraces, a farmhouse lunch and a pot of Dragon Well green tea. A short taxi ride from Lingyin.' },
      { time: '14:30', title: 'West Lake by boat and on foot', zh: '苏堤', note: 'Walk part of the Su Causeway, or take a boat out to Three Pools Mirroring the Moon (三潭印月).' },
      { time: '16:30', title: 'Sunset on the Bai Causeway', zh: '断桥', note: 'Sunset is just before 5 p.m. in December. Broken Bridge is at the end of the causeway.' },
      { time: '18:30', title: 'Hangzhou dinner, then Hefang Street', zh: '河坊街', note: 'West Lake vinegar fish, Dongpo pork, Longjing shrimp. Then snacks and lanterns along the old street.' },
    ],
  },
  {
    date: '2026-12-08',
    city: 'shanghai',
    title: 'Back to Shanghai, skyline at night',
    summary: 'A slow morning, a 45-minute train, and Lujiazui from 546 metres up as the city lights come on.',
    stay: 'Shanghai, Pudong, a short walk from Pudian Road metro station',
    stops: [
      { time: '08:00', title: 'Breakfast, last lake walk', booked: true },
      { time: '10:45', title: 'Check out, Line 1 to Hangzhou East', note: 'Check-out is before noon. Leave time for station security.' },
      { time: '11:53', title: 'Train to Shanghai Hongqiao', zh: '上海虹桥站', note: 'Arrives 12:38.', booked: true },
      { time: '13:00', title: 'Metro to the hotel', zh: '浦电路', note: 'Line 2 to Century Avenue (世纪大道), then one stop on Line 4 or Line 6 to Pudian Road. About 1h15. A DiDi is about 40 minutes.' },
      { time: '14:00', title: 'Check in and rest' },
      { time: '16:00', title: 'Shanghai Tower observation deck', zh: '上海中心大厦', note: 'Floor 118, 546 metres up. Go up before sunset (about 4:50 p.m.) to watch day turn into night. Book a timed ticket ahead.' },
      { time: '18:00', title: 'Lujiazui riverside and the Bund lights', zh: '外滩', note: 'Walk the Pudong riverside for the view across to the Bund, then take the cheap river ferry over to see it up close.' },
      { time: 'Night', title: 'Dinner and an early night', note: 'Disneyland starts early tomorrow.' },
    ],
  },
  {
    date: '2026-12-09',
    city: 'shanghai',
    title: 'Shanghai Disneyland',
    summary: 'In with the Early Park Entry Pass, the big rides before the queues build, and the castle show at night.',
    stay: 'Shanghai, same hotel',
    stops: [
      { time: '06:30', title: 'DiDi to Disneyland', zh: '上海迪士尼乐园', note: 'About 40 minutes from the hotel. By metro: Line 6 to Gaoqing Road (高青路), change to Line 11 to Disney Resort, about an hour.' },
      { time: 'Early', title: 'Early Park Entry', note: 'Our tickets include the Early Park Entry Pass: in up to one hour before official opening. Check the official opening time in the Shanghai Disney Resort app the day before.', booked: true },
      { time: 'Morning', title: 'Big rides first', note: 'Spend the early hour on the longest queues: TRON Lightcycle Power Run, Zootopia: Hot Pursuit, Soaring Over the Horizon. Then Pirates of the Caribbean and Seven Dwarfs Mine Train.' },
      { time: 'Midday', title: 'Lunch and shows', note: 'Order food in the app to skip lines. If a queue is huge, Premier Access for single rides can be bought in the app.' },
      { time: 'Evening', title: 'Castle night show', note: 'Check the show time in the app and find a spot in front of the castle 30–45 minutes early. It gets cold after dark.' },
      { time: 'Night', title: 'Disneytown, then back', note: 'Metro Line 11 or a DiDi to the hotel.' },
    ],
  },
  {
    date: '2026-12-10',
    city: 'shanghai',
    title: 'Old Shanghai and the French Concession',
    summary: 'Yu Garden at opening, soup dumplings, the Bund by day, plane-tree streets and cafés, then the river at night.',
    stay: 'Shanghai, same hotel',
    stops: [
      { time: '08:45', title: 'Yu Garden at opening time', zh: '豫园', note: 'Open Tuesday–Sunday 9:00–16:30, last entry 16:00. Book in the “Shanghai Yuyuan” WeChat account or buy at the south gate. Metro to Yuyuan Garden station.' },
      { time: '10:30', title: 'Xiaolongbao in the old town', zh: '南翔馒头店', note: 'Nanxiang Steamed Bun Restaurant by the zigzag bridge is the famous one, so expect a queue. Then the City God Temple bazaar.' },
      { time: '12:00', title: 'The Bund in daylight', zh: '南京东路', note: 'About 20 minutes on foot from Yu Garden, then up Nanjing Road East pedestrian street.' },
      { time: '14:00', title: 'Former French Concession', zh: '武康路', note: 'Wukang Road and Wukang Mansion, then Anfu Road (安福路) for cafés and small shops. Metro to Shanghai Library or Jiaotong University station.' },
      { time: '17:30', title: 'Tianzifang or Xintiandi', zh: '新天地', note: 'Old lane houses, lights and dinner.' },
      { time: '19:30', title: 'Huangpu River night cruise', note: 'About an hour on the water, leaving from the Bund side. Buy on Trip.com or at the pier.' },
    ],
  },
  {
    date: '2026-12-11',
    city: 'shanghai',
    title: 'A slow last day, fly home',
    summary: 'Check out at noon, leave the bags at the hotel, pick one plan for the afternoon, late flight home.',
    stops: [
      { time: '10:30', title: 'Pack and check out', note: 'Check-out is before 12:00. Leave the bags at the front desk.', zh: '可以寄存行李吗？' },
      { time: '12:00', title: 'Plan A: Jing’an and cafés', zh: '静安寺', note: 'Jing’an Temple, Nanjing Road West, one last plate of shengjian bao.' },
      { time: 'or', title: 'Plan B: Zhujiajiao water town', zh: '朱家角', note: 'Canals and stone bridges on Metro Line 17, about 1h30 each way from Pudong. Only if we still have the energy; be back at the hotel by 17:30.' },
      { time: 'or', title: 'Plan C: stay close', note: 'Century Park is a short walk from the hotel. Slow lunch, coffee, souvenirs.' },
      { time: '18:00', title: 'Collect bags, go to Pudong Airport', zh: '浦东国际机场 T1', note: 'DiDi is about 45 minutes. Or Line 6 to Century Avenue, Line 2 to Longyang Road, then the Maglev (8 minutes). Aim to arrive by 19:20.' },
      { time: '22:20', title: 'Flight FM841 home', note: 'Lands in Bangkok at 01:55 on Saturday 12 December.', booked: true },
    ],
  },
];

export const food = {
  shanghai: [
    { zh: '小笼包', name: 'Xiaolongbao', note: 'Soup dumplings. Bite a small hole, sip the soup, then eat.' },
    { zh: '生煎包', name: 'Shengjian bao', note: 'Pan-fried pork buns with a crisp base. Yang’s Dumplings (小杨生煎) is the easy chain.' },
    { zh: '葱油拌面', name: 'Scallion oil noodles', note: 'Simple, cheap, very Shanghai.' },
    { zh: '红烧肉', name: 'Red-braised pork', note: 'Sweet, glossy, the home-cooking classic.' },
    { zh: '大闸蟹', name: 'Hairy crab', note: 'Autumn into early winter is the season.' },
  ],
  hangzhou: [
    { zh: '西湖醋鱼', name: 'West Lake vinegar fish', note: 'Poached fish in a sweet-sour sauce.' },
    { zh: '东坡肉', name: 'Dongpo pork', note: 'Slow-braised pork belly, melts.' },
    { zh: '龙井虾仁', name: 'Longjing shrimp', note: 'River shrimp stir-fried with Dragon Well tea leaves.' },
    { zh: '片儿川', name: 'Pian’er chuan', note: 'Local noodle soup with pork, bamboo shoots and pickled greens.' },
    { zh: '龙井茶', name: 'Dragon Well tea', note: 'Drink it in the village where it grows.' },
  ],
  tip: 'Dianping (大众点评) is the local review app. Alipay can also take queue numbers at busy restaurants.',
};

export const booked = [
  'Flights Bangkok ⇄ Shanghai Pudong',
  'Hangzhou hotel, 6–8 Dec, with breakfast',
  'Shanghai hotel, 8–11 Dec',
  'Train Shanghai Hongqiao → Hangzhou East, 6 Dec',
  'Train Hangzhou East → Shanghai Hongqiao, 8 Dec',
  'Disneyland 1-day tickets + Early Park Entry, 9 Dec',
];

export const todo = [
  { id: 'passport', text: 'Passports valid for 6+ months after the trip' },
  { id: 'arrival-card', text: 'China online arrival card (free on the official NIA site or the “NIA 12367” app; fake sites charge a fee)' },
  { id: 'alipay', text: 'Alipay installed, Visa card linked, a small test payment done' },
  { id: 'bank', text: 'Overseas and online payments switched on in the banking app' },
  { id: 'data', text: 'Roaming or a travel eSIM. Google, LINE, Instagram and Facebook are blocked on Chinese Wi-Fi and SIMs' },
  { id: 'lingyin', text: 'Lingyin Temple time slot booked for Mon 7 Dec, at least a day ahead' },
  { id: 'tower', text: 'Shanghai Tower ticket for Tue 8 Dec, around 4 p.m.' },
  { id: 'disney-app', text: 'Shanghai Disney Resort app installed, tickets linked' },
  { id: 'apps', text: 'Apps: Alipay, DiDi, Trip.com, Apple Maps or Amap, a translator with offline Chinese' },
  { id: 'offline', text: 'Screenshots of every booking and both hotel addresses in Chinese' },
];

export const packing = {
  weather: 'Early December in Shanghai and Hangzhou: about 11°C in the day and 2–5°C at night, windy by the river, only a few rainy days.',
  items: [
    'A warm puffer or down jacket',
    'Layers: thermal top, sweater',
    'Scarf, gloves, a beanie for Disneyland at night',
    'Comfortable walking shoes (expect 15,000+ steps a day)',
    'Small umbrella',
    'Power bank in hand luggage',
    'Plug adapter (Thai two-pin plugs usually fit, but bring one)',
    'Passports on us every day: trains, Lingyin and hotels all check them',
    'Lip balm and moisturiser, the air is dry',
  ],
};

export const phrases = [
  { zh: '你好', pinyin: 'nǐ hǎo', en: 'Hello' },
  { zh: '谢谢', pinyin: 'xièxie', en: 'Thank you' },
  { zh: '多少钱？', pinyin: 'duōshao qián?', en: 'How much?' },
  { zh: '我要这个', pinyin: 'wǒ yào zhège', en: 'I’ll have this one' },
  { zh: '不要辣', pinyin: 'bú yào là', en: 'Not spicy, please' },
  { zh: '可以用支付宝吗？', pinyin: 'kěyǐ yòng zhīfùbǎo ma?', en: 'Can I pay with Alipay?' },
  { zh: '洗手间在哪里？', pinyin: 'xǐshǒujiān zài nǎlǐ?', en: 'Where is the toilet?' },
  { zh: '请带我去这里', pinyin: 'qǐng dài wǒ qù zhèlǐ', en: 'Please take me here (show the address)' },
  { zh: '可以寄存行李吗？', pinyin: 'kěyǐ jìcún xíngli ma?', en: 'Can we leave our bags here?' },
];
