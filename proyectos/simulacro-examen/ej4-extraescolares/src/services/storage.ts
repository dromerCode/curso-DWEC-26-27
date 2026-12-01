import type { Activity } from '../types/activity';

const key = import.meta.env.VITE_STORAGE_KEY;

export function saveActivities(activities: readonly Activity[]): void {
  localStorage.setItem(key, JSON.stringify(activities));
}

export function loadActivities(): Activity[] | null {
  const text = localStorage.getItem(key);
  if (text === null) return null;
  try {
    const data: unknown = JSON.parse(text);
    if (Array.isArray(data) && data.every(isActivity)) return data;
  } catch {}
  return null;
}

function isActivity(x: unknown): x is Activity {
  if (typeof x !== 'object' || x === null) return false;

  const a = x as Record<string, unknown>;
  return (
    typeof a.id === 'number' &&
    typeof a.name === 'string' &&
    typeof a.places === 'number' &&
    typeof a.enrolled === 'number' &&
    a.enrolled <= a.places
  );
}
