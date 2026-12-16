// API: https://rickandmortyapi.com/api/character/1,2,3,...,60
// TODO: escribe aquí el servicio

import type { Character } from '../types/character';

const ids = Array.from({ length: 60 }, (_, i) => i + 1).join(',');
export const API_URL = 'https://rickandmortyapi.com/api/character/';
export async function getCharacters(signal: AbortSignal): Promise<Character[]> {
  const response = await fetch(`${API_URL}${ids}`, { signal });
  if (!response.ok) throw new Error(`Error ${response.status}`);
  const data: Character[] = await response.json();
  return data;
}
