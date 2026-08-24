import { useState } from 'react';
import { Tag } from '../types';

interface TagFilterBarProps {
  tags?: Tag[];
  selectedTag?: string | null;
  onSelect?: (tag: string | null) => void;
}

function TagFilterBar({
  tags = [],
  selectedTag = null,
  onSelect = () => {},
}: TagFilterBarProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  
  const categories = ['all', 'category', 'source', 'shop', 'city', 'country'];
  const categoryLabels: Record<string, string> = {
    all: '全部',
    category: '分类',
    source: '来源',
    shop: '店铺',
    city: '城市',
    country: '国家',
  };

  const filteredTags = activeCategory === 'all'
    ? tags
    : tags.filter((t) => t.category === activeCategory);

  return (
    <div data-cmp="TagFilterBar" className="space-y-3">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              onSelect(null);
            }}
            className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>
      
      <div className="flex flex-wrap gap-2">
        {selectedTag === null && (
          <span className="px-3 py-1.5 rounded-full text-sm font-medium bg-primary text-primary-foreground">
            全部
          </span>
        )}
        {filteredTags.map((tag) => (
          <button
            key={tag.id}
            onClick={() => onSelect(selectedTag === tag.name ? null : tag.name)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              selectedTag === tag.name
                ? 'bg-accent text-accent-foreground'
                : 'bg-card border border-border text-muted-foreground hover:border-primary'
            }`}
          >
            {tag.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TagFilterBar;
