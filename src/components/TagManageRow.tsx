import { PencilIcon, TrashIcon } from 'lucide-react';

interface TagManageRowProps {
  name?: string;
  count?: number;
  onEdit?: () => void;
  onDelete?: () => void;
}

function TagManageRow({
  name = '标签名称',
  count = 0,
  onEdit = () => {},
  onDelete = () => {},
}: TagManageRowProps) {
  return (
    <div data-cmp="TagManageRow" className="flex items-center justify-between p-4 bg-card rounded-lg shadow-custom">
      <div className="flex-1">
        <h4 className="font-medium text-foreground">{name}</h4>
        <p className="text-sm text-muted-foreground mt-1">{count}条记录</p>
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={onEdit}
          className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
        >
          <PencilIcon className="w-4 h-4" />
        </button>
        <button
          onClick={onDelete}
          className="p-2 hover:bg-destructive/10 rounded-lg transition-colors text-muted-foreground hover:text-destructive"
        >
          <TrashIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default TagManageRow;
