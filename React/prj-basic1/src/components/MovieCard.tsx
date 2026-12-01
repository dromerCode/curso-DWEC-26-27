import type { Movie } from "../types/movies";

type MovieCardProps = {
  movie: Movie
}

function MovieCard({ movie }: MovieCardProps) {
  const isTop = movie.rating >= 8

  return (
    <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-300 transition hover:shadow-lg">
      <h2 className="text-lg font-semibold text-slate-900">{movie.title}</h2>
      <p className="text-sm text-slate-500">{movie.year} - {movie.minutes} min - {movie.genre}</p>
      <p className="mt-3 text-2xl font-bold text-indigo-700">{movie.rating.toFixed(1)}</p>
      {
        isTop && (
          <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-800 ring-1 ring-amber-300">
            ★ Recomendada
          </span>
        )
      }
    </article>
  )
}

export default MovieCard
