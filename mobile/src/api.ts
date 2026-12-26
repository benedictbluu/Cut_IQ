import { ANGLES, Result } from './store';

export async function analyze(photos: (string | null)[], signal: AbortSignal): Promise<Result> {
  const url = process.env.EXPO_PUBLIC_API_URL;
  if (!url) throw new Error('Set EXPO_PUBLIC_API_URL in mobile/.env');
  const body = new FormData();
  photos.forEach((uri, i) => {
    const name = ANGLES[i].toLowerCase();
    if (uri) body.append(name, { uri, name: `${name}.jpg`, type: 'image/jpeg' } as any);
  });
  const res = await fetch(`${url}/analyze-hair`, { method: 'POST', body, signal });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(typeof json.detail === 'string' ? json.detail : 'Server error. Please retry.');
  return json;
}
