# Tocho 1 · Festival de cortos 🎬  (≈ 2 h 30 · con `crono 2h30m`)

Cubre lo de la s21 (marcador, votación, playlist) y la s22 (formularios) en **una sola app**, como un ejercicio largo de examen.
Reglas: sin `any`, sin `as`, sin `!`, nunca mutar el estado. `npm run build` al acabar cada apartado.
**Copia los nombres del enunciado tal cual** (componentes, props, textos): eso es el «contrato».

---

## A · Proyecto y datos (10 min)
1. Proyecto Vite `react-ts` + Tailwind 4 en `proyectos/tocho-1-festival`.
2. `src/types/short.ts`:
```ts
export type Genre = 'drama' | 'comedia' | 'animacion';

export type Short = {
  id: number;
  title: string;
  director: string;
  genre: Genre;
  durationSec: number;
  votes: number;
};
```
3. `src/data/shorts.ts` → `export const initialShorts: Short[] = [...]` con estos 6:

| id | title | director | genre | durationSec | votes |
|---|---|---|---|---|---|
| 1 | La última parada | Lucía Ortega | drama | 840 | 0 |
| 2 | Calcetines perdidos | Marco Ruiz | comedia | 420 | 0 |
| 3 | Nube 9 | Aiko Tanaka | animacion | 360 | 0 |
| 4 | El vecino del 4ºB | Sara Gil | comedia | 600 | 0 |
| 5 | Raíces | Pablo Medina | drama | 1080 | 0 |
| 6 | Papel y tijera | Inés Vidal | animacion | 300 | 0 |

## B · Componentes que solo pintan (30 min)
- `Header({ title, total })` → `<h1>{title}</h1>` y `<p>{total} cortos a concurso</p>`.
- `ShortCard({ short, inSession, onVote, onToggleSession })`:
  - título, director, género y duración en formato **`m:ss`** (840 → `14:00`, 425 → `7:05`). Haz una función `formatDuration(seconds: number): string` en `src/utils/format.ts`.
  - `<span>{short.votes} votos</span>` (si es 1, «1 voto»).
  - Botón **«Votar»** → `onVote(short.id)`.
  - Botón **«Añadir a mi sesión»** / **«Quitar de mi sesión»** según `inSession` → `onToggleSession(short.id)`.
- `ShortList({ shorts, sessionIds, onVote, onToggleSession })` → `<ul>` con un `ShortCard` por corto (`key`). Si la lista está vacía: `<p>No hay cortos de este género</p>` (return temprano).

## C · Estado y datos derivados (45 min) — todo en `App`
Solo **3 estados**: `shorts` (`Short[]`), `sessionIds` (`number[]`) y `genre` (`Genre | 'todos'`). Todo lo demás se **calcula**.
1. **Votar**: suma 1 voto a ese corto (`map` + spread).
2. **Filtro por género**: 4 botones (`todos`, `drama`, `comedia`, `animacion`). El activo con otra clase de color.
3. **Orden**: la lista se ve ordenada por votos de más a menos (`toSorted`, no `sort`).
4. **Ganador**: `<p>Va ganando: {título}</p>`; si nadie tiene votos, `<p>Aún no hay votos</p>`.
5. **Mi sesión** (componente `Session({ shorts, onRemove })`): lista de los cortos añadidos con su duración, **duración total** en `m:ss` y botón «Vaciar sesión».
6. **Límite**: la sesión no puede pasar de **30 minutos**. El botón «Añadir a mi sesión» sale `disabled` si al añadir ese corto se pasaría.

## D · Formulario para proponer un corto (45 min)
Componente `ShortForm({ onAdd })`, con `useActionState`:
- Campos: `title` (texto), `director` (texto), `genre` (`<select>`), `minutes` (número).
- Validación (un mensaje de error cada vez):
  - título con menos de 2 letras → «El título es obligatorio»
  - director vacío → «Falta el director»
  - minutos no entre 1 y 20 → «Entre 1 y 20 minutos»
- Si falla, **se conserva lo escrito** (`defaultValue`).
- Si va bien: `onAdd({ title, director, genre, durationSec })` → objeto **sin `id` ni `votes`**; `App` le pone `id` y `votes: 0`.
- `genre` sin `as`: función `toGenre(value: string): Genre`.

## E · Extra: comentario del jurado (20 min)
Componente `JuryNote()` con un `<textarea>` **controlado**:
- Contador `{n}/140` debajo; en rojo si pasa de 140.
- Botón «Guardar nota» `disabled` si está vacío o pasa de 140.
- Con `onSubmit` + `preventDefault`: muestra `<p>Nota guardada ✔</p>` y vacía el textarea.

---
### Al acabar
`npm run build` sin errores → me avisas y lo corrijo con el criterio «todo suma» de Isaías.
