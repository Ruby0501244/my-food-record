import { FoodRecord } from '../types';
import { useNavigate } from 'react-router-dom';

interface RecentListProps {
  records?: FoodRecord[];
}

function RecentList({
  records = [],
}: RecentListProps) {
  const navigate = useNavigate();

  return (
    <div data-cmp="RecentList" className="w-full">
      <h3 className="text-xl font-display font-bold text-foreground mb-4">最近记录</h3>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {records.slice(0, 3).map((record) => (
          <button
            key={record.id}
            onClick={() => navigate('/records')}
            className="flex-shrink-0 w-48 bg-card rounded-xl shadow-custom overflow-hidden hover:shadow-lg transition-shadow"
          >
            <img
              src={record.image}
              alt={record.name}
              className="w-full h-32 object-cover"
            />
            <div className="p-3">
              <h4 className="font-medium text-foreground truncate">{record.name}</h4>
              <p className="text-sm text-muted-foreground mt-1">{record.shopName}</p>
              <div className="flex items-center gap-1 mt-2">
                {[...Array(record.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-500 text-xs">★</span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default RecentList;
