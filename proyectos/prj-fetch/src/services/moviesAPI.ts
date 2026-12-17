// funciones que se traen la data de la api:
//

import type { Movie, MoviesResponse } from '../types/movie';

export const API_URL = 'http://192.168.50.119:1492';

// ahora una función que se traiga la data.. Esa función es Asíncrona

// para hacer asíncrona una función usamos la palabra async
export async function getMovies(): Promise<Movie[] | string> {
  try {
    const response = await fetch(`${API_URL}/api/movies`);
    if (!response.ok) throw new Error(`Error ${response.status}`);
    const data: MoviesResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error(`Error al realizar la petición ${error}`);
    return 'Error al cargar las películas';
  }
}
