// Práctica: escribe getElement de memoria debajo.
// Busco → compruebo → grito → devuelvo
// Cuando acabes: npx tsc --noEmit (y avísame)

// ↓↓↓ escribe aquí ↓↓↓
export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error(`No encuentro ${selector}`);
  }
  return element;
}

// ↑↑↑ no toques lo de abajo: si tu función está bien, esto compila ↑↑↑
const app: HTMLDivElement = getElement('#app', HTMLDivElement);
const input: HTMLInputElement = getElement('input', HTMLInputElement);
console.log(app, input);
