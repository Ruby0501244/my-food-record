import type {
  CategoryStat,
  FoodRecord,
  RankingItem,
  StatsSummary,
  TrendData,
} from '../types';

const countValues = (values: string[]) => {
  const counts = new Map<string, number>();
  values.filter(Boolean).forEach((value) => {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  });
  return counts;
};

const toRanking = (counts: Map<string, number>, limit?: number): RankingItem[] => {
  const ranking = [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));

  return limit ? ranking.slice(0, limit) : ranking;
};

export function calculateStats(records: FoodRecord[]) {
  const statsSummary: StatsSummary = {
    totalRecords: records.length,
    totalShops: new Set(records.map((record) => record.shopName).filter(Boolean)).size,
    totalCities: new Set(records.map((record) => record.city).filter(Boolean)).size,
    totalCountries: new Set(records.map((record) => record.country).filter(Boolean)).size,
  };

  const categoryCounts = countValues(records.flatMap((record) => record.categoryTags));
  const sourceCounts = countValues(records.flatMap((record) => record.sourceTags));
  const categoryStats: CategoryStat[] = toRanking(categoryCounts).map(({ name, count }) => ({
    category: name,
    count,
  }));
  const sourceStats = Object.fromEntries(sourceCounts);
  const shopRanking = toRanking(countValues(records.map((record) => record.shopName)), 5);
  const cityRanking = toRanking(countValues(records.map((record) => record.city)), 5);

  const monthlyCounts = new Map<string, number>();
  records.forEach((record) => {
    const month = record.date.slice(0, 7);
    if (month) monthlyCounts.set(month, (monthlyCounts.get(month) ?? 0) + 1);
  });
  const trendData: TrendData[] = [...monthlyCounts.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([period, count]) => ({ period, count }));

  return {
    statsSummary,
    categoryStats,
    sourceStats,
    shopRanking,
    cityRanking,
    trendData,
  };
}
