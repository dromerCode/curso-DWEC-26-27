# APIs del insti en local

Clon de las 5 APIs de Isaías (apis.ieshlanz.es → `192.168.50.119:1492-1496`), copiadas el 15-12-2026 para practicar en casa.
Mismas rutas, mismos datos y mismos mensajes de error (comprobado contra el servidor real).

```sh
npm start        # levanta los 5 puertos en localhost (400 ms de espera para que veas el «Cargando...»)
npm run rapido   # sin espera
```
En tu app: `const API_URL = 'http://localhost:1496';` (en el insti, `http://192.168.50.119:1496`). Mejor en `.env` → `VITE_API_URL`.
Los datos viven en memoria: **reiniciar = volver al estado inicial**.

| Puerto | API | Rutas | Ojo con |
|---|---|---|---|
| 1492 | Cine (TMDB, «Examen 2025») | `GET /api/movies`, `/api/movies/:id` | devuelve `{ total, results }`, no un array. 404 → `{ error: 'Not found' }` |
| 1493 | AmazonBooks | `GET /api/books`, `/api/books/:id`, `/stats`, `/health` | array directo. `/stats` sin `/api` |
| 1494 | Restaurante | `GET /api/platos`, `/api/platos/:id`, `/stats` | campos en español (`nombre`, `categoria`, `calorias`, `ingredientes[]`, `imagen`) |
| 1495 | IncidTech (JWT) | `GET /api/incidents`, `POST /api/incidents`, `DELETE /api/incidents/:id`, `POST /api/auth/login`, `GET /api/auth/me` | todo va envuelto en `{ ok, data }` / `{ ok, error }`. Login: `data.token` |
| **1496** | **PS4 Game Store («Examen React 2026»)** | ver abajo | fue la del examen de React de feb-2026 (año pasado) |

Usuarios: `alumno@test.com` / `123456` (y `profesor@test.com` / `123456`).

## 1496 · PS4 Game Store (la más completa)
- `GET /api/games?page=1&limit=20&search=dark&sort=title&order=asc` → `{ games, pagination: { page, limit, total, totalPages } }`.
  Por defecto `limit=40`, `sort=date`, `order=desc`. `sort`: `date | title | created_at`. `search` busca en título **y** CUSA.
- `GET /api/games/:id` → el juego + `links[]` + `screenshots[]` + `is_favorite`. 404 → `{ error: 'Game not found' }`.
- `PUT /api/games/:id` (sin token) con los campos a cambiar → devuelve el juego. Sin campos → 400 `No fields to update`.
- `DELETE /api/games/:id` **con token**. Si quedan menos de 50, se restaura todo.
- Favoritos, **todos con token**: `GET /api/favorites` (array de juegos), `POST /api/favorites/:id` (201; **409** si ya estaba), `DELETE /api/favorites/:id` (404 `Not in favorites`).
- Login: `POST /api/auth/login` → `{ user: { id, username, email }, token }` (aquí **sin** `ok/data`, al revés que en 1495).
- Sin token → 401 `{ error: 'Token requerido' }`; token malo → 401 `{ error: 'Token inválido o expirado' }`.

### Trampas que he visto en los datos
1. **`cover` viene de dos formas**: 44 juegos con ruta local (`/images/cover_1_...jpg`) y 54 con URL completa (`https://dlpsgame.com/...`). Hay que distinguirlas:
   `const src = game.cover.startsWith('http') ? game.cover : `${API_URL}${game.cover}`;`
2. `is_favorite` es **número** (`0`/`1`) en el listado y **boolean** en la ficha.
3. Muchos campos vienen como **string vacío** (`size`, `firmware`, `voice`...): pinta «—» o no los pintes.
4. `links` a menudo está vacío `[]` → mensaje de «sin enlaces».
5. `description` trae saltos de línea `\n`.
6. Las fechas son strings: `date` en ISO, `created_at` como `"2026-02-18 18:48:29"`.

## Carpetas
- `server.mjs` — el clon (Node sin dependencias). `data/` — los JSON. `docs/` — la documentación original de cada API.
- `img/` y `raw/` no van al repo (son 41 MB de imágenes): en otro equipo hay que copiarlas.
- La ruta de IA (`/api/ai/recommend`) devuelve siempre 502 aquí. La forma de la respuesta del `DELETE` de juegos es supuesta (no la probé en el real, para no borrar nada).
