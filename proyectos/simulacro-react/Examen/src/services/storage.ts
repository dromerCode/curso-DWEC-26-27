// @author Escribe aquí tu nombre y apellidos
// @fecha dd/mm/aaaa
// Bloque G · Guardar y cargar en localStorage.

import type { Review } from '../types/movie';

const WATCHED_KEY = 'simulacro-react:watched'; // clave obligatoria
const REVIEWS_KEY = 'simulacro-react:reviews'; // clave obligatoria

// Guarda los id de las películas vistas.
export function saveWatched(ids: number[]): void {
  throw new Error('Por hacer: saveWatched');
}

// Devuelve los id guardados, o [] si no hay nada, si el JSON está roto
// o si lo guardado no es un array.
export function loadWatched(): number[] {
  throw new Error('Por hacer: loadWatched');
}

// Guarda las reseñas.
export function saveReviews(reviews: Review[]): void {
  throw new Error('Por hacer: saveReviews');
}

// Igual que loadWatched, pero con las reseñas.
export function loadReviews(): Review[] {
  throw new Error('Por hacer: loadReviews');
}
