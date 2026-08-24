import { PlusIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AppHeaderProps {
  title?: string;
  showAddButton?: boolean;
}

function AppHeader({
  title = '美食记录',
  showAddButton = true,
}: AppHeaderProps) {
  const navigate = useNavigate();

  return (
    <div data-cmp="AppHeader" className="flex items-center justify-between py-4 px-6 bg-card rounded-lg shadow-custom mb-6">
      <h1 className="text-2xl font-display font-bold text-foreground">{title}</h1>
      {showAddButton && (
        <button
          onClick={() => navigate('/add')}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-opacity"
        >
          <PlusIcon className="w-5 h-5" />
          <span className="text-sm font-medium">新增</span>
        </button>
      )}
    </div>
  );
}

export default AppHeader;
