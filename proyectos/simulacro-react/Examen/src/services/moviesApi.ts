// @author Escribe aquí tu nombre y apellidos
// @fecha dd/mm/aaaa
// Bloque C · Peticiones a la API. Los componentes no hacen fetch: lo hace este archivo.
// Si la respuesta no es correcta, estas funciones LANZAN un Error. No lo capturan.

import type { Movie } from '../types/movie';

export const API_URL = 'http://localhost:1492';

// GET /api/movies
export async function getMovies(signal: AbortSignal): Promise<Movie[]> {
  throw new Error('Por hacer: getMovies');
}

// GET /api/movies/:id
export async function getMovie(id: number, signal: AbortSignal): Promise<Movie> {
  throw new Error('Por hacer: getMovie');
}
