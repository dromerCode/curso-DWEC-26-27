// Ejercicio 6 · Lista de reproducción
// Pasos 4, 5 y 6: estado, render() y eventos

import {
  createCheckbox,
  createForm,
  createItem,
  createList,
  createSearchInput,
  createSummary,
  createTitle,
  formatDuration,
  getElement,
} from './components/dom';
import { initialSongs } from './services/songs';
import { loadSongs, saveSongs } from './services/storage';
import './style.css';
import type { AppState } from './types/song';

const app = getElement('#app', HTMLDivElement);
const search = createSearchInput();
const checkboxLabel = createCheckbox();
const form = createForm();
const summary = createSummary();
const list = createList();

app.append(createTitle('Mi lista'), search, checkboxLabel, form, summary, list);

const onlyFavoritesInput = getElement('#only-favorites', HTMLInputElement);

let state: AppState = { songs: loadSongs() ?? initialSongs, search: '', onlyFavorites: false };

function render(): void {
  const text = state.search.trim().toLowerCase();
  const visible = state.songs.filter(
    (s) =>
      (s.title.toLowerCase().includes(text) || s.artist.toLowerCase().includes(text)) &&
      (!state.onlyFavorites || s.favorite),
  );
  list.replaceChildren(...visible.map((song) => createItem(song, toggleFavorite, deleteSong)));
  onlyFavoritesInput.checked = state.onlyFavorites;
  const total = visible.reduce((suma, song) => suma + song.seconds, 0);
  summary.textContent = `${visible.length} canciones · duración total: ${formatDuration(total)}`;
}

function toggleFavorite(id: number): void {
  state = {
    ...state,
    songs: state.songs.map((song) =>
      song.id === id ? { ...song, favorite: !song.favorite } : song,
    ),
  };
  saveSongs(state.songs);
  render();
}

function deleteSong(id: number): void {
  state = {
    ...state,
    songs: state.songs.filter((song) => song.id !== id),
  };
  saveSongs(state.songs);
  render();
}

search.addEventListener('input', () => {
  state = { ...state, search: search.value };
  render();
});

onlyFavoritesInput.addEventListener('change', () => {
  state = { ...state, onlyFavorites: onlyFavoritesInput.checked };
  render();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const title = String(data.get('title') ?? '').trim();
  const artist = String(data.get('artist') ?? '').trim();
  const minutes = Number(data.get('minutes') ?? '');
  const seconds = Number(data.get('seconds') ?? '');

  if (title === '' || artist === '') {
    return;
  }
  if (!Number.isInteger(minutes) || minutes < 0) {
    return;
  }
  if (!(Number.isInteger(seconds) && seconds >= 0 && seconds <= 59)) {
    return;
  }

  const newId = Math.max(0, ...state.songs.map((song) => song.id)) + 1;

  state = {
    ...state,
    songs: [
      ...state.songs,
      { id: newId, title, artist, seconds: minutes * 60 + seconds, favorite: false },
    ],
  };
  form.reset();
  saveSongs(state.songs);
  render();
});

render();
