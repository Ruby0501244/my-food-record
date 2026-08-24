import { UtensilsCrossedIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
}

function EmptyState({
  title = '暂无记录',
  description = '还没有美食记录，快来添加第一条吧',
  actionLabel = '新增记录',
}: EmptyStateProps) {
  const navigate = useNavigate();

  return (
    <div data-cmp="EmptyState" className="flex flex-col items-center justify-center py-16 text-center">
      <UtensilsCrossedIcon className="w-16 h-16 text-muted mb-4" />
      <h3 className="text-xl font-display font-bold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground mb-6">{description}</p>
      <button
        onClick={() => navigate('/add')}
        className="px-6 py-3 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-opacity font-medium"
      >
        {actionLabel}
      </button>
    </div>
  );
}

export default EmptyState;
