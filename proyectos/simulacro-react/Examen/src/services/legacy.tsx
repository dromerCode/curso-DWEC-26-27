// @author Escribe aquí tu nombre y apellidos
// @fecha dd/mm/aaaa
// Bloque A · Código heredado con 5 errores de tipo.
// Corrige cada error SIN usar any, as, ! ni // @ts-ignore, y deja encima de cada
// corrección un comentario de una línea que explique el motivo.

import { useState } from 'react';
import type { Movie } from '../types/movie';

type LegacyProps = {
  movie: Movie;
  onClose: () => void;
};

export function shortTitle(title) {
  return title.slice(0, 20);
}

export function readAuthor(datos: FormData): string {
  return datos.get('author').trim();
}

export function LegacyCard({ movie, onClose }: LegacyProps) {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <article>
      <h3>{shortTitle(movie.title)}</h3>
      <p>{selectedId === movie.id ? 'Elegida' : 'Sin elegir'}</p>
      <button type="button" onClick={() => setSelectedId(movie.id)}>
        Elegir
      </button>
      <button type="button" onClick={onClose()}>
        Cerrar
      </button>
    </article>
  );
}

export function findMovie(movies: Movie[], id: number): Movie {
  return movies.find((movie) => movie.id === id);
}
