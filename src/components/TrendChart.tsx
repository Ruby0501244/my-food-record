import { TrendingUpIcon } from 'lucide-react';
import { TrendData } from '../types';

interface TrendChartProps {
  data?: TrendData[];
}

function TrendChart({
  data = [],
}: TrendChartProps) {
  const maxCount = Math.max(...data.map((d) => d.count), 1);

  return (
    <div data-cmp="TrendChart" className="bg-card rounded-xl shadow-custom p-6">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUpIcon className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-display font-bold text-foreground">记录趋势</h3>
      </div>
      
      <div className="flex items-end gap-3 h-48">
        {data.map((item, index) => {
          const height = (item.count / maxCount) * 100;
          
          return (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full relative">
                <div
                  className="w-full bg-primary/20 rounded-t-lg transition-all hover:bg-primary/30"
                  style={{ height: `${height}%` }}
                >
                  <div
                    className="absolute bottom-0 w-full bg-primary rounded-t-lg transition-all"
                    style={{ height: `${height * 0.6}%` }}
                  />
                </div>
              </div>
              <span className="text-xs text-muted-foreground">{item.period}</span>
              <span className="text-sm font-medium text-foreground">{item.count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TrendChart;
