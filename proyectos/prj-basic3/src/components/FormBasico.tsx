function FormBasico() {
  function actionSubmit(datos: FormData): void {
    const texto = datos.get('texto');
    if (typeof texto === 'string') {
      console.log(texto);
    }
  }

  return (
    <form action={actionSubmit} className="space-y-4">
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-slate-700">Texto</span>
        <input
          type="text"
          name="texto"
          aria-label="texto"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </label>

      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
      >
        Enviar
      </button>

      <p className="text-sm text-slate-500"></p>
    </form>
  );
}

export default FormBasico;
