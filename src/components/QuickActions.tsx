import { PlusCircleIcon, UtensilsCrossedIcon, TagsIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface QuickActionsProps {
  actions?: Array<{ icon: string; label: string; path: string }>;
}

function QuickActions({
  actions = [
    { icon: 'add', label: '新增记录', path: '/add' },
    { icon: 'records', label: '我的记录', path: '/records' },
    { icon: 'tags', label: '标签管理', path: '/tags' },
  ],
}: QuickActionsProps) {
  const navigate = useNavigate();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'add':
        return <PlusCircleIcon className="w-8 h-8" />;
      case 'records':
        return <UtensilsCrossedIcon className="w-8 h-8" />;
      case 'tags':
        return <TagsIcon className="w-8 h-8" />;
      default:
        return <PlusCircleIcon className="w-8 h-8" />;
    }
  };

  return (
    <div data-cmp="QuickActions" className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {actions.map((action, index) => (
        <button
          key={index}
          onClick={() => navigate(action.path)}
          className="flex flex-col items-center gap-3 p-6 bg-card rounded-xl shadow-custom hover:shadow-lg transition-shadow"
        >
          <div className="text-primary">{getIcon(action.icon)}</div>
          <span className="text-foreground font-medium">{action.label}</span>
        </button>
      ))}
    </div>
  );
}

export default QuickActions;
