import { useState } from 'react';
import { PlusIcon } from 'lucide-react';
import { Tag } from '../types';

interface TagSelectorProps {
  tags?: Tag[];
  selectedTags?: string[];
  onChange?: (selected: string[]) => void;
  category?: string;
}

function TagSelector({
  tags = [],
  selectedTags = [],
  onChange = () => {},
  category = 'category',
}: TagSelectorProps) {
  const [customTag, setCustomTag] = useState('');
  const filteredTags = tags.filter((t) => t.category === category);

  const handleToggle = (tagName: string) => {
    const newSelected = selectedTags.includes(tagName)
      ? selectedTags.filter((t) => t !== tagName)
      : [...selectedTags, tagName];
    onChange(newSelected);
  };

  const handleAddCustom = () => {
    if (customTag.trim() && !filteredTags.find((t) => t.name === customTag.trim())) {
      onChange([...selectedTags, customTag.trim()]);
      setCustomTag('');
    }
  };

  return (
    <div data-cmp="TagSelector" className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {filteredTags.map((tag) => (
          <button
            key={tag.id}
            onClick={() => handleToggle(tag.name)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              selectedTags.includes(tag.name)
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {tag.name}
          </button>
        ))}
      </div>
      
      <div className="flex gap-2">
        <input
          type="text"
          value={customTag}
          onChange={(e) => setCustomTag(e.target.value)}
          placeholder="添加自定义标签"
          className="flex-1 px-3 py-2 border border-input rounded-lg bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          onKeyDown={(e) => e.key === 'Enter' && handleAddCustom()}
        />
        <button
          onClick={handleAddCustom}
          className="px-3 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
        >
          <PlusIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default TagSelector;
