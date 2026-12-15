// Clon local de las APIs del departamento (apis.ieshlanz.es), para practicar en casa.
// Arranque: node server.mjs   (DELAY=0 node server.mjs para quitar la espera artificial)
// Datos en memoria: cada arranque vuelve al estado inicial.
import { createServer } from 'node:http';
import { readFileSync, existsSync, createReadStream } from 'node:fs';
import { join, extname, basename } from 'node:path';
import { randomBytes } from 'node:crypto';

const DIR = import.meta.dirname;
const DELAY = Number(process.env.DELAY ?? 400); // ms, para ver el «Cargando...»
const load = (f) => JSON.parse(readFileSync(join(DIR, 'data', f), 'utf8'));
const now = () => new Date().toISOString();
const started = Date.now();
const uptime = () => (Date.now() - started) / 1000;

// ---------- utilidades HTTP ----------
const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}
function cannot(res, method, path) {
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>Error</title>\n</head>\n<body>\n<pre>Cannot ${method} ${path}</pre>\n</body>\n</html>\n`);
}
function image(res, port, name) {
  const file = join(DIR, 'img', String(port), basename(name));
  if (!existsSync(file)) return cannot(res, 'GET', `/images/${name}`);
  res.writeHead(200, { 'Content-Type': MIME[extname(file).toLowerCase()] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
}
async function readJson(req) {
  let raw = '';
  for await (const chunk of req) raw += chunk;
  if (!raw) return {};
  try { return JSON.parse(raw); } catch { return null; }
}
const tokens = new Map(); // token -> user
function newToken(user) {
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const iat = Math.floor(Date.now() / 1000);
  const t = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ ...user, iat, exp: iat + 86400 })}.${randomBytes(24).toString('base64url')}`;
  tokens.set(t, user);
  return t;
}
function bearer(req) {
  const h = req.headers.authorization ?? '';
  if (!h.startsWith('Bearer ') || !h.slice(7)) return { missing: true };
  const user = tokens.get(h.slice(7));
  return user ? { user } : { invalid: true };
}

// ---------- 1492 · TMDB Local (solo lectura) ----------
const movies = load('movies.json');
function tmdb(req, res, m, path) {
  if (m !== 'GET') return cannot(res, m, path);
  if (path === '/api/movies') return send(res, 200, movies);
  let r;
  if ((r = path.match(/^\/api\/movies\/([^/]+)$/))) {
    const movie = movies.results.find((x) => String(x.id) === r[1]);
    return movie ? send(res, 200, movie) : send(res, 404, { error: 'Not found' });
  }
  if ((r = path.match(/^\/images\/(.+)$/))) return image(res, 1492, r[1]);
  cannot(res, m, path);
}

// ---------- 1493 · AmazonBooks Lite (solo lectura) ----------
const books = load('books.json');
function amazon(req, res, m, path) {
  if (m !== 'GET') return cannot(res, m, path);
  if (path === '/api/books') return send(res, 200, books);
  let r;
  if ((r = path.match(/^\/api\/books\/([^/]+)$/))) {
    const id = Number(r[1]);
    const book = books.find((b) => b.id === id);
    return book ? send(res, 200, book) : send(res, 404, { error: 'Libro no encontrado', id: Number.isNaN(id) ? null : id });
  }
  if (path === '/health') return send(res, 200, { status: 'OK', timestamp: now(), uptime: uptime(), totalBooks: books.length, port: 1493 });
  if (path === '/stats') {
    const categories = {};
    for (const b of books) categories[b.category] = (categories[b.category] ?? 0) + 1;
    const byYear = books.toSorted((a, b) => a.year - b.year);
    return send(res, 200, {
      totalBooks: books.length,
      categories,
      averagePages: Math.round(books.reduce((s, b) => s + b.pages, 0) / books.length),
      oldestBook: byYear[0],
      newestBook: byYear.at(-1),
    });
  }
  if ((r = path.match(/^\/images\/(.+)$/))) return image(res, 1493, r[1]);
  cannot(res, m, path);
}

// ---------- 1494 · Restaurante (solo lectura) ----------
const platos = load('platos.json');
function restaurante(req, res, m, path) {
  if (m !== 'GET') return cannot(res, m, path);
  if (path === '/api/platos') return send(res, 200, platos);
  let r;
  if ((r = path.match(/^\/api\/platos\/([^/]+)$/))) {
    const plato = platos.find((p) => String(p.id) === r[1]);
    return plato ? send(res, 200, plato) : send(res, 404, { error: 'No encontrado' });
  }
  if (path === '/health') return send(res, 200, { status: 'OK', uptime: uptime(), timestamp: now() });
  if (path === '/stats') return send(res, 200, { total_platos: platos.length, categorias: new Set(platos.map((p) => p.categoria)).size });
  if ((r = path.match(/^\/images\/(.+)$/))) return image(res, 1494, r[1]);
  cannot(res, m, path);
}

// ---------- 1495 · IncidTech (JWT; crear y borrar) ----------
const incidentsInitial = load('incidents.json').data;
let incidents = structuredClone(incidentsInitial);
let nextIncidentId = 51;
const incUsers = [
  { id: 1, email: 'alumno@test.com', name: 'Alumno Test', password: '123456' },
  { id: 2, email: 'profesor@test.com', name: 'Profesor Test', password: '123456' },
];
async function incidtech(req, res, m, path) {
  const fail = (status, error) => send(res, status, { ok: false, error });
  const auth = () => {
    const b = bearer(req);
    if (b.missing) { fail(401, 'Token no proporcionado'); return null; }
    if (b.invalid) { fail(401, 'Token inválido o expirado'); return null; }
    return b.user;
  };
  if (m === 'GET' && path === '/api/health') return send(res, 200, { ok: true, message: 'IncidTech API funcionando correctamente', incidents: incidents.length });
  if (m === 'GET' && path === '/api/incidents') return send(res, 200, { ok: true, data: incidents });
  if (m === 'GET' && path === '/api/reset') {
    incidents = structuredClone(incidentsInitial);
    return send(res, 200, { ok: true, message: 'Incidencias restauradas' });
  }
  if (m === 'POST' && path === '/api/auth/login') {
    const body = await readJson(req);
    if (!body?.email || !body?.password) return fail(400, 'Email y password son obligatorios');
    const u = incUsers.find((x) => x.email === body.email && x.password === body.password);
    if (!u) return fail(401, 'Credenciales incorrectas');
    const user = { id: u.id, email: u.email, name: u.name };
    return send(res, 200, { ok: true, data: { user, token: newToken(user) } });
  }
  if (m === 'GET' && path === '/api/auth/me') {
    const user = auth();
    return user && send(res, 200, user);
  }
  if (m === 'POST' && path === '/api/incidents') {
    if (!auth()) return;
    const body = await readJson(req);
    if (!body?.title || !body?.description) return fail(400, 'Título y descripción son obligatorios');
    if (!['alta', 'media', 'baja'].includes(body.priority)) return fail(400, 'La prioridad debe ser: alta, media o baja');
    const inc = { id: nextIncidentId++, title: body.title, description: body.description, priority: body.priority, status: 'abierta', createdAt: now() };
    incidents.push(inc);
    return send(res, 201, { ok: true, data: inc });
  }
  const r = path.match(/^\/api\/incidents\/([^/]+)$/);
  if (m === 'DELETE' && r) {
    if (!auth()) return;
    const exists = incidents.some((i) => String(i.id) === r[1]);
    if (!exists) return fail(404, 'Incidencia no encontrada');
    incidents = incidents.filter((i) => String(i.id) !== r[1]);
    if (incidents.length < 10) incidents = structuredClone(incidentsInitial); // como el servidor real (allí cada 10 min)
    return send(res, 200, { ok: true, message: 'Incidencia eliminada correctamente' });
  }
  fail(404, 'Ruta no encontrada');
}

// ---------- 1496 · PS4 Game Store (paginación, búsqueda, PUT, DELETE, favoritos) ----------
const gamesInitial = load('games.json');
let games = structuredClone(gamesInitial.games);
let favorites = new Map(gamesInitial.favorites.map((id) => [id, now()])); // gameId -> favorited_at
const gameUsers = [
  { id: 1, username: 'alumno', email: 'alumno@test.com', password: '123456' },
  { id: 2, username: 'profesor', email: 'profesor@test.com', password: '123456' },
];
const LIST_FIELDS = ['id', 'title', 'url', 'date', 'cover', 'voice', 'subtitles', 'notes', 'size', 'firmware', 'description', 'meta_desc', 'password', 'screen_languages', 'guide', 'cusa', 'created_at', 'updated_at'];
const EDITABLE = LIST_FIELDS.filter((f) => !['id', 'created_at', 'updated_at'].includes(f));
const pick = (g) => Object.fromEntries(LIST_FIELDS.map((f) => [f, g[f]]));
function restoreGames() {
  games = structuredClone(gamesInitial.games);
  favorites = new Map(gamesInitial.favorites.map((id) => [id, now()]));
}
async function ps4(req, res, m, path, query) {
  const fail = (status, error) => send(res, status, { error });
  const auth = () => {
    const b = bearer(req);
    if (b.missing) { fail(401, 'Token requerido'); return null; }
    if (b.invalid) { fail(401, 'Token inválido o expirado'); return null; }
    return b.user;
  };
  if (m === 'GET' && path === '/api/health') {
    return send(res, 200, {
      status: 'ok', timestamp: now(), uptime: `${Math.round(uptime())}s`,
      project: { name: 'PS4 Game Store API', version: '1.0.0', description: 'API REST para tienda de videojuegos PS4 - Examen React 2026 (clon local)' },
      database: { games: games.length, download_links: games.reduce((s, g) => s + g.links.length, 0), screenshots: games.reduce((s, g) => s + g.screenshots.length, 0), favorites: favorites.size },
    });
  }
  if (m === 'GET' && path === '/api/games') {
    const page = Math.max(1, parseInt(query.get('page') ?? '1', 10) || 1);
    const limit = Math.max(1, parseInt(query.get('limit') ?? '40', 10) || 40);
    const search = (query.get('search') ?? '').toLowerCase();
    const sort = ['date', 'title', 'created_at'].includes(query.get('sort')) ? query.get('sort') : 'date';
    const dir = query.get('order') === 'asc' ? 1 : -1;
    const found = games
      .filter((g) => !search || g.title.toLowerCase().includes(search) || (g.cusa ?? '').toLowerCase().includes(search))
      .toSorted((a, b) => (String(a[sort]) < String(b[sort]) ? -1 : String(a[sort]) > String(b[sort]) ? 1 : 0) * dir); // orden por bytes, como SQLite
    const list = found.slice((page - 1) * limit, page * limit).map((g) => ({ ...pick(g), is_favorite: favorites.has(g.id) ? 1 : 0 }));
    return send(res, 200, { games: list, pagination: { page, limit, total: found.length, totalPages: Math.ceil(found.length / limit) } });
  }
  if (m === 'POST' && path === '/api/auth/login') {
    const body = await readJson(req);
    if (!body?.email || !body?.password) return fail(400, 'Email y password son obligatorios');
    const u = gameUsers.find((x) => x.email === body.email && x.password === body.password);
    if (!u) return fail(401, 'Credenciales incorrectas');
    const user = { id: u.id, username: u.username, email: u.email };
    return send(res, 200, { user, token: newToken(user) });
  }
  if (m === 'GET' && path === '/api/auth/me') {
    const user = auth();
    return user && send(res, 200, user);
  }
  if (m === 'GET' && path === '/api/favorites') {
    if (!auth()) return;
    const list = [...favorites].map(([id, at]) => ({ g: games.find((x) => x.id === id), at })).filter((x) => x.g);
    return send(res, 200, list.map(({ g, at }) => ({ ...pick(g), favorited_at: at })));
  }
  if (m === 'POST' && path === '/api/reset') { restoreGames(); return send(res, 200, { message: 'Database restored' }); }
  if (m === 'POST' && path === '/api/ai/recommend') return fail(502, 'Servicio de IA no disponible (clon local)');
  let r;
  if ((r = path.match(/^\/api\/favorites\/([^/]+)$/)) && (m === 'POST' || m === 'DELETE')) {
    if (!auth()) return;
    const id = Number(r[1]);
    if (!games.some((g) => g.id === id)) return fail(404, 'Game not found');
    if (m === 'POST') {
      if (favorites.has(id)) return fail(409, 'Already in favorites');
      favorites.set(id, now());
      return send(res, 201, { message: 'Added to favorites', game_id: id });
    }
    if (!favorites.has(id)) return fail(404, 'Not in favorites');
    favorites.delete(id);
    return send(res, 200, { message: 'Removed from favorites', game_id: id });
  }
  if ((r = path.match(/^\/api\/games\/([^/]+)$/))) {
    const id = Number(r[1]);
    const game = games.find((g) => g.id === id);
    if (m === 'GET') return game ? send(res, 200, { ...game, is_favorite: favorites.has(id) }) : fail(404, 'Game not found');
    if (m === 'PUT') {
      if (!game) return fail(404, 'Game not found');
      const body = (await readJson(req)) ?? {};
      const fields = Object.keys(body).filter((k) => EDITABLE.includes(k));
      if (fields.length === 0) return fail(400, 'No fields to update');
      for (const f of fields) game[f] = String(body[f]);
      game.updated_at = now().replace('T', ' ').slice(0, 19);
      return send(res, 200, pick(game));
    }
    if (m === 'DELETE') {
      if (!auth()) return;
      if (!game) return fail(404, 'Game not found');
      games = games.filter((g) => g.id !== id);
      favorites.delete(id);
      if (games.length < 50) restoreGames(); // como el real: por debajo de 50, restaura el respaldo
      return send(res, 200, { message: 'Game deleted', id }); // OJO: forma supuesta (no se probó en el real)
    }
  }
  if ((r = path.match(/^\/images\/(.+)$/)) && m === 'GET') return image(res, 1496, r[1]);
  cannot(res, m, path);
}

// ---------- arranque ----------
const apps = { 1492: tmdb, 1493: amazon, 1494: restaurante, 1495: incidtech, 1496: ps4 };
for (const [port, app] of Object.entries(apps)) {
  createServer(async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,HEAD,PUT,PATCH,POST,DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
    const url = new URL(req.url, 'http://localhost');
    const path = decodeURIComponent(url.pathname);
    if (DELAY && !path.startsWith('/images/')) await new Promise((ok) => setTimeout(ok, DELAY));
    try {
      await app(req, res, req.method, path, url.searchParams);
    } catch (err) {
      console.error(err);
      send(res, 500, { error: 'Error interno' });
    }
  }).listen(Number(port), () => console.log(`http://localhost:${port}  ${app.name}`));
}
