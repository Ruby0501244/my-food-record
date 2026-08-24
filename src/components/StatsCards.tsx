import { StatsSummary } from '../types';

interface StatsCardsProps {
  stats?: StatsSummary;
}

function StatsCards({
  stats = { totalRecords: 0, totalShops: 0, totalCities: 0, totalCountries: 0 },
}: StatsCardsProps) {
  const cards = [
    { label: '累计记录', value: stats.totalRecords, suffix: '篇' },
    { label: '店铺数', value: stats.totalShops, suffix: '家' },
    { label: '城市数', value: stats.totalCities, suffix: '个' },
    { label: '国家数', value: stats.totalCountries, suffix: '个' },
  ];

  return (
    <div data-cmp="StatsCards" className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-card rounded-xl shadow-custom p-6 text-center"
        >
          <div className="text-4xl font-display font-bold text-primary mb-2">
            {card.value}
          </div>
          <div className="text-sm text-muted-foreground">
            {card.label}
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;
