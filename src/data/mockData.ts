import { FoodRecord, Tag, StatsSummary, CategoryStat, RankingItem, TrendData } from '../types';

export const tags: Tag[] = [
  { id: 't1', name: '面包', category: 'category' },
  { id: 't2', name: '甜点', category: 'category' },
  { id: 't3', name: '饮料', category: 'category' },
  { id: 't4', name: '快餐', category: 'category' },
  { id: 't5', name: '西餐', category: 'category' },
  { id: 't6', name: '日餐', category: 'category' },
  { id: 't7', name: '法餐', category: 'category' },
  { id: 't8', name: '泰餐', category: 'category' },
  { id: 't9', name: '俄餐', category: 'category' },
  { id: 't10', name: '印度菜', category: 'category' },
  { id: 't11', name: '越南菜', category: 'category' },
  { id: 't12', name: '中餐-湘菜', category: 'category' },
  { id: 't13', name: '川菜', category: 'category' },
  { id: 't14', name: '台湾菜', category: 'category' },
  { id: 't15', name: '粤菜', category: 'category' },
  { id: 't16', name: '云南菜', category: 'category' },
  { id: 't17', name: '江西菜', category: 'category' },
  { id: 't18', name: '重庆菜', category: 'category' },
  { id: 't19', name: '杭帮菜', category: 'category' },
  { id: 't20', name: '京菜', category: 'category' },
  { id: 't21', name: '本帮菜', category: 'category' },
  { id: 't22', name: '苏州菜', category: 'category' },
  { id: 't23', name: '外卖', category: 'source' },
  { id: 't24', name: '堂食', category: 'source' },
  { id: 't25', name: '星巴克', category: 'shop' },
  { id: 't26', name: '麦当劳', category: 'shop' },
  { id: 't27', name: '海底捞', category: 'shop' },
  { id: 't28', name: '西贝莜面村', category: 'shop' },
  { id: 't29', name: '北京', category: 'city' },
  { id: 't30', name: '上海', category: 'city' },
  { id: 't31', name: '广州', category: 'city' },
  { id: 't32', name: '深圳', category: 'city' },
  { id: 't33', name: '成都', category: 'city' },
  { id: 't34', name: '中国', category: 'country' },
  { id: 't35', name: '日本', category: 'country' },
  { id: 't36', name: '泰国', category: 'country' },
];

export const foodRecords: FoodRecord[] = [
  {
    id: 'r1',
    name: '红烧牛肉面',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
    amount: 38,
    date: '2024-01-15',
    rating: 3,
    sourceTags: ['堂食'],
    shopName: '西贝莜面村',
    city: '北京',
    country: '中国',
    address: '北京市朝阳区建国路88号',
    categoryTags: ['中餐-湘菜']
  },
  {
    id: 'r2',
    name: '拿铁咖啡',
    image: 'https://images.unsplash.com/photo-1570968992193-fd9e16c5b993?w=400&h=300&fit=crop',
    amount: 32,
    date: '2024-01-16',
    rating: 2,
    sourceTags: ['外卖'],
    shopName: '星巴克',
    city: '北京',
    country: '中国',
    address: '北京市朝阳区三里屯路19号',
    categoryTags: ['饮料']
  },
  {
    id: 'r3',
    name: '寿司拼盘',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
    amount: 128,
    date: '2024-01-17',
    rating: 3,
    sourceTags: ['堂食'],
    shopName: '寿司郎',
    city: '上海',
    country: '中国',
    address: '上海市黄浦区南京东路100号',
    categoryTags: ['日餐']
  },
  {
    id: 'r4',
    name: '巨无霸套餐',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    amount: 45,
    date: '2024-01-18',
    rating: 2,
    sourceTags: ['外卖'],
    shopName: '麦当劳',
    city: '广州',
    country: '中国',
    address: '广州市天河区天河路208号',
    categoryTags: ['快餐']
  },
  {
    id: 'r5',
    name: '提拉米苏',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',
    amount: 58,
    date: '2024-01-19',
    rating: 3,
    sourceTags: ['堂食'],
    shopName: '必胜客',
    city: '深圳',
    country: '中国',
    address: '深圳市福田区深南大道2001号',
    categoryTags: ['甜点', '西餐']
  },
  {
    id: 'r6',
    name: '泰式绿咖喱',
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop',
    amount: 68,
    date: '2024-01-20',
    rating: 2,
    sourceTags: ['堂食'],
    shopName: '太食兽',
    city: '成都',
    country: '中国',
    address: '成都市锦江区春熙路8号',
    categoryTags: ['泰餐']
  },
  {
    id: 'r7',
    name: '法式可颂',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop',
    amount: 25,
    date: '2024-01-21',
    rating: 3,
    sourceTags: ['堂食'],
    shopName: '巴黎贝甜',
    city: '北京',
    country: '中国',
    address: '北京市海淀区中关村大街1号',
    categoryTags: ['面包', '法餐']
  },
  {
    id: 'r8',
    name: '麻辣火锅',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop',
    amount: 188,
    date: '2024-01-22',
    rating: 3,
    sourceTags: ['堂食'],
    shopName: '海底捞',
    city: '成都',
    country: '中国',
    address: '成都市武侯区人民南路三段1号',
    categoryTags: ['川菜', '重庆菜']
  },
  {
    id: 'r9',
    name: '越南河粉',
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop',
    amount: 42,
    date: '2024-01-23',
    rating: 2,
    sourceTags: ['外卖'],
    shopName: '越味坊',
    city: '上海',
    country: '中国',
    address: '上海市静安区南京西路1266号',
    categoryTags: ['越南菜']
  },
  {
    id: 'r10',
    name: '印度咖喱鸡',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop',
    amount: 78,
    date: '2024-01-24',
    rating: 1,
    sourceTags: ['堂食'],
    shopName: '印度餐厅',
    city: '北京',
    country: '中国',
    address: '北京市朝阳区工体北路4号',
    categoryTags: ['印度菜']
  },
  {
    id: 'r11',
    name: '广式早茶',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop',
    amount: 98,
    date: '2024-01-10',
    rating: 3,
    sourceTags: ['堂食'],
    shopName: '陶陶居',
    city: '广州',
    country: '中国',
    address: '广州市荔湾区第十甫路20号',
    categoryTags: ['粤菜']
  },
  {
    id: 'r12',
    name: '过桥米线',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
    amount: 35,
    date: '2024-01-12',
    rating: 2,
    sourceTags: ['堂食'],
    shopName: '云海肴',
    city: '昆明',
    country: '中国',
    address: '昆明市五华区东风西路1号',
    categoryTags: ['云南菜']
  }
];

export const statsSummary: StatsSummary = {
  totalRecords: 12,
  totalShops: 10,
  totalCities: 6,
  totalCountries: 1
};

export const categoryStats: CategoryStat[] = [
  { category: '中餐-湘菜', count: 1 },
  { category: '饮料', count: 1 },
  { category: '日餐', count: 1 },
  { category: '快餐', count: 1 },
  { category: '甜点', count: 1 },
  { category: '西餐', count: 1 },
  { category: '泰餐', count: 1 },
  { category: '面包', count: 1 },
  { category: '法餐', count: 1 },
  { category: '川菜', count: 1 },
  { category: '重庆菜', count: 1 },
  { category: '越南菜', count: 1 },
  { category: '印度菜', count: 1 },
  { category: '粤菜', count: 1 },
  { category: '云南菜', count: 1 }
];

export const sourceStats = {
  '外卖': 4,
  '堂食': 8
};

export const shopRanking: RankingItem[] = [
  { name: '西贝莜面村', count: 1 },
  { name: '星巴克', count: 1 },
  { name: '寿司郎', count: 1 },
  { name: '麦当劳', count: 1 },
  { name: '海底捞', count: 1 }
];

export const cityRanking: RankingItem[] = [
  { name: '北京', count: 4 },
  { name: '上海', count: 2 },
  { name: '成都', count: 2 },
  { name: '广州', count: 2 },
  { name: '深圳', count: 1 }
];

export const trendData: TrendData[] = [
  { period: '第1周', count: 3 },
  { period: '第2周', count: 5 },
  { period: '第3周', count: 4 },
  { period: '第4周', count: 2 }
];
