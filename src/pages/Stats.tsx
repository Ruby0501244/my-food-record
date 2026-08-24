import { useState } from 'react';
import AppHeader from '../components/AppHeader';
import StatsCards from '../components/StatsCards';
import TagFilterBar from '../components/TagFilterBar';
import StatBarChart from '../components/StatBarChart';
import SourceRatioCard from '../components/SourceRatioCard';
import RankingList from '../components/RankingList';
import TrendChart from '../components/TrendChart';
import { useFoodData } from '../context/FoodDataContext';
import { calculateStats } from '../data/calculateStats';

function Stats() {
  const { records, tags } = useFoodData();
  const { statsSummary, categoryStats, sourceStats, shopRanking, cityRanking, trendData } = calculateStats(records);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <AppHeader title="数据统计" showAddButton={false} />
      
      <div className="space-y-8">
        <StatsCards stats={statsSummary} />
        
        <div>
          <h3 className="text-xl font-display font-bold text-foreground mb-4">标签筛选</h3>
          <TagFilterBar
            tags={tags}
            selectedTag={selectedTag}
            onSelect={setSelectedTag}
          />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <StatBarChart data={categoryStats} />
          <SourceRatioCard data={sourceStats} />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RankingList title="热门店铺" data={shopRanking} />
          <RankingList title="热门城市" data={cityRanking} />
        </div>
        
        <TrendChart data={trendData} />
      </div>
    </div>
  );
}

export default Stats;
