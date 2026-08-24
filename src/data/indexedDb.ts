import type { FoodRecord, Tag } from '../types';
import { initialFoodRecords, initialTags } from './mockData';

const DATABASE_NAME = 'food-journal';
const DATABASE_VERSION = 1;
const STORE_NAME = 'app-data';
const STATE_KEY = 'current';

export interface LocalAppData {
  records: FoodRecord[];
  tags: Tag[];
}

const createInitialData = (): LocalAppData => ({
  records: initialFoodRecords.map((record) => ({ ...record })),
  tags: initialTags.map((tag) => ({ ...tag })),
});

const requestToPromise = <T,>(request: IDBRequest<T>) =>
  new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const transactionToPromise = (transaction: IDBTransaction) =>
  new Promise<void>((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });

const openDatabase = () =>
  new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

export async function loadAppData(): Promise<LocalAppData> {
  const database = await openDatabase();

  try {
    const transaction = database.transaction(STORE_NAME, 'readonly');
    const storedData = await requestToPromise(
      transaction.objectStore(STORE_NAME).get(STATE_KEY),
    ) as LocalAppData | undefined;

    if (storedData?.records && storedData?.tags) {
      return storedData;
    }

    const initialData = createInitialData();
    await saveData(database, initialData);
    return initialData;
  } finally {
    database.close();
  }
}

async function saveData(database: IDBDatabase, data: LocalAppData) {
  const transaction = database.transaction(STORE_NAME, 'readwrite');
  transaction.objectStore(STORE_NAME).put(data, STATE_KEY);
  await transactionToPromise(transaction);
}

export async function saveAppData(data: LocalAppData): Promise<void> {
  const database = await openDatabase();

  try {
    await saveData(database, data);
  } finally {
    database.close();
  }
}
