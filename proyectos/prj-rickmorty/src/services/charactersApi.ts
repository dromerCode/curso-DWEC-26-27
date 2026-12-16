// API: https://rickandmortyapi.com/api/character/1,2,3,...,60
// TODO: escribe aquí el servicio

import type { Character } from '../types/character';

export const API_URL = 'https://rickandmortyapi.com';
const ids = Array.from({ length: 60 }, (_, i) => i + 1).join(',');
export async function getCharacters(signal: AbortSignal): Promise<Character[]> {
  const response = await fetch(`${API_URL}/api/character/${ids}`, { signal });
  if (!response.ok) throw new Error(`Error ${response.status}`);
  const data: Character[] = await response.json();
  return data;
}

export async function getCharacter(id: number, signal: AbortSignal): Promise<Character> {
  const response = await fetch(`${API_URL}/api/character/${id}`, { signal });
  if (!response.ok) throw new Error(`Error ${response.status}`);
  const data: Character = await response.json();
  return data;
}
