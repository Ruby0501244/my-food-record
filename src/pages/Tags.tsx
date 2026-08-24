import { useState } from 'react';
import AppHeader from '../components/AppHeader';
import TagTabs from '../components/TagTabs';
import TagManageRow from '../components/TagManageRow';
import ConfirmModal from '../components/ConfirmModal';
import { useFoodData } from '../context/FoodDataContext';
import type { Tag } from '../types';

const categoryMap: Record<string, string> = {
  '分类标签': 'category',
  '来源标签': 'source',
  '店铺名称': 'shop',
  '城市': 'city',
  '国家': 'country',
};

function Tags() {
  const { tags } = useFoodData();
  const [activeTab, setActiveTab] = useState('分类标签');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [tagToDelete, setTagToDelete] = useState<Tag | null>(null);
  const [newTagName, setNewTagName] = useState('');

  const filteredTags = tags.filter((t) => t.category === categoryMap[activeTab]);

  const handleDelete = (tag: Tag) => {
    setTagToDelete(tag);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    setDeleteModalOpen(false);
    setTagToDelete(null);
  };

  const handleAddTag = () => {
    if (newTagName.trim()) {
      setNewTagName('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <AppHeader title="标签管理" showAddButton={false} />
      
      <div className="space-y-6">
        <TagTabs
          tabs={['分类标签', '来源标签', '店铺名称', '城市', '国家']}
          activeTab={activeTab}
          onChange={setActiveTab}
        />
        
        <div className="flex gap-2">
          <input
            type="text"
            value={newTagName}
            onChange={(e) => setNewTagName(e.target.value)}
            placeholder={`添加新的${activeTab}`}
            className="flex-1 px-4 py-3 border border-input rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
          />
          <button
            onClick={handleAddTag}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
          >
            添加
          </button>
        </div>
        
        <div className="space-y-3">
          {filteredTags.map((tag) => (
            <TagManageRow
              key={tag.id}
              name={tag.name}
              count={Math.floor(Math.random() * 10) + 1}
              onEdit={() => {}}
              onDelete={() => handleDelete(tag)}
            />
          ))}
        </div>
      </div>
      
      <ConfirmModal
        isOpen={deleteModalOpen}
        title="确认删除"
        message={`确定要删除标签"${tagToDelete?.name}"吗？此操作可能影响相关记录。`}
        confirmLabel="删除"
        cancelLabel="取消"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteModalOpen(false)}
      />
    </div>
  );
}

export default Tags;
