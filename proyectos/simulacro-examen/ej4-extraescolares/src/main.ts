// Ejercicio 4 · Actividades extraescolares
// Pasos 4, 5 y 6: estado, render() y eventos

import {
  createForm,
  createItem,
  createList,
  createSearchinput,
  createSummary,
  createTitle,
  getElement,
} from './components/dom';
import { initialActivities } from './services/activities';
import { loadActivities, saveActivities } from './services/storage';
import './style.css';
import type { AppState } from './types/activity';

const app = getElement('#app', HTMLDivElement);
const search = createSearchinput();
const form = createForm();
const summary = createSummary();
const list = createList();

app.append(createTitle('Extraescolares'), search, form, summary, list);
let state: AppState = { activities: loadActivities() ?? initialActivities, search: '' };

function render(): void {
  const text = state.search.trim().toLowerCase();
  const visible = state.activities.filter((a) => a.name.toLowerCase().includes(text));
  const items = visible.map((activity) => createItem(activity, join, quit));
  list.replaceChildren(...items);
  const total = state.activities.reduce(
    (result, activity) => result + (activity.places - activity.enrolled),
    0,
  );
  summary.textContent = `Plazas libres: ${total}`;
}

search.addEventListener('input', () => {
  state = { ...state, search: search.value };
  render();
});

function join(id: number): void {
  state = {
    ...state,
    activities: state.activities.map((activity) =>
      activity.id === id && activity.enrolled < activity.places
        ? { ...activity, enrolled: activity.enrolled + 1 }
        : activity,
    ),
  };
  saveActivities(state.activities);
  render();
}

function quit(id: number): void {
  state = {
    ...state,
    activities: state.activities.map((activity) =>
      activity.id === id && activity.enrolled > 0
        ? { ...activity, enrolled: activity.enrolled - 1 }
        : activity,
    ),
  };
  saveActivities(state.activities);
  render();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name') ?? '');
  const places = Number(data.get('places') ?? '');

  if (!(Number.isInteger(places) && places >= 1 && places <= 30)) {
    return;
  }

  const newId = Math.max(0, ...state.activities.map((a) => a.id)) + 1;

  state = {
    ...state,
    activities: [...state.activities, { id: newId, name, places, enrolled: 0 }],
  };
  form.reset();
  saveActivities(state.activities);
  render();
});

render();
