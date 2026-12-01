import type { Song } from '../types/song';

export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error(`No se encuentra ${selector} o no es del tipo correcto`);
  }
  return element;
}

export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}

export function createTitle(text: string): HTMLHeadingElement {
  const element = document.createElement('h1');
  element.textContent = text;
  return element;
}

export function createList(): HTMLUListElement {
  const element = document.createElement('ul');
  return element;
}

export function createSearchInput(): HTMLInputElement {
  const element = document.createElement('input');
  element.type = 'search';
  element.placeholder = 'Buscar:';
  return element;
}

export function createCheckbox(): HTMLLabelElement {
  const element = document.createElement('label');
  const check = document.createElement('input');
  check.type = 'checkbox';
  check.id = 'only-favorites';
  element.append(check, ' Solo favoritas');
  return element;
}

export function createForm(): HTMLFormElement {
  const element = document.createElement('form');
  const titleInput = document.createElement('input');
  titleInput.name = 'title';
  titleInput.placeholder = 'Título:';
  const artistInput = document.createElement('input');
  artistInput.name = 'artist';
  artistInput.placeholder = 'Artista:';
  const minutesInput = document.createElement('input');
  minutesInput.name = 'minutes';
  minutesInput.type = 'number';
  minutesInput.placeholder = 'Minutos:';
  const secondsInput = document.createElement('input');
  secondsInput.name = 'seconds';
  secondsInput.type = 'number';
  secondsInput.placeholder = 'Segundos:';
  const btnSubmit = document.createElement('button');
  btnSubmit.type = 'submit';
  btnSubmit.textContent = 'Añadir';
  element.append(titleInput, artistInput, minutesInput, secondsInput, btnSubmit);
  return element;
}

export function createSummary(): HTMLParagraphElement {
  const element = document.createElement('p');
  return element;
}

export function createItem(
  song: Song,
  onFavorite: (id: number) => void,
  onDelete: (id: number) => void,
): HTMLLIElement {
  const element = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = `${song.title} · ${song.artist} · ${formatDuration(song.seconds)}`;
  const btnFavorite = document.createElement('button');
  btnFavorite.type = 'button';
  btnFavorite.textContent = song.favorite ? '★' : '☆';
  btnFavorite.addEventListener('click', () => onFavorite(song.id));
  const btnDelete = document.createElement('button');
  btnDelete.type = 'button';
  btnDelete.textContent = 'Borrar';
  btnDelete.addEventListener('click', () => onDelete(song.id));
  element.append(span, btnFavorite, btnDelete);
  return element;
}
