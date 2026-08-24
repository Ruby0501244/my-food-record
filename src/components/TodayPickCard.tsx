import { SparklesIcon, UtensilsCrossedIcon } from 'lucide-react';
import { FoodRecord } from '../types';

interface TodayPickCardProps {
  record?: FoodRecord;
  onRefresh?: () => void;
  onViewAll?: () => void;
}

function TodayPickCard({
  record,
  onRefresh = () => {},
  onViewAll = () => {},
}: TodayPickCardProps) {
  if (!record) {
    return (
      <div data-cmp="TodayPickCard" className="w-full bg-gradient-to-r from-primary to-orange-400 rounded-2xl p-8 text-white shadow-custom">
        <div className="flex flex-col items-center justify-center gap-4">
          <UtensilsCrossedIcon className="w-16 h-16 opacity-80" />
          <h2 className="text-3xl font-display font-bold">今天吃什么？</h2>
          <p className="text-lg opacity-90">从已记录的美食中随机推荐一道</p>
          <button
            onClick={onRefresh}
            className="mt-4 px-6 py-3 bg-white text-primary rounded-full font-semibold hover:bg-secondary transition-colors"
          >
            开始推荐
          </button>
        </div>
      </div>
    );
  }

  return (
    <div data-cmp="TodayPickCard" className="w-full bg-gradient-to-r from-primary to-orange-400 rounded-2xl p-8 text-white shadow-custom">
      <div className="flex items-start gap-2 mb-4">
        <SparklesIcon className="w-6 h-6" />
        <span className="text-sm font-medium opacity-90">今日推荐</span>
      </div>
      
      <div className="flex flex-col md:flex-row gap-6 items-center">
        <img
          src={record.image}
          alt={record.name}
          className="w-full md:w-48 h-48 object-cover rounded-xl shadow-lg"
        />
        
        <div className="flex-1">
          <h2 className="text-3xl font-display font-bold mb-2">{record.name}</h2>
          <p className="text-lg opacity-90 mb-1">{record.shopName}</p>
          <div className="flex items-center gap-1 mb-3">
            {[...Array(record.rating)].map((_, i) => (
              <span key={i} className="text-yellow-300">★</span>
            ))}
          </div>
          <p className="text-sm opacity-80">{record.city} · {record.country}</p>
        </div>
      </div>
      
      <div className="flex gap-3 mt-6">
        <button
          onClick={onRefresh}
          className="px-5 py-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors text-sm font-medium"
        >
          换一个
        </button>
        <button
          onClick={onViewAll}
          className="px-5 py-2 bg-white text-primary rounded-full hover:bg-secondary transition-colors text-sm font-medium"
        >
          查看全部记录
        </button>
      </div>
    </div>
  );
}

export default TodayPickCard;
