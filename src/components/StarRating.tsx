import { Rating } from '../types';

interface StarRatingProps {
  rating?: Rating;
  size?: 'sm' | 'md' | 'lg';
}

function StarRating({
  rating = 3,
  size = 'md',
}: StarRatingProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const labels = {
    1: '一般',
    2: '不错',
    3: '合口味',
  };

  return (
    <div data-cmp="StarRating" className="flex items-center gap-1">
      {[1, 2, 3].map((star) => (
        <span
          key={star}
          className={`${star <= rating ? 'text-yellow-500' : 'text-muted'} ${sizeClasses[size]}`}
        >
          ★
        </span>
      ))}
      <span className="ml-2 text-sm text-muted-foreground">{labels[rating]}</span>
    </div>
  );
}

export default StarRating;
