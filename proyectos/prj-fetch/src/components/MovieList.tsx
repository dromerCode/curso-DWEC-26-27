import { useEffect, useState } from 'react';
import type { Movie } from '../types/movie';
import { API_URL, getMovies } from '../services/moviesAPI';

function MovieList() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // al montar el componente pedimos las películas (solo una vez)
  useEffect(() => {
    getMovies().then((result) => {
      // si nos devuelve un string es que ha habido un error
      if (typeof result === 'string') setError(result);
      else setMovies(result);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="p-4">Cargando películas...</p>;
  if (error) return <p className="p-4 text-red-600">{error}</p>;

  return (
    <ul className="grid grid-cols-2 gap-4 p-4 md:grid-cols-4 lg:grid-cols-6">
      {movies.map((movie) => (
        <li key={movie.id} className="rounded-lg bg-white shadow">
          <img
            src={`${API_URL}${movie.poster_path}`}
            alt={movie.title}
            className="w-full rounded-t-lg"
          />
          <div className="p-2">
            <h2 className="font-bold">{movie.title}</h2>
            <p className="text-sm text-gray-600">
              {movie.release_date} · ⭐ {movie.vote_average.toFixed(1)}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default MovieList;
