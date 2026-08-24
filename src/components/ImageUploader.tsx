import { useState } from 'react';
import { CameraIcon, XIcon } from 'lucide-react';

interface ImageUploaderProps {
  value?: string;
  onChange?: (url: string) => void;
}

function ImageUploader({
  value = '',
  onChange = () => {},
}: ImageUploaderProps) {
  const [preview, setPreview] = useState(value);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      onChange(url);
    }
  };

  const handleRemove = () => {
    setPreview('');
    onChange('');
  };

  return (
    <div data-cmp="ImageUploader" className="w-full">
      {preview ? (
        <div className="relative w-full h-64 rounded-xl overflow-hidden">
          <img
            src={preview}
            alt="预览"
            className="w-full h-full object-cover"
          />
          <button
            onClick={handleRemove}
            className="absolute top-2 right-2 p-2 bg-destructive text-destructive-foreground rounded-full hover:opacity-90 transition-opacity"
          >
            <XIcon className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-input rounded-xl cursor-pointer hover:border-primary transition-colors bg-card">
          <CameraIcon className="w-12 h-12 text-muted-foreground mb-3" />
          <span className="text-sm text-muted-foreground">点击上传美食图片</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      )}
    </div>
  );
}

export default ImageUploader;
