interface TagChipProps {
  label?: string;
  color?: 'default' | 'primary' | 'accent';
  onClick?: () => void;
}

function TagChip({
  label = '标签',
  color = 'default',
  onClick,
}: TagChipProps) {
  const colorClasses = {
    default: 'bg-muted text-muted-foreground',
    primary: 'bg-primary/10 text-primary',
    accent: 'bg-accent/10 text-accent',
  };

  return (
    <span
      data-cmp="TagChip"
      onClick={onClick}
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${colorClasses[color]} ${onClick ? 'cursor-pointer hover:opacity-80' : ''}`}
    >
      {label}
    </span>
  );
}

export default TagChip;
