import { useState } from 'react';
import AppHeader from '../components/AppHeader';
import SegmentedToggle from '../components/SegmentedToggle';
import FoodCard from '../components/FoodCard';
import FoodGridTile from '../components/FoodGridTile';
import EmptyState from '../components/EmptyState';
import RecordDetailModal from '../components/RecordDetailModal';
import { useFoodData } from '../context/FoodDataContext';
import type { FoodRecord } from '../types';

function Records() {
  const { records } = useFoodData();
  const [viewMode, setViewMode] = useState('本周记录');
  const [selectedRecord, setSelectedRecord] = useState<FoodRecord | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCardClick = (record: FoodRecord) => {
    setSelectedRecord(record);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRecord(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <AppHeader title="美食记录" showAddButton={true} />
      
      <div className="mb-6">
        <SegmentedToggle
          options={['本周记录', '本月记录']}
          value={viewMode}
          onChange={setViewMode}
        />
      </div>
      
      {records.length === 0 ? (
        <EmptyState />
      ) : viewMode === '本周记录' ? (
        <div className="space-y-6">
          {records.map((record) => (
            <FoodCard
              key={record.id}
              record={record}
              onClick={() => handleCardClick(record)}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {records.map((record) => (
            <FoodGridTile
              key={record.id}
              record={record}
              onClick={() => handleCardClick(record)}
            />
          ))}
        </div>
      )}
      
      <RecordDetailModal
        isOpen={isModalOpen}
        record={selectedRecord}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default Records;
