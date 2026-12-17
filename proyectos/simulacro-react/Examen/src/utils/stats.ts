// @author Escribe aquí tu nombre y apellidos
// @fecha dd/mm/aaaa
// Bloque B · Funciones de cálculo. NO cambies los nombres ni los parámetros:
// se corrigen ejecutándolas con datos de prueba.
// Son puras: no usan React, no leen el estado y no modifican la lista.

import type { Movie, Review, SortBy } from '../types/movie';

// B1 · Media de vote_average con un decimal. Lista vacía: 0.
// Documentación JSDoc obligatoria (bloque A).
export function averageVote(movies: Movie[]): number {
  throw new Error('Por hacer: averageVote');
}

// B2 · Películas cuyo title u original_title contienen el texto, sin distinguir
// mayúsculas e ignorando los espacios del principio y del final. Texto vacío: todas.
export function searchMovies(movies: Movie[], text: string): Movie[] {
  throw new Error('Por hacer: searchMovies');
}

// B3 · Copia ordenada. 'titulo': de la A a la Z. 'nota': de mayor a menor.
// 'fecha': de la más reciente a la más antigua.
export function sortMovies(movies: Movie[], sortBy: SortBy): Movie[] {
  throw new Error('Por hacer: sortMovies');
}

// B4 · La de mayor vote_average entre las que tienen 1000 votos o más.
// Empate: la primera. Si ninguna llega a 1000 votos: undefined.
export function bestMovie(movies: Movie[]): Movie | undefined {
  throw new Error('Por hacer: bestMovie');
}

// B5 · Media de estrellas, con un decimal, de las reseñas de UNA película.
// Si esa película no tiene reseñas: null.
export function averageStars(reviews: Review[], movieId: number): number | null {
  throw new Error('Por hacer: averageStars');
}
