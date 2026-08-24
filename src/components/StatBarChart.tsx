import { CategoryStat } from '../types';

interface StatBarChartProps {
  data?: CategoryStat[];
}

function StatBarChart({
  data = [],
}: StatBarChartProps) {
  const maxCount = Math.max(...data.map((d) => d.count), 1);

  return (
    <div data-cmp="StatBarChart" className="bg-card rounded-xl shadow-custom p-6">
      <h3 className="text-lg font-display font-bold text-foreground mb-4">分类统计</h3>
      
      <div className="space-y-3">
        {data.slice(0, 8).map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            <span className="w-20 text-sm text-muted-foreground truncate">{item.category}</span>
            <div className="flex-1 h-6 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: `${(item.count / maxCount) * 100}%` }}
              />
            </div>
            <span className="w-8 text-sm font-medium text-foreground text-right">{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StatBarChart;
