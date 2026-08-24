interface TagTabsProps {
  tabs?: string[];
  activeTab?: string;
  onChange?: (tab: string) => void;
}

function TagTabs({
  tabs = ['分类标签', '来源标签', '店铺名称', '城市', '国家'],
  activeTab = '分类标签',
  onChange = () => {},
}: TagTabsProps) {
  return (
    <div data-cmp="TagTabs" className="flex gap-2 overflow-x-auto pb-2 sticky top-0 bg-background z-10">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
            activeTab === tab
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export default TagTabs;
