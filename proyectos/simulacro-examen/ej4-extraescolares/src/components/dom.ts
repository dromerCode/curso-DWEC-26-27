import type { Activity } from '../types/activity';

export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error(`No se encuentra ${selector} o no es un tipo válido`);
  }
  return element;
}

export function createTitle(text: string): HTMLHeadingElement {
  const element = document.createElement('h1');
  element.textContent = text;
  return element;
}

export function createSearchinput(): HTMLInputElement {
  const element = document.createElement('input');
  element.type = 'search';
  element.placeholder = 'Buscador';
  return element;
}

export function createForm(): HTMLFormElement {
  const element = document.createElement('form');
  const nameInput = document.createElement('input');
  nameInput.name = 'name';
  nameInput.placeholder = 'Nombre:';
  const placesInput = document.createElement('input');
  placesInput.name = 'places';
  placesInput.type = 'number';
  placesInput.placeholder = 'Plazas:';
  const btnSubmit = document.createElement('button');
  btnSubmit.type = 'submit';
  btnSubmit.textContent = 'Aceptar';
  element.append(nameInput, placesInput, btnSubmit);
  return element;
}

export function createList(): HTMLUListElement {
  const element = document.createElement('ul');
  return element;
}

export function createSummary(): HTMLParagraphElement {
  const element = document.createElement('p');
  return element;
}

export function createItem(
  activity: Activity,
  onJoin: (id: number) => void,
  onQuit: (id: number) => void,
): HTMLLIElement {
  const element = document.createElement('li');
  const span = document.createElement('span');
  const full = activity.enrolled === activity.places;
  const text = full ? `COMPLETA` : `${activity.enrolled}/${activity.places} plazas`;
  span.textContent = `${activity.name} · ${text}`;
  const btnJoin = document.createElement('button');
  btnJoin.textContent = 'Apuntar';
  btnJoin.disabled = full;
  btnJoin.addEventListener('click', () => onJoin(activity.id));
  const btnQuit = document.createElement('button');
  const empty = activity.enrolled === 0;
  btnQuit.textContent = 'Quitar';
  btnQuit.disabled = empty;
  btnQuit.addEventListener('click', () => onQuit(activity.id));
  element.append(span, btnJoin, btnQuit);
  return element;
}
