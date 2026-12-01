import type { Song } from '../types/song';

const key = import.meta.env.VITE_STORAGE_KEY;

export function saveSongs(songs: readonly Song[]): void {
  localStorage.setItem(key, JSON.stringify(songs));
}

export function loadSongs(): Song[] | null {
  const text = localStorage.getItem(key);
  if (text === null) return null;
  try {
    const data: unknown = JSON.parse(text);
    if (Array.isArray(data) && data.every(isSong)) return data;
  } catch {}
  return null;
}

function isSong(x: unknown): x is Song {
  if (typeof x !== 'object' || x === null) return false;
  const a = x as Record<string, unknown>;
  return (
    typeof a.id === 'number' &&
    typeof a.title === 'string' &&
    typeof a.artist === 'string' &&
    typeof a.seconds === 'number' &&
    typeof a.favorite === 'boolean'
  );
}
