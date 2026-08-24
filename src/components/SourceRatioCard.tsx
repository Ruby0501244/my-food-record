interface SourceRatioCardProps {
  data?: Record<string, number>;
}

function SourceRatioCard({
  data = { '外卖': 4, '堂食': 8 },
}: SourceRatioCardProps) {
  const total = Object.values(data).reduce((sum, val) => sum + val, 0);

  return (
    <div data-cmp="SourceRatioCard" className="bg-card rounded-xl shadow-custom p-6">
      <h3 className="text-lg font-display font-bold text-foreground mb-4">来源统计</h3>
      
      <div className="space-y-4">
        {Object.entries(data).map(([source, count]) => {
          const percentage = total > 0 ? (count / total) * 100 : 0;
          
          return (
            <div key={source}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">{source}</span>
                <span className="text-sm text-muted-foreground">{count}次 ({percentage.toFixed(0)}%)</span>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent rounded-full transition-all"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SourceRatioCard;
