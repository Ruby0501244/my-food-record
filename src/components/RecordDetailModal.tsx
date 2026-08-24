import { XIcon, MapPinIcon, StoreIcon } from 'lucide-react';
import { FoodRecord } from '../types';
import StarRating from './StarRating';
import TagChip from './TagChip';

interface RecordDetailModalProps {
  isOpen?: boolean;
  record?: FoodRecord | null;
  onClose?: () => void;
}

function RecordDetailModal({
  isOpen = false,
  record = null,
  onClose = () => {},
}: RecordDetailModalProps) {
  if (!record) return null;

  return (
    <div
      data-cmp="RecordDetailModal"
      className={`fixed inset-0 z-50 flex items-center justify-center ${isOpen ? '' : 'hidden'}`}
    >
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      
      <div className="relative bg-card rounded-xl shadow-custom max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card z-10 flex items-center justify-between p-4 border-b border-border">
          <h3 className="text-xl font-display font-bold text-foreground">记录详情</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6">
          <img
            src={record.image}
            alt={record.name}
            className="w-full h-64 object-cover rounded-xl mb-6"
          />
          
          <div className="space-y-4">
            <div>
              <h4 className="text-2xl font-display font-bold text-foreground mb-2">{record.name}</h4>
              <p className="text-3xl font-bold text-primary">¥{record.amount}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-1">日期</p>
              <p className="text-foreground">{record.date}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-2">评价</p>
              <StarRating rating={record.rating} size="lg" />
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-2">标签</p>
              <div className="flex flex-wrap gap-2">
                {record.sourceTags.map((tag, index) => (
                  <TagChip key={`source-${index}`} label={tag} color="accent" />
                ))}
                {record.categoryTags.map((tag, index) => (
                  <TagChip key={`category-${index}`} label={tag} color="primary" />
                ))}
              </div>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-2">店铺信息</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <StoreIcon className="w-4 h-4 text-muted-foreground" />
                  <span className="text-foreground">{record.shopName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPinIcon className="w-4 h-4 text-muted-foreground" />
                  <span className="text-foreground">{record.city}, {record.country}</span>
                </div>
                <p className="text-sm text-muted-foreground pl-6">{record.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecordDetailModal;
