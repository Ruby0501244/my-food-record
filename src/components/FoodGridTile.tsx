import { FoodRecord } from '../types';

interface FoodGridTileProps {
  record?: FoodRecord;
  onClick?: () => void;
}

function FoodGridTile({
  record,
  onClick = () => {},
}: FoodGridTileProps) {
  if (!record) return null;

  return (
    <div
      data-cmp="FoodGridTile"
      onClick={onClick}
      className="bg-card rounded-xl shadow-custom overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
    >
      <div>
        <img
          src={record.image}
          alt={record.name}
          className="w-full h-40 object-cover"
        />
      </div>
      
      <div className="p-3">
        <h4 className="font-medium text-foreground truncate">{record.name}</h4>
      </div>
    </div>
  );
}

export default FoodGridTile;
