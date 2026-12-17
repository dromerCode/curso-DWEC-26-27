import { useActionState } from 'react';

function comprobarLogin(_estado: string, datos: FormData): string {
  const usuario = datos.get('usuario');
  const clave = datos.get('clave');

  if (usuario === 'root' && clave === '1234') {
    return 'Bienvenido, root';
  }

  return 'Usuario o contraseña incorrectos';
}

function Login() {
  const [mensaje, enviar] = useActionState(comprobarLogin, '');

  return (
    <div>
      <form action={enviar} className="w-full space-y-4">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Usuario</span>
          <input
            type="text"
            name="usuario"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Contraseña</span>
          <input
            type="password"
            name="clave"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </label>

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          Entrar
        </button>

        {mensaje && (
          <p className={`text-sm ${mensaje.startsWith('Bienvenido') ? 'text-green-600' : 'text-red-600'}`}>
            {mensaje}
          </p>
        )}
      </form>
    </div>
  );
}

export default Login;
