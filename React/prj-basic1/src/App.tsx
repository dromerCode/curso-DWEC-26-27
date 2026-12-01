import './App.css';
import Header from './components/Header';
import MovieCard from './components/MovieCard';
import { movies } from './data/movies';

//tsx -- la x es por q en react usamos tsx !== typescript
//
//1 Solo puede haber un padre
//2 class se escribe como className
//3 los {} meten una expresuin de typescript dentro del jsx
//4 todas las etiquetas se cierran
//5 los componentes siempre van en mayusculas
//6 todos los atributos de los componentes van en camelCase

let nombre = 'Daniel R';

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header title="Cartelera de peliculas DAW" subtitle="Pelis de la semana" />
      <main className="mx-auto grid max-w-5xl gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </main>
    </div>
  );
}

export default App;
