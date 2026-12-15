import type { Book } from '../types/book';

export const API_URL = 'http://localhost:1493';
export async function getBooks(signal: AbortSignal): Promise<Book[]> {
  const response = await fetch(`${API_URL}/api/books`, { signal });
  if (!response.ok) throw new Error(`Error ${response.status}`);
  const data: Book[] = await response.json();
  return data;
}

export async function getBook(id: number, signal: AbortSignal): Promise<Book> {
  const response = await fetch(`${API_URL}/api/books/${id}`, { signal });
  if (!response.ok) throw new Error(`Error ${response.status}`);
  const data: Book = await response.json();
  return data;
}


export const API_URL = ''
export async function getBooks(signal: AbortSignal): P
