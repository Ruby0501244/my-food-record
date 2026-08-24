import { MapPinIcon, StoreIcon } from 'lucide-react';
import { FoodRecord } from '../types';
import StarRating from './StarRating';
import TagChip from './TagChip';

interface FoodCardProps {
  record?: FoodRecord;
  onClick?: () => void;
}

function FoodCard({
  record,
  onClick = () => {},
}: FoodCardProps) {
  if (!record) return null;

  return (
    <div
      data-cmp="FoodCard"
      onClick={onClick}
      className="bg-card rounded-xl shadow-custom overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
    >
      <div className="flex flex-col md:flex-row">
        <img
          src={record.image}
          alt={record.name}
          className="w-full md:w-48 h-48 object-cover"
        />
        
        <div className="flex-1 p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-xl font-display font-bold text-foreground">{record.name}</h3>
            <span className="text-lg font-semibold text-primary">¥{record.amount}</span>
          </div>
          
          <p className="text-sm text-muted-foreground mb-3">{record.date}</p>
          
          <StarRating rating={record.rating} size="sm" />
          
          <div className="flex flex-wrap gap-2 mt-4">
            {record.sourceTags.map((tag, index) => (
              <TagChip key={index} label={tag} color="accent" />
            ))}
            <TagChip label={record.shopName} color="primary" />
          </div>
          
          <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <StoreIcon className="w-4 h-4" />
              <span>{record.shopName}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPinIcon className="w-4 h-4" />
              <span>{record.city}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
