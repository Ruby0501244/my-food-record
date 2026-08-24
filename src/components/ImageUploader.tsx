import { useRef, useState } from 'react';
import { CameraIcon, XIcon } from 'lucide-react';
import { toast } from 'sonner';

interface ImageUploaderProps {
  value?: string;
  onChange?: (url: string) => void;
  onProcessingChange?: (isProcessing: boolean) => void;
}

function ImageUploader({
  value = '',
  onChange = () => {},
  onProcessingChange = () => {},
}: ImageUploaderProps) {
  const [preview, setPreview] = useState(value);
  const readerRef = useRef<FileReader | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      readerRef.current?.abort();
      const reader = new FileReader();
      readerRef.current = reader;
      onProcessingChange(true);

      reader.onload = () => {
        if (readerRef.current !== reader) return;
        const dataUrl = typeof reader.result === 'string' ? reader.result : '';
        setPreview(dataUrl);
        onChange(dataUrl);
      };

      reader.onerror = () => {
        if (readerRef.current !== reader) return;
        setPreview('');
        onChange('');
        toast.error('图片读取失败，请重新选择');
      };

      reader.onloadend = () => {
        if (readerRef.current !== reader) return;
        readerRef.current = null;
        onProcessingChange(false);
      };

      reader.readAsDataURL(file);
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
