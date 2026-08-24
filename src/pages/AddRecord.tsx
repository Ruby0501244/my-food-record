import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import ImageUploader from '../components/ImageUploader';
import RatingPicker from '../components/RatingPicker';
import TagSelector from '../components/TagSelector';
import { tags } from '../data/mockData';
import { Rating } from '../types';

function AddRecord() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [rating, setRating] = useState<Rating>(3);
  const [image, setImage] = useState('');
  const [categoryTags, setCategoryTags] = useState<string[]>([]);
  const [sourceTags, setSourceTags] = useState<string[]>([]);
  const [shopName, setShopName] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [address, setAddress] = useState('');

  const handleSave = () => {
    if (!name.trim()) {
      toast.error('请输入美食名称');
      return;
    }

    toast.success('记录保存成功！');
    setTimeout(() => navigate('/records'), 500);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-foreground">新增美食记录</h1>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/records')}
            className="px-4 py-2 border border-border rounded-lg text-muted-foreground hover:bg-muted transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
          >
            保存
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">美食图片</label>
            <ImageUploader value={image} onChange={setImage} />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">美食名称 *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="请输入美食名称"
              className="w-full px-4 py-3 border border-input rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">金额</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="¥0"
                className="w-full px-4 py-3 border border-input rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">日期</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 border border-input rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">评价星级</label>
            <RatingPicker value={rating} onChange={setRating} />
          </div>
        </div>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">美食分类</label>
            <TagSelector
              tags={tags}
              selectedTags={categoryTags}
              onChange={setCategoryTags}
              category="category"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">来源标签</label>
            <TagSelector
              tags={tags}
              selectedTags={sourceTags}
              onChange={setSourceTags}
              category="source"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">店铺名称</label>
            <input
              type="text"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              placeholder="请输入店铺名称"
              className="w-full px-4 py-3 border border-input rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">城市</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="请输入城市"
                className="w-full px-4 py-3 border border-input rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">国家</label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="请输入国家"
                className="w-full px-4 py-3 border border-input rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">具体地址</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="请输入详细地址"
              rows={3}
              className="w-full px-4 py-3 border border-input rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddRecord;
