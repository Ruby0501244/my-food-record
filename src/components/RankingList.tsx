import { RankingItem } from '../types';

interface RankingListProps {
  title?: string;
  data?: RankingItem[];
}

function RankingList({
  title = '热门排名',
  data = [],
}: RankingListProps) {
  return (
    <div data-cmp="RankingList" className="bg-card rounded-xl shadow-custom p-6">
      <h3 className="text-lg font-display font-bold text-foreground mb-4">{title}</h3>
      
      <div className="space-y-3">
        {data.slice(0, 5).map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            <span className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold ${
              index === 0 ? 'bg-primary text-primary-foreground' :
              index === 1 ? 'bg-secondary text-foreground' :
              index === 2 ? 'bg-muted text-foreground' :
              'bg-muted/50 text-muted-foreground'
            }`}>
              {index + 1}
            </span>
            <span className="flex-1 text-foreground font-medium truncate">{item.name}</span>
            <span className="text-sm text-muted-foreground">{item.count}次</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RankingList;
