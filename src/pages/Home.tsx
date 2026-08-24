import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TodayPickCard from '../components/TodayPickCard';
import StatsCards from '../components/StatsCards';
import QuickActions from '../components/QuickActions';
import RecentList from '../components/RecentList';
import { foodRecords, statsSummary } from '../data/mockData';

function Home() {
  const navigate = useNavigate();
  const [currentPick, setCurrentPick] = useState(foodRecords[0]);

  const handleRefresh = () => {
    const randomIndex = Math.floor(Math.random() * foodRecords.length);
    setCurrentPick(foodRecords[randomIndex]);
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
      
      <RecentList records={foodRecords} />
    </div>
  );
}

export default Home;
