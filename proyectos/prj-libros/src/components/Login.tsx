import { useActionState } from 'react';

function comprobarLogin(_mensajeAnterior: string, datos: FormData): string {
  const usuario = datos.get('usuario');
  const clave = datos.get('clave');
  if (usuario === 'root' && clave === '1234') return 'Bienvenido, root';
  return 'Usuario o contraseña incorrectos';
}

const Login = () => {
  const [mensaje, enviar] = useActionState(comprobarLogin, '');
  return (
    <form action={enviar}>
      <label>
        Usuario
        <input name="usuario" />
      </label>
      <label>
        Contraseña
        <input name="clave" type="password" />
      </label>
      <button type="submit">Entrar</button>
      {mensaje && <p>{mensaje}</p>}
    </form>
  );
};

export default Login;
