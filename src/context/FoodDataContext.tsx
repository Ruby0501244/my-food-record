import { createContext, useContext, useEffect, useState } from 'react';
import type { FoodRecord, Tag } from '../types';
import { loadAppData, saveAppData, type LocalAppData } from '../data/indexedDb';

interface FoodDataContextValue {
  records: FoodRecord[];
  tags: Tag[];
  addRecord: (record: FoodRecord) => Promise<void>;
}

const FoodDataContext = createContext<FoodDataContextValue | null>(null);

export function FoodDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<LocalAppData | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    loadAppData()
      .then((storedData) => {
        if (isMounted) setData(storedData);
      })
      .catch((error) => {
        console.error('读取本地美食数据失败', error);
        if (isMounted) setLoadError(true);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (loadError) {
    return (
      <div role="alert" className="min-h-screen flex items-center justify-center px-6 text-foreground">
        本地数据读取失败，请刷新页面后重试。
      </div>
    );
  }

  if (!data) return null;

  const addRecord = async (record: FoodRecord) => {
    const nextData = {
      ...data,
      records: [record, ...data.records],
    };

    await saveAppData(nextData);
    setData(nextData);
  };

  return (
    <FoodDataContext.Provider value={{ records: data.records, tags: data.tags, addRecord }}>
      {children}
    </FoodDataContext.Provider>
  );
}

export function useFoodData() {
  const context = useContext(FoodDataContext);

  if (!context) {
    throw new Error('useFoodData 必须在 FoodDataProvider 内使用');
  }

  return context;
}
