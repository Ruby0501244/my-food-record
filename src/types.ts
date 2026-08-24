export type Rating = 1 | 2 | 3;

export type SourceType = '外卖' | '堂食';

export interface Tag {
  id: string;
  name: string;
  category: 'category' | 'source' | 'shop' | 'city' | 'country';
}

export interface FoodRecord {
  id: string;
  name: string;
  image: string;
  amount: number;
  date: string;
  rating: Rating;
  sourceTags: string[];
  shopName: string;
  city: string;
  country: string;
  address: string;
  categoryTags: string[];
}

export interface StatsSummary {
  totalRecords: number;
  totalShops: number;
  totalCities: number;
  totalCountries: number;
}

export interface CategoryStat {
  category: string;
  count: number;
}

export interface RankingItem {
  name: string;
  count: number;
}

export interface TrendData {
  period: string;
  count: number;
}
