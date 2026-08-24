interface SegmentedToggleProps {
  options?: string[];
  value?: string;
  onChange?: (value: string) => void;
}

function SegmentedToggle({
  options = ['本周记录', '本月记录'],
  value = '本周记录',
  onChange = () => {},
}: SegmentedToggleProps) {
  return (
    <div data-cmp="SegmentedToggle" className="inline-flex bg-muted rounded-lg p-1">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            value === option
              ? 'bg-card text-primary shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default SegmentedToggle;
