import { Rating } from '../types';

interface RatingPickerProps {
  value?: Rating;
  onChange?: (rating: Rating) => void;
}

function RatingPicker({
  value = 3,
  onChange = () => {},
}: RatingPickerProps) {
  const options: Array<{ value: Rating; label: string }> = [
    { value: 1, label: '一般' },
    { value: 2, label: '不错' },
    { value: 3, label: '合口味' },
  ];

  return (
    <div data-cmp="RatingPicker" className="flex flex-wrap gap-3 sm:flex-nowrap sm:gap-4">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`flex min-w-0 flex-1 basis-[calc(50%-0.375rem)] items-center justify-center gap-2 px-3 py-3 sm:basis-auto sm:px-4 rounded-lg border-2 transition-colors ${
            value === option.value
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-border bg-card text-muted-foreground hover:border-primary/50'
          }`}
        >
          <div className="flex gap-0.5">
            {[...Array(option.value)].map((_, i) => (
              <span key={i} className="text-primary">★</span>
            ))}
          </div>
          <span className="whitespace-nowrap text-sm font-medium">{option.label}</span>
        </button>
      ))}
    </div>
  );
}

export default RatingPicker;
