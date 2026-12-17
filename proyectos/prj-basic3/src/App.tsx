import Login from './components/Login';

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-5xl px-4 py-6">
          <h1 className="text-3xl font-bold text-slate-800 sm:text-4xl">
            Ejemplo de uso de Formularios en React 19
          </h1>
          <p className="mt-2 text-slate-500">Formularios básicos y login con Tailwind CSS</p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <section className="rounded-2xl bg-white p-6 shadow-lg mx-auto max-w-md">
          <h2 className="mb-4 text-xl font-semibold text-slate-800">Login</h2>
          <Login />
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-4">
        <p className="text-center text-sm text-slate-400">Curso DWEC 26/27 · prj-basic3</p>
      </footer>
    </div>
  );
}

export default App;
