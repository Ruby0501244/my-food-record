import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TodayPickCard from '../components/TodayPickCard';
import StatsCards from '../components/StatsCards';
import QuickActions from '../components/QuickActions';
import RecentList from '../components/RecentList';
import { useFoodData } from '../context/FoodDataContext';
import { calculateStats } from '../data/calculateStats';

function Home() {
  const navigate = useNavigate();
  const { records } = useFoodData();
  const { statsSummary } = calculateStats(records);
  const [currentPick, setCurrentPick] = useState(records[0]);

  const handleRefresh = () => {
    if (records.length === 0) return;
    const randomIndex = Math.floor(Math.random() * records.length);
    setCurrentPick(records[randomIndex]);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      <TodayPickCard
        record={currentPick}
        onRefresh={handleRefresh}
        onViewAll={() => navigate('/records')}
      />
      
      <StatsCards stats={statsSummary} />
      
      <QuickActions />
      
      <RecentList records={records} />
    </div>
  );
}

export default Home;
