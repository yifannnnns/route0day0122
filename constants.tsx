
import { CommunityCircle, POI, RoadEvent, RoadSegment, RoadBook, Stay } from './types';

export const COMMUNITIES: CommunityCircle[] = [
  {
    id: 'main-hub',
    name: '主枢纽',
    subtitle: '〇号广场',
    icon: 'explore',
    image: 'https://images.unsplash.com/photo-1506466010722-395ee2bef877?auto=format&fit=crop&q=80&w=1000',
    type: 'main',
    size: 'w-48 h-48'
  },
  {
    id: 'sunset',
    name: '日落摄影',
    icon: 'photo_camera',
    image: 'https://images.unsplash.com/photo-1472120482482-d42104454e81?auto=format&fit=crop&q=80&w=400',
    type: 'satellite',
    position: { top: '5%', left: '10%' },
    size: 'w-28 h-28'
  },
  {
    id: 'cycling',
    name: '海岸骑行',
    icon: 'directions_bike',
    image: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?auto=format&fit=crop&q=80&w=400',
    type: 'satellite',
    position: { top: '10%', right: '12%' },
    size: 'w-32 h-32'
  },
  {
    id: 'seafood',
    name: '海鲜食客',
    icon: 'restaurant',
    image: 'https://images.unsplash.com/photo-1559739511-e9404f553331?auto=format&fit=crop&q=80&w=400',
    type: 'satellite',
    position: { bottom: '10%', left: '8%' },
    size: 'w-32 h-32'
  },
  {
    id: 'vanlife',
    name: '公路旅居',
    icon: 'airport_shuttle',
    image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=400',
    type: 'satellite',
    position: { bottom: '5%', right: '15%' },
    size: 'w-24 h-24'
  }
];

export const POIS: POI[] = [
  { id: '1', name: '宁波轨道交通接驳点', category: 'transit', lat: 29.5800, lng: 121.7800, description: '快到象山第一站，接驳公路自驾之旅。', tags: ['低碳', '便捷'] },
  
  // 驿站服务
  { 
    id: 'srv4', 
    name: '〇号广场·一级驿站', 
    category: 'service', 
    lat: 29.5800, 
    lng: 121.7800, 
    description: '公路起点综合枢纽，提供全方位的游客咨询与高端补给。', 
    tags: ['一级驿站', '枢纽'],
    image: 'https://images.unsplash.com/photo-1528642466221-e37b8a5ea90d?auto=format&fit=crop&w=800'
  },
  { 
    id: 'srv1', 
    name: '塔头旺·二级驿站', 
    category: 'service', 
    lat: 29.5750, 
    lng: 121.7820, 
    description: '提供骑行补给、洗手间、简餐及应急医疗。这里是公路漫游的重要补给站，设施完备。', 
    tags: ['二级驿站', '补给'],
    image: 'https://images.unsplash.com/photo-1528642466221-e37b8a5ea90d?auto=format&fit=crop&w=800'
  },
  { 
    id: 'srv2', 
    name: '沪港·三级驿站', 
    category: 'service', 
    lat: 29.5300, 
    lng: 121.7900, 
    description: '小型景观驿站，提供饮用水及观景休憩。坐落于海滨，景色宜人。', 
    tags: ['三级驿站', '观景'],
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800'
  },
  { 
    id: 'srv3', 
    name: '海口村·二级驿站', 
    category: 'service', 
    lat: 29.4950, 
    lng: 121.8400, 
    description: '全功能服务驿站，支持电动汽车充电及农产品展示。连接村落与公路。', 
    tags: ['二级驿站', '充电'],
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800'
  },

  // 景观与打卡点
  { id: 'bl3', name: '斑斓海岸艺术中心', category: 'scenery', lat: 29.5350, lng: 121.7880, description: '由旧船厂改造的艺术空间，连接过去与未来的海岸美学。', tags: ['艺术', '人文'] },
  { id: 'bl12', name: '落日咖啡', category: 'food', lat: 29.5420, lng: 121.7830, description: '黄避岙西岸最佳日落位，看夕阳坠入西沪港。', tags: ['日落', '景观'] },
  { id: 'bl4', name: '黄鱼咖啡', category: 'food', lat: 29.5280, lng: 121.7950, description: '极具本土特色的咖啡驿站。', tags: ['咖啡', '网红'] }
];

export const ROAD_SEGMENTS: RoadSegment[] = [
  { 
    id: 'rs1', 
    name: '斑斓海岸段', 
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800', 
    description: '西沪内湾，彩色印记',
    fullIntro: '黄避岙乡西岸沿线（西沪港段）是〇号公路最出名的“彩色”路段，这里的西沪港海岸线蜿蜒优美。',
    length: '18.5 KM',
    duration: '40 MIN',
    highlights: ['西沪港内湾', '黄避岙西岸彩色路', '斑斓艺术中心', '落日灯塔'],
    pathData: "M10 40 Q 25 10, 40 40 T 70 40 T 90 20"
  },
  { id: 'rs2', name: '风车奇遇段', image: 'https://images.unsplash.com/photo-1466611653911-95282fc365d5?auto=format&fit=crop&w=800', description: '灵感山脊，风车之舞' },
  { id: 'rs3', name: '跃动山海段', image: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?auto=format&fit=crop&w=800', description: '无限活力，撒欢之旅' },
  { id: 'rs4', name: '渔光古城段', image: 'https://images.unsplash.com/photo-1559739511-e9404f553331?auto=format&fit=crop&w=800', description: '百年渔火，千年古镇' },
  { id: 'rs5', name: '松兰乐活段', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800', description: '沙滩漫步，假日时光' },
  { id: 'rs6', name: '东旦秘境段', image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800', description: '崖壁栈道，海蚀奇观' },
  { id: 'rs7', name: '石浦烟火段', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800', description: '海鲜盛宴，市井温情' },
  { id: 'rs8', name: '高塘孤岛段', image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=800', description: '离岛慢生活，孤勇者路' },
  { id: 'rs9', name: '鹤浦潮玩段', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&w=400', description: '极限帆船，破浪前行' },
  { id: 'rs10', name: '零点回归段', image: 'https://images.unsplash.com/photo-1506466010722-395ee2bef877?auto=format&fit=crop&w=800', description: '环线终点，初心归处' }
];

export const ROAD_BOOKS: RoadBook[] = [
  { 
    id: 'rb1', 
    title: '〇号公路官方完整指南', 
    author: '象山文旅', 
    type: 'official', 
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=400',
    intro: '由象山官方文旅局深度策划，涵盖最经典的点位与体验。',
    points: [
      { id: 'p1', name: '起点：〇号广场', description: '公路漫游的零公里处。', image: 'https://images.unsplash.com/photo-1506466010722-395ee2bef877?auto=format&w=200', coordinate: { x: 20, y: 30 } },
      { id: 'p2', name: '第一站：斑斓海岸', description: '最出片的彩色公路段。', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&w=200', coordinate: { x: 45, y: 40 } }
    ]
  }
];

export const ROAD_STAYS: Stay[] = [
  {
    id: 'stay-0',
    name: '〇感青年旅舍',
    type: 'hostel',
    image: 'https://github.com/user-attachments/assets/e5686009-ac77-4f13-a286-931110a2eb91',
    price: '¥ 99 起',
    rating: '4.9',
    tags: ['社交', '极简'],
    description: '位于公路起点，数字游民的社交中心。',
    locationDesc: '象山县丹东街道零号广场北侧'
  },
  {
    id: 'bl1',
    name: '沐光海太空舱露营地',
    type: 'camping',
    image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=400',
    price: '¥ 599 起',
    rating: '4.8',
    tags: ['海景', '星空']
  }
];

// Added missing EVENTS export for CalendarScreen
export const EVENTS: RoadEvent[] = [
  {
    id: 'e1',
    title: '西沪港日落音乐会',
    date: '05.20',
    time: '17:30 - 20:00',
    location: '落日咖啡草坪',
    type: 'music',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800',
    price: '免费',
    participants: 128
  },
  {
    id: 'e2',
    title: '斑斓海岸后备箱集市',
    date: '05.20',
    time: '10:00 - 18:00',
    location: '斑斓艺术中心广场',
    type: 'market',
    image: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&q=80&w=800',
    price: '免费',
    participants: 350
  },
  {
    id: 'e3',
    title: '环岛骑行挑战赛',
    date: '05.21',
    time: '08:00 - 12:00',
    location: '〇号广场',
    type: 'sport',
    image: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?auto=format&fit=crop&q=80&w=800',
    price: '¥ 99',
    participants: 80
  },
  {
    id: 'e4',
    title: '象山渔文化节',
    date: '05.22',
    time: '09:00 - 17:00',
    location: '石浦渔港古城',
    type: 'culture',
    image: 'https://images.unsplash.com/photo-1528605248644-14dd04cb11c1?auto=format&fit=crop&q=80&w=800',
    price: '¥ 40',
    participants: 1200
  }
];
