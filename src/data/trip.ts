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
  at?: string; // key into `places`: puts the stop on the day map and adds an Amap link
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

export interface Place {
  name: string;
  zh: string; // Amap search keyword
  city: '上海' | '杭州';
  lat: number;
  lng: number;
  home?: boolean;
}

export const places: Record<string, Place> = {
  pvg: { name: 'Pudong Airport T1', zh: '浦东国际机场T1航站楼', city: '上海', lat: 31.1508, lng: 121.8044 },
  hqStation: { name: 'Hongqiao Railway Station', zh: '上海虹桥站', city: '上海', lat: 31.1941, lng: 121.3205 },
  hzEast: { name: 'Hangzhou East Station', zh: '杭州东站', city: '杭州', lat: 30.2929, lng: 120.2158 },
  fengqi: { name: 'Hotel (Fengqi Road)', zh: '凤起路地铁站', city: '杭州', lat: 30.2633, lng: 120.1633, home: true },
  in77: { name: 'Feidachu, Hubin in77', zh: '费大厨辣椒炒肉(杭州湖滨in77店)', city: '杭州', lat: 30.2528, lng: 120.1627 },
  lingyin: { name: 'Lingyin Temple', zh: '灵隐寺', city: '杭州', lat: 30.2408, lng: 120.1015 },
  longjing: { name: 'Longjing Village', zh: '龙井村', city: '杭州', lat: 30.2189, lng: 120.1055 },
  huagang: { name: 'Huagang Park', zh: '花港观鱼', city: '杭州', lat: 30.2296, lng: 120.1373 },
  leifeng: { name: 'Leifeng Pagoda', zh: '雷峰塔', city: '杭州', lat: 30.2316, lng: 120.1497 },
  qinghefang: { name: 'Qinghefang', zh: '清河坊历史文化特色街区', city: '杭州', lat: 30.2396, lng: 120.1755 },
  metalhands: { name: 'Metal Hands coffee', zh: '铁手咖啡 大井巷', city: '杭州', lat: 30.2392, lng: 120.1697 },
  brokenBridge: { name: 'Broken Bridge', zh: '断桥残雪', city: '杭州', lat: 30.2593, lng: 120.1524 },
  pudian: { name: 'Hotel (Pudian Road)', zh: '浦电路地铁站', city: '上海', lat: 31.2223, lng: 121.5321, home: true },
  lailai: { name: 'Lai Lai Xiaolong', zh: '莱莱小笼', city: '上海', lat: 31.2362, lng: 121.4773 },
  bund: { name: 'The Bund', zh: '外滩', city: '上海', lat: 31.2403, lng: 121.4906 },
  anta: { name: 'Anta, Nanjing Road East', zh: '安踏 南京东路', city: '上海', lat: 31.236, lng: 121.48 },
  trees: { name: '1000 Trees', zh: '天安千树', city: '上海', lat: 31.2494, lng: 121.4472 },
  disney: { name: 'Shanghai Disneyland', zh: '上海迪士尼乐园', city: '上海', lat: 31.1434, lng: 121.6579 },
  nanxiang: { name: 'Nanxiang', zh: '南翔馒头店(城隍庙店)', city: '上海', lat: 31.2267, lng: 121.4915 },
  chenghuang: { name: 'City God Temple', zh: '上海城隍庙', city: '上海', lat: 31.2257, lng: 121.4925 },
  yugarden: { name: 'Yu Garden', zh: '豫园', city: '上海', lat: 31.2272, lng: 121.4921 },
  dahuchun: { name: 'Dahuchun', zh: '大壶春(豫园店)', city: '上海', lat: 31.2262, lng: 121.491 },
  lubolang: { name: 'Lu Bo Lang', zh: '绿波廊酒楼(豫园总店)', city: '上海', lat: 31.227, lng: 121.4918 },
  longhua: { name: 'Longhua Temple', zh: '龙华寺', city: '上海', lat: 31.1738, lng: 121.4519 },
  wukang: { name: 'Wukang Mansion', zh: '武康大楼', city: '上海', lat: 31.2045, lng: 121.4383 },
  longtime: { name: 'Long Time Ago', zh: '很久以前羊肉串(陕西南路店)', city: '上海', lat: 31.214, lng: 121.459 },
  xiaotao: { name: 'Xiaotao Garden', zh: '小桃园(复兴中路总店)', city: '上海', lat: 31.2133, lng: 121.4572 },
  opera: { name: 'Grand Opera House', zh: '上海大歌剧院', city: '上海', lat: 31.1775, lng: 121.4745 },
};

export const days: Day[] = [
  {
    date: '2026-12-06',
    city: 'hangzhou',
    title: 'Fly in, train to Hangzhou',
    summary: 'A very early flight, an afternoon train, Hunan food by the lake and an early night.',
    stay: 'Hangzhou, beside Fengqi Road metro station, breakfast included',
    stops: [
      { time: '02:05', title: 'Be at Suvarnabhumi', note: 'Check in with Shanghai Airlines. The e-ticket asks for 3 hours before departure.' },
      { time: '05:05', title: 'Flight FM848 to Shanghai Pudong', note: 'Lands 10:35 local time. Shanghai Airlines uses Pudong Terminal 1. Sleep on the plane.', booked: true },
      { time: '10:35', title: 'Land and clear immigration', note: 'Thai passports enter visa-free for up to 30 days. Fill in the online arrival card before we fly. Check that roaming and Alipay work before leaving the airport.', at: 'pvg' },
      { time: '11:45', title: 'Airport Link Line to Hongqiao', zh: '机场联络线', note: 'From Pudong Airport T1&2 station to Hongqiao Airport T2: about 40 minutes, a train roughly every 15 minutes. Then a 10-minute walk to Hongqiao Railway Station. Backup: Metro Line 2 goes all the way (about 1h40).' },
      { time: '13:00', title: 'Lunch at Hongqiao Railway Station', zh: '虹桥火车站', note: 'Plenty of food inside the station. Our passports are the train tickets. If Lingyin is not booked yet, book it on Trip.com now: it must be booked at least a day ahead.', at: 'hqStation' },
      { time: '15:56', title: 'High-speed train to Hangzhou East', zh: '杭州东站', note: 'Arrives 16:41.', booked: true, at: 'hzEast' },
      { time: '17:00', title: 'Metro Line 1 to Fengqi Road, check in', zh: '凤起路', note: 'Direct, about 15 minutes. The hotel is right by the station.', at: 'fengqi' },
      { time: '18:15', title: 'Dinner at Feidachu, Hubin in77', zh: '费大厨辣椒炒肉', note: 'Hunan food, zone E, 3rd floor. Open 11:00–21:00. Get the signature chilli stir-fried pork, eggplant with century egg and a lemon tea. One stop on Line 1 to Longxiangqiao, or a 15-minute walk. Sunday dinner can queue, so be there by 18:15.', at: 'in77' },
      { time: '19:45', title: 'Hubin lakefront at night', zh: '湖滨', note: 'Walk along the lake, then back for an early night after a 2 a.m. start.' },
    ],
  },
  {
    date: '2026-12-07',
    city: 'hangzhou',
    title: 'Lingyin, tea hills, Leifeng at sunset',
    summary: 'An early temple visit, Dragon Well tea village for lunch, the south shore of West Lake, and the old town lit up at night.',
    stay: 'Hangzhou, same hotel',
    stops: [
      { time: '07:30', title: 'Breakfast at the hotel', note: 'Included for both of us.', booked: true, at: 'fengqi' },
      { time: '08:00', title: 'DiDi to Lingyin Temple', note: 'About 25 minutes.' },
      { time: '08:30', title: 'Lingyin Temple and Feilai Feng', zh: '灵隐寺', note: 'Show the Trip.com real-name booking and our physical passports at the gate. The temple halls need an extra ¥30 ticket, bought on site. About 2 hours.', at: 'lingyin' },
      { time: '10:45', title: 'Longjing tea village', zh: '龙井村', note: 'About 15 minutes by DiDi. Free to walk around. Tea terraces, the old imperial tea garden (¥10), then a farmhouse lunch with Dragon Well tea.', at: 'longjing' },
      { time: '13:45', title: 'Huagang Park and the Su Causeway', zh: '花港观鱼', note: 'About 15 minutes by DiDi. A short lakeside walk along the southern end of the causeway.', at: 'huagang' },
      { time: '15:30', title: 'Leifeng Pagoda at sunset', zh: '雷峰塔', note: 'Walk along Nanshan Road. Sunset is about 16:50. Winter hours may end at 17:30, so be inside by 16:00.', at: 'leifeng' },
      { time: '17:20', title: 'Qinghefang and Hefang Street', zh: '清河坊', note: 'About 10 minutes by DiDi. Lanterns come on after 17:00 and the tour groups have mostly left by then.', at: 'qinghefang' },
      { time: '17:45', title: 'Metal Hands coffee', zh: '铁手咖啡 大井巷', note: '81 Dajing Alley, a quiet lane off Hefang Street. Opening hours not confirmed: if it closes early, swap it with Leifeng or go on Tuesday morning.', at: 'metalhands' },
      { time: '19:00', title: 'Dinner around Hefang and Gaoyin Street', zh: '高银街' },
      { time: '20:30', title: 'Back to the hotel', zh: '定安路', note: 'Line 1 from Ding’an Road to Fengqi Road, 2 stops.', at: 'fengqi' },
    ],
  },
  {
    date: '2026-12-08',
    city: 'shanghai',
    title: 'Back to Shanghai: Lai Lai, the Bund, 1000 Trees',
    summary: 'A quiet lake walk, a 45-minute train, crab soup dumplings, the Bund at sunset, shoe shopping and 1000 Trees lit up.',
    stay: 'Shanghai, Pudong, a short walk from Pudian Road metro station',
    stops: [
      { time: '08:00', title: 'Breakfast at the hotel', booked: true, at: 'fengqi' },
      { time: '08:45', title: 'Early walk to Broken Bridge', zh: '断桥', note: 'About 25 minutes on foot each way. Quiet in the morning.', at: 'brokenBridge' },
      { time: '10:30', title: 'Check out', note: 'Check-out is before noon.' },
      { time: '10:50', title: 'Line 1 to Hangzhou East', note: 'Direct from Fengqi Road, about 20 minutes. Leave time for station security.', at: 'hzEast' },
      { time: '11:53', title: 'Train to Shanghai Hongqiao', zh: '上海虹桥站', note: 'Arrives 12:38.', booked: true, at: 'hqStation' },
      { time: '13:00', title: 'Metro to the hotel, check in from 14:00', zh: '浦电路', note: 'Line 2 to Century Avenue (世纪大道), then one stop on Line 4 or Line 6 to Pudian Road. About 1h15.', at: 'pudian' },
      { time: '14:45', title: 'To Nanjing Road East', zh: '南京东路', note: 'Line 6 or 4 to Century Avenue, then Line 2 to East Nanjing Road. About 25 minutes.' },
      { time: '15:30', title: 'Lai Lai Xiaolong', zh: '莱莱小笼', note: '506 Tianjin Road. It reopens at 15:00 after a lunch break, so mid-afternoon has the shortest queue. Crab-and-pork xiaolongbao, and order ginger vinegar. Carry some cash in case cards and Alipay are not accepted.', at: 'lailai' },
      { time: '16:30', title: 'The Bund at sunset', zh: '外滩', note: 'Sunset about 16:55, then the lights come on.', at: 'bund' },
      { time: '17:30', title: 'Shoe shopping on Nanjing Road East', zh: '安踏 南京东路', note: 'Anta flagship on the pedestrian street; check on Amap that it is still open. Shops stay open until about 22:00. Chinese shoe sizes are in mm (265 = 26.5 cm), so try them on.', at: 'anta' },
      { time: '18:45', title: '1000 Trees lit up', zh: '天安千树', note: 'DiDi, about 15 minutes. Look at it first from Changhua Road Bridge, then go up the terraces. Light dinner in the basement food street.', at: 'trees' },
      { time: '20:15', title: 'Back to the hotel', note: 'DiDi about 30 minutes. Early start for Disneyland tomorrow.', at: 'pudian' },
    ],
  },
  {
    date: '2026-12-09',
    city: 'shanghai',
    title: 'Shanghai Disneyland',
    summary: 'In with the Early Park Entry Pass, the big rides before the queues build, and the castle show at night.',
    stay: 'Shanghai, same hotel',
    stops: [
      { time: '06:30', title: 'DiDi to Disneyland', zh: '上海迪士尼乐园', note: 'About 40 minutes from the hotel. By metro: Line 6 to Gaoqing Road (高青路), change to Line 11 to Disney Resort, about an hour.', at: 'disney' },
      { time: 'Early', title: 'Early Park Entry', note: 'Our tickets include the Early Park Entry Pass: in up to one hour before official opening. Check the official opening time in the Shanghai Disney Resort app the day before.', booked: true },
      { time: 'Morning', title: 'Big rides first', note: 'Spend the early hour on the longest queues: TRON Lightcycle Power Run, Zootopia: Hot Pursuit, Soaring Over the Horizon. Then Pirates of the Caribbean and Seven Dwarfs Mine Train.' },
      { time: 'Midday', title: 'Lunch and shows', note: 'Order food in the app to skip lines. If a queue is huge, Premier Access for single rides can be bought in the app.' },
      { time: 'Evening', title: 'Castle night show', note: 'Check the show time in the app and find a spot in front of the castle 30–45 minutes early. It gets cold after dark.' },
      { time: 'Night', title: 'Disneytown, then back', note: 'Metro Line 11 or a DiDi to the hotel.', at: 'pudian' },
    ],
  },
  {
    date: '2026-12-10',
    city: 'shanghai',
    title: 'Old town, Longhua Temple, French Concession',
    summary: 'City God Temple at opening with soup dumplings and pan-fried buns around it, Shanghai’s oldest temple, plane-tree streets and lamb skewers.',
    stay: 'Shanghai, same hotel',
    stops: [
      { time: '07:15', title: 'DiDi to Yuyuan', note: 'About 20 minutes.' },
      { time: '07:45', title: 'Breakfast at Nanxiang', zh: '南翔馒头店', note: 'Opens 07:30 and has almost no queue this early. Soup dumplings by the zigzag bridge.', at: 'nanxiang' },
      { time: '08:30', title: 'City God Temple', zh: '上海城隍庙', note: 'Open 08:30–16:30. Free incense sticks at the entrance.', at: 'chenghuang' },
      { time: '09:30', title: 'Yu Garden and the bazaar (optional)', zh: '豫园', note: 'Tuesday–Sunday 9:00–16:30, last entry 16:00, about ¥40.', at: 'yugarden' },
      { time: '10:45', title: 'Dahuchun pan-fried buns', zh: '大壶春', note: 'Share 4 shengjian bao, about ¥15. Open 08:30–21:30.', at: 'dahuchun' },
      { time: '11:30', title: 'Lunch at Lu Bo Lang', zh: '绿波廊', note: 'Shanghai cuisine, open 11:00–16:00. A few dishes plus the eyebrow pastry (眉毛酥). Keep portions small, it is the third food stop of the morning.', at: 'lubolang' },
      { time: '13:00', title: 'Longhua Temple', zh: '龙华寺', note: 'DiDi about 25 minutes. Shanghai’s oldest temple. Hours not confirmed; temples usually close around 16:30.', at: 'longhua' },
      { time: '15:00', title: 'Former French Concession walk', zh: '武康路', note: 'DiDi about 20 minutes. Fuxing Middle Road, Sinan Road, Wukang Road and Wukang Mansion.', at: 'wukang' },
      { time: '17:00', title: 'Long Time Ago lamb skewers', zh: '很久以前羊肉串', note: 'Shaanxi South Road branch. Take a queue number at the door (dinner waits can be 2–3 hours), keep walking nearby, eat around 18:30. If the wait is huge, come back after 21:00.', at: 'longtime' },
      { time: '20:30', title: 'Back to the hotel', note: 'DiDi about 25 minutes.', at: 'pudian' },
    ],
  },
  {
    date: '2026-12-11',
    city: 'shanghai',
    title: 'Shanghai breakfast, free time, fly home',
    summary: 'Bags at the hotel, a classic local breakfast, an open day for anything we missed, late flight home.',
    stops: [
      { time: '08:30', title: 'Check out, leave bags at the front desk', zh: '可以寄存行李吗？', at: 'pudian' },
      { time: '09:00', title: 'Breakfast at Xiaotao Garden', zh: '小桃园', note: 'Fuxing Middle Road. Youtiao, salty soy milk and egg pancake, about ¥20. Open 05:00–01:30. DiDi about 25 minutes.', at: 'xiaotao' },
      { time: '10:30', title: 'Free time until about 14:00', zh: '安福路', note: 'Anything we skipped: Wukang Road, 1000 Trees by day, or cafés on Anfu Road.' },
      { time: '14:30', title: 'Shanghai Grand Opera House photos', zh: '上海大歌剧院', note: 'The new “Chinese fan” opera house by the river in Expo Cultural Park, opened October 2026. Photos outside are free: shoot the fan from below and walk all the way round. Going up the spiral stairs to the roof terrace needs a timed, real-name ticket (about ¥50 when it first opened); check Trip.com first, it may only be sold through the official WeChat account. DiDi, or Line 7 to Houtan, exit 4, about 860 m walk.', at: 'opera' },
      { time: '17:30', title: 'Collect bags', note: 'About 15 minutes by DiDi from the opera house.', at: 'pudian' },
      { time: '18:00', title: 'Go to Pudong Airport', zh: '浦东国际机场 T1', note: 'DiDi is about 45 minutes. Or Line 6 to Century Avenue, Line 2 to Longyang Road, then the Maglev (8 minutes). Aim to arrive by 19:20.', at: 'pvg' },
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
  { id: 'lingyin', text: 'Lingyin + Feilai Feng booked on Trip.com for Mon 7 Dec, 08:30, with both passports (by 6 Dec at the latest)' },
  { id: 'cash', text: 'Some cash, about ¥200 (Lai Lai may be cash only)' },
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
