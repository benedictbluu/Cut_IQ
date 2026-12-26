import { createContext, ReactNode, useContext, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { File } from 'expo-file-system';

export type Result = {
  face_shape: string; traits: string[];
  best_haircuts: { name: string; match_score: number; why_it_works: string[] }[];
  avoid_haircuts: { name: string; why_not: string[] }[];
};
export type Saved = { id: string; date: string; result: Result };
export const ANGLES = ['Front', 'Left', 'Right', 'Back'];
const EMPTY: (string | null)[] = [null, null, null, null];
export const remove = (uri: string | null) => { try { if (uri) new File(uri).delete(); } catch {} };

export const loadSaved = async (): Promise<Saved[]> =>
  JSON.parse((await AsyncStorage.getItem('scans')) ?? '[]');
export const saveResult = async (result: Result) => {
  const item = { id: String(Date.now()), date: new Date().toLocaleDateString(), result };
  await AsyncStorage.setItem('scans', JSON.stringify([item, ...(await loadSaved())]));
};

const Ctx = createContext<any>(null);
export const useScan = () => useContext(Ctx) as {
  photos: (string | null)[]; setPhoto: (i: number, uri: string) => void; reset: () => void;
  result: Result | null; setResult: (r: Result) => void;
};

export function ScanProvider({ children }: { children: ReactNode }) {
  const [photos, setPhotos] = useState(EMPTY);
  const [result, setResult] = useState<Result | null>(null);
  const setPhoto = (i: number, uri: string) =>
    setPhotos(p => p.map((old, n) => { if (n !== i) return old; remove(old); return uri; }));
  const reset = () => setPhotos(p => { p.forEach(remove); return EMPTY; });
  return <Ctx.Provider value={{ photos, setPhoto, reset, result, setResult }}>{children}</Ctx.Provider>;
}
